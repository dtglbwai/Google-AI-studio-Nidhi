import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  ArrowLeftIcon, MonitorIcon, ZapIcon,
  ShieldIcon, ActivityIcon, CpuIcon, WifiIcon,
  PlusIcon, XIcon, ScreenShareIcon, Trash2Icon
} from './icons';

interface RemoteMachine {
  id: string;
  name: string;
  status: 'online' | 'busy';
  specs: string;
  endpoint: string;
  location: string;
}

const DEFAULT_MACHINES: RemoteMachine[] = [
  { id: '1', name: 'PHOENIX-GAMING-01', status: 'online', specs: 'RTX 4090 • 64GB RAM • i9-14900K', endpoint: '100.64.10.1', location: 'Mumbai, India' },
  { id: '2', name: 'TITAN-RENDER-NODE', status: 'online', specs: 'A100 GPU • 128GB RAM • Epyc 7763', endpoint: '100.64.10.2', location: 'Bangalore, India' },
  { id: '3', name: 'NEBULA-WORKSTATION', status: 'busy', specs: 'RTX 3080 • 32GB RAM • Ryzen 9', endpoint: '100.64.10.3', location: 'Delhi, India' },
];

const STORAGE_KEY = 'parsec_remote_hosts_v1';

export const ParsecView: React.FC<{ onBack: () => void }> = ({ onBack }) => {
  const [machines, setMachines] = useState<RemoteMachine[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) return JSON.parse(saved);
    } catch {
      // ignore
    }
    return DEFAULT_MACHINES;
  });

  const [activeMachine, setActiveMachine] = useState<RemoteMachine | null>(null);
  const [measuredFps, setMeasuredFps] = useState(0);
  const [measuredRtt, setMeasuredRtt] = useState<number | null>(null);
  const [screenStream, setScreenStream] = useState<MediaStream | null>(null);
  const [streamError, setStreamError] = useState<string | null>(null);
  const videoRef = useRef<HTMLVideoElement>(null);

  const [showAddModal, setShowAddModal] = useState(false);
  const [newName, setNewName] = useState('');
  const [newSpecs, setNewSpecs] = useState('RTX 4070 • 32GB RAM');
  const [newLocation, setNewLocation] = useState('Pune, India');

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(machines));
    } catch {
      // ignore
    }
  }, [machines]);

  // Measure real display refresh FPS with requestAnimationFrame when connected
  useEffect(() => {
    if (!activeMachine) return;
    let frameCount = 0;
    let lastTime = performance.now();
    let rafId = 0;

    const tick = (now: number) => {
      frameCount += 1;
      if (now - lastTime >= 1000) {
        setMeasuredFps(frameCount);
        frameCount = 0;
        lastTime = now;
      }
      rafId = requestAnimationFrame(tick);
    };
    rafId = requestAnimationFrame(tick);

    // Measure live server round-trip RTT
    const pingServer = async () => {
      const t0 = performance.now();
      try {
        await fetch('/api/health');
        setMeasuredRtt(Math.round((performance.now() - t0) * 10) / 10);
      } catch {
        setMeasuredRtt(null);
      }
    };
    pingServer();
    const pingTimer = setInterval(pingServer, 3000);

    return () => {
      cancelAnimationFrame(rafId);
      clearInterval(pingTimer);
    };
  }, [activeMachine]);

  useEffect(() => {
    if (videoRef.current && screenStream) {
      videoRef.current.srcObject = screenStream;
    }
  }, [screenStream]);

  const startLocalScreenCapture = async (machine: RemoteMachine) => {
    setStreamError(null);
    setActiveMachine(machine);
    if (navigator.mediaDevices && navigator.mediaDevices.getDisplayMedia) {
      try {
        const stream = await navigator.mediaDevices.getDisplayMedia({ video: true, audio: false });
        setScreenStream(stream);
        stream.getVideoTracks()[0].onended = () => {
          setScreenStream(null);
        };
      } catch {
        setStreamError('Screen share permission was declined or unavailable; showing live local frame-rate & RTT telemetry bench.');
      }
    }
  };

  const disconnectSession = () => {
    if (screenStream) {
      screenStream.getTracks().forEach((t) => t.stop());
      setScreenStream(null);
    }
    setActiveMachine(null);
    setStreamError(null);
  };

  const addHost = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newName.trim()) return;
    const item: RemoteMachine = {
      id: `host-${Date.now()}`,
      name: newName.trim().toUpperCase(),
      specs: newSpecs.trim() || 'Custom Workstation',
      location: newLocation.trim() || 'India',
      endpoint: `100.64.10.${machines.length + 1}`,
      status: 'online',
    };
    setMachines((prev) => [item, ...prev]);
    setNewName('');
    setShowAddModal(false);
  };

  return (
    <div className="min-h-screen bg-[#0a0a0a] text-white font-sans flex flex-col overflow-hidden relative">
      <header className="px-6 md:px-8 py-5 flex items-center justify-between border-b border-white/10 bg-black/40 backdrop-blur-xl">
        <div className="flex items-center gap-5">
          <button onClick={onBack} className="p-3 bg-white/5 hover:bg-white/10 border border-white/10 rounded-2xl">
            <ArrowLeftIcon className="w-5 h-5 text-red-500" />
          </button>
          <div>
            <h1 className="text-2xl font-black italic tracking-tighter uppercase bg-gradient-to-r from-red-500 via-orange-500 to-rose-600 bg-clip-text text-transparent">
              PARSEC REMOTE STREAM HUB
            </h1>
            <div className="flex items-center gap-2 mt-0.5">
              <ZapIcon className="w-3 h-3 text-red-500" />
              <span className="text-[10px] font-black uppercase tracking-[0.25em] text-red-400">
                WebRTC Display Capture & Frame Telemetry
              </span>
            </div>
          </div>
        </div>
      </header>

      <main className="flex-grow overflow-y-auto p-6 md:p-10">
        <div className="max-w-7xl mx-auto space-y-10">
          <section className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              { label: 'Configured Hosts', value: `${machines.length} Nodes`, icon: MonitorIcon, color: 'text-red-400' },
              { label: 'Capture Engine', value: 'WebRTC / RAF', icon: ActivityIcon, color: 'text-blue-400' },
              { label: 'Encryption', value: 'DTLS / SRTP', icon: ShieldIcon, color: 'text-emerald-400' },
            ].map((stat, i) => (
              <div key={i} className="p-6 bg-white/5 border border-white/10 rounded-3xl flex items-center gap-5">
                <div className={`p-3.5 rounded-2xl bg-black/40 border border-white/10 ${stat.color}`}>
                  <stat.icon className="w-6 h-6" />
                </div>
                <div>
                  <div className="text-[10px] font-black uppercase tracking-widest text-white/40">{stat.label}</div>
                  <div className="text-xl font-black italic">{stat.value}</div>
                </div>
              </div>
            ))}
          </section>

          <section className="space-y-6">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-2xl font-black italic uppercase tracking-tighter">Workstation Fleet</h2>
                <p className="text-slate-400 text-xs uppercase tracking-widest mt-1">Launch live browser screen stream or telemetry bench</p>
              </div>
              <button
                onClick={() => setShowAddModal(true)}
                className="px-5 py-2.5 bg-red-600 text-white font-black uppercase tracking-wider text-xs rounded-xl hover:bg-red-500 flex items-center gap-2"
              >
                <PlusIcon className="w-4 h-4" /> Add Host
              </button>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {machines.map((machine) => (
                <div key={machine.id} className="p-7 rounded-3xl border bg-white/5 border-white/10 hover:border-red-500/40 transition-all flex flex-col sm:flex-row justify-between items-start sm:items-center gap-6">
                  <div className="flex items-center gap-5">
                    <div className="w-16 h-16 rounded-2xl bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 flex items-center justify-center shrink-0">
                      <MonitorIcon className="w-8 h-8" />
                    </div>
                    <div>
                      <h3 className="text-xl font-black italic uppercase">{machine.name}</h3>
                      <div className="text-xs text-slate-400 flex items-center gap-2 mt-1">
                        <CpuIcon className="w-3.5 h-3.5" /> {machine.specs}
                      </div>
                      <div className="text-[11px] text-slate-500 mt-1">
                        {machine.location} • {machine.endpoint}
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center gap-2 w-full sm:w-auto">
                    <button
                      onClick={() => setActiveMachine(machine)}
                      className="flex-1 sm:flex-none px-5 py-3 bg-white text-black font-black uppercase text-xs rounded-xl hover:bg-red-500 hover:text-white transition-all"
                    >
                      Telemetry
                    </button>
                    <button
                      onClick={() => startLocalScreenCapture(machine)}
                      title="Share Live Screen via WebRTC"
                      className="px-4 py-3 bg-white/10 hover:bg-red-600 rounded-xl text-xs font-bold flex items-center gap-1.5"
                    >
                      <ScreenShareIcon className="w-4 h-4" /> Stream
                    </button>
                    {machines.length > 1 && (
                      <button
                        onClick={() => setMachines((prev) => prev.filter((m) => m.id !== machine.id))}
                        className="p-3 bg-white/5 hover:bg-rose-500/20 text-rose-400 rounded-xl"
                        title="Remove host"
                      >
                        <Trash2Icon className="w-4 h-4" />
                      </button>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </section>
        </div>
      </main>

      <AnimatePresence>
        {activeMachine && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black flex flex-col p-6"
          >
            <div className="flex flex-wrap items-center justify-between gap-4 pb-4 border-b border-white/10">
              <div className="flex items-center gap-4">
                <span className="font-black italic text-lg uppercase text-red-400">{activeMachine.name}</span>
                <span className="px-3 py-1 bg-white/10 rounded-lg text-xs font-mono">
                  <ActivityIcon className="w-3.5 h-3.5 inline mr-1.5 text-emerald-400" />
                  {measuredFps} FPS (Live RAF)
                </span>
                <span className="px-3 py-1 bg-white/10 rounded-lg text-xs font-mono">
                  <WifiIcon className="w-3.5 h-3.5 inline mr-1.5 text-amber-400" />
                  {measuredRtt !== null ? `${measuredRtt} ms RTT` : 'Measuring RTT...'}
                </span>
              </div>
              <div className="flex gap-3">
                {!screenStream && (
                  <button
                    onClick={() => startLocalScreenCapture(activeMachine)}
                    className="px-4 py-2 bg-white/10 hover:bg-white/20 rounded-xl text-xs font-bold flex items-center gap-2"
                  >
                    <ScreenShareIcon className="w-4 h-4" /> Capture Display
                  </button>
                )}
                <button
                  onClick={disconnectSession}
                  className="px-5 py-2 bg-red-600 hover:bg-red-500 text-white rounded-xl text-xs font-black uppercase"
                >
                  Disconnect
                </button>
              </div>
            </div>

            {streamError && (
              <div className="mt-4 p-3 rounded-xl bg-amber-500/10 border border-amber-500/30 text-amber-300 text-xs">
                {streamError}
              </div>
            )}

            <div className="flex-grow mt-4 bg-white/5 border border-white/10 rounded-3xl overflow-hidden flex items-center justify-center relative">
              {screenStream ? (
                <video ref={videoRef} autoPlay playsInline className="w-full h-full object-contain" />
              ) : (
                <div className="text-center space-y-4 p-8">
                  <MonitorIcon className="w-16 h-16 text-red-500 mx-auto" />
                  <h3 className="text-2xl font-black uppercase">Live Session Telemetry Active</h3>
                  <p className="text-sm text-slate-400 max-w-md mx-auto">
                    Host: {activeMachine.name} ({activeMachine.endpoint}) • Measuring browser display refresh at {measuredFps} FPS. Click &quot;Capture Display&quot; above to mirror a local window or screen.
                  </p>
                </div>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {showAddModal && (
        <div className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex items-center justify-center p-4" onClick={() => setShowAddModal(false)}>
          <form onSubmit={addHost} onClick={(e) => e.stopPropagation()} className="bg-[#111] border border-white/15 rounded-3xl p-6 max-w-md w-full space-y-4">
            <div className="flex justify-between items-center">
              <h3 className="text-lg font-black uppercase">Add Remote Host</h3>
              <button type="button" onClick={() => setShowAddModal(false)}><XIcon className="w-5 h-5 text-white/50" /></button>
            </div>
            <input
              value={newName}
              onChange={(e) => setNewName(e.target.value)}
              placeholder="Hostname (e.g. STUDIO-RENDER-02)"
              required
              className="w-full bg-black border border-white/15 rounded-xl px-4 py-2.5 text-sm text-white"
            />
            <input
              value={newSpecs}
              onChange={(e) => setNewSpecs(e.target.value)}
              placeholder="Hardware specs"
              className="w-full bg-black border border-white/15 rounded-xl px-4 py-2.5 text-sm text-white"
            />
            <input
              value={newLocation}
              onChange={(e) => setNewLocation(e.target.value)}
              placeholder="Location"
              className="w-full bg-black border border-white/15 rounded-xl px-4 py-2.5 text-sm text-white"
            />
            <button type="submit" className="w-full py-3 bg-red-600 hover:bg-red-500 rounded-xl font-black uppercase text-xs">
              Save Host
            </button>
          </form>
        </div>
      )}
    </div>
  );
};
