
import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  ArrowLeftIcon, TerminalIcon, ServerIcon, 
  CpuIcon, NetworkIcon, ActivityIcon,
  SearchIcon, BoxIcon, ExternalLinkIcon,
  PlayIcon, DownloadIcon, CheckCircleIcon,
  ShieldIcon, ZapIcon
} from './icons';

interface CommandOutput {
  type: 'cmd' | 'resp' | 'error' | 'success';
  text: string;
}

export const WebVMView: React.FC<{ onBack: () => void }> = ({ onBack }) => {
  const [terminalHistory, setTerminalHistory] = useState<CommandOutput[]>([
    { type: 'resp', text: 'BharatCloud Cloud-Kernel v5.0.4-LTS (X86_64)' },
    { type: 'resp', text: 'Initializing virtual environment... OK' },
    { type: 'resp', text: 'Tailscale bridge active: 100.64.0.5' },
    { type: 'resp', text: 'Type "help" for a list of available commands.' }
  ]);
  const [currentInput, setCurrentInput] = useState('');
  const [uptime, setUptime] = useState('00:00:00');
  const [cpuUsage, setCpuUsage] = useState(12);
  const [memUsage, setMemUsage] = useState(450); // MB
  const terminalRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const timer = setInterval(() => {
      const now = new Date();
      setUptime(now.toLocaleTimeString('en-GB', { hour12: false }));
      setCpuUsage(prev => Math.max(5, Math.min(95, prev + (Math.random() * 10 - 5))));
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    if (terminalRef.current) {
      terminalRef.current.scrollTop = terminalRef.current.scrollHeight;
    }
  }, [terminalHistory]);

  const handleCommand = (e: React.FormEvent) => {
    e.preventDefault();
    if (!currentInput.trim()) return;

    const cmd = currentInput.toLowerCase().trim();
    const newHistory: CommandOutput[] = [...terminalHistory, { type: 'cmd', text: `root@bharatcloud:~$ ${currentInput}` }];

    switch (cmd) {
      case 'help':
        newHistory.push({ type: 'resp', text: 'Available commands: ls, whoami, uname, clear, ifconfig, top, exit, version' });
        break;
      case 'ls':
        newHistory.push({ type: 'resp', text: 'bin  dev  etc  home  lib  mnt  opt  proc  root  run  sbin  tmp  usr  var' });
        break;
      case 'whoami':
        newHistory.push({ type: 'resp', text: 'root' });
        break;
      case 'uname':
        newHistory.push({ type: 'resp', text: 'Linux bharatcloud 5.0.4-LTS #1 x86_64 GNU/Linux' });
        break;
      case 'clear':
        setTerminalHistory([]);
        setCurrentInput('');
        return;
      case 'ifconfig':
        newHistory.push({ type: 'resp', text: 'eth0: flags=4163<UP,BROADCAST,RUNNING,MULTICAST>  mtu 1500' });
        newHistory.push({ type: 'resp', text: '      inet 10.0.2.15  netmask 255.255.255.0  broadcast 10.0.2.255' });
        newHistory.push({ type: 'resp', text: 'tailscale0: inet 100.64.0.5  netmask 255.255.255.255' });
        break;
      case 'top':
        newHistory.push({ type: 'resp', text: 'Tasks: 42 total, 1 running, 41 sleeping, 0 stopped' });
        newHistory.push({ type: 'resp', text: `CPU: ${cpuUsage.toFixed(1)}% user, 0.4% sys, 0.0% nic, 82.2% idle` });
        break;
      case 'version':
        newHistory.push({ type: 'resp', text: 'BharatCloud WebVM Engine v1.2.0-stable' });
        break;
      default:
        newHistory.push({ type: 'error', text: `-bash: ${cmd}: command not found` });
    }

    setTerminalHistory(newHistory);
    setCurrentInput('');
  };

  return (
    <div className="min-h-screen bg-[#050508] text-white pt-24 pb-12 px-6 relative overflow-hidden font-sans">
      {/* Background Cyber Glow */}
      <div className="fixed inset-0 pointer-events-none -z-10">
        <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-emerald-500/5 blur-[150px] rounded-full translate-x-1/2 -translate-y-1/2"></div>
        <div className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-blue-500/5 blur-[150px] rounded-full -translate-x-1/2 translate-y-1/2"></div>
      </div>

      <div className="max-w-7xl mx-auto relative z-10">
        {/* Header */}
        <header className="flex flex-col md:flex-row items-center justify-between mb-12 gap-8">
          <div className="flex items-center gap-6 text-center md:text-left">
            <button 
              onClick={onBack}
              className="p-4 bg-white/5 rounded-2xl hover:bg-white/10 transition-all border border-white/10 group backdrop-blur-3xl"
            >
              <ArrowLeftIcon className="w-6 h-6 group-hover:-translate-x-1 transition-transform" />
            </button>
            <div>
              <div className="flex items-center gap-4 justify-center md:justify-start">
                 <h1 className="text-4xl font-black italic tracking-tighter uppercase text-white flex items-center gap-3">
                   WEB VM
                   <TerminalIcon className="w-8 h-8 text-emerald-400" />
                 </h1>
                 <div className="px-3 py-1 bg-emerald-400/20 rounded-full border border-emerald-400/30 text-[10px] font-black uppercase text-emerald-400 tracking-widest leading-none">X86_64</div>
              </div>
              <span className="text-[11px] font-medium text-slate-500 uppercase tracking-[0.5em] mt-2 block">Client-Side Virtualized Cloud Kernel</span>
            </div>
          </div>

          <div className="flex items-center gap-6 p-2 bg-white/5 border border-white/10 rounded-2xl backdrop-blur-xl">
             <div className="flex items-center gap-3 px-6 py-2 border-r border-white/10">
                <div className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></div>
                <div>
                   <div className="text-[9px] font-black text-slate-500 uppercase tracking-widest mb-0.5">Instance</div>
                   <div className="text-[10px] font-black uppercase text-white tracking-widest">LIVE_KERNEL_PROD</div>
                </div>
             </div>
             <div className="px-6 py-2 hidden sm:block">
                <div className="text-[9px] font-black text-slate-500 uppercase tracking-widest mb-0.5">Architecture</div>
                <span className="text-[10px] font-black uppercase text-white tracking-widest">JIT-WASM (WebVM)</span>
             </div>
          </div>
        </header>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
           {/* Terminal Section */}
           <div className="lg:col-span-8 flex flex-col">
              <div className="bg-[#0c0c0f] border border-white/10 rounded-[2.5rem] overflow-hidden shadow-2xl flex flex-col flex-grow">
                 {/* Terminal Header */}
                 <div className="p-6 bg-white/5 border-b border-white/10 flex items-center justify-between">
                    <div className="flex items-center gap-3">
                       <div className="flex gap-1.5 mr-4">
                          <div className="w-3 h-3 rounded-full bg-rose-500/30 border border-rose-500/50"></div>
                          <div className="w-3 h-3 rounded-full bg-amber-500/30 border border-amber-500/50"></div>
                          <div className="w-3 h-3 rounded-full bg-emerald-500/30 border border-emerald-500/50"></div>
                       </div>
                       <TerminalIcon className="w-4 h-4 text-emerald-400" />
                       <span className="text-[10px] font-black text-white italic uppercase tracking-widest">root@bharatcloud: ~</span>
                    </div>
                    <div className="flex items-center gap-4">
                       <span className="text-[9px] font-black text-slate-600 uppercase tracking-widest">WASM Thread: 01</span>
                       <BoxIcon className="w-4 h-4 text-slate-600" />
                    </div>
                 </div>

                 {/* Console Output */}
                 <div 
                   ref={terminalRef}
                   className="flex-grow p-10 font-mono text-sm leading-relaxed overflow-y-auto no-scrollbar min-h-[400px] max-h-[600px]"
                 >
                    {terminalHistory.map((line, i) => (
                      <div key={i} className={`mb-2 ${
                        line.type === 'cmd' ? 'text-white' :
                        line.type === 'error' ? 'text-rose-400' :
                        line.type === 'success' ? 'text-emerald-400' :
                        'text-emerald-400/80'
                      }`}>
                         {line.text}
                      </div>
                    ))}
                    <form onSubmit={handleCommand} className="flex items-center gap-3 mt-4">
                       <span className="text-emerald-400 font-bold">root@bharatcloud:~$</span>
                       <input 
                         type="text"
                         value={currentInput}
                         onChange={(e) => setCurrentInput(e.target.value)}
                         autoFocus
                         className="flex-grow bg-transparent border-none outline-none ring-0 p-0 text-white font-mono placeholder:text-slate-800"
                         placeholder="_"
                       />
                    </form>
                 </div>
              </div>

              {/* Quick Action Bar */}
              <div className="mt-8 flex flex-wrap gap-4">
                 {['ls -la', 'top', 'ifconfig', 'whoami', 'uname -a'].map(cmd => (
                   <button 
                     key={cmd}
                     onClick={() => {
                        setCurrentInput(cmd);
                        // Trigger synthetic submit
                        const event = new Event('submit', { cancelable: true }) as any;
                        handleCommand(event);
                     }}
                     className="px-6 py-3 bg-white/5 border border-white/5 rounded-2xl text-[9px] font-black uppercase tracking-widest text-slate-400 hover:text-emerald-400 hover:bg-emerald-400/5 hover:border-emerald-400/20 transition-all"
                   >
                     {cmd}
                   </button>
                 ))}
              </div>
           </div>

           {/* Dashboard / Sidebar */}
           <div className="lg:col-span-4 space-y-8">
              {/* System Metrics */}
              <div className="bg-white/5 border border-white/10 rounded-[2.5rem] p-10 backdrop-blur-xl">
                 <div className="flex items-center justify-between mb-8">
                    <div className="flex items-center gap-3">
                       <CpuIcon className="w-5 h-5 text-emerald-400" />
                       <h3 className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Kernel Monitor</h3>
                    </div>
                    <ActivityIcon className="w-5 h-5 text-emerald-400/30" />
                 </div>

                 <div className="space-y-8">
                    <div>
                       <div className="flex justify-between items-end mb-3">
                          <span className="text-[9px] font-black text-slate-500 uppercase tracking-widest">CPU LOAD</span>
                          <span className="text-xl font-black text-white italic tracking-tighter">{cpuUsage.toFixed(1)}%</span>
                       </div>
                       <div className="h-2 bg-white/5 rounded-full overflow-hidden">
                          <motion.div 
                            className="h-full bg-emerald-400"
                            initial={{ width: 0 }}
                            animate={{ width: `${cpuUsage}%` }}
                          />
                       </div>
                    </div>

                    <div>
                       <div className="flex justify-between items-end mb-3">
                          <span className="text-[9px] font-black text-slate-500 uppercase tracking-widest">MEMORY ALLOCATION</span>
                          <span className="text-xl font-black text-white italic tracking-tighter">{memUsage} MB</span>
                       </div>
                       <div className="h-2 bg-white/5 rounded-full overflow-hidden">
                          <motion.div 
                            className="h-full bg-blue-500"
                            initial={{ width: 0 }}
                            animate={{ width: '45%' }}
                          />
                       </div>
                    </div>

                    <div className="pt-8 border-t border-white/5 grid grid-cols-2 gap-6">
                       <div>
                          <div className="text-[9px] font-black text-slate-500 uppercase tracking-widest mb-1">UPTIME</div>
                          <div className="text-lg font-black text-white italic tracking-tighter tabular-nums">{uptime}</div>
                       </div>
                       <div>
                          <div className="text-[9px] font-black text-slate-500 uppercase tracking-widest mb-1">THREADS</div>
                          <div className="text-lg font-black text-white italic tracking-tighter">04 ACTIVE</div>
                       </div>
                    </div>
                 </div>
              </div>

              {/* Network / Tailscale */}
              <div className="p-10 bg-gradient-to-br from-emerald-900/40 to-blue-900/40 border border-emerald-400/20 rounded-[2.5rem] relative overflow-hidden group">
                 <div className="absolute top-0 right-0 w-32 h-32 bg-emerald-400/10 rotate-45 translate-x-8 -translate-y-8 transition-transform group-hover:scale-110">
                    <NetworkIcon className="absolute bottom-4 left-4 w-12 h-12 -rotate-45 opacity-20" />
                 </div>
                 
                 <NetworkIcon className="w-8 h-8 text-emerald-400 mb-6" />
                 <h4 className="text-xl font-black italic text-white mb-2 leading-none uppercase tracking-tighter">Cloud Mesh</h4>
                 <p className="text-[10px] text-slate-400 font-medium leading-relaxed italic mb-8">Isolated zero-trust networking bridge active. Virtual nodes are accessible via local subnet.</p>
                 
                 <div className="space-y-3 mb-8">
                    <div className="flex items-center justify-between px-4 py-3 bg-black/30 rounded-xl">
                       <span className="text-[9px] font-black text-slate-500 uppercase">Tailscale IP</span>
                       <span className="text-[10px] font-mono text-emerald-400">100.64.0.5</span>
                    </div>
                    <div className="flex items-center justify-between px-4 py-3 bg-black/30 rounded-xl">
                       <span className="text-[9px] font-black text-slate-500 uppercase">Subnet Mask</span>
                       <span className="text-[10px] font-mono text-slate-400">255.255.0.0</span>
                    </div>
                 </div>

                 <button className="w-full py-4 bg-white text-black rounded-2xl font-black uppercase text-[10px] tracking-widest hover:scale-105 transition-all shadow-xl shadow-black/20">Manage Connections</button>
              </div>

              {/* Utility Panel */}
              <div className="bg-white/5 border border-white/10 rounded-[2.5rem] p-8 hidden md:block">
                 <div className="flex items-center gap-3 mb-6">
                    <ZapIcon className="w-5 h-5 text-amber-400" />
                    <h3 className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Kernel Extensions</h3>
                 </div>
                 <div className="grid grid-cols-4 gap-4">
                    {[DownloadIcon, PlayIcon, ShieldIcon, ServerIcon].map((Icon, idx) => (
                      <button key={idx} className="p-4 bg-white/5 rounded-2xl border border-white/5 hover:border-emerald-400/30 hover:bg-emerald-400/5 transition-all group">
                         <Icon className="w-5 h-5 text-slate-600 group-hover:text-emerald-400 transition-colors" />
                      </button>
                    ))}
                 </div>
              </div>
           </div>
        </div>

        {/* Global Footer Monitor */}
        <footer className="mt-24 pt-12 border-t border-white/5 flex flex-col md:flex-row items-center justify-between gap-8 opacity-40">
           <div className="flex items-center gap-4">
              <ServerIcon className="w-6 h-6 text-emerald-400" />
              <span className="text-[10px] font-black uppercase tracking-[0.5em]">Virtual Machine Engine RUNNING L0-CLUSTER-B</span>
           </div>
           <div className="flex gap-12">
              {['Privacy', 'Systems', 'Docs'].map(link => (
                <a key={link} href="#" className="text-[10px] font-black uppercase tracking-widest hover:text-emerald-400 transition-colors">{link}</a>
              ))}
           </div>
        </footer>
      </div>

      <style>{`
        .no-scrollbar::-webkit-scrollbar { display: none; }
        .no-scrollbar { -ms-overflow-style: none; scrollbar-width: none; }
      `}</style>
    </div>
  );
};
