import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  ArrowLeftIcon, TerminalIcon, CpuIcon,
  ShieldIcon, NetworkIcon, RefreshCwIcon, DownloadIcon, SparklesIcon
} from './icons';
import { generateContent } from '../services/geminiService';
import { GEMINI_MODEL_FLASH } from '../constants';

interface CommandLog {
  prompt: string;
  command: string;
  output?: string;
  type: 'success' | 'error' | 'info';
}

interface SwitchInterface {
  mode: 'access' | 'trunk';
  vlan: number;
  ip?: string;
  status: 'up' | 'administratively down';
}

export const CiscoConfigView: React.FC<{ onBack: () => void }> = ({ onBack }) => {
  const [hostname, setHostname] = useState('Switch');
  const [vlans, setVlans] = useState<Record<number, string>>({ 1: 'default', 10: 'MGMT', 20: 'CORP' });
  const [interfaces, setInterfaces] = useState<Record<string, SwitchInterface>>({
    'gi0/1': { mode: 'access', vlan: 1, status: 'up' },
    'gi0/2': { mode: 'access', vlan: 10, status: 'up' },
    'gi0/24': { mode: 'trunk', vlan: 1, status: 'up' },
  });
  const [routes, setRoutes] = useState<string[]>([]);
  const [activeVlanId, setActiveVlanId] = useState<number | null>(null);

  const [logs, setLogs] = useState<CommandLog[]>([]);
  const [input, setInput] = useState('');
  const [mode, setMode] = useState<'exec' | 'priv-exec' | 'global-config' | 'interface-config' | 'vlan-config'>('exec');
  const [selectedInterface, setSelectedInterface] = useState('');
  const [aiReview, setAiReview] = useState('');
  const [reviewing, setReviewing] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [logs]);

  const getPrompt = () => {
    if (mode === 'priv-exec') return `${hostname}#`;
    if (mode === 'global-config') return `${hostname}(config)#`;
    if (mode === 'interface-config') return `${hostname}(config-if)#`;
    if (mode === 'vlan-config') return `${hostname}(config-vlan)#`;
    return `${hostname}>`;
  };

  const buildRunningConfig = () => {
    const lines = [
      '!',
      `hostname ${hostname}`,
      '!',
      ...Object.entries(vlans).map(([id, name]) => `vlan ${id}\n name ${name}`),
      '!',
      ...Object.entries(interfaces).map(([ifName, cfg]) => {
        const block = [`interface ${ifName}`];
        if (cfg.ip) block.push(` ip address ${cfg.ip}`);
        block.push(` switchport mode ${cfg.mode}`);
        if (cfg.mode === 'access') block.push(` switchport access vlan ${cfg.vlan}`);
        else block.push(` switchport trunk native vlan ${cfg.vlan}`);
        block.push(cfg.status === 'up' ? ' no shutdown' : ' shutdown');
        return block.join('\n');
      }),
      '!',
      ...routes.map((r) => `ip route ${r}`),
      'end',
    ];
    return lines.join('\n');
  };

  const executeCommand = (rawCmd: string) => {
    const trimmed = rawCmd.trim();
    const cmd = trimmed.toLowerCase();
    if (!cmd) return;

    let output = '';
    let nextMode = mode;
    let logType: 'success' | 'error' | 'info' = 'success';
    const currentPrompt = getPrompt();

    if (cmd === 'enable' || cmd === 'en') {
      if (mode === 'exec') {
        nextMode = 'priv-exec';
      } else {
        output = 'Already in privileged EXEC mode.';
        logType = 'info';
      }
    } else if (cmd === 'configure terminal' || cmd === 'conf t') {
      if (mode === 'priv-exec') {
        nextMode = 'global-config';
      } else {
        output = '% Invalid input. Enter privileged mode with "enable" first.';
        logType = 'error';
      }
    } else if (cmd.startsWith('hostname ') && mode === 'global-config') {
      const nextName = trimmed.split(/\s+/)[1];
      if (nextName) {
        setHostname(nextName);
        output = `Hostname updated to ${nextName}.`;
      }
    } else if (cmd.startsWith('vlan ') && mode === 'global-config') {
      const vid = Number(cmd.split(/\s+/)[1]);
      if (vid >= 1 && vid <= 4094) {
        setVlans((prev) => ({ ...prev, [vid]: prev[vid] || `VLAN${vid}` }));
        setActiveVlanId(vid);
        nextMode = 'vlan-config';
        output = `Entered config-vlan for VLAN ${vid}.`;
      } else {
        output = '% Invalid VLAN ID (1-4094).';
        logType = 'error';
      }
    } else if (cmd.startsWith('name ') && mode === 'vlan-config' && activeVlanId) {
      const vname = trimmed.slice(5).trim();
      setVlans((prev) => ({ ...prev, [activeVlanId]: vname }));
      output = `VLAN ${activeVlanId} named "${vname}".`;
    } else if ((cmd.startsWith('interface ') || cmd.startsWith('int ')) && mode === 'global-config') {
      const ifName = cmd.split(/\s+/)[1];
      if (ifName) {
        setSelectedInterface(ifName);
        setInterfaces((prev) => ({
          ...prev,
          [ifName]: prev[ifName] || { mode: 'access', vlan: 1, status: 'up' },
        }));
        nextMode = 'interface-config';
        output = `Selected interface ${ifName}.`;
      }
    } else if (cmd === 'switchport mode trunk' && mode === 'interface-config') {
      setInterfaces((prev) => ({ ...prev, [selectedInterface]: { ...prev[selectedInterface], mode: 'trunk' } }));
      output = `Interface ${selectedInterface} set to trunk mode.`;
    } else if (cmd === 'switchport mode access' && mode === 'interface-config') {
      setInterfaces((prev) => ({ ...prev, [selectedInterface]: { ...prev[selectedInterface], mode: 'access' } }));
      output = `Interface ${selectedInterface} set to access mode.`;
    } else if ((cmd.startsWith('switchport trunk native vlan ') || cmd.startsWith('switchport access vlan ')) && mode === 'interface-config') {
      const vid = Number(cmd.split(/\s+/).pop());
      setInterfaces((prev) => ({ ...prev, [selectedInterface]: { ...prev[selectedInterface], vlan: vid || 1 } }));
      output = `Interface ${selectedInterface} VLAN set to ${vid || 1}.`;
    } else if (cmd.startsWith('ip address ') && mode === 'interface-config') {
      const ipStr = trimmed.slice('ip address '.length).trim();
      setInterfaces((prev) => ({ ...prev, [selectedInterface]: { ...prev[selectedInterface], ip: ipStr } }));
      output = `Assigned IP ${ipStr} to ${selectedInterface}.`;
    } else if (cmd === 'shutdown' && mode === 'interface-config') {
      setInterfaces((prev) => ({ ...prev, [selectedInterface]: { ...prev[selectedInterface], status: 'administratively down' } }));
      output = `%LINK-5-CHANGED: Interface ${selectedInterface}, changed state to administratively down.`;
    } else if (cmd === 'no shutdown' && mode === 'interface-config') {
      setInterfaces((prev) => ({ ...prev, [selectedInterface]: { ...prev[selectedInterface], status: 'up' } }));
      output = `%LINK-3-UPDOWN: Interface ${selectedInterface}, changed state to up.`;
    } else if (cmd.startsWith('ip route ') && mode === 'global-config') {
      const routeSpec = trimmed.slice('ip route '.length).trim();
      setRoutes((prev) => [...prev, routeSpec]);
      output = `Added static route: ${routeSpec}`;
    } else if (cmd === 'show running-config' || cmd === 'show run') {
      output = buildRunningConfig();
      logType = 'info';
    } else if (cmd === 'show vlan brief') {
      output = Object.entries(vlans).map(([id, name]) => `VLAN ${id.padEnd(5)} ${name.padEnd(16)} active`).join('\n');
      logType = 'info';
    } else if (cmd === 'show ip interface brief') {
      output = Object.entries(interfaces)
        .map(([n, c]) => `${n.padEnd(10)} ${(c.ip || 'unassigned').padEnd(20)} ${c.mode.padEnd(8)} VLAN ${c.vlan} (${c.status})`)
        .join('\n');
      logType = 'info';
    } else if (cmd === 'exit') {
      if (mode === 'interface-config' || mode === 'vlan-config') nextMode = 'global-config';
      else if (mode === 'global-config') nextMode = 'priv-exec';
      else if (mode === 'priv-exec') nextMode = 'exec';
    } else if (cmd === 'clear') {
      setLogs([]);
      setInput('');
      return;
    } else if (cmd === 'help') {
      output = [
        'Supported IOS Commands:',
        '  enable | conf t | exit | clear',
        '  hostname <name> | vlan <id> -> name <label> | ip route <net> <mask> <hop>',
        '  int <name> -> switchport mode [trunk|access] | switchport access vlan <id>',
        '  ip address <ip> <mask> | shutdown | no shutdown',
        '  show running-config | show vlan brief | show ip interface brief',
      ].join('\n');
      logType = 'info';
    } else {
      output = `% Invalid input detected or wrong privilege mode for "${trimmed}". Type "help".`;
      logType = 'error';
    }

    setLogs((prev) => [...prev, { prompt: currentPrompt, command: trimmed, output, type: logType }]);
    setMode(nextMode);
    setInput('');
  };

  const handleCommand = (e: React.FormEvent) => {
    e.preventDefault();
    executeCommand(input);
  };

  const downloadRunningConfig = () => {
    const blob = new Blob([buildRunningConfig()], { type: 'text/plain;charset=utf-8' });
    const link = document.createElement('a');
    link.href = URL.createObjectURL(blob);
    link.download = `${hostname.toLowerCase()}-running-config.txt`;
    link.click();
    URL.revokeObjectURL(link.href);
  };

  const reviewConfigWithAi = async () => {
    setReviewing(true);
    try {
      const res = await generateContent(
        `Review this Cisco Catalyst IOS running-config for security hardening (native VLANs, unused ports, STP/port-security best practices) and summarize recommendations concisely:\n\n${buildRunningConfig()}`,
        [],
        { model: GEMINI_MODEL_FLASH, temperature: 0.2, maxOutputTokens: 1200 }
      );
      setAiReview(res.text);
    } catch (err) {
      setAiReview(err instanceof Error ? err.message : 'Audit failed');
    } finally {
      setReviewing(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#050505] text-white font-mono flex flex-col overflow-hidden relative">
      <header className="px-6 md:px-8 py-4 flex flex-wrap items-center justify-between gap-4 border-b border-white/10 bg-black/50 backdrop-blur-xl">
        <div className="flex items-center gap-4">
          <button onClick={onBack} className="p-2.5 bg-white/5 hover:bg-white/10 border border-white/10 rounded-xl">
            <ArrowLeftIcon className="w-5 h-5 text-emerald-400" />
          </button>
          <div className="flex items-center gap-3">
            <div className="p-2 bg-emerald-500/10 border border-emerald-500/20 rounded-lg">
              <TerminalIcon className="w-5 h-5 text-emerald-500" />
            </div>
            <div>
              <h1 className="text-lg font-bold text-emerald-50">CISCO IOS CONFIG WORKBENCH</h1>
              <span className="text-[10px] font-bold text-emerald-500/70 uppercase tracking-[0.2em]">Stateful Running-Config & Audit</span>
            </div>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <button onClick={reviewConfigWithAi} disabled={reviewing} className="px-4 py-2 bg-indigo-600 hover:bg-indigo-500 rounded-xl text-xs font-bold flex items-center gap-2">
            <SparklesIcon className="w-4 h-4" />
            {reviewing ? 'Auditing...' : 'AI Hardening Audit'}
          </button>
          <button onClick={downloadRunningConfig} className="px-4 py-2 bg-emerald-600 hover:bg-emerald-500 rounded-xl text-xs font-bold flex items-center gap-2">
            <DownloadIcon className="w-4 h-4" /> Export Config
          </button>
          <button onClick={() => setLogs([])} className="p-2 text-white/50 hover:text-white" title="Clear Console">
            <RefreshCwIcon className="w-4 h-4" />
          </button>
        </div>
      </header>

      <main className="flex-grow flex flex-col p-6 lg:p-8 gap-6 overflow-y-auto">
        <div className="bg-black/80 border border-white/10 rounded-3xl flex flex-col overflow-hidden shadow-2xl min-h-[380px]">
          <div className="px-6 py-3 border-b border-white/10 bg-white/5 flex items-center justify-between">
            <span className="text-[10px] font-bold text-white/40 uppercase tracking-[0.25em]">{hostname}_IOS_CLI • Mode: {mode}</span>
            <button onClick={() => executeCommand('show running-config')} className="text-[10px] text-emerald-400 font-bold hover:underline">
              show running-config
            </button>
          </div>

          <div ref={scrollRef} className="flex-grow overflow-y-auto p-6 space-y-3 max-h-[420px]">
            <div className="text-emerald-500/60 text-xs mb-4">
              Cisco IOS Software (CAT9K_IOSXE) Stateful Config Engine • Type &quot;help&quot; for commands.
            </div>

            <AnimatePresence initial={false}>
              {logs.map((log, i) => (
                <motion.div key={i} initial={{ opacity: 0, x: -6 }} animate={{ opacity: 1, x: 0 }} className="space-y-1">
                  <div className="flex items-center gap-3 text-xs">
                    <span className="text-emerald-500 font-bold">{log.prompt}</span>
                    <span className="text-white">{log.command}</span>
                  </div>
                  {log.output && (
                    <pre className={`pl-4 text-xs whitespace-pre-wrap ${
                      log.type === 'error' ? 'text-red-400' :
                      log.type === 'info' ? 'text-cyan-300' : 'text-emerald-300'
                    }`}>
                      {log.output}
                    </pre>
                  )}
                </motion.div>
              ))}
            </AnimatePresence>

            <form onSubmit={handleCommand} className="flex items-center gap-3 pt-2">
              <span className="text-emerald-500 font-bold text-xs shrink-0">{getPrompt()}</span>
              <input
                autoFocus
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                className="flex-grow bg-transparent border-none outline-none text-white text-xs font-mono"
                placeholder="Type IOS command (e.g. enable, conf t, show vlan brief)..."
              />
            </form>
          </div>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
          {[
            { label: 'Privileged Mode', cmd: 'enable', icon: CpuIcon },
            { label: 'Global Config', cmd: 'conf t', icon: NetworkIcon },
            { label: 'Show VLANs', cmd: 'show vlan brief', icon: NetworkIcon },
            { label: 'Show Interfaces', cmd: 'show ip interface brief', icon: ShieldIcon },
          ].map((ref, i) => (
            <button
              key={i}
              onClick={() => executeCommand(ref.cmd)}
              className="p-3.5 bg-white/5 border border-white/10 rounded-2xl flex items-center gap-3 hover:bg-white/10 hover:border-emerald-500/40 text-left"
            >
              <ref.icon className="w-5 h-5 text-emerald-400 shrink-0" />
              <div>
                <div className="text-[10px] font-black uppercase text-white/50">{ref.label}</div>
                <code className="text-xs text-white font-mono">{ref.cmd}</code>
              </div>
            </button>
          ))}
        </div>

        {aiReview && (
          <div className="bg-indigo-950/30 border border-indigo-500/30 rounded-2xl p-6">
            <h3 className="text-xs font-black uppercase text-indigo-300 mb-2">AI Security & Architecture Review</h3>
            <pre className="whitespace-pre-wrap text-xs text-slate-200 font-sans leading-relaxed">{aiReview}</pre>
          </div>
        )}
      </main>
    </div>
  );
};
