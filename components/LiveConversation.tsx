import React, { useState, useEffect, useRef, useCallback } from 'react';
import { MicIcon, MicOffIcon, PhoneOffIcon } from './icons';
import { decode, decodeAudioData, encode } from '../utils/audioUtils';

export const LiveVarta: React.FC = () => {
  const [isActive, setIsActive] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [status, setStatus] = useState<'idle' | 'connecting' | 'listening' | 'speaking'>('idle');
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const wsRef = useRef<WebSocket | null>(null);
  const audioContextRef = useRef<AudioContext | null>(null);
  const inputAudioContextRef = useRef<AudioContext | null>(null);
  const mediaStreamRef = useRef<MediaStream | null>(null);
  const isMutedRef = useRef<boolean>(false);
  const nextStartTimeRef = useRef<number>(0);
  const sourcesRef = useRef<Set<AudioBufferSourceNode>>(new Set());

  useEffect(() => {
    isMutedRef.current = isMuted;
  }, [isMuted]);

  const cleanup = useCallback(() => {
    if (wsRef.current) {
      wsRef.current.close();
      wsRef.current = null;
    }
    if (mediaStreamRef.current) {
      mediaStreamRef.current.getTracks().forEach((track) => track.stop());
      mediaStreamRef.current = null;
    }
    if (inputAudioContextRef.current) {
      inputAudioContextRef.current.close().catch(() => {});
      inputAudioContextRef.current = null;
    }
    if (audioContextRef.current) {
      audioContextRef.current.close().catch(() => {});
      audioContextRef.current = null;
    }
    sourcesRef.current.forEach((s) => {
      try {
        s.stop();
      } catch {
        // ignore stop errors
      }
    });
    sourcesRef.current.clear();
    nextStartTimeRef.current = 0;
    setIsActive(false);
    setStatus('idle');
  }, []);

  useEffect(() => {
    return () => {
      cleanup();
    };
  }, [cleanup]);

  const startSession = async () => {
    setStatus('connecting');
    setErrorMsg(null);

    const protocol = window.location.protocol === 'https:' ? 'wss:' : 'ws:';
    const ws = new WebSocket(`${protocol}//${window.location.host}/api/live`);
    wsRef.current = ws;

    const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    const inputAudioContext = new AudioCtx({ sampleRate: 16000 });
    const outputAudioContext = new AudioCtx({ sampleRate: 24000 });
    inputAudioContextRef.current = inputAudioContext;
    audioContextRef.current = outputAudioContext;

    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      mediaStreamRef.current = stream;

      ws.onopen = () => {
        ws.send(
          JSON.stringify({
            setup: {
              systemInstruction:
                'Aap ek premium enterprise AI sahayak hain. Aapka lehja peshewaran, prabhavi aur madadgaar hai.',
            },
          })
        );

        setIsActive(true);
        setStatus('listening');
        const source = inputAudioContext.createMediaStreamSource(stream);
        const scriptProcessor = inputAudioContext.createScriptProcessor(4096, 1, 1);

        scriptProcessor.onaudioprocess = (e) => {
          if (isMutedRef.current) return;
          const inputData = e.inputBuffer.getChannelData(0);
          const pcmBase64 = pcmToBase64(inputData);
          if (ws.readyState === WebSocket.OPEN) {
            ws.send(JSON.stringify({ audio: pcmBase64 }));
          }
        };

        source.connect(scriptProcessor);
        scriptProcessor.connect(inputAudioContext.destination);
      };

      ws.onmessage = async (event) => {
        const message = JSON.parse(event.data);
        if (message.error) {
          setErrorMsg(message.error);
          cleanup();
          return;
        }

        const audioData = message.audio;
        if (audioData) {
          setStatus('speaking');
          const audioBuffer = await decodeAudioData(decode(audioData), outputAudioContext, 24000, 1);
          const source = outputAudioContext.createBufferSource();
          source.buffer = audioBuffer;
          source.connect(outputAudioContext.destination);

          const startTime = Math.max(nextStartTimeRef.current, outputAudioContext.currentTime);
          source.start(startTime);
          nextStartTimeRef.current = startTime + audioBuffer.duration;

          source.onended = () => {
            sourcesRef.current.delete(source);
            if (sourcesRef.current.size === 0) setStatus('listening');
          };
          sourcesRef.current.add(source);
        }

        if (message.interrupted) {
          sourcesRef.current.forEach((s) => {
            try {
              s.stop();
            } catch {
              // ignore
            }
          });
          sourcesRef.current.clear();
          nextStartTimeRef.current = 0;
        }
      };

      ws.onerror = (e) => {
        console.error('Live API Error:', e);
        setErrorMsg('Live voice connection failed. Please check your configuration.');
        cleanup();
      };

      ws.onclose = () => cleanup();
    } catch (err) {
      console.error('Failed to start live session:', err);
      setErrorMsg('Microphone access is required for Live Varta.');
      cleanup();
    }
  };

  const pcmToBase64 = (data: Float32Array): string => {
    const int16 = new Int16Array(data.length);
    for (let i = 0; i < data.length; i++) int16[i] = data[i] * 32768;
    return encode(new Uint8Array(int16.buffer));
  };

  return (
    <div className="flex-grow flex flex-col items-center justify-center p-8 bg-white overflow-y-auto custom-scrollbar">
      <div className="max-w-2xl w-full text-center">
        <header className="mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-slate-100 rounded-full mb-6">
            <div className={`w-2 h-2 rounded-full ${isActive ? 'bg-green-500 animate-pulse' : 'bg-slate-400'}`}></div>
            <span className="text-[10px] font-black uppercase tracking-widest text-muted">{status}</span>
          </div>
          <h1 className="text-6xl font-black tracking-tight text-primary mb-4 bharat-3d-text">Live Varta</h1>
          <p className="text-muted text-lg max-w-lg mx-auto leading-relaxed">
            Multimodal voice synthesis for high-performance enterprise decision making.
          </p>
        </header>

        {errorMsg && (
          <div className="mb-8 p-4 rounded-2xl bg-rose-50 border border-rose-200 text-rose-700 text-sm font-medium">
            {errorMsg}
          </div>
        )}

        <div className="relative mb-16">
          <div
            className={`w-80 h-80 mx-auto rounded-[4rem] bg-slate-50 border border-slate-100 flex items-center justify-center transition-all duration-700 ${
              status === 'speaking' ? 'scale-105 shadow-2xl' : 'scale-100 shadow-xl'
            }`}
          >
            {status === 'idle' ? (
              <div className="w-64 h-64 rounded-[3.5rem] bg-white shadow-inner flex items-center justify-center">
                <MicIcon className="w-24 h-24 text-slate-200" />
              </div>
            ) : (
              <div className="relative w-full h-full flex items-center justify-center">
                <div className="flex items-center gap-1">
                  {[1, 2, 3, 4, 5].map((i) => (
                    <div
                      key={i}
                      className={`w-1 bg-accent rounded-full transition-all duration-300 ${
                        status === 'speaking' ? 'animate-bounce h-16' : 'h-4 opacity-30'
                      }`}
                      style={{ animationDelay: `${i * 0.1}s` }}
                    ></div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>

        <div className="flex items-center justify-center gap-4">
          {!isActive ? (
            <button onClick={startSession} className="btn-premium px-12 py-5 rounded-2xl text-xl shadow-2xl">
              <MicIcon className="w-6 h-6" /> Start Session
            </button>
          ) : (
            <div className="flex items-center gap-4 bg-slate-50 p-3 rounded-3xl border border-slate-100 shadow-xl">
              <button
                onClick={() => setIsMuted(!isMuted)}
                className={`p-5 rounded-2xl transition-all ${
                  isMuted
                    ? 'bg-rose-500 text-white shadow-lg shadow-rose-200'
                    : 'bg-white text-muted border border-slate-200 hover:text-primary'
                }`}
              >
                {isMuted ? <MicOffIcon className="w-6 h-6" /> : <MicIcon className="w-6 h-6" />}
              </button>
              <button
                onClick={cleanup}
                className="p-5 rounded-2xl bg-slate-900 text-white shadow-xl hover:bg-black transition-all"
              >
                <PhoneOffIcon className="w-6 h-6" />
              </button>
            </div>
          )}
        </div>

        <div className="mt-20 grid grid-cols-2 gap-8 max-w-md mx-auto opacity-50">
          <div className="text-left">
            <h4 className="text-[10px] font-black uppercase tracking-widest mb-1">Latency</h4>
            <p className="text-xl font-bold text-primary">~120ms</p>
          </div>
          <div className="text-left border-l border-border-subtle pl-8">
            <h4 className="text-[10px] font-black uppercase tracking-widest mb-1">Engine</h4>
            <p className="text-xl font-bold text-primary">Gemini 4 Live</p>
          </div>
        </div>
      </div>
    </div>
  );
};
