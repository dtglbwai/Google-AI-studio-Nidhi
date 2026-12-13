
import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  ArrowLeftIcon, MonitorIcon, ZapIcon, 
  ShieldIcon, UsersIcon, SettingsIcon,
  PlayIcon, GlobeIcon, ScreenShareIcon, 
  ChevronRightIcon, ActivityIcon,
  CpuIcon, WifiIcon
} from './icons';

const PowerIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
  <svg {...props} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M18.36 6.64a9 9 0 1 1-12.73 0" />
    <line x1="12" y1="2" x2="12" y2="12" />
  </svg>
);

interface RemoteMachine {
  id: string;
  name: string;
  status: 'online' | 'offline' | 'busy';
  specs: string;
  latency: string;
  location: string;
}

const remoteMachines: RemoteMachine[] = [
  {
    id: '1',
    name: "PHOENIX-GAMING-01",
    status: 'online',
    specs: "RTX 4090 • 64GB RAM • i9-14900K",
    latency: "5ms",
    location: "Mumbai, India"
  },
  {
    id: '2',
    name: "TITAN-RENDER-NODE",
    status: 'online',
    specs: "A100 GPU • 128GB RAM • Epyc 7763",
    latency: "12ms",
    location: "Bangalore, India"
  },
  {
    id: '3',
    name: "NEBULA-WORKSTATION",
    status: 'busy',
    specs: "RTX 3080 • 32GB RAM • Ryzen 9",
    latency: "8ms",
    location: "Delhi, India"
  },
  {
    id: '4',
    name: "CORE-DEV-SERVER",
    status: 'offline',
    specs: "Tesla T4 • 16GB RAM • Xeon Gold",
    latency: "N/A",
    location: "Singapore"
  }
];

export const ParsecView: React.FC<{ onBack: () => void }> = ({ onBack }) => {
  const [activeSession, setActiveSession] = useState<string | null>(null);
  const [fps, setFps] = useState(60);

  useEffect(() => {
    if (activeSession) {
      const interval = setInterval(() => {
        setFps(Math.floor(Math.random() * (62 - 58 + 1) + 58));
      }, 1000);
      return () => clearInterval(interval);
    }
  }, [activeSession]);

  return (
    <div className="min-h-screen bg-[#0a0a0a] text-white font-sans flex flex-col h-screen overflow-hidden relative selection:bg-red-500/30">
      {/* Parsec Gradient Background */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className="absolute top-[-10%] left-[-5%] w-[40%] h-[40%] bg-red-600/10 blur-[150px] rounded-full animate-pulse" />
        <div className="absolute bottom-[-10%] right-[-5%] w-[40%] h-[40%] bg-blue-600/10 blur-[150px] rounded-full animate-pulse" style={{ animationDelay: '2s' }} />
      </div>

      {/* Header */}
      <header className="px-8 py-5 flex items-center justify-between border-b border-white/5 bg-black/40 backdrop-blur-2xl sticky top-0 z-50">
        <div className="flex items-center gap-6">
          <button 
            onClick={onBack}
            className="p-3 bg-white/5 hover:bg-white/10 border border-white/10 rounded-2xl transition-all hover:scale-105 active:scale-95 group"
          >
            <ArrowLeftIcon className="w-5 h-5 text-red-500 group-hover:-translate-x-1 transition-transform" />
          </button>
          <div className="flex flex-col">
            <h1 className="text-2xl font-black italic tracking-tighter uppercase leading-none bg-gradient-to-r from-red-500 via-orange-500 to-rose-600 bg-clip-text text-transparent">
              PARSEC REMOTE HUB
            </h1>
            <div className="flex items-center gap-2 mt-1">
               <ZapIcon className="w-3 h-3 text-red-500" />
               <span className="text-[10px] font-black uppercase tracking-[0.3em] text-red-500/80">ULTRA-LOW LATENCY STREAMING</span>
            </div>
          </div>
        </div>

        <div className="flex items-center gap-6">
           <div className="hidden md:flex items-center gap-6 pr-6 border-r border-white/10">
              <div className="text-right">
                 <div className="text-[10px] font-black text-white/40 uppercase tracking-widest">Account Status</div>
                 <div className="text-xs font-bold text-emerald-400">Enterprise Active</div>
              </div>
              <div className="w-10 h-10 rounded-full bg-gradient-to-br from-red-600 to-orange-600 p-[2px]">
                 <div className="w-full h-full rounded-full bg-black flex items-center justify-center overflow-hidden">
                    <img src="https://api.dicebear.com/7.x/avataaars/svg?seed=Parsec" alt="Avatar" referrerPolicy="no-referrer" />
                 </div>
              </div>
           </div>
           <SettingsIcon className="w-5 h-5 text-white/40 hover:text-white transition-colors cursor-pointer" />
        </div>
      </header>

      <main className="flex-grow overflow-hidden flex flex-col relative z-10">
        <div className="flex-grow overflow-y-auto p-10 lg:p-16 custom-scrollbar">
          <div className="max-w-7xl mx-auto space-y-12">
            
            {/* Top Stats */}
            <section className="grid grid-cols-1 md:grid-cols-3 gap-6">
               {[
                 { label: 'Avg Latency', value: '7.2ms', icon: ActivityIcon, color: 'text-red-400' },
                 { label: 'Throughput', value: '450 Mbps', icon: WifiIcon, color: 'text-blue-400' },
                 { label: 'Active Users', value: '1.2M', icon: UsersIcon, color: 'text-orange-400' },
               ].map((stat, i) => (
                 <div key={i} className="p-8 bg-white/5 border border-white/10 rounded-[2.5rem] flex items-center gap-6 group hover:bg-white/[0.08] transition-all">
                    <div className={`p-4 rounded-2xl bg-black/40 border border-white/10 ${stat.color}`}>
                       <stat.icon className="w-6 h-6" />
                    </div>
                    <div>
                       <div className="text-[10px] font-black uppercase tracking-widest text-white/30">{stat.label}</div>
                       <div className="text-2xl font-black italic tracking-tight">{stat.value}</div>
                    </div>
                 </div>
               ))}
            </section>

            {/* Machines Management */}
            <section className="space-y-8">
               <div className="flex items-end justify-between px-2">
                  <div className="space-y-2">
                     <h2 className="text-3xl font-black italic uppercase tracking-tighter">Your Machines</h2>
                     <p className="text-slate-500 font-bold uppercase text-[10px] tracking-[0.3em]">Access your high-performance nodes</p>
                  </div>
                  <button className="px-6 py-3 bg-red-600 text-white font-black uppercase tracking-widest text-[10px] rounded-xl hover:bg-red-500 transition-colors flex items-center gap-3">
                     ADD MACHINE <ChevronRightIcon className="w-4 h-4" />
                  </button>
               </div>

               <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                  {remoteMachines.map((machine) => (
                    <motion.div
                      key={machine.id}
                      whileHover={{ scale: 1.01 }}
                      className={`p-10 rounded-[3rem] border transition-all relative overflow-hidden group ${
                        machine.status === 'online' ? 'bg-white/5 border-white/10 hover:border-red-500/30' :
                        machine.status === 'busy' ? 'bg-orange-500/5 border-orange-500/20' : 'bg-black/40 border-white/5 opacity-60'
                      }`}
                    >
                       {/* Animated Glow on Hover */}
                       <div className="absolute inset-0 bg-gradient-to-br from-red-600/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />

                       <div className="relative z-10 flex flex-col md:flex-row justify-between items-start md:items-center gap-8">
                          <div className="flex items-center gap-6">
                             <div className={`w-20 h-20 rounded-[2rem] flex items-center justify-center p-5 border ${
                               machine.status === 'online' ? 'bg-emerald-500/10 border-emerald-500/20 text-emerald-500' :
                               machine.status === 'busy' ? 'bg-orange-500/10 border-orange-500/20 text-orange-500' : 'bg-white/5 border-white/10 text-white/20'
                             }`}>
                                <MonitorIcon className="w-full h-full" />
                             </div>
                             <div className="space-y-1">
                                <h3 className="text-2xl font-black italic tracking-tighter uppercase">{machine.name}</h3>
                                <div className="flex items-center gap-3 text-xs font-bold italic text-slate-500">
                                   <CpuIcon className="w-3 h-3" />
                                   {machine.specs}
                                </div>
                                <div className="flex items-center gap-4 mt-2">
                                   <div className="flex items-center gap-2">
                                      <div className={`w-2 h-2 rounded-full ${
                                        machine.status === 'online' ? 'bg-emerald-500 shadow-[0_0_8px_rgba(16,185,129,0.5)]' :
                                        machine.status === 'busy' ? 'bg-orange-500' : 'bg-slate-600'
                                      }`} />
                                      <span className="text-[10px] font-black uppercase tracking-widest">{machine.status}</span>
                                   </div>
                                   <div className="flex items-center gap-2 text-white/30">
                                      <GlobeIcon className="w-3 h-3" />
                                      <span className="text-[10px] font-black uppercase tracking-widest">{machine.location}</span>
                                   </div>
                                </div>
                             </div>
                          </div>

                          <div className="flex items-center gap-4 w-full md:w-auto">
                             {machine.status !== 'offline' && (
                               <button 
                                 onClick={() => setActiveSession(machine.id)}
                                 className="flex-grow md:flex-none px-8 py-4 bg-white text-black font-black uppercase tracking-widest text-[10px] rounded-2xl hover:bg-red-500 hover:text-white transition-all shadow-xl"
                               >
                                  CONNECT
                               </button>
                             )}
                             <button className="p-4 bg-white/5 border border-white/10 rounded-2xl hover:bg-white/10 transition-colors">
                                <ScreenShareIcon className="w-4 h-4 text-white/40" />
                             </button>
                          </div>
                       </div>
                    </motion.div>
                  ))}
               </div>
            </section>

          </div>
        </div>
      </main>

      {/* Session Active Overlay */}
      <AnimatePresence>
        {activeSession && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] bg-black flex flex-col"
          >
            {/* Simulation UI */}
            <div className="absolute top-0 left-0 right-0 p-6 flex items-center justify-between pointer-events-none">
               <div className="flex items-center gap-6 pointer-events-auto">
                  <div className="px-4 py-2 bg-black/60 backdrop-blur-md border border-white/10 rounded-xl flex items-center gap-4">
                     <div className="flex items-center gap-2 border-r border-white/10 pr-4">
                        <ActivityIcon className="w-4 h-4 text-emerald-400" />
                        <span className="text-xs font-black italic">{fps} FPS</span>
                     </div>
                     <div className="flex items-center gap-2">
                        <ZapIcon className="w-4 h-4 text-amber-400" />
                        <span className="text-xs font-black italic">6.4ms Latency</span>
                     </div>
                  </div>
               </div>
               
               <div className="flex items-center gap-4 pointer-events-auto">
                  <button 
                    onClick={() => setActiveSession(null)}
                    className="p-4 bg-red-600/20 border border-red-500/50 rounded-2xl text-red-500 hover:bg-red-600 hover:text-white transition-all group"
                  >
                     <PowerIcon className="w-5 h-5 group-hover:scale-110 transition-transform" />
                  </button>
               </div>
            </div>

            <div className="flex-grow flex items-center justify-center p-20">
               <div className="w-full h-full bg-white/5 rounded-[4rem] border border-white/10 flex items-center justify-center relative overflow-hidden">
                  <div className="absolute inset-0 bg-[url('https://api.dicebear.com/7.x/identicon/svg?seed=screen')] opacity-5 blur-sm" />
                  <div className="flex flex-col items-center gap-10 relative z-10">
                     <motion.div
                       animate={{ 
                         scale: [1, 1.1, 1],
                         rotate: [0, 5, -5, 0]
                       }}
                       transition={{ duration: 10, repeat: Infinity }}
                       className="w-48 h-48 bg-red-500/10 rounded-full flex items-center justify-center border-4 border-dashed border-red-500/30"
                     >
                        <PlayIcon className="w-20 h-20 text-red-500 drop-shadow-[0_0_30px_rgba(239,68,68,0.5)]" />
                     </motion.div>
                     <div className="text-center space-y-4">
                        <h2 className="text-5xl font-black italic tracking-tighter uppercase">STREAMS CONNECTED</h2>
                        <p className="text-slate-500 font-bold uppercase text-xs tracking-[0.5em] animate-pulse">TRANSMITTING AT 4K ULTRA HD</p>
                     </div>
                  </div>
               </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Footer Info */}
      <footer className="px-10 py-5 bg-black border-t border-white/5 flex items-center justify-between shrink-0">
         <div className="flex items-center gap-12">
            <div className="flex items-center gap-3">
               <div className="w-2 h-2 rounded-full bg-red-500 shadow-[0_0_10px_rgba(239,68,68,0.8)] animate-pulse" />
               <span className="text-[10px] font-black uppercase tracking-widest text-red-500">Parsec Backend: Stable</span>
            </div>
            <div className="hidden lg:flex items-center gap-3">
               <ShieldIcon className="w-3 h-3 text-slate-600" />
               <span className="text-[10px] font-bold text-slate-600 uppercase tracking-widest italic">AES-256 P2P Encrypted Tunnel Active</span>
            </div>
         </div>
         <div className="flex items-center gap-8">
            <span className="text-[10px] font-black uppercase tracking-[0.4em] text-white/5 italic">PHOENIX PROTOCOL • BHARAT CLOUD REMOTE</span>
         </div>
      </footer>
    </div>
  );
};
