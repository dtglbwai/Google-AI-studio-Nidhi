
import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  ArrowLeftIcon, GlobeIcon, ShieldIcon, 
  WifiIcon, ActivityIcon, RefreshCwIcon,
  ZapIcon, DownloadIcon, ExternalLinkIcon,
  CpuIcon
} from './icons';

interface VPNServer {
  id: string;
  name: string;
  country: string;
  load: number;
  ping: number;
}

const servers: VPNServer[] = [
  { id: '1', name: 'India - Mumbai', country: 'IN', load: 45, ping: 12 },
  { id: '2', name: 'USA - Virginia', country: 'US', load: 78, ping: 240 },
  { id: '3', name: 'Germany - Frankfurt', country: 'DE', load: 32, ping: 160 },
  { id: '4', name: 'Singapore - Jurong', country: 'SG', load: 15, ping: 45 },
  { id: '5', name: 'UK - London', country: 'GB', load: 60, ping: 155 },
];

export const OpenVPNView: React.FC<{ onBack: () => void }> = ({ onBack }) => {
  const [isConnected, setIsConnected] = useState(false);
  const [isConnecting, setIsConnecting] = useState(false);
  const [selectedServer, setSelectedServer] = useState(servers[0]);
  const [trafficIn, setTrafficIn] = useState(0);
  const [trafficOut, setTrafficOut] = useState(0);

  useEffect(() => {
    let interval: any;
    if (isConnected) {
      interval = setInterval(() => {
        setTrafficIn(prev => prev + Math.random() * 50);
        setTrafficOut(prev => prev + Math.random() * 20);
      }, 1000);
    }
    return () => clearInterval(interval);
  }, [isConnected]);

  const handleToggle = () => {
    if (isConnected) {
      setIsConnected(false);
      setTrafficIn(0);
      setTrafficOut(0);
    } else {
      setIsConnecting(true);
      setTimeout(() => {
        setIsConnecting(false);
        setIsConnected(true);
      }, 2000);
    }
  };

  return (
    <div className="min-h-screen bg-[#020205] text-white pt-24 pb-12 px-6 relative overflow-hidden font-sans">
      {/* Background World Map Overlay */}
      <div className="fixed inset-0 pointer-events-none -z-10 opacity-10 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')]"></div>
      <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-blue-600/5 blur-[150px] rounded-full translate-x-1/2 -translate-y-1/2"></div>
      <div className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-indigo-600/5 blur-[150px] rounded-full -translate-x-1/2 translate-y-1/2"></div>

      <div className="max-w-7xl mx-auto relative z-10">
        {/* Header */}
        <header className="flex flex-col md:flex-row items-center justify-between mb-16 gap-8">
          <div className="flex items-center gap-6">
            <button 
              onClick={onBack}
              className="p-4 bg-white/5 rounded-2xl hover:bg-blue-500/10 transition-all border border-white/10 group backdrop-blur-3xl"
            >
              <ArrowLeftIcon className="w-6 h-6 group-hover:-translate-x-1 transition-transform" />
            </button>
            <div>
              <div className="flex items-center gap-4">
                 <h1 className="text-4xl font-black italic tracking-tighter uppercase text-white flex items-center gap-3">
                   OPENVPN
                   <ShieldIcon className="w-8 h-8 text-blue-500" />
                 </h1>
                 <div className="px-3 py-1 bg-blue-500/20 rounded-full border border-blue-500/30 text-[10px] font-black uppercase text-blue-400 tracking-widest leading-none">Security Lab</div>
              </div>
              <span className="text-[11px] font-medium text-slate-500 uppercase tracking-[0.4em] mt-2 block">Enterprise-Grade AES-256 Tunneling Hub</span>
            </div>
          </div>

          <div className="flex items-center gap-6">
             <div className="flex flex-col items-end">
                <div className="text-[9px] font-black text-blue-400 uppercase tracking-[0.3em] flex items-center gap-2">
                   <ActivityIcon className="w-3 h-3 animate-pulse" />
                   Tunnel Status: {isConnected ? 'Secure' : 'Idle'}
                </div>
                <div className="text-[10px] font-bold text-slate-600 mt-1 uppercase">IP: {isConnected ? '10.8.0.12' : 'Disabled'}</div>
             </div>
             <div className="p-3 bg-white/5 rounded-2xl border border-white/10">
                <RefreshCwIcon className={`w-5 h-5 text-slate-400 ${isConnecting ? 'animate-spin' : ''}`} />
             </div>
          </div>
        </header>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
           {/* Connection Controller */}
           <div className="lg:col-span-8 space-y-8">
              <div className="bg-[#050508] border border-white/10 rounded-[3rem] p-12 relative overflow-hidden backdrop-blur-3xl flex flex-col items-center">
                 <div className="absolute inset-0 bg-gradient-to-b from-blue-500/5 to-transparent pointer-events-none"></div>
                 
                 <div className="relative mb-12">
                    <div className={`absolute inset-0 blur-3xl opacity-20 transition-all rounded-full ${isConnected ? 'bg-blue-500 scale-150' : 'bg-slate-500'}`}></div>
                    <button 
                      onClick={handleToggle}
                      disabled={isConnecting}
                      className={`relative w-48 h-48 rounded-full border-8 flex flex-col items-center justify-center transition-all duration-500 group overflow-hidden ${
                        isConnected 
                        ? 'border-blue-500 bg-blue-500/10 shadow-[0_0_80px_rgba(59,130,246,0.3)]' 
                        : 'border-white/10 bg-white/5'
                      }`}
                    >
                       {isConnecting ? (
                         <div className="flex flex-col items-center gap-4">
                            <ActivityIcon className="w-12 h-12 text-blue-400 animate-pulse" />
                            <span className="text-[10px] font-black uppercase text-blue-400 animate-pulse tracking-widest">Encrypting</span>
                         </div>
                       ) : (
                         <>
                            <ZapIcon className={`w-12 h-12 mb-4 transition-all duration-500 ${isConnected ? 'text-white scale-110' : 'text-slate-700'}`} />
                            <span className={`text-xs font-black uppercase tracking-widest ${isConnected ? 'text-white' : 'text-slate-500'}`}>
                               {isConnected ? 'Disconnect' : 'Connect'}
                            </span>
                         </>
                       )}
                       {isConnected && (
                         <motion.div 
                           initial={{ opacity: 0 }}
                           animate={{ opacity: [0, 1, 0] }}
                           transition={{ duration: 2, repeat: Infinity }}
                           className="absolute inset-0 bg-white/5"
                         />
                       )}
                    </button>
                 </div>

                 <div className="text-center">
                    <div className="text-[10px] font-black text-slate-500 uppercase tracking-[0.5em] mb-4">Current Connection Gateway</div>
                    <div className="text-3xl font-black italic tracking-tighter uppercase flex items-center gap-4 justify-center">
                       {selectedServer.name} 
                       <GlobeIcon className="w-6 h-6 text-blue-500" />
                    </div>
                 </div>

                 <div className="mt-12 grid grid-cols-2 gap-12 w-full max-w-lg">
                    <div className="flex flex-col items-center p-6 bg-white/5 rounded-3xl border border-white/5">
                       <DownloadIcon className="w-6 h-6 text-blue-400 mb-3" />
                       <div className="text-[9px] font-black text-slate-500 uppercase tracking-widest mb-1">Incoming</div>
                       <div className="text-xl font-black italic tracking-tighter tabular-nums">{trafficIn.toFixed(1)} KB/s</div>
                    </div>
                    <div className="flex flex-col items-center p-6 bg-white/5 rounded-3xl border border-white/5">
                       <ExternalLinkIcon className="w-6 h-6 text-indigo-400 mb-3 translate-y-px" />
                       <div className="text-[9px] font-black text-slate-500 uppercase tracking-widest mb-1">Outgoing</div>
                       <div className="text-xl font-black italic tracking-tighter tabular-nums">{trafficOut.toFixed(1)} KB/s</div>
                    </div>
                 </div>
              </div>

              {/* Advanced Network Info */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                 {[
                   { label: 'Encryption', value: 'AES-256-GCM', icon: ShieldIcon },
                   { label: 'Protocol', value: 'UDP / 1194', icon: WifiIcon },
                   { label: 'Latency', value: isConnected ? `${selectedServer.ping}ms` : '---', icon: ZapIcon }
                 ].map((item, i) => (
                   <div key={i} className="p-8 bg-white/2 border border-white/5 rounded-[2rem] flex flex-col gap-3 group hover:border-blue-500/20 transition-all">
                      <item.icon className="w-5 h-5 text-slate-600 group-hover:text-blue-500 transition-colors" />
                      <div>
                         <div className="text-[9px] font-black text-slate-500 uppercase tracking-widest leading-none mb-1">{item.label}</div>
                         <div className="text-sm font-black italic text-white uppercase">{item.value}</div>
                      </div>
                   </div>
                 ))}
              </div>
           </div>

           {/* Server Selection Sidebar */}
           <div className="lg:col-span-4 space-y-8">
              <div className="bg-white/5 border border-white/10 rounded-[3rem] p-10 backdrop-blur-xl">
                 <h3 className="text-[10px] font-black text-slate-500 uppercase tracking-widest mb-8">Node Selection</h3>
                 <div className="space-y-4">
                    {servers.map((server) => (
                      <button 
                        key={server.id}
                        onClick={() => setSelectedServer(server)}
                        className={`w-full p-6 rounded-3xl border text-left transition-all group flex items-center justify-between ${
                          selectedServer.id === server.id 
                          ? 'bg-blue-600 border-blue-500 shadow-xl shadow-blue-900/20' 
                          : 'bg-white/5 border-white/5 hover:border-white/20'
                        }`}
                      >
                         <div>
                            <div className={`text-xs font-black uppercase mb-1 transition-all ${selectedServer.id === server.id ? 'text-white' : 'text-slate-400 group-hover:text-white'}`}>
                               {server.name}
                            </div>
                            <div className="flex gap-4">
                               <div className="text-[9px] font-bold text-slate-500 uppercase tracking-tight">Load: {server.load}%</div>
                               <div className="text-[9px] font-bold text-slate-500 uppercase tracking-tight">Ping: {server.ping}ms</div>
                            </div>
                         </div>
                         <CpuIcon className={`w-5 h-5 transition-transform group-hover:scale-110 ${selectedServer.id === server.id ? 'text-white' : 'text-slate-700'}`} />
                      </button>
                    ))}
                 </div>
              </div>

              <div className="p-10 bg-gradient-to-br from-blue-900/40 to-indigo-900/40 border border-blue-500/20 rounded-[3rem] relative overflow-hidden group">
                 <div className="absolute top-0 right-0 w-32 h-32 bg-white/5 rotate-45 translate-x-12 -translate-y-12 transition-transform group-hover:scale-110"></div>
                 <WifiIcon className="w-8 h-8 text-blue-400 mb-6" />
                 <h4 className="text-xl font-black italic text-white mb-2 leading-none uppercase tracking-tighter">Kill Switch</h4>
                 <p className="text-[10px] text-slate-400 font-medium leading-relaxed italic mb-8">Force network traffic through the encrypted tunnel. Protects your real IP in case of disconnects.</p>
                 <div className="flex items-center gap-4">
                    <div className="w-full h-12 bg-black/40 rounded-2xl flex items-center px-4">
                       <div className="w-full h-1.5 bg-blue-500 rounded-full"></div>
                    </div>
                    <div className="w-12 h-12 bg-blue-500 rounded-2xl flex items-center justify-center shadow-lg shadow-blue-500/20 cursor-pointer">
                       <ShieldIcon className="w-5 h-5" />
                    </div>
                 </div>
              </div>
           </div>
        </div>

        {/* Footer Monitor */}
        <footer className="mt-24 pt-12 border-t border-white/5 flex flex-col md:flex-row items-center justify-between gap-8 opacity-40 hover:opacity-100 transition-opacity duration-500">
           <div className="flex items-center gap-6">
              <div className="flex items-center gap-2">
                 <div className={`w-2 h-2 rounded-full animate-pulse ${isConnected ? 'bg-blue-500' : 'bg-slate-700'}`}></div>
                 <span className="text-[10px] font-black uppercase tracking-[0.5em]">Mesh Integrity: Optimal</span>
              </div>
              <div className="h-4 w-px bg-white/10"></div>
              <span className="text-[10px] font-black uppercase tracking-[0.5em]">Session Data: {((trafficIn + trafficOut) / 1024).toFixed(2)} MB</span>
           </div>
           
           <div className="flex gap-12">
              <div className="flex items-center gap-3 group cursor-pointer">
                 <ShieldIcon className="w-4 h-4 text-slate-500 group-hover:text-blue-400 transition-colors" />
                 <span className="text-[10px] font-black uppercase tracking-widest text-slate-600 group-hover:text-blue-400 transition-colors">Audit Logs</span>
              </div>
              <div className="flex items-center gap-3 group cursor-pointer">
                 <GlobeIcon className="w-4 h-4 text-slate-500 group-hover:text-blue-400 transition-colors" />
                 <span className="text-[10px] font-black uppercase tracking-widest text-slate-600 group-hover:text-blue-400 transition-colors">Global Net</span>
              </div>
           </div>
        </footer>
      </div>
    </div>
  );
};
