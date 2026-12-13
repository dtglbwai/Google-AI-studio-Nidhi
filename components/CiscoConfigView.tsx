
import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  ArrowLeftIcon, TerminalIcon, CpuIcon, 
  ShieldIcon, NetworkIcon, CheckCircleIcon, 
  ChevronRightIcon, RefreshCwIcon, TrashIcon 
} from './icons';

interface CommandLog {
  prompt: string;
  command: string;
  output?: string;
  type: 'success' | 'error' | 'info';
}

export const CiscoConfigView: React.FC<{ onBack: () => void }> = ({ onBack }) => {
  const [logs, setLogs] = useState<CommandLog[]>([]);
  const [currentPrompt, setCurrentPrompt] = useState('Switch>');
  const [input, setInput] = useState('');
  const [mode, setMode] = useState<'exec' | 'priv-exec' | 'global-config' | 'interface-config'>('exec');
  const [selectedInterface, setSelectedInterface] = useState('');
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [logs]);

  const handleCommand = (e: React.FormEvent) => {
    e.preventDefault();
    const cmd = input.trim().toLowerCase();
    if (!cmd) return;

    let output = '';
    let newPrompt = currentPrompt;
    let newMode = mode;
    let logType: 'success' | 'error' | 'info' = 'success';

    // Basic Cisco IOS Logic Simulation
    if (cmd === 'enable') {
      if (mode === 'exec') {
        newMode = 'priv-exec';
        newPrompt = 'Switch#';
      } else {
        output = 'Error: Already in privileged mode.';
        logType = 'error';
      }
    } else if (cmd === 'configure terminal' || cmd === 'conf t') {
      if (mode === 'priv-exec') {
        newMode = 'global-config';
        newPrompt = 'Switch(config)#';
      } else {
        output = 'Error: Use "enable" first.';
        logType = 'error';
      }
    } else if (cmd.startsWith('interface ') || cmd.startsWith('int ')) {
      if (mode === 'global-config') {
        const intName = cmd.split(' ')[1];
        newMode = 'interface-config';
        setSelectedInterface(intName);
        newPrompt = `Switch(config-if)#`;
        output = `Selected interface ${intName}.`;
      } else {
        output = 'Error: Must be in global configuration mode.';
        logType = 'error';
      }
    } else if (cmd === 'switchport mode trunk') {
      if (mode === 'interface-config') {
        output = `Interface ${selectedInterface} set to trunk mode.`;
      } else {
        output = 'Error: Must be in interface configuration mode.';
        logType = 'error';
      }
    } else if (cmd.startsWith('switchport trunk native vlan')) {
      if (mode === 'interface-config') {
        const vlan = cmd.split(' ').pop();
        output = `Native VLAN for ${selectedInterface} set to ${vlan}.`;
      } else {
        output = 'Error: Must be in interface configuration mode.';
        logType = 'error';
      }
    } else if (cmd === 'exit') {
      if (mode === 'interface-config') {
        newMode = 'global-config';
        newPrompt = 'Switch(config)#';
      } else if (mode === 'global-config') {
        newMode = 'priv-exec';
        newPrompt = 'Switch#';
      } else if (mode === 'priv-exec') {
        newMode = 'exec';
        newPrompt = 'Switch>';
      }
    } else if (cmd === 'clear') {
      setLogs([]);
      setInput('');
      return;
    } else if (cmd === 'help') {
      output = 'Available: enable, conf t, interface [name], switchport mode trunk, switchport trunk native vlan [id], exit, clear';
      logType = 'info';
    } else {
      output = `Unknown command: ${cmd}. Type "help" for list.`;
      logType = 'error';
    }

    setLogs([...logs, { prompt: currentPrompt, command: input, output, type: logType }]);
    setCurrentPrompt(newPrompt);
    setMode(newMode);
    setInput('');
  };

  return (
    <div className="min-h-screen bg-[#050505] text-white font-mono flex flex-col h-screen overflow-hidden relative">
      {/* Background Grid */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808005_1px,transparent_1px),linear-gradient(to_bottom,#80808005_1px,transparent_1px)] bg-[size:40px_40px] pointer-events-none" />
      <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-emerald-500/0 via-emerald-500/50 to-emerald-500/0 opacity-20" />

      {/* Header */}
      <header className="px-8 py-5 flex items-center justify-between border-b border-white/5 bg-black/40 backdrop-blur-xl shrink-0 z-20">
         <div className="flex items-center gap-6">
            <button 
              onClick={onBack}
              className="p-3 bg-white/5 hover:bg-white/10 border border-white/10 rounded-xl transition-all"
            >
              <ArrowLeftIcon className="w-5 h-5 text-emerald-400" />
            </button>
            <div className="flex items-center gap-3">
               <div className="p-2 bg-emerald-500/10 border border-emerald-500/20 rounded-lg">
                  <TerminalIcon className="w-5 h-5 text-emerald-500" />
               </div>
               <div>
                  <h1 className="text-xl font-bold tracking-tight text-emerald-50 text-shadow-[0_0_15px_rgba(16,185,129,0.3)]">
                    IOS CONFIG SIMULATOR
                  </h1>
                  <span className="text-[10px] font-bold text-emerald-500/60 uppercase tracking-[0.2em]">Catalyst 9000 Core Engine</span>
               </div>
            </div>
         </div>

         <div className="flex items-center gap-4">
            <div className="flex items-center gap-2 px-3 py-1 bg-emerald-500/5 border border-emerald-500/20 rounded-full">
               <div className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
               <span className="text-[10px] font-bold text-emerald-500 uppercase tracking-widest">System Stable</span>
            </div>
            <button 
              onClick={() => setLogs([])}
              className="p-2 text-white/40 hover:text-white transition-colors"
              title="Clear Terminal"
            >
               <RefreshCwIcon className="w-4 h-4" />
            </button>
         </div>
      </header>

      {/* Terminal View */}
      <main className="flex-grow flex flex-col overflow-hidden p-6 lg:p-10 relative z-10">
         <div className="flex-grow bg-black/80 border border-white/5 rounded-[2rem] flex flex-col overflow-hidden shadow-2xl relative">
            {/* Terminal Window Decoration */}
            <div className="px-6 py-4 border-b border-white/5 bg-white/5 flex items-center justify-between shrink-0">
               <div className="flex gap-2">
                  <div className="w-3 h-3 rounded-full bg-red-500/20" />
                  <div className="w-3 h-3 rounded-full bg-amber-500/20" />
                  <div className="w-3 h-3 rounded-full bg-emerald-500/20" />
               </div>
               <span className="text-[10px] font-bold text-white/20 uppercase tracking-[0.3em]">Cisco_IOS_Terminal.exe</span>
            </div>

            {/* Scrollable Logs */}
            <div 
              ref={scrollRef}
              className="flex-grow overflow-y-auto p-8 space-y-4 custom-scrollbar"
            >
               <div className="text-emerald-500/40 text-xs mb-8">
                  * Cisco IOS Software, Catalyst L3 Switch Software (CAT9K_LITE_IOSXE), Version 17.6.3a, RELEASE SOFTWARE (fc1)
                  <br />
                  * Technical Support: http://www.cisco.com/techsupport
                  <br />
                  * Copyright (c) 1986-2022 by Cisco Systems, Inc.
                  <br />
                  * Type "help" to see available commands.
               </div>

               <AnimatePresence initial={false}>
                  {logs.map((log, i) => (
                    <motion.div 
                      key={i}
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      className="space-y-1"
                    >
                       <div className="flex items-center gap-3">
                          <span className="text-emerald-500 font-bold">{log.prompt}</span>
                          <span className="text-white/90">{log.command}</span>
                       </div>
                       {log.output && (
                         <div className={`pl-4 text-sm font-medium italic ${
                           log.type === 'error' ? 'text-red-400' : 
                           log.type === 'info' ? 'text-blue-400' : 'text-emerald-400/80'
                         }`}>
                            {log.output}
                         </div>
                       )}
                    </motion.div>
                  ))}
               </AnimatePresence>

               {/* Command Input Field */}
               <form onSubmit={handleCommand} className="flex items-center gap-3 pt-2">
                  <span className="text-emerald-500 font-bold shrink-0">{currentPrompt}</span>
                  <input
                    autoFocus
                    type="text"
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                    className="flex-grow bg-transparent border-none outline-none text-white font-mono caret-emerald-500 focus:ring-0 p-0"
                    placeholder="..."
                  />
               </form>
            </div>
         </div>

         {/* Sidebar / Quick Reference */}
         <div className="mt-8 grid grid-cols-1 md:grid-cols-4 gap-4 shrink-0">
          {[
            { label: 'Enter Global Config', cmd: 'conf t', icon: CpuIcon },
            { label: 'Select Interface', cmd: 'int gi0/1', icon: NetworkIcon },
            { label: 'Set Trunk Mode', cmd: 'switchport mode trunk', icon: NetworkIcon },
            { label: 'Native VLAN', cmd: 'switchport trunk native vlan 10', icon: ShieldIcon },
          ].map((ref, i) => (
              <button
                key={i}
                onClick={() => setInput(ref.cmd)}
                className="p-4 bg-white/5 border border-white/10 rounded-2xl flex flex-col gap-2 hover:bg-white/10 hover:border-emerald-500/30 transition-all text-left group"
              >
                 <ref.icon className="w-5 h-5 text-emerald-500/60 group-hover:text-emerald-400 transition-colors" />
                 <div className="space-y-0.5">
                    <span className="text-[10px] font-black uppercase text-white/40 tracking-widest">{ref.label}</span>
                    <code className="text-xs text-white/90 font-mono block">{ref.cmd}</code>
                 </div>
              </button>
            ))}
         </div>
      </main>

      {/* Footer Info */}
      <footer className="px-10 py-4 bg-black border-t border-white/5 flex items-center justify-between shrink-0">
         <div className="flex items-center gap-8">
            <div className="flex items-center gap-3">
               <div className="w-2 h-2 rounded-full bg-emerald-500 shadow-[0_0_10px_rgba(16,185,129,0.8)]" />
               <span className="text-[10px] font-black uppercase tracking-widest text-emerald-500">Live Config Engine</span>
            </div>
            <div className="flex items-center gap-2">
               <span className="text-[10px] font-bold text-white/20 uppercase tracking-widest">Mode:</span>
               <span className="text-[10px] font-black text-emerald-400 underline uppercase tracking-widest">{mode}</span>
            </div>
         </div>
         <span className="text-[10px] font-bold text-white/10 uppercase tracking-[0.4em]">BharatCloud x Cisco Certified Sandbox</span>
      </footer>
    </div>
  );
};
