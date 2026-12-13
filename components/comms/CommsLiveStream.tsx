import React, { useEffect, useRef, useState } from 'react';
import {
  Copy,
  Eye,
  Lock,
  Monitor,
  Radio,
  RefreshCw,
  Send,
  Users,
  Video,
} from 'lucide-react';
import type { CommsMessage, LiveStreamState } from '../../types/comms';
import type { RtcSignalEvent } from '../../hooks/useCommsSocket';

interface CommsLiveStreamProps {
  selfName: string;
  liveStream: LiveStreamState;
  broadcastMessages: CommsMessage[];
  addRtcListener: (cb: (event: RtcSignalEvent) => void) => () => void;
  onUpdateStream: (patch: Partial<LiveStreamState> & { regenerateKey?: boolean }) => void;
  onSetWatching: (watching: boolean) => void;
  onSendReaction: (emoji: string) => void;
  onSendChat: (text: string) => Promise<void>;
}

const STREAM_REACTIONS = ['🔥', '👏', '🚀', '❤️', '💯'];

export const CommsLiveStream: React.FC<CommsLiveStreamProps> = ({
  selfName,
  liveStream,
  broadcastMessages,
  addRtcListener,
  onUpdateStream,
  onSetWatching,
  onSendReaction,
  onSendChat,
}) => {
  const [role, setRole] = useState<'broadcaster' | 'viewer'>('broadcaster');
  const [titleInput, setTitleInput] = useState(liveStream.title);
  const [chatDraft, setChatDraft] = useState('');
  const [floatingReactions, setFloatingReactions] = useState<
    Array<{ id: string; emoji: string; senderName: string }>
  >([]);
  const [copiedField, setCopiedField] = useState<string | null>(null);
  const [previewMode, setPreviewMode] = useState<'none' | 'camera' | 'screen'>('none');
  const [streamError, setStreamError] = useState<string | null>(null);

  const previewVideoRef = useRef<HTMLVideoElement>(null);
  const mediaStreamRef = useRef<MediaStream | null>(null);

  useEffect(() => {
    setTitleInput(liveStream.title);
  }, [liveStream.title]);

  // Manage viewer counter cleanly via WebSocket
  useEffect(() => {
    if (role === 'viewer' && liveStream.isLive) {
      onSetWatching(true);
      return () => onSetWatching(false);
    }
    onSetWatching(false);
    return undefined;
  }, [role, liveStream.isLive, onSetWatching]);

  // Listen to live audience reactions
  useEffect(() => {
    return addRtcListener((evt) => {
      if (evt.type === 'stream:reaction') {
        const item = evt.payload as { id: string; emoji: string; senderName: string };
        setFloatingReactions((prev) => [...prev.slice(-7), item]);
      }
    });
  }, [addRtcListener]);

  useEffect(() => {
    return () => {
      if (mediaStreamRef.current) {
        mediaStreamRef.current.getTracks().forEach((t) => t.stop());
      }
    };
  }, []);

  const stopPreview = () => {
    if (mediaStreamRef.current) {
      mediaStreamRef.current.getTracks().forEach((t) => t.stop());
      mediaStreamRef.current = null;
    }
    if (previewVideoRef.current) previewVideoRef.current.srcObject = null;
    setPreviewMode('none');
  };

  const startCameraPreview = async () => {
    setStreamError(null);
    stopPreview();
    try {
      const s = await navigator.mediaDevices.getUserMedia({ video: true, audio: true });
      mediaStreamRef.current = s;
      if (previewVideoRef.current) previewVideoRef.current.srcObject = s;
      setPreviewMode('camera');
    } catch (err: any) {
      setStreamError(err?.message || 'Camera unavailable for broadcast preview.');
    }
  };

  const startScreenPreview = async () => {
    setStreamError(null);
    stopPreview();
    try {
      const s = await navigator.mediaDevices.getDisplayMedia({ video: true, audio: false });
      mediaStreamRef.current = s;
      if (previewVideoRef.current) previewVideoRef.current.srcObject = s;
      setPreviewMode('screen');
      s.getVideoTracks()[0].onended = () => setPreviewMode('none');
    } catch (err: any) {
      setStreamError(err?.message || 'Screen capture canceled.');
    }
  };

  const toggleGoLive = async () => {
    const nextLive = !liveStream.isLive;
    if (nextLive && previewMode === 'none' && role === 'broadcaster') {
      await startCameraPreview();
    } else if (!nextLive) {
      stopPreview();
    }
    onUpdateStream({
      isLive: nextLive,
      title: titleInput.trim() || liveStream.title,
    });
  };

  const copyValue = (key: string, value: string) => {
    navigator.clipboard?.writeText(value);
    setCopiedField(key);
    setTimeout(() => setCopiedField(null), 1500);
  };

  const handleChatSend = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!chatDraft.trim()) return;
    await onSendChat(chatDraft.trim());
    setChatDraft('');
  };

  return (
    <div className="space-y-5">
      {/* Studio Top Bar */}
      <div className="bg-surface border border-slate-200 dark:border-slate-800 rounded-xl p-4 flex flex-wrap items-center justify-between gap-4">
        <div className="flex flex-wrap items-center gap-3">
          <div className="inline-flex rounded-lg border border-slate-200 dark:border-slate-700 p-0.5">
            <button
              onClick={() => setRole('broadcaster')}
              className={`px-3 py-1.5 text-xs font-semibold rounded-md transition-colors ${
                role === 'broadcaster'
                  ? 'bg-slate-900 dark:bg-white text-white dark:text-slate-900'
                  : 'text-secondary hover:text-primary'
              }`}
            >
              Broadcaster Desk
            </button>
            <button
              onClick={() => setRole('viewer')}
              className={`px-3 py-1.5 text-xs font-semibold rounded-md transition-colors ${
                role === 'viewer'
                  ? 'bg-slate-900 dark:bg-white text-white dark:text-slate-900'
                  : 'text-secondary hover:text-primary'
              }`}
            >
              Audience View
            </button>
          </div>

          <input
            type="text"
            value={titleInput}
            onChange={(e) => setTitleInput(e.target.value)}
            onBlur={() => {
              if (titleInput.trim() && titleInput.trim() !== liveStream.title) {
                onUpdateStream({ title: titleInput.trim() });
              }
            }}
            className="px-3 py-1.5 text-xs font-medium rounded-lg border border-slate-200 dark:border-slate-700 bg-transparent text-primary min-w-[240px]"
            placeholder="Broadcast title"
          />
        </div>

        <div className="flex items-center gap-3">
          <span className="inline-flex items-center gap-1.5 text-xs font-mono tabular-nums text-primary">
            <Users className="w-3.5 h-3.5 text-secondary" />
            <span>{liveStream.viewerCount} viewers</span>
          </span>
          {role === 'broadcaster' && (
            <button
              onClick={toggleGoLive}
              className={`whitespace-nowrap shrink-0 inline-flex items-center gap-2 px-4 py-2 rounded-lg text-xs font-semibold text-white ${
                liveStream.isLive
                  ? 'bg-rose-600 hover:bg-rose-700'
                  : 'bg-emerald-600 hover:bg-emerald-700'
              }`}
            >
              <Radio className="w-3.5 h-3.5" />
              <span>{liveStream.isLive ? 'End Broadcast' : 'Start Live Broadcast'}</span>
            </button>
          )}
        </div>
      </div>

      {streamError && (
        <div className="p-3 rounded-xl border border-rose-500/30 bg-rose-500/10 text-xs text-rose-700 dark:text-rose-300">
          {streamError}
        </div>
      )}

      {/* Main Broadcast Stage + Audience Chat */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        <div className="lg:col-span-8 space-y-4">
          <div className="relative bg-slate-950 border border-slate-800 rounded-xl overflow-hidden aspect-video flex items-center justify-center">
            <video
              ref={previewVideoRef}
              autoPlay
              muted
              playsInline
              className={`w-full h-full object-cover ${
                previewMode === 'none' ? 'hidden' : ''
              }`}
            />

            {previewMode === 'none' && (
              <div className="text-center p-6">
                <Radio
                  className={`w-10 h-10 mx-auto mb-2 ${
                    liveStream.isLive ? 'text-rose-500' : 'text-slate-600'
                  }`}
                />
                <div className="text-sm font-semibold text-white">
                  {liveStream.isLive
                    ? `${liveStream.title} — Broadcast Active`
                    : 'Broadcast Stage Ready'}
                </div>
                <p className="text-xs text-slate-400 mt-1 max-w-sm">
                  {role === 'broadcaster'
                    ? 'Select Camera or Screen input below, or push OBS/FFmpeg directly to the WHIP ingest endpoint.'
                    : 'Connected to live broadcast metadata, viewer presence, and interactive audience chat.'}
                </p>
              </div>
            )}

            <div className="absolute top-3 left-3 flex items-center gap-2">
              <span
                className={`px-2.5 py-1 rounded text-[11px] font-mono font-semibold text-white ${
                  liveStream.isLive ? 'bg-rose-600' : 'bg-slate-800'
                }`}
              >
                {liveStream.isLive ? 'ON AIR' : 'STANDBY'}
              </span>
              <span className="px-2.5 py-1 rounded bg-black/70 text-[11px] font-mono text-slate-200">
                {liveStream.resolution} ·{' '}
                {liveStream.latencyMode === 'ultra-low-webrtc'
                  ? 'WebRTC <400ms'
                  : 'LL-HLS'}
              </span>
            </div>

            {floatingReactions.length > 0 && (
              <div className="absolute bottom-3 right-3 flex flex-col items-end gap-1 pointer-events-none">
                {floatingReactions.slice(-4).map((r) => (
                  <div
                    key={r.id}
                    className="px-2 py-0.5 rounded bg-black/70 text-white text-xs"
                  >
                    {r.emoji} <span className="text-slate-300">{r.senderName}</span>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Broadcast Input & WHIP/LL-HLS Settings */}
          <div className="bg-surface border border-slate-200 dark:border-slate-800 rounded-xl p-4 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex flex-wrap items-center gap-2">
                {role === 'broadcaster' && (
                  <>
                    <button
                      onClick={startCameraPreview}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 text-xs font-medium text-primary hover:bg-slate-50 dark:hover:bg-slate-800"
                    >
                      <Video className="w-3.5 h-3.5" />
                      <span>Use Camera</span>
                    </button>
                    <button
                      onClick={startScreenPreview}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 text-xs font-medium text-primary hover:bg-slate-50 dark:hover:bg-slate-800"
                    >
                      <Monitor className="w-3.5 h-3.5" />
                      <span>Share Screen</span>
                    </button>
                  </>
                )}
                {STREAM_REACTIONS.map((em) => (
                  <button
                    key={em}
                    onClick={() => onSendReaction(em)}
                    className="px-2.5 py-1 rounded-lg border border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-800 text-sm"
                    title="Send live audience reaction"
                  >
                    {em}
                  </button>
                ))}
              </div>

              <div className="flex items-center gap-2 text-xs">
                <select
                  value={liveStream.latencyMode}
                  onChange={(e) =>
                    onUpdateStream({
                      latencyMode: e.target.value as LiveStreamState['latencyMode'],
                    })
                  }
                  className="px-2.5 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 bg-surface text-primary"
                >
                  <option value="ultra-low-webrtc">Ultra-Low WebRTC</option>
                  <option value="ll-hls">Low-Latency HLS</option>
                </select>
                <label className="inline-flex items-center gap-1.5 text-primary cursor-pointer">
                  <input
                    type="checkbox"
                    checked={liveStream.dvrEnabled}
                    onChange={(e) =>
                      onUpdateStream({ dvrEnabled: e.target.checked })
                    }
                  />
                  <span>Cloud DVR</span>
                </label>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
              <div className="p-3 rounded-lg border border-slate-200 dark:border-slate-800 space-y-1">
                <div className="flex items-center justify-between text-secondary">
                  <span>WHIP / OBS Ingest Endpoint</span>
                  <button
                    onClick={() => copyValue('ingest', liveStream.ingestUrl)}
                    className="text-primary hover:underline inline-flex items-center gap-1"
                  >
                    <Copy className="w-3 h-3" />
                    <span>{copiedField === 'ingest' ? 'Copied' : 'Copy'}</span>
                  </button>
                </div>
                <div className="font-mono text-[11px] text-primary truncate">
                  {liveStream.ingestUrl}
                </div>
              </div>

              <div className="p-3 rounded-lg border border-slate-200 dark:border-slate-800 space-y-1">
                <div className="flex items-center justify-between text-secondary">
                  <span>LL-HLS Edge Playback Manifest</span>
                  <button
                    onClick={() => copyValue('playback', liveStream.playbackUrl)}
                    className="text-primary hover:underline inline-flex items-center gap-1"
                  >
                    <Copy className="w-3 h-3" />
                    <span>{copiedField === 'playback' ? 'Copied' : 'Copy'}</span>
                  </button>
                </div>
                <div className="font-mono text-[11px] text-primary truncate">
                  {liveStream.playbackUrl}
                </div>
              </div>
            </div>

            {role === 'broadcaster' && (
              <div className="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-slate-200 dark:border-slate-800 text-xs">
                <div className="flex items-center gap-2 font-mono text-secondary">
                  <Lock className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400" />
                  <span>Stream Key: {liveStream.streamId}</span>
                </div>
                <button
                  onClick={() => onUpdateStream({ regenerateKey: true })}
                  className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md border border-slate-200 dark:border-slate-700 text-primary hover:bg-slate-50 dark:hover:bg-slate-800"
                >
                  <RefreshCw className="w-3 h-3" />
                  <span>Rotate Stream Key</span>
                </button>
              </div>
            )}
          </div>
        </div>

        {/* Synchronized Live Audience Chat */}
        <div className="lg:col-span-4 bg-surface border border-slate-200 dark:border-slate-800 rounded-xl flex flex-col overflow-hidden min-h-[420px]">
          <div className="px-4 py-3 border-b border-slate-200 dark:border-slate-800 flex items-center justify-between">
            <span className="text-xs font-semibold uppercase tracking-wider text-secondary">
              Live Stage Chat
            </span>
            <span className="text-[11px] font-mono text-tertiary">
              {selfName}
            </span>
          </div>

          <div className="flex-1 overflow-y-auto p-3.5 space-y-2.5">
            {broadcastMessages.length === 0 ? (
              <div className="h-full flex items-center justify-center text-center text-xs text-tertiary py-12">
                Audience messages during the live broadcast appear here in real time.
              </div>
            ) : (
              broadcastMessages.map((m) => (
                <div
                  key={m.id}
                  className="p-2.5 rounded-lg border border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-900/40 text-xs"
                >
                  <div className="flex justify-between items-center mb-0.5">
                    <span className="font-semibold text-primary">{m.senderName}</span>
                    <span className="font-mono text-[10px] text-tertiary">
                      {new Date(m.createdAt).toLocaleTimeString([], {
                        hour: '2-digit',
                        minute: '2-digit',
                      })}
                    </span>
                  </div>
                  <p className="text-secondary break-words">{m.text}</p>
                </div>
              ))
            )}
          </div>

          <form
            onSubmit={handleChatSend}
            className="p-3 border-t border-slate-200 dark:border-slate-800 flex items-center gap-2"
          >
            <input
              type="text"
              value={chatDraft}
              onChange={(e) => setChatDraft(e.target.value)}
              placeholder="Send live broadcast comment..."
              className="flex-1 px-3 py-1.5 text-xs rounded-lg border border-slate-200 dark:border-slate-700 bg-transparent text-primary"
            />
            <button
              type="submit"
              disabled={!chatDraft.trim()}
              className="p-2 rounded-lg bg-slate-900 dark:bg-white text-white dark:text-slate-900 disabled:opacity-40"
            >
              <Send className="w-3.5 h-3.5" />
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};
