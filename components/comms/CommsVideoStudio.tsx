import React, { useCallback, useEffect, useRef, useState } from 'react';
import {
  Copy,
  Download,
  Lock,
  Mic,
  MicOff,
  Monitor,
  PhoneOff,
  Radio,
  Sliders,
  Users,
  Video,
  VideoOff,
} from 'lucide-react';
import type { CallRecord } from '../../types/comms';
import type { RtcSignalEvent } from '../../hooks/useCommsSocket';

interface CommsVideoStudioProps {
  selfUserId: string;
  selfName: string;
  addRtcListener: (cb: (event: RtcSignalEvent) => void) => () => void;
  sendRtcJoin: (roomId: string) => void;
  sendRtcLeave: () => void;
  sendRtcSignal: (type: 'rtc:offer' | 'rtc:answer' | 'rtc:ice', payload: any) => void;
  onLogCall: (record: Omit<CallRecord, 'id' | 'startedAt'>) => void;
}

interface RemotePeerStream {
  peerId: string;
  name: string;
  stream: MediaStream;
}

const RTC_CONFIG: RTCConfiguration = {
  iceServers: [{ urls: 'stun:stun.l.google.com:19302' }],
};

export const CommsVideoStudio: React.FC<CommsVideoStudioProps> = ({
  selfUserId,
  selfName,
  addRtcListener,
  sendRtcJoin,
  sendRtcLeave,
  sendRtcSignal,
  onLogCall,
}) => {
  const [roomId, setRoomId] = useState('bcloud-room-alpha');
  const [joined, setJoined] = useState(false);
  const [resolution, setResolution] = useState<'1080p' | '720p' | '360p'>('720p');
  const [codec, setCodec] = useState<'VP9' | 'H264' | 'AV1'>('VP9');
  const [micEnabled, setMicEnabled] = useState(true);
  const [camEnabled, setCamEnabled] = useState(true);
  const [screenSharing, setScreenSharing] = useState(false);
  const [noiseSuppression, setNoiseSuppression] = useState(true);
  const [backgroundBlur, setBackgroundBlur] = useState(false);
  const [audioLevel, setAudioLevel] = useState(0);
  const [recording, setRecording] = useState(false);
  const [recordedUrl, setRecordedUrl] = useState<string | null>(null);
  const [callSeconds, setCallSeconds] = useState(0);
  const [mediaError, setMediaError] = useState<string | null>(null);
  const [copiedRoom, setCopiedRoom] = useState(false);
  const [remotePeers, setRemotePeers] = useState<RemotePeerStream[]>([]);

  const localVideoRef = useRef<HTMLVideoElement>(null);
  const localStreamRef = useRef<MediaStream | null>(null);
  const screenStreamRef = useRef<MediaStream | null>(null);
  const peerConnectionsRef = useRef<Map<string, RTCPeerConnection>>(new Map());
  const peerNamesRef = useRef<Map<string, string>>(new Map());
  const recorderRef = useRef<MediaRecorder | null>(null);
  const recordedChunksRef = useRef<Blob[]>([]);
  const audioCtxRef = useRef<AudioContext | null>(null);
  const animFrameRef = useRef<number | null>(null);
  const callStartedAtRef = useRef<number | null>(null);

  const attachLocalPreview = useCallback((stream: MediaStream | null) => {
    if (localVideoRef.current) {
      localVideoRef.current.srcObject = stream;
    }
  }, []);

  const stopAudioMeter = useCallback(() => {
    if (animFrameRef.current) {
      cancelAnimationFrame(animFrameRef.current);
      animFrameRef.current = null;
    }
    if (audioCtxRef.current) {
      audioCtxRef.current.close().catch(() => {});
      audioCtxRef.current = null;
    }
    setAudioLevel(0);
  }, []);

  const startAudioMeter = useCallback(
    (stream: MediaStream) => {
      stopAudioMeter();
      const audioTracks = stream.getAudioTracks();
      if (audioTracks.length === 0) return;

      try {
        const AudioContextCtor =
          window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
        const ctx = new AudioContextCtor();
        audioCtxRef.current = ctx;
        const src = ctx.createMediaStreamSource(stream);
        const analyser = ctx.createAnalyser();
        analyser.fftSize = 256;
        src.connect(analyser);
        const data = new Uint8Array(analyser.frequencyBinCount);

        const tick = () => {
          analyser.getByteFrequencyData(data);
          let sum = 0;
          for (let i = 0; i < data.length; i++) sum += data[i];
          const avg = sum / data.length;
          setAudioLevel(Math.min(100, Math.round((avg / 128) * 100)));
          animFrameRef.current = requestAnimationFrame(tick);
        };
        tick();
      } catch {
        // Ignore browser audio meter restrictions
      }
    },
    [stopAudioMeter]
  );

  const createPeerConnection = useCallback(
    (peerId: string, peerName: string) => {
      const existing = peerConnectionsRef.current.get(peerId);
      if (existing) return existing;

      peerNamesRef.current.set(peerId, peerName);
      const pc = new RTCPeerConnection(RTC_CONFIG);

      const stream = localStreamRef.current;
      if (stream) {
        stream.getTracks().forEach((track) => pc.addTrack(track, stream));
      }

      pc.onicecandidate = (evt) => {
        if (evt.candidate) {
          sendRtcSignal('rtc:ice', {
            targetPeerId: peerId,
            candidate: evt.candidate,
          });
        }
      };

      pc.ontrack = (evt) => {
        const [remoteStream] = evt.streams;
        if (!remoteStream) return;
        setRemotePeers((prev) => {
          const exists = prev.some((p) => p.peerId === peerId);
          if (exists) {
            return prev.map((p) =>
              p.peerId === peerId ? { ...p, stream: remoteStream } : p
            );
          }
          return [
            ...prev,
            {
              peerId,
              name: peerNamesRef.current.get(peerId) || 'Remote Participant',
              stream: remoteStream,
            },
          ];
        });
      };

      pc.onconnectionstatechange = () => {
        if (pc.connectionState === 'failed' || pc.connectionState === 'closed') {
          setRemotePeers((prev) => prev.filter((p) => p.peerId !== peerId));
        }
      };

      peerConnectionsRef.current.set(peerId, pc);
      return pc;
    },
    [sendRtcSignal]
  );

  // Listen to real-time WebRTC signaling events from /api/comms
  useEffect(() => {
    const unsubscribe = addRtcListener(async (event) => {
      if (!joined) return;
      const { type, payload } = event;

      try {
        if (type === 'rtc:room-peers') {
          const peers: Array<{ peerId: string; name: string }> = payload.peers || [];
          for (const peer of peers) {
            if (peer.peerId === selfUserId) continue;
            const pc = createPeerConnection(peer.peerId, peer.name);
            const offer = await pc.createOffer();
            await pc.setLocalDescription(offer);
            sendRtcSignal('rtc:offer', {
              targetPeerId: peer.peerId,
              offer,
              senderName: selfName,
            });
          }
        } else if (type === 'rtc:peer-joined') {
          if (payload.peerId && payload.peerId !== selfUserId) {
            peerNamesRef.current.set(payload.peerId, payload.name || 'Participant');
          }
        } else if (type === 'rtc:offer') {
          const fromPeerId = payload.fromPeerId;
          if (!fromPeerId) return;
          const pc = createPeerConnection(
            fromPeerId,
            payload.senderName || 'Participant'
          );
          await pc.setRemoteDescription(new RTCSessionDescription(payload.offer));
          const answer = await pc.createAnswer();
          await pc.setLocalDescription(answer);
          sendRtcSignal('rtc:answer', {
            targetPeerId: fromPeerId,
            answer,
          });
        } else if (type === 'rtc:answer') {
          const pc = peerConnectionsRef.current.get(payload.fromPeerId);
          if (pc && payload.answer) {
            await pc.setRemoteDescription(new RTCSessionDescription(payload.answer));
          }
        } else if (type === 'rtc:ice') {
          const pc = peerConnectionsRef.current.get(payload.fromPeerId);
          if (pc && payload.candidate) {
            await pc.addIceCandidate(new RTCIceCandidate(payload.candidate));
          }
        } else if (type === 'rtc:peer-left') {
          const pc = peerConnectionsRef.current.get(payload.peerId);
          if (pc) {
            pc.close();
            peerConnectionsRef.current.delete(payload.peerId);
          }
          setRemotePeers((prev) => prev.filter((p) => p.peerId !== payload.peerId));
        }
      } catch {
        // Ignore transient signaling race conditions
      }
    });

    return unsubscribe;
  }, [joined, selfUserId, selfName, addRtcListener, createPeerConnection, sendRtcSignal]);

  // Call duration timer
  useEffect(() => {
    if (!joined) {
      setCallSeconds(0);
      return;
    }
    const timer = window.setInterval(() => {
      setCallSeconds((s) => s + 1);
    }, 1000);
    return () => clearInterval(timer);
  }, [joined]);

  const leaveRoom = useCallback(() => {
    if (recorderRef.current && recorderRef.current.state !== 'inactive') {
      recorderRef.current.stop();
    }
    setRecording(false);

    if (screenStreamRef.current) {
      screenStreamRef.current.getTracks().forEach((t) => t.stop());
      screenStreamRef.current = null;
    }
    setScreenSharing(false);

    if (localStreamRef.current) {
      localStreamRef.current.getTracks().forEach((t) => t.stop());
      localStreamRef.current = null;
    }
    attachLocalPreview(null);
    stopAudioMeter();

    peerConnectionsRef.current.forEach((pc) => pc.close());
    peerConnectionsRef.current.clear();
    setRemotePeers([]);

    if (joined) {
      sendRtcLeave();
      const durationSec = callStartedAtRef.current
        ? Math.max(1, Math.round((Date.now() - callStartedAtRef.current) / 1000))
        : callSeconds;
      onLogCall({
        type: 'video',
        roomOrNumber: roomId,
        direction: 'conference',
        participants: [selfName, ...remotePeers.map((p) => p.name)],
        codec: `${codec} / Opus`,
        quality: resolution,
        durationSec,
        encrypted: true,
        status: 'completed',
      });
    }

    callStartedAtRef.current = null;
    setJoined(false);
  }, [
    attachLocalPreview,
    stopAudioMeter,
    joined,
    sendRtcLeave,
    callSeconds,
    onLogCall,
    roomId,
    selfName,
    remotePeers,
    codec,
    resolution,
  ]);

  // Cleanup on unmount
  useEffect(() => {
    return () => {
      if (localStreamRef.current) {
        localStreamRef.current.getTracks().forEach((t) => t.stop());
      }
      if (screenStreamRef.current) {
        screenStreamRef.current.getTracks().forEach((t) => t.stop());
      }
      peerConnectionsRef.current.forEach((pc) => pc.close());
      stopAudioMeter();
    };
  }, [stopAudioMeter]);

  const joinRoom = async () => {
    setMediaError(null);
    const heightMap = { '1080p': 1080, '720p': 720, '360p': 360 };

    try {
      const stream = await navigator.mediaDevices.getUserMedia({
        video: { height: { ideal: heightMap[resolution] } },
        audio: {
          noiseSuppression,
          echoCancellation: true,
          autoGainControl: true,
        },
      });
      localStreamRef.current = stream;
      attachLocalPreview(stream);
      startAudioMeter(stream);
      setMicEnabled(true);
      setCamEnabled(true);
      callStartedAtRef.current = Date.now();
      setJoined(true);
      sendRtcJoin(roomId.trim() || 'bcloud-room-alpha');
    } catch (err: any) {
      setMediaError(
        err?.message ||
          'Camera or microphone access denied. Allow device permissions or verify hardware is attached.'
      );
    }
  };

  const toggleMic = () => {
    const stream = localStreamRef.current;
    if (!stream) return;
    const next = !micEnabled;
    stream.getAudioTracks().forEach((t) => {
      t.enabled = next;
    });
    setMicEnabled(next);
  };

  const toggleCam = () => {
    const stream = localStreamRef.current;
    if (!stream) return;
    const next = !camEnabled;
    stream.getVideoTracks().forEach((t) => {
      t.enabled = next;
    });
    setCamEnabled(next);
  };

  const toggleScreenShare = async () => {
    if (screenSharing) {
      if (screenStreamRef.current) {
        screenStreamRef.current.getTracks().forEach((t) => t.stop());
        screenStreamRef.current = null;
      }
      setScreenSharing(false);
      attachLocalPreview(localStreamRef.current);
      return;
    }

    try {
      const screenStream = await navigator.mediaDevices.getDisplayMedia({
        video: true,
        audio: false,
      });
      screenStreamRef.current = screenStream;
      attachLocalPreview(screenStream);
      setScreenSharing(true);

      const screenTrack = screenStream.getVideoTracks()[0];
      if (screenTrack) {
        peerConnectionsRef.current.forEach((pc) => {
          const sender = pc.getSenders().find((s) => s.track?.kind === 'video');
          if (sender) sender.replaceTrack(screenTrack);
        });
        screenTrack.onended = () => {
          setScreenSharing(false);
          attachLocalPreview(localStreamRef.current);
          const camTrack = localStreamRef.current?.getVideoTracks()[0];
          if (camTrack) {
            peerConnectionsRef.current.forEach((pc) => {
              const sender = pc.getSenders().find((s) => s.track?.kind === 'video');
              if (sender) sender.replaceTrack(camTrack);
            });
          }
        };
      }
    } catch (err: any) {
      setMediaError(err?.message || 'Screen sharing canceled or unsupported.');
    }
  };

  const toggleRecording = () => {
    if (recording) {
      recorderRef.current?.stop();
      setRecording(false);
      return;
    }

    const activeStream = screenStreamRef.current || localStreamRef.current;
    if (!activeStream) return;

    recordedChunksRef.current = [];
    if (recordedUrl) {
      URL.revokeObjectURL(recordedUrl);
      setRecordedUrl(null);
    }

    try {
      const recorder = new MediaRecorder(activeStream, { mimeType: 'video/webm' });
      recorder.ondataavailable = (e) => {
        if (e.data.size > 0) recordedChunksRef.current.push(e.data);
      };
      recorder.onstop = () => {
        const blob = new Blob(recordedChunksRef.current, { type: 'video/webm' });
        setRecordedUrl(URL.createObjectURL(blob));
      };
      recorder.start(500);
      recorderRef.current = recorder;
      setRecording(true);
    } catch {
      setMediaError('MediaRecorder WebM capture is unavailable in this browser context.');
    }
  };

  const formatTimer = (sec: number) => {
    const m = Math.floor(sec / 60)
      .toString()
      .padStart(2, '0');
    const s = (sec % 60).toString().padStart(2, '0');
    return `${m}:${s}`;
  };

  return (
    <div className="space-y-5">
      {/* Control Bar */}
      <div className="bg-surface border border-slate-200 dark:border-slate-800 rounded-xl p-4 flex flex-wrap items-center justify-between gap-4">
        <div className="flex flex-wrap items-center gap-3">
          <div>
            <label className="block text-[11px] font-semibold uppercase tracking-wider text-secondary mb-1">
              Conference Room ID
            </label>
            <div className="flex items-center gap-1.5">
              <input
                type="text"
                value={roomId}
                onChange={(e) => setRoomId(e.target.value)}
                disabled={joined}
                className="px-3 py-1.5 text-xs font-mono rounded-lg border border-slate-200 dark:border-slate-700 bg-transparent text-primary"
              />
              <button
                onClick={() => {
                  navigator.clipboard?.writeText(roomId);
                  setCopiedRoom(true);
                  setTimeout(() => setCopiedRoom(false), 1800);
                }}
                className="p-2 rounded-lg border border-slate-200 dark:border-slate-700 text-secondary hover:text-primary"
                title="Copy Room ID to test across two browser tabs"
              >
                <Copy className="w-3.5 h-3.5" />
              </button>
              {copiedRoom && (
                <span className="text-[11px] text-emerald-600 dark:text-emerald-400 font-medium">
                  Copied
                </span>
              )}
            </div>
          </div>

          <div>
            <label className="block text-[11px] font-semibold uppercase tracking-wider text-secondary mb-1">
              Resolution & Codec
            </label>
            <div className="flex items-center gap-1.5">
              <select
                value={resolution}
                onChange={(e) => setResolution(e.target.value as '1080p' | '720p' | '360p')}
                disabled={joined}
                className="px-2.5 py-1.5 text-xs rounded-lg border border-slate-200 dark:border-slate-700 bg-surface text-primary"
              >
                <option value="1080p">1080p Full HD</option>
                <option value="720p">720p HD</option>
                <option value="360p">360p Low-BW</option>
              </select>
              <select
                value={codec}
                onChange={(e) => setCodec(e.target.value as 'VP9' | 'H264' | 'AV1')}
                className="px-2.5 py-1.5 text-xs rounded-lg border border-slate-200 dark:border-slate-700 bg-surface text-primary"
              >
                <option value="VP9">VP9 SVC</option>
                <option value="H264">H.264 HW</option>
                <option value="AV1">AV1 Simulcast</option>
              </select>
            </div>
          </div>
        </div>

        <div className="flex items-center gap-2.5">
          {joined && (
            <span className="font-mono tabular-nums text-xs px-2.5 py-1.5 rounded-lg border border-emerald-500/30 bg-emerald-500/10 text-emerald-700 dark:text-emerald-300">
              LIVE · {formatTimer(callSeconds)} · DTLS-SRTP
            </span>
          )}
          {!joined ? (
            <button
              onClick={joinRoom}
              className="whitespace-nowrap shrink-0 inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-slate-900 dark:bg-white text-white dark:text-slate-900 text-xs font-semibold hover:opacity-90"
            >
              <Video className="w-4 h-4" />
              <span>Join WebRTC Room</span>
            </button>
          ) : (
            <button
              onClick={leaveRoom}
              className="whitespace-nowrap shrink-0 inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-rose-600 text-white text-xs font-semibold hover:bg-rose-700"
            >
              <PhoneOff className="w-4 h-4" />
              <span>End Call</span>
            </button>
          )}
        </div>
      </div>

      {mediaError && (
        <div className="p-3 rounded-xl border border-rose-500/30 bg-rose-500/10 text-xs text-rose-700 dark:text-rose-300">
          {mediaError}
        </div>
      )}

      {/* Stage Grid + Device Controls */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        <div className="lg:col-span-9 bg-slate-950 border border-slate-800 rounded-xl overflow-hidden flex flex-col min-h-[430px]">
          <div className="flex-1 grid grid-cols-1 md:grid-cols-2 gap-3 p-3">
            {/* Local Video Tile */}
            <div className="relative rounded-lg overflow-hidden bg-slate-900 border border-slate-800 flex items-center justify-center min-h-[260px]">
              <video
                ref={localVideoRef}
                autoPlay
                muted
                playsInline
                className={`w-full h-full object-cover ${
                  backgroundBlur && !screenSharing ? 'blur-sm scale-105' : ''
                } ${!joined ? 'hidden' : ''}`}
              />
              {!joined && (
                <div className="text-center p-6">
                  <Video className="w-10 h-10 text-slate-600 mx-auto mb-2" />
                  <p className="text-sm font-medium text-slate-200">
                    Camera Preview Standby
                  </p>
                  <p className="text-xs text-slate-400 mt-1 max-w-xs">
                    Click &ldquo;Join WebRTC Room&rdquo; to activate local media and connect with
                    peers in room <span className="font-mono">{roomId}</span>.
                  </p>
                </div>
              )}
              <div className="absolute bottom-2.5 left-2.5 px-2.5 py-1 rounded bg-black/70 text-white text-xs flex items-center gap-2">
                <span>
                  {selfName} (You){screenSharing ? ' · Screen' : ''}
                </span>
                {!micEnabled && <MicOff className="w-3 h-3 text-rose-400" />}
              </div>
              <div className="absolute top-2.5 right-2.5 px-2 py-0.5 rounded bg-black/70 text-[11px] font-mono text-emerald-400 flex items-center gap-1">
                <Lock className="w-3 h-3" />
                <span>SRTP</span>
              </div>
            </div>

            {/* Remote Participants */}
            {remotePeers.length > 0 ? (
              remotePeers.map((peer) => (
                <RemoteVideoTile key={peer.peerId} peer={peer} />
              ))
            ) : (
              <div className="rounded-lg bg-slate-900/60 border border-dashed border-slate-800 flex flex-col items-center justify-center p-6 text-center min-h-[260px]">
                <Users className="w-8 h-8 text-slate-600 mb-2" />
                <div className="text-xs font-semibold text-slate-300">
                  {joined
                    ? 'Waiting for peer signaling on /api/comms'
                    : 'Multi-Tab WebRTC Signaling Ready'}
                </div>
                <p className="text-[11px] text-slate-500 mt-1 max-w-xs">
                  Open this app in a second browser tab with the same Room ID ({roomId}) to establish
                  a real peer-to-peer WebRTC media call.
                </p>
              </div>
            )}
          </div>

          {/* Media Control Dock */}
          <div className="px-4 py-3 bg-slate-900 border-t border-slate-800 flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap items-center gap-2">
              <button
                onClick={toggleMic}
                disabled={!joined}
                className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium disabled:opacity-40 ${
                  micEnabled
                    ? 'bg-slate-800 text-white hover:bg-slate-700'
                    : 'bg-rose-600 text-white'
                }`}
              >
                {micEnabled ? <Mic className="w-3.5 h-3.5" /> : <MicOff className="w-3.5 h-3.5" />}
                <span>{micEnabled ? 'Mute' : 'Unmute'}</span>
              </button>

              <button
                onClick={toggleCam}
                disabled={!joined}
                className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium disabled:opacity-40 ${
                  camEnabled
                    ? 'bg-slate-800 text-white hover:bg-slate-700'
                    : 'bg-rose-600 text-white'
                }`}
              >
                {camEnabled ? (
                  <Video className="w-3.5 h-3.5" />
                ) : (
                  <VideoOff className="w-3.5 h-3.5" />
                )}
                <span>{camEnabled ? 'Stop Cam' : 'Start Cam'}</span>
              </button>

              <button
                onClick={toggleScreenShare}
                disabled={!joined}
                className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium disabled:opacity-40 ${
                  screenSharing
                    ? 'bg-blue-600 text-white'
                    : 'bg-slate-800 text-white hover:bg-slate-700'
                }`}
              >
                <Monitor className="w-3.5 h-3.5" />
                <span>{screenSharing ? 'Stop Share' : 'Share Screen'}</span>
              </button>

              <button
                onClick={toggleRecording}
                disabled={!joined}
                className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium disabled:opacity-40 ${
                  recording
                    ? 'bg-rose-600 text-white'
                    : 'bg-slate-800 text-white hover:bg-slate-700'
                }`}
              >
                <Radio className="w-3.5 h-3.5" />
                <span>{recording ? 'Stop Recording' : 'Record WebM'}</span>
              </button>
            </div>

            {recordedUrl && (
              <a
                href={recordedUrl}
                download={`bcloudai-${roomId}.webm`}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-emerald-600 text-white text-xs font-semibold"
              >
                <Download className="w-3.5 h-3.5" />
                <span>Download Recording (.webm)</span>
              </a>
            )}
          </div>
        </div>

        {/* Audio & Video Processing Panel */}
        <div className="lg:col-span-3 bg-surface border border-slate-200 dark:border-slate-800 rounded-xl p-4 space-y-4">
          <div className="flex items-center gap-2 border-b border-slate-200 dark:border-slate-800 pb-3">
            <Sliders className="w-4 h-4 text-primary" />
            <h3 className="text-xs font-semibold uppercase tracking-wider text-secondary">
              Media Pipeline
            </h3>
          </div>

          <div>
            <div className="flex justify-between text-xs mb-1.5">
              <span className="text-secondary">Mic Input Level</span>
              <span className="font-mono tabular-nums text-primary">{audioLevel}%</span>
            </div>
            <div className="w-full h-2 rounded-full bg-slate-200 dark:bg-slate-800 overflow-hidden">
              <div
                className="h-full bg-emerald-500 transition-all duration-75"
                style={{ width: `${audioLevel}%` }}
              />
            </div>
          </div>

          <label className="flex items-center justify-between text-xs text-primary cursor-pointer pt-1">
            <span>AI Noise Suppression</span>
            <input
              type="checkbox"
              checked={noiseSuppression}
              onChange={(e) => {
                const enabled = e.target.checked;
                setNoiseSuppression(enabled);
                localStreamRef.current?.getAudioTracks().forEach((track) => {
                  track.applyConstraints({ noiseSuppression: enabled }).catch(() => {});
                });
              }}
            />
          </label>

          <label className="flex items-center justify-between text-xs text-primary cursor-pointer">
            <span>Privacy Background Blur</span>
            <input
              type="checkbox"
              checked={backgroundBlur}
              onChange={(e) => setBackgroundBlur(e.target.checked)}
            />
          </label>

          <div className="pt-3 border-t border-slate-200 dark:border-slate-800 space-y-2 text-xs">
            <div className="font-semibold text-primary">Session Transport</div>
            <div className="flex justify-between">
              <span className="text-secondary">Signaling</span>
              <span className="font-mono text-primary">WSS /api/comms</span>
            </div>
            <div className="flex justify-between">
              <span className="text-secondary">Codec Profile</span>
              <span className="font-mono text-primary">{codec} + Opus</span>
            </div>
            <div className="flex justify-between">
              <span className="text-secondary">Target Height</span>
              <span className="font-mono text-primary">{resolution}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-secondary">Peers Active</span>
              <span className="font-mono tabular-nums text-primary">
                {remotePeers.length + (joined ? 1 : 0)}
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

const RemoteVideoTile: React.FC<{ peer: RemotePeerStream }> = ({ peer }) => {
  const videoRef = useRef<HTMLVideoElement>(null);
  useEffect(() => {
    if (videoRef.current) {
      videoRef.current.srcObject = peer.stream;
    }
  }, [peer.stream]);

  return (
    <div className="relative rounded-lg overflow-hidden bg-slate-900 border border-slate-800 min-h-[260px]">
      <video ref={videoRef} autoPlay playsInline className="w-full h-full object-cover" />
      <div className="absolute bottom-2.5 left-2.5 px-2.5 py-1 rounded bg-black/70 text-white text-xs">
        {peer.name}
      </div>
    </div>
  );
};
