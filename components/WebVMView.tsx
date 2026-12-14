import React, { useState, useEffect, useRef } from 'react';
import { motion } from 'motion/react';
import {
  ArrowLeftIcon, TerminalIcon, ServerIcon,
  CpuIcon, NetworkIcon, DownloadIcon
} from './icons';
import { lookupDnsRecords } from '../services/geminiService';

interface CommandOutput {
  type: 'cmd' | 'resp' | 'error' | 'success';
  text: string;
}

export const WebVMView: React.FC<{ onBack: () => void }> = ({ onBack }) => {
  const [fs, setFs] = useState<Record<string, string>>({
    'README.txt': 'BharatCloud Browser Sandbox VM\nRun "js 2 + 2", "dns github.com", "ls", "cat README.txt", or "touch notes.md".',
    'env.json': '{"runtime":"browser-sandbox","arch":"x86_64-emulated","node":"20.x"}',
  });
  const [terminalHistory, setTerminalHistory] = useState<CommandOutput[]>([
    { type: 'resp', text: 'BharatCloud Interactive WebVM Shell v2.0' },
    { type: 'resp', text: 'In-memory filesystem + JS evaluator + Live DNS bridge mounted.' },
    { type: 'resp', text: 'Type "help" for available commands.' },
  ]);
  const [currentInput, setCurrentInput] = useState('');
  const [uptime, setUptime] = useState('00:00:00');
  const [tailscaleConnected, setTailscaleConnected] = useState(true);
  const terminalRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const start = Date.now();
    const timer = setInterval(() => {
      const secs = Math.floor((Date.now() - start) / 1000);
      const h = String(Math.floor(secs / 3600)).padStart(2, '0');
      const m = String(Math.floor((secs % 3600) / 60)).padStart(2, '0');
      const s = String(secs % 60).padStart(2, '0');
      setUptime(`${h}:${m}:${s}`);
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    if (terminalRef.current) {
      terminalRef.current.scrollTop = terminalRef.current.scrollHeight;
    }
  }, [terminalHistory]);

  const runCommandText = async (rawInput: string) => {
    const trimmed = rawInput.trim();
    if (!trimmed) return;

    const parts = trimmed.split(/\s+/);
    const cmd = parts[0].toLowerCase();
    const rest = trimmed.slice(parts[0].length).trim();

    const push = (...entries: CommandOutput[]) =>
      setTerminalHistory((prev) => [...prev, { type: 'cmd', text: `root@bharatcloud:~$ ${trimmed}` }, ...entries]);

    if (cmd === 'clear') {
      setTerminalHistory([]);
      return;
    }

    if (cmd === 'help') {
      push({
        type: 'resp',
        text: 'Commands: ls | cat <file> | touch <file> | write <file> <text> | rm <file> | js <expr> | dns <domain> | whoami | date | uname | clear',
      });
      return;
    }

    if (cmd === 'ls') {
      push({ type: 'resp', text: Object.keys(fs).join('   ') || '(empty)' });
      return;
    }

    if (cmd === 'cat') {
      if (!rest || !(rest in fs)) {
        push({ type: 'error', text: `cat: ${rest || '(missing file)'}: No such file` });
      } else {
        push({ type: 'resp', text: fs[rest] });
      }
      return;
    }

    if (cmd === 'touch' && rest) {
      setFs((prev) => ({ ...prev, [rest]: prev[rest] ?? '' }));
      push({ type: 'success', text: `Created ${rest}` });
      return;
    }

    if (cmd === 'write') {
      const [fname, ...contentParts] = rest.split(/\s+/);
      if (!fname) {
        push({ type: 'error', text: 'Usage: write <filename> <content>' });
      } else {
        setFs((prev) => ({ ...prev, [fname]: contentParts.join(' ') }));
        push({ type: 'success', text: `Wrote ${contentParts.join(' ').length} bytes to ${fname}` });
      }
      return;
    }

    if (cmd === 'rm' && rest) {
      if (!(rest in fs)) {
        push({ type: 'error', text: `rm: ${rest}: No such file` });
      } else {
        setFs((prev) => {
          const next = { ...prev };
          delete next[rest];
          return next;
        });
        push({ type: 'success', text: `Removed ${rest}` });
      }
      return;
    }

    if (cmd === 'js' || cmd === 'calc') {
      try {
        // Pure expression sandbox evaluation
        const fn = new Function(`"use strict"; return (${rest});`);
        const val = fn();
        push({ type: 'success', text: typeof val === 'object' ? JSON.stringify(val, null, 2) : String(val) });
      } catch (err) {
        push({ type: 'error', text: `Eval Error: ${err instanceof Error ? err.message : String(err)}` });
      }
      return;
    }

    if (cmd === 'dns' && rest) {
      try {
        const res = await lookupDnsRecords(rest);
        push({ type: 'success', text: JSON.stringify(res.records, null, 2) });
      } catch (err) {
        push({ type: 'error', text: err instanceof Error ? err.message : 'DNS lookup failed' });
      }
      return;
    }

    if (cmd === 'whoami') {
      push({ type: 'resp', text: 'root (bharatcloud-sandbox)' });
      return;
    }

    if (cmd === 'date') {
      push({ type: 'resp', text: new Date().toString() });
      return;
    }

    if (cmd === 'uname') {
      push({ type: 'resp', text: 'Linux bharatcloud-webvm 6.1-wasm x86_64 GNU/Linux' });
      return;
    }

    push({ type: 'error', text: `-bash: ${cmd}: command not found (try "help")` });
  };

  const handleCommand = (e: React.FormEvent) => {
    e.preventDefault();
    const val = currentInput;
    setCurrentInput('');
    runCommandText(val);
  };

  const downloadSessionLog = () => {
    const content = terminalHistory.map((h) => h.text).join('\n');
    const blob = new Blob([content], { type: 'text/plain;charset=utf-8' });
    const link = document.createElement('a');
    link.href = URL.createObjectURL(blob);
    link.download = 'webvm-session.log';
    link.click();
    URL.revokeObjectURL(link.href);
  };

  return (
    <div className="min-h-screen bg-[#050508] text-white pt-10 pb-12 px-6 relative overflow-hidden font-sans">
      <div className="max-w-7xl mx-auto relative z-10 space-y-8">
        <header className="flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-5">
            <button onClick={onBack} className="p-3.5 bg-white/5 rounded-2xl hover:bg-white/10 border border-white/10">
              <ArrowLeftIcon className="w-6 h-6" />
            </button>
            <div>
              <div className="flex items-center gap-3">
                <h1 className="text-3xl font-black italic tracking-tighter uppercase flex items-center gap-3">
                  WEB VM <TerminalIcon className="w-7 h-7 text-emerald-400" />
                </h1>
                <span className="px-3 py-1 bg-emerald-400/20 rounded-full border border-emerald-400/30 text-[10px] font-black uppercase text-emerald-400">
                  Interactive Sandbox
                </span>
              </div>
              <p className="text-xs text-slate-400 uppercase tracking-[0.25em] mt-1">Virtual Filesystem, JS Eval & Live DNS Shell</p>
            </div>
          </div>

          <button
            onClick={downloadSessionLog}
            className="px-5 py-2.5 bg-white/10 hover:bg-white/20 border border-white/15 rounded-xl text-xs font-bold flex items-center gap-2"
          >
            <DownloadIcon className="w-4 h-4 text-emerald-400" />
            Download Console Log
          </button>
        </header>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          <div className="lg:col-span-8 flex flex-col gap-4">
            <div className="bg-[#0c0c0f] border border-white/10 rounded-3xl overflow-hidden shadow-2xl flex flex-col">
              <div className="px-6 py-4 bg-white/5 border-b border-white/10 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <TerminalIcon className="w-4 h-4 text-emerald-400" />
                  <span className="text-xs font-bold text-white uppercase tracking-wider">root@bharatcloud: ~</span>
                </div>
                <span className="text-[10px] font-mono text-emerald-400">Uptime: {uptime}</span>
              </div>

              <div ref={terminalRef} className="p-6 font-mono text-xs leading-relaxed overflow-y-auto min-h-[380px] max-h-[480px] space-y-2">
                {terminalHistory.map((line, i) => (
                  <pre
                    key={i}
                    className={`whitespace-pre-wrap break-all ${
                      line.type === 'cmd' ? 'text-white font-bold' :
                      line.type === 'error' ? 'text-rose-400' :
                      line.type === 'success' ? 'text-emerald-300' : 'text-slate-300'
                    }`}
                  >
                    {line.text}
                  </pre>
                ))}
                <form onSubmit={handleCommand} className="flex items-center gap-3 pt-2">
                  <span className="text-emerald-400 font-bold shrink-0">root@bharatcloud:~$</span>
                  <input
                    type="text"
                    value={currentInput}
                    onChange={(e) => setCurrentInput(e.target.value)}
                    autoFocus
                    className="flex-grow bg-transparent border-none outline-none text-white font-mono"
                    placeholder='Try "ls", "cat README.txt", "js Math.pow(2,10)", or "dns example.com"'
                  />
                </form>
              </div>
            </div>

            <div className="flex flex-wrap gap-2.5">
              {['ls', 'cat README.txt', 'js Math.sqrt(144) * 3', 'dns github.com', 'uname'].map((cmd) => (
                <button
                  key={cmd}
                  onClick={() => runCommandText(cmd)}
                  className="px-4 py-2 bg-white/5 border border-white/10 rounded-xl text-[11px] font-mono text-slate-300 hover:text-emerald-400 hover:border-emerald-400/30 transition-all"
                >
                  {cmd}
                </button>
              ))}
            </div>
          </div>

          <div className="lg:col-span-4 space-y-6">
            <div className="bg-white/5 border border-white/10 rounded-3xl p-6 space-y-4">
              <div className="flex items-center gap-2 text-xs font-black uppercase text-slate-400 tracking-wider">
                <CpuIcon className="w-4 h-4 text-emerald-400" />
                Mounted Filesystem ({Object.keys(fs).length} files)
              </div>
              <div className="space-y-2 max-h-48 overflow-y-auto">
                {Object.keys(fs).map((fname) => (
                  <button
                    key={fname}
                    onClick={() => runCommandText(`cat ${fname}`)}
                    className="w-full text-left px-3.5 py-2.5 bg-black/40 hover:bg-emerald-500/10 border border-white/10 rounded-xl text-xs font-mono text-emerald-300 flex justify-between"
                  >
                    <span>{fname}</span>
                    <span className="text-slate-500">{fs[fname].length}B</span>
                  </button>
                ))}
              </div>
            </div>

            <div className="p-6 bg-gradient-to-br from-emerald-900/30 to-blue-900/30 border border-emerald-400/20 rounded-3xl space-y-4">
              <div className="flex items-center gap-2">
                <NetworkIcon className="w-6 h-6 text-emerald-400" />
                <h4 className="text-base font-black uppercase">Virtual Mesh Bridge</h4>
              </div>
              <div className="space-y-2 text-xs font-mono">
                <div className="flex justify-between px-3 py-2 bg-black/40 rounded-lg">
                  <span className="text-slate-400">Status</span>
                  <span className={tailscaleConnected ? 'text-emerald-400' : 'text-amber-400'}>
                    {tailscaleConnected ? 'CONNECTED' : 'DISCONNECTED'}
                  </span>
                </div>
                <div className="flex justify-between px-3 py-2 bg-black/40 rounded-lg">
                  <span className="text-slate-400">Subnet IP</span>
                  <span className="text-white">{tailscaleConnected ? '100.64.0.5' : '---'}</span>
                </div>
              </div>
              <button
                onClick={() => setTailscaleConnected((v) => !v)}
                className="w-full py-3 bg-white text-black rounded-xl font-black uppercase text-xs tracking-wider hover:bg-emerald-200 transition-all"
              >
                {tailscaleConnected ? 'Disconnect Mesh Bridge' : 'Connect Mesh Bridge'}
              </button>
            </div>
          </div>
        </div>

        <footer className="pt-8 border-t border-white/10 flex flex-col md:flex-row items-center justify-between gap-4 opacity-60">
          <div className="flex items-center gap-3">
            <ServerIcon className="w-5 h-5 text-emerald-400" />
            <span className="text-[10px] font-black uppercase tracking-[0.35em]">WebVM In-Browser Sandbox</span>
          </div>
          <span className="text-[10px] font-mono text-slate-400">Session active • {Object.keys(fs).length} local files</span>
        </footer>
      </div>
    </div>
  );
};
