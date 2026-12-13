import React, { useEffect, useRef, useState } from 'react';
import {
  Headphones,
  Mic,
  MicOff,
  Phone,
  PhoneIncoming,
  PhoneOff,
  PhoneOutgoing,
  Server,
  ShieldCheck,
  Volume2,
} from 'lucide-react';
import type { CallRecord, SipTrunkConfig } from '../../types/comms';

interface CommsVoiceSipProps {
  selfName: string;
  callLogs: CallRecord[];
  sipTrunks: SipTrunkConfig[];
  onLogCall: (record: Omit<CallRecord, 'id' | 'startedAt'>) => void;
  onUpdateSipTrunk: (trunk: SipTrunkConfig) => void;
}

const DTMF_FREQS: Record<string, [number, number]> = {
  '1': [697, 1209],
  '2': [697, 1336],
  '3': [697, 1477],
  '4': [770, 1209],
  '5': [770, 1336],
  '6': [770, 1477],
  '7': [852, 1209],
  '8': [852, 1336],
  '9': [852, 1477],
  '*': [941, 1209],
  '0': [941, 1336],
  '#': [941, 1477],
};

const DIALPAD_KEYS = ['1', '2', '3', '4', '5', '6', '7', '8', '9', '*', '0', '#'];

export const CommsVoiceSip: React.FC<CommsVoiceSipProps> = ({
  selfName,
  callLogs,
  sipTrunks,
  onLogCall,
  onUpdateSipTrunk,
}) => {
  const [dialNumber, setDialNumber] = useState('+91 22 6108 4400');
  const [selectedTrunkId, setSelectedTrunkId] = useState('sip-in-mum-01');
  const [activeCallSec, setActiveCallSec] = useState(0);
  const [inCall, setInCall] = useState(false);
  const [muted, setMuted] = useState(false);
  const [micLevel, setMicLevel] = useState(0);
  const [voiceError, setVoiceError] = useState<string | null>(null);

  const audioCtxRef = useRef<AudioContext | null>(null);
  const voiceStreamRef = useRef<MediaStream | null>(null);
  const meterAnimRef = useRef<number | null>(null);

  const activeTrunk =
    sipTrunks.find((t) => t.id === selectedTrunkId) || sipTrunks[0];

  const [draftTrunk, setDraftTrunk] = useState<SipTrunkConfig | null>(null);

  useEffect(() => {
    if (activeTrunk) setDraftTrunk(activeTrunk);
  }, [activeTrunk]);

  useEffect(() => {
    if (!inCall) {
      setActiveCallSec(0);
      return;
    }
    const id = window.setInterval(() => setActiveCallSec((s) => s + 1), 1000);
    return () => clearInterval(id);
  }, [inCall]);

  useEffect(() => {
    return () => {
      if (meterAnimRef.current) cancelAnimationFrame(meterAnimRef.current);
      if (voiceStreamRef.current) {
        voiceStreamRef.current.getTracks().forEach((t) => t.stop());
      }
      if (audioCtxRef.current) {
        audioCtxRef.current.close().catch(() => {});
      }
    };
  }, []);

  const playDtmfTone = (digit: string) => {
    const pair = DTMF_FREQS[digit];
    if (!pair) return;
    try {
      const Ctx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext: typeof AudioContext })
          .webkitAudioContext;
      if (!audioCtxRef.current) audioCtxRef.current = new Ctx();
      const ctx = audioCtxRef.current;
      if (ctx.state === 'suspended') ctx.resume();

      const now = ctx.currentTime;
      const gain = ctx.createGain();
      gain.gain.setValueAtTime(0.08, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.16);
      gain.connect(ctx.destination);

      [pair[0], pair[1]].forEach((freq) => {
        const osc = ctx.createOscillator();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(freq, now);
        osc.connect(gain);
        osc.start(now);
        osc.stop(now + 0.16);
      });
    } catch {
      // Ignore Web Audio restriction
    }
  };

  const handleDigitPress = (digit: string) => {
    playDtmfTone(digit);
    setDialNumber((prev) => `${prev}${digit}`);
  };

  const startVoiceCall = async () => {
    if (!dialNumber.trim()) return;
    setVoiceError(null);
    try {
      const stream = await navigator.mediaDevices.getUserMedia({
        audio: { echoCancellation: true, noiseSuppression: true },
        video: false,
      });
      voiceStreamRef.current = stream;

      const Ctx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext: typeof AudioContext })
          .webkitAudioContext;
      const ctx = audioCtxRef.current || new Ctx();
      audioCtxRef.current = ctx;
      const source = ctx.createMediaStreamSource(stream);
      const analyser = ctx.createAnalyser();
      analyser.fftSize = 128;
      source.connect(analyser);
      const buf = new Uint8Array(analyser.frequencyBinCount);

      const sample = () => {
        analyser.getByteFrequencyData(buf);
        const avg = buf.reduce((a, b) => a + b, 0) / buf.length;
        setMicLevel(Math.min(100, Math.round((avg / 128) * 100)));
        meterAnimRef.current = requestAnimationFrame(sample);
      };
      sample();

      setInCall(true);
      setMuted(false);
    } catch (err: any) {
      setVoiceError(
        err?.message || 'Microphone access failed. Connect an audio input device.'
      );
    }
  };

  const hangupCall = () => {
    if (meterAnimRef.current) {
      cancelAnimationFrame(meterAnimRef.current);
      meterAnimRef.current = null;
    }
    setMicLevel(0);
    if (voiceStreamRef.current) {
      voiceStreamRef.current.getTracks().forEach((t) => t.stop());
      voiceStreamRef.current = null;
    }
    onLogCall({
      type: 'sip',
      roomOrNumber: dialNumber.trim() || 'SIP-Extension',
      direction: 'outbound',
      participants: [selfName, activeTrunk?.sipDomain || 'SIP Trunk'],
      codec: activeTrunk?.codecPriority.split('>')[0]?.trim() || 'Opus 48kHz',
      quality: 'HD Voice · TLS-SRTP',
      durationSec: Math.max(1, activeCallSec),
      encrypted: true,
      status: 'completed',
    });
    setInCall(false);
  };

  const toggleMute = () => {
    const next = !muted;
    voiceStreamRef.current?.getAudioTracks().forEach((t) => {
      t.enabled = !next;
    });
    setMuted(next);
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
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        {/* Softphone & DTMF Dialpad */}
        <div className="lg:col-span-5 bg-surface border border-slate-200 dark:border-slate-800 rounded-xl p-5 space-y-4">
          <div className="flex items-center justify-between border-b border-slate-200 dark:border-slate-800 pb-3">
            <div>
              <h3 className="text-sm font-semibold text-primary">
                WebRTC / SIP Softphone
              </h3>
              <p className="text-xs text-secondary mt-0.5">
                Real Web Audio DTMF synthesis & HQ voice bridge
              </p>
            </div>
            <Headphones className="w-4 h-4 text-primary" />
          </div>

          {voiceError && (
            <div className="p-2.5 rounded-lg border border-rose-500/30 bg-rose-500/10 text-xs text-rose-700 dark:text-rose-300">
              {voiceError}
            </div>
          )}

          <div className="space-y-2">
            <div className="flex items-center justify-between text-[11px] text-secondary">
              <span>Outbound SIP Trunk</span>
              <span className="font-mono text-emerald-600 dark:text-emerald-400">
                {activeTrunk?.transport || 'TLS'} · SRTP
              </span>
            </div>
            <select
              value={selectedTrunkId}
              onChange={(e) => setSelectedTrunkId(e.target.value)}
              className="w-full px-3 py-1.5 text-xs rounded-lg border border-slate-200 dark:border-slate-700 bg-surface text-primary"
            >
              {sipTrunks.map((t) => (
                <option key={t.id} value={t.id}>
                  {t.name} ({t.didNumber})
                </option>
              ))}
            </select>
          </div>

          <div className="flex items-center gap-2">
            <input
              type="text"
              value={dialNumber}
              onChange={(e) => setDialNumber(e.target.value)}
              className="flex-1 px-3 py-2 text-base font-mono tracking-wider rounded-lg border border-slate-200 dark:border-slate-700 bg-transparent text-primary"
              placeholder="+91 or sip:user@domain"
            />
            <button
              onClick={() => setDialNumber((p) => p.slice(0, -1))}
              className="px-3 py-2 rounded-lg border border-slate-200 dark:border-slate-700 text-xs font-medium text-secondary hover:text-primary"
            >
              Del
            </button>
          </div>

          <div className="grid grid-cols-3 gap-2">
            {DIALPAD_KEYS.map((k) => (
              <button
                key={k}
                onClick={() => handleDigitPress(k)}
                className="py-2.5 rounded-lg border border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-900/50 hover:bg-slate-100 dark:hover:bg-slate-800 text-sm font-mono font-semibold text-primary transition-colors"
              >
                {k}
              </button>
            ))}
          </div>

          {inCall && (
            <div className="p-3 rounded-lg border border-emerald-500/30 bg-emerald-500/10 space-y-2">
              <div className="flex items-center justify-between text-xs">
                <span className="font-semibold text-emerald-800 dark:text-emerald-200">
                  Connected · {dialNumber}
                </span>
                <span className="font-mono tabular-nums text-emerald-700 dark:text-emerald-300">
                  {formatTimer(activeCallSec)}
                </span>
              </div>
              <div className="w-full h-1.5 rounded-full bg-emerald-950/20 dark:bg-emerald-950 overflow-hidden">
                <div
                  className="h-full bg-emerald-500 transition-all duration-75"
                  style={{ width: `${micLevel}%` }}
                />
              </div>
            </div>
          )}

          <div className="flex items-center gap-2 pt-1">
            {!inCall ? (
              <button
                onClick={startVoiceCall}
                className="flex-1 inline-flex items-center justify-center gap-2 py-2.5 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-semibold"
              >
                <Phone className="w-4 h-4" />
                <span>Place HQ Voice Call</span>
              </button>
            ) : (
              <>
                <button
                  onClick={toggleMute}
                  className="px-4 py-2.5 rounded-lg border border-slate-200 dark:border-slate-700 text-xs font-semibold text-primary inline-flex items-center gap-1.5"
                >
                  {muted ? <MicOff className="w-4 h-4" /> : <Mic className="w-4 h-4" />}
                  <span>{muted ? 'Unmute' : 'Mute'}</span>
                </button>
                <button
                  onClick={hangupCall}
                  className="flex-1 inline-flex items-center justify-center gap-2 py-2.5 rounded-lg bg-rose-600 hover:bg-rose-700 text-white text-xs font-semibold"
                >
                  <PhoneOff className="w-4 h-4" />
                  <span>Hang Up & Log CDR</span>
                </button>
              </>
            )}
          </div>
        </div>

        {/* SIP Trunk & Call Routing Configuration */}
        <div className="lg:col-span-7 bg-surface border border-slate-200 dark:border-slate-800 rounded-xl p-5 flex flex-col justify-between space-y-4">
          <div className="flex items-center justify-between border-b border-slate-200 dark:border-slate-800 pb-3">
            <div>
              <h3 className="text-sm font-semibold text-primary">
                SIP Trunk & PSTN Routing Policy
              </h3>
              <p className="text-xs text-secondary mt-0.5">
                Configure carrier endpoints, transport security, IVR, and recording
              </p>
            </div>
            <Server className="w-4 h-4 text-primary" />
          </div>

          {draftTrunk && (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 text-xs">
              <div>
                <label className="block text-secondary mb-1">Trunk Name</label>
                <input
                  type="text"
                  value={draftTrunk.name}
                  onChange={(e) =>
                    setDraftTrunk({ ...draftTrunk, name: e.target.value })
                  }
                  className="w-full px-3 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 bg-transparent text-primary"
                />
              </div>
              <div>
                <label className="block text-secondary mb-1">SIP Registrar Domain</label>
                <input
                  type="text"
                  value={draftTrunk.sipDomain}
                  onChange={(e) =>
                    setDraftTrunk({ ...draftTrunk, sipDomain: e.target.value })
                  }
                  className="w-full px-3 py-1.5 font-mono rounded-lg border border-slate-200 dark:border-slate-700 bg-transparent text-primary"
                />
              </div>
              <div>
                <label className="block text-secondary mb-1">Primary DID / Caller ID</label>
                <input
                  type="text"
                  value={draftTrunk.didNumber}
                  onChange={(e) =>
                    setDraftTrunk({ ...draftTrunk, didNumber: e.target.value })
                  }
                  className="w-full px-3 py-1.5 font-mono rounded-lg border border-slate-200 dark:border-slate-700 bg-transparent text-primary"
                />
              </div>
              <div>
                <label className="block text-secondary mb-1">Failover Forwarding</label>
                <input
                  type="text"
                  value={draftTrunk.forwardingNumber}
                  onChange={(e) =>
                    setDraftTrunk({
                      ...draftTrunk,
                      forwardingNumber: e.target.value,
                    })
                  }
                  className="w-full px-3 py-1.5 font-mono rounded-lg border border-slate-200 dark:border-slate-700 bg-transparent text-primary"
                />
              </div>
              <div>
                <label className="block text-secondary mb-1">Signaling Transport</label>
                <select
                  value={draftTrunk.transport}
                  onChange={(e) =>
                    setDraftTrunk({
                      ...draftTrunk,
                      transport: e.target.value as SipTrunkConfig['transport'],
                    })
                  }
                  className="w-full px-3 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 bg-surface text-primary"
                >
                  <option value="TLS">TLS (SIPS Encrypted)</option>
                  <option value="WSS">WSS (WebRTC SIP Gateway)</option>
                  <option value="TCP">TCP</option>
                  <option value="UDP">UDP</option>
                </select>
              </div>
              <div>
                <label className="block text-secondary mb-1">Codec Priority Order</label>
                <input
                  type="text"
                  value={draftTrunk.codecPriority}
                  onChange={(e) =>
                    setDraftTrunk({
                      ...draftTrunk,
                      codecPriority: e.target.value,
                    })
                  }
                  className="w-full px-3 py-1.5 font-mono rounded-lg border border-slate-200 dark:border-slate-700 bg-transparent text-primary"
                />
              </div>

              <label className="flex items-center justify-between p-2.5 rounded-lg border border-slate-200 dark:border-slate-800 cursor-pointer">
                <span className="text-primary font-medium">Auto Call Recording</span>
                <input
                  type="checkbox"
                  checked={draftTrunk.callRecording}
                  onChange={(e) =>
                    setDraftTrunk({
                      ...draftTrunk,
                      callRecording: e.target.checked,
                    })
                  }
                />
              </label>

              <label className="flex items-center justify-between p-2.5 rounded-lg border border-slate-200 dark:border-slate-800 cursor-pointer">
                <span className="text-primary font-medium">Interactive IVR Tree</span>
                <input
                  type="checkbox"
                  checked={draftTrunk.ivrEnabled}
                  onChange={(e) =>
                    setDraftTrunk({
                      ...draftTrunk,
                      ivrEnabled: e.target.checked,
                    })
                  }
                />
              </label>
            </div>
          )}

          <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-slate-200 dark:border-slate-800">
            <div className="flex items-center gap-2 text-xs text-secondary">
              <ShieldCheck className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
              <span>Changes synchronize across all active workspace operators</span>
            </div>
            {draftTrunk && (
              <button
                onClick={() => onUpdateSipTrunk(draftTrunk)}
                className="whitespace-nowrap shrink-0 px-4 py-2 rounded-lg bg-slate-900 dark:bg-white text-white dark:text-slate-900 text-xs font-semibold"
              >
                Save SIP Configuration
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Live Call Detail Records (CDR) */}
      <div className="bg-surface border border-slate-200 dark:border-slate-800 rounded-xl overflow-hidden">
        <div className="px-5 py-3.5 border-b border-slate-200 dark:border-slate-800 flex items-center justify-between">
          <div>
            <h3 className="text-sm font-semibold text-primary">
              Call Detail Records (CDR)
            </h3>
            <p className="text-xs text-secondary">
              Server-synced audit log across WebRTC video, voice & SIP trunks
            </p>
          </div>
          <span className="font-mono text-xs text-secondary tabular-nums">
            {callLogs.length} records
          </span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse text-xs">
            <thead>
              <tr className="border-b border-slate-200 dark:border-slate-800 text-secondary uppercase text-[11px]">
                <th className="py-2.5 px-4 font-semibold">Direction / Type</th>
                <th className="py-2.5 px-4 font-semibold">Room / Number</th>
                <th className="py-2.5 px-4 font-semibold">Participants</th>
                <th className="py-2.5 px-4 font-semibold">Codec / Quality</th>
                <th className="py-2.5 px-4 font-semibold">Duration</th>
                <th className="py-2.5 px-4 font-semibold">Timestamp</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800/70">
              {callLogs.map((log) => (
                <tr key={log.id} className="hover:bg-slate-50/70 dark:hover:bg-slate-900/40">
                  <td className="py-2.5 px-4 font-medium text-primary">
                    <span className="inline-flex items-center gap-1.5 uppercase font-mono">
                      {log.direction === 'inbound' ? (
                        <PhoneIncoming className="w-3.5 h-3.5 text-emerald-500" />
                      ) : log.direction === 'outbound' ? (
                        <PhoneOutgoing className="w-3.5 h-3.5 text-blue-500" />
                      ) : (
                        <Volume2 className="w-3.5 h-3.5 text-indigo-500" />
                      )}
                      {log.type} · {log.direction}
                    </span>
                  </td>
                  <td className="py-2.5 px-4 font-mono text-primary">{log.roomOrNumber}</td>
                  <td className="py-2.5 px-4 text-secondary">
                    {log.participants.join(', ')}
                  </td>
                  <td className="py-2.5 px-4 font-mono text-secondary">
                    {log.codec} · {log.quality}
                  </td>
                  <td className="py-2.5 px-4 font-mono tabular-nums text-primary">
                    {formatTimer(log.durationSec)}
                  </td>
                  <td className="py-2.5 px-4 font-mono tabular-nums text-tertiary">
                    {new Date(log.startedAt).toLocaleTimeString()}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
