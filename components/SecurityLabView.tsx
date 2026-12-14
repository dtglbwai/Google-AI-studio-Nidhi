import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  ArrowLeftIcon, TerminalIcon, ShieldIcon,
  KeyIcon, SearchIcon, ActivityIcon, ZapIcon,
  CodeIcon, CpuIcon, CheckCircleIcon, CopyIcon, CheckIcon
} from './icons';
import { lookupDnsRecords, inspectHttpTarget, generateContent } from '../services/geminiService';
import { GEMINI_MODEL_FLASH } from '../constants';

interface ToolModule {
  id: 'passaudit' | 'hashforge' | 'netvis' | 'metascan' | 'cipherstream' | 'vulnsense';
  name: string;
  description: string;
  category: 'Cryptography' | 'Network' | 'OSINT' | 'System';
  status: 'Stable' | 'Live';
}

const securityTools: ToolModule[] = [
  { id: 'passaudit', name: 'PassAudit', description: 'Shannon entropy password strength & crack-time calculator.', category: 'Cryptography', status: 'Stable' },
  { id: 'hashforge', name: 'HashForge', description: 'WebCrypto SHA-256, SHA-384, SHA-512 & Base64 digest generator.', category: 'Cryptography', status: 'Stable' },
  { id: 'netvis', name: 'NetAudit', description: 'Live DNS resolution & HTTP security header posture scanner.', category: 'Network', status: 'Live' },
  { id: 'metascan', name: 'JWT & File Inspect', description: 'Decode JWT headers/claims and compute SHA-256 file checksums.', category: 'OSINT', status: 'Stable' },
  { id: 'cipherstream', name: 'CipherStream', description: 'Real WebCrypto AES-256-GCM symmetric encryption & decryption.', category: 'Cryptography', status: 'Stable' },
  { id: 'vulnsense', name: 'VulnSense AI', description: 'Defensive OWASP & CVE mitigation advisor powered by Gemini.', category: 'System', status: 'Live' },
];

const toHex = (buf: ArrayBuffer) =>
  Array.from(new Uint8Array(buf))
    .map((b) => b.toString(16).padStart(2, '0'))
    .join('');

const calcEntropy = (pw: string): number => {
  if (!pw) return 0;
  let pool = 0;
  if (/[a-z]/.test(pw)) pool += 26;
  if (/[A-Z]/.test(pw)) pool += 26;
  if (/[0-9]/.test(pw)) pool += 10;
  if (/[^a-zA-Z0-9]/.test(pw)) pool += 32;
  return pool ? Math.round(pw.length * Math.log2(pool)) : 0;
};

export const SecurityLabView: React.FC<{ onBack: () => void }> = ({ onBack }) => {
  const [activeTab, setActiveTab] = useState<'tools' | 'terminal' | 'config'>('tools');
  const [searchQuery, setSearchQuery] = useState('');
  const [activeTool, setActiveTool] = useState<ToolModule['id']>('hashforge');

  // Tool states
  const [pwInput, setPwInput] = useState('Bharat@2026!CloudSec');
  const [hashInput, setHashInput] = useState('bharatcloudai-integrity-check');
  const [hashes, setHashes] = useState<{ sha256: string; sha512: string; b64: string }>({ sha256: '', sha512: '', b64: '' });

  const [netTarget, setNetTarget] = useState('example.com');
  const [netLoading, setNetLoading] = useState(false);
  const [netReport, setNetReport] = useState<string>('');

  const [jwtInput, setJwtInput] = useState('eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOiIxMjM0NTY3ODkwIiwibmFtZSI6IkJoYXJhdENsb3VkQWRtaW4iLCJpYXQiOjE3MzQwMDAwMDB9.signature');
  const [fileChecksum, setFileChecksum] = useState('');

  const [cipherPlain, setCipherPlain] = useState('Sensitive defensive telemetry payload');
  const [cipherKey, setCipherKey] = useState('my-secret-passphrase');
  const [cipherOut, setCipherOut] = useState('');

  const [vulnQuery, setVulnQuery] = useState('Prevent SSRF and XSS in Node Express + React');
  const [vulnOut, setVulnOut] = useState('');
  const [vulnLoading, setVulnLoading] = useState(false);

  // Terminal state
  const [cmdInput, setCmdInput] = useState('');
  const [terminalLog, setTerminalLog] = useState<string[]>([
    '# BHARATCLOUD SEC-KERNEL READY (WebCrypto + Live Server Probe)',
    'Type "help" for available commands: dns <domain>, headers <url>, hash <text>, entropy <pass>, clear',
  ]);

  // Vault state
  const [generatedKeys, setGeneratedKeys] = useState<string[]>(() => {
    try {
      const saved = localStorage.getItem('seclab_keys_v1');
      if (saved) return JSON.parse(saved);
    } catch {
      // ignore
    }
    return [];
  });
  const [copiedIdx, setCopiedIdx] = useState<number | null>(null);

  useEffect(() => {
    let active = true;
    const compute = async () => {
      const enc = new TextEncoder().encode(hashInput);
      const [s256, s512] = await Promise.all([
        crypto.subtle.digest('SHA-256', enc),
        crypto.subtle.digest('SHA-512', enc),
      ]);
      if (active) {
        setHashes({
          sha256: toHex(s256),
          sha512: toHex(s512),
          b64: btoa(unescape(encodeURIComponent(hashInput))),
        });
      }
    };
    compute();
    return () => { active = false; };
  }, [hashInput]);

  useEffect(() => {
    try {
      localStorage.setItem('seclab_keys_v1', JSON.stringify(generatedKeys));
    } catch {
      // ignore
    }
  }, [generatedKeys]);

  const runNetAudit = async () => {
    if (!netTarget.trim()) return;
    setNetLoading(true);
    setNetReport('');
    try {
      const cleanDomain = netTarget.trim().replace(/^https?:\/\//i, '').split('/')[0];
      const url = /^https?:\/\//i.test(netTarget.trim()) ? netTarget.trim() : `https://${cleanDomain}`;
      const [dns, http] = await Promise.allSettled([lookupDnsRecords(cleanDomain), inspectHttpTarget(url)]);
      setNetReport(JSON.stringify({
        dns: dns.status === 'fulfilled' ? dns.value : { error: dns.reason?.message },
        http: http.status === 'fulfilled' ? http.value : { error: http.reason?.message },
      }, null, 2));
    } finally {
      setNetLoading(false);
    }
  };

  const handleEncryptAes = async () => {
    const salt = crypto.getRandomValues(new Uint8Array(16));
    const iv = crypto.getRandomValues(new Uint8Array(12));
    const keyMaterial = await crypto.subtle.importKey('raw', new TextEncoder().encode(cipherKey), 'PBKDF2', false, ['deriveKey']);
    const aesKey = await crypto.subtle.deriveKey(
      { name: 'PBKDF2', salt, iterations: 100000, hash: 'SHA-256' },
      keyMaterial,
      { name: 'AES-GCM', length: 256 },
      false,
      ['encrypt']
    );
    const ciphertext = await crypto.subtle.encrypt({ name: 'AES-GCM', iv }, aesKey, new TextEncoder().encode(cipherPlain));
    const payload = {
      alg: 'AES-256-GCM',
      salt: toHex(salt.buffer),
      iv: toHex(iv.buffer),
      ciphertext: toHex(ciphertext),
    };
    setCipherOut(JSON.stringify(payload, null, 2));
  };

  const handleDecryptAes = async () => {
    try {
      const parsed = JSON.parse(cipherOut);
      const fromHex = (hex: string) => new Uint8Array((hex.match(/.{1,2}/g) || []).map((b) => parseInt(b, 16)));
      const keyMaterial = await crypto.subtle.importKey('raw', new TextEncoder().encode(cipherKey), 'PBKDF2', false, ['deriveKey']);
      const aesKey = await crypto.subtle.deriveKey(
        { name: 'PBKDF2', salt: fromHex(parsed.salt), iterations: 100000, hash: 'SHA-256' },
        keyMaterial,
        { name: 'AES-GCM', length: 256 },
        false,
        ['decrypt']
      );
      const decrypted = await crypto.subtle.decrypt({ name: 'AES-GCM', iv: fromHex(parsed.iv) }, aesKey, fromHex(parsed.ciphertext));
      setCipherPlain(new TextDecoder().decode(decrypted));
    } catch (e) {
      setCipherOut(`Decryption failed (check passphrase/JSON): ${e instanceof Error ? e.message : 'Error'}`);
    }
  };

  const runVulnSense = async () => {
    if (!vulnQuery.trim()) return;
    setVulnLoading(true);
    try {
      const res = await generateContent(`Defensive security engineering checklist for: ${vulnQuery}`, [], {
        model: GEMINI_MODEL_FLASH,
        temperature: 0.2,
        maxOutputTokens: 1500,
      });
      setVulnOut(res.text);
    } catch (err) {
      setVulnOut(err instanceof Error ? err.message : 'Failed to query VulnSense AI');
    } finally {
      setVulnLoading(false);
    }
  };

  const decodeJwt = (token: string) => {
    try {
      const parts = token.split('.');
      if (parts.length < 2) return 'Invalid JWT format (expected 3 dot-separated parts)';
      const dec = (s: string) => JSON.parse(atob(s.replace(/-/g, '+').replace(/_/g, '/')));
      return JSON.stringify({ header: dec(parts[0]), payload: dec(parts[1]) }, null, 2);
    } catch {
      return 'Unable to base64url-decode JWT segments';
    }
  };

  const runTerminalCmd = async (e: React.FormEvent) => {
    e.preventDefault();
    const raw = cmdInput.trim();
    if (!raw) return;
    setCmdInput('');
    const [cmd, ...rest] = raw.split(' ');
    const arg = rest.join(' ');
    const append = (lines: string[]) => setTerminalLog((prev) => [...prev, `> ${raw}`, ...lines]);

    if (cmd === 'clear') {
      setTerminalLog([]);
      return;
    }
    if (cmd === 'help') {
      append([
        'Available commands:',
        '  dns <domain>     - Live A/AAAA/MX/TXT/NS DNS resolution',
        '  headers <url>    - Live HTTP status & security header audit',
        '  hash <text>      - Compute WebCrypto SHA-256 digest',
        '  entropy <secret> - Calculate Shannon entropy bits',
        '  clear            - Clear terminal buffer',
      ]);
      return;
    }
    if (cmd === 'entropy') {
      append([`Entropy: ${calcEntropy(arg)} bits (${arg.length} chars)`]);
      return;
    }
    if (cmd === 'hash') {
      const digest = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(arg));
      append([`SHA-256: ${toHex(digest)}`]);
      return;
    }
    if (cmd === 'dns' && arg) {
      try {
        const res = await lookupDnsRecords(arg);
        append([JSON.stringify(res.records, null, 2)]);
      } catch (err) {
        append([`ERROR: ${err instanceof Error ? err.message : 'DNS lookup failed'}`]);
      }
      return;
    }
    if (cmd === 'headers' && arg) {
      try {
        const res = await inspectHttpTarget(arg);
        append([`HTTP ${res.status} (${res.latencyMs}ms)`, JSON.stringify(res.securityHeaders, null, 2)]);
      } catch (err) {
        append([`ERROR: ${err instanceof Error ? err.message : 'HTTP check failed'}`]);
      }
      return;
    }
    append([`Unknown command "${cmd}". Type "help".`]);
  };

  const generateSecretKey = () => {
    const bytes = crypto.getRandomValues(new Uint8Array(24));
    const key = `bhc_sec_${toHex(bytes.buffer)}`;
    setGeneratedKeys((prev) => [key, ...prev.slice(0, 9)]);
  };

  const filteredTools = securityTools.filter(
    (tool) =>
      tool.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      tool.category.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const entropyBits = calcEntropy(pwInput);

  return (
    <div className="min-h-screen bg-[#020203] text-white pt-10 pb-12 px-6 relative overflow-hidden font-sans">
      <div className="max-w-7xl mx-auto relative z-10 space-y-10">
        <header className="flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-5">
            <button onClick={onBack} className="p-3.5 bg-white/5 rounded-2xl hover:bg-blue-500/15 border border-white/10">
              <ArrowLeftIcon className="w-6 h-6" />
            </button>
            <div>
              <div className="flex items-center gap-3">
                <h1 className="text-3xl font-black italic tracking-tighter uppercase flex items-center gap-2">
                  SEC LAB <ShieldIcon className="w-7 h-7 text-blue-500" />
                </h1>
                <span className="px-3 py-1 bg-blue-500/20 rounded-full border border-blue-500/30 text-[10px] font-black uppercase text-blue-400 tracking-widest">
                  WebCrypto + Live Net
                </span>
              </div>
              <p className="text-xs text-slate-400 uppercase tracking-[0.25em] mt-1">Defensive Security Auditing & Cryptography Workbench</p>
            </div>
          </div>

          <div className="flex gap-2 p-1.5 bg-white/5 border border-white/10 rounded-full">
            {[
              { id: 'tools', label: 'Arsenal', icon: CpuIcon },
              { id: 'terminal', label: 'Kernel Shell', icon: TerminalIcon },
              { id: 'config', label: 'Key Vault', icon: KeyIcon },
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id as 'tools' | 'terminal' | 'config')}
                className={`px-6 py-2.5 rounded-full text-[10px] font-black uppercase tracking-widest flex items-center gap-2 transition-all ${
                  activeTab === tab.id ? 'bg-blue-600 text-white' : 'text-slate-400 hover:text-white'
                }`}
              >
                <tab.icon className="w-4 h-4" />
                {tab.label}
              </button>
            ))}
          </div>
        </header>

        <AnimatePresence mode="wait">
          {activeTab === 'tools' && (
            <motion.div key="tools" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="space-y-8">
              <div className="relative">
                <SearchIcon className="w-5 h-5 text-slate-500 absolute left-5 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Filter defensive tools..."
                  className="w-full bg-[#0a0a0c] border border-white/10 rounded-2xl py-4 pl-14 pr-6 text-sm text-white outline-none focus:border-blue-500"
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
                {filteredTools.map((tool) => {
                  const selected = activeTool === tool.id;
                  return (
                    <button
                      key={tool.id}
                      onClick={() => setActiveTool(tool.id)}
                      className={`text-left rounded-3xl p-6 border transition-all ${
                        selected ? 'bg-blue-600/15 border-blue-500 shadow-lg' : 'bg-white/5 border-white/10 hover:border-white/25'
                      }`}
                    >
                      <div className="flex items-center justify-between mb-4">
                        <div className="w-11 h-11 bg-blue-500/15 rounded-2xl flex items-center justify-center text-blue-400">
                          <CodeIcon className="w-5 h-5" />
                        </div>
                        <span className="text-[10px] font-black uppercase px-2.5 py-1 rounded-full border border-emerald-500/30 text-emerald-400">
                          {tool.status}
                        </span>
                      </div>
                      <h3 className="text-lg font-black uppercase italic text-white">{tool.name}</h3>
                      <p className="text-xs text-slate-400 mt-1 leading-relaxed">{tool.description}</p>
                      <div className="mt-4 pt-3 border-t border-white/10 flex items-center justify-between text-[10px] font-black uppercase text-blue-300">
                        <span>{tool.category}</span>
                        <span className="flex items-center gap-1"><ZapIcon className="w-3.5 h-3.5" /> {selected ? 'ACTIVE' : 'OPEN'}</span>
                      </div>
                    </button>
                  );
                })}
              </div>

              {/* Interactive Tool Execution Panel */}
              <div className="bg-[#0b0d12] border border-blue-500/30 rounded-3xl p-6 md:p-8 space-y-5">
                {activeTool === 'passaudit' && (
                  <div className="space-y-4">
                    <h3 className="text-lg font-black uppercase text-blue-300">PassAudit — Live Entropy & Strength</h3>
                    <input
                      type="text"
                      value={pwInput}
                      onChange={(e) => setPwInput(e.target.value)}
                      className="w-full bg-black/60 border border-white/15 rounded-xl px-4 py-3 text-sm font-mono text-white"
                      placeholder="Type a password to analyze locally (never leaves browser)..."
                    />
                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 text-xs">
                      <div className="p-4 bg-white/5 rounded-2xl"><span className="text-slate-400">Length:</span> <strong className="text-white">{pwInput.length}</strong></div>
                      <div className="p-4 bg-white/5 rounded-2xl"><span className="text-slate-400">Entropy:</span> <strong className="text-cyan-400">{entropyBits} bits</strong></div>
                      <div className="p-4 bg-white/5 rounded-2xl"><span className="text-slate-400">Charset:</span> <strong className="text-white">{/[A-Z]/.test(pwInput) && /[0-9]/.test(pwInput) && /[^a-zA-Z0-9]/.test(pwInput) ? 'Mixed Full' : 'Partial'}</strong></div>
                      <div className="p-4 bg-white/5 rounded-2xl"><span className="text-slate-400">Rating:</span> <strong className={entropyBits >= 75 ? 'text-emerald-400' : entropyBits >= 50 ? 'text-amber-400' : 'text-rose-400'}>{entropyBits >= 75 ? 'STRONG' : entropyBits >= 50 ? 'MODERATE' : 'WEAK'}</strong></div>
                    </div>
                  </div>
                )}

                {activeTool === 'hashforge' && (
                  <div className="space-y-4">
                    <h3 className="text-lg font-black uppercase text-blue-300">HashForge — WebCrypto SHA-256 / SHA-512 / Base64</h3>
                    <textarea
                      rows={3}
                      value={hashInput}
                      onChange={(e) => setHashInput(e.target.value)}
                      className="w-full bg-black/60 border border-white/15 rounded-xl p-4 text-sm font-mono text-white"
                    />
                    <div className="space-y-2 text-xs font-mono">
                      <div className="p-3 bg-white/5 rounded-xl break-all"><strong className="text-blue-400">SHA-256:</strong> {hashes.sha256}</div>
                      <div className="p-3 bg-white/5 rounded-xl break-all"><strong className="text-blue-400">SHA-512:</strong> {hashes.sha512}</div>
                      <div className="p-3 bg-white/5 rounded-xl break-all"><strong className="text-blue-400">Base64:</strong> {hashes.b64}</div>
                    </div>
                  </div>
                )}

                {activeTool === 'netvis' && (
                  <div className="space-y-4">
                    <h3 className="text-lg font-black uppercase text-blue-300">NetAudit — Live DNS & HTTP Security Header Probe</h3>
                    <div className="flex gap-3">
                      <input
                        value={netTarget}
                        onChange={(e) => setNetTarget(e.target.value)}
                        className="flex-grow bg-black/60 border border-white/15 rounded-xl px-4 py-3 text-sm text-white"
                        placeholder="example.com"
                      />
                      <button onClick={runNetAudit} disabled={netLoading} className="px-6 py-3 bg-blue-600 hover:bg-blue-500 rounded-xl text-xs font-black uppercase">
                        {netLoading ? 'Probing...' : 'Probe Target'}
                      </button>
                    </div>
                    {netReport && <pre className="bg-black/70 border border-white/10 rounded-xl p-4 text-xs font-mono text-emerald-300 max-h-72 overflow-auto">{netReport}</pre>}
                  </div>
                )}

                {activeTool === 'metascan' && (
                  <div className="space-y-4">
                    <h3 className="text-lg font-black uppercase text-blue-300">JWT Decoder & File SHA-256 Checksum</h3>
                    <textarea
                      rows={3}
                      value={jwtInput}
                      onChange={(e) => setJwtInput(e.target.value)}
                      className="w-full bg-black/60 border border-white/15 rounded-xl p-3 text-xs font-mono text-white"
                    />
                    <pre className="bg-black/70 border border-white/10 rounded-xl p-4 text-xs font-mono text-cyan-300 overflow-auto">{decodeJwt(jwtInput)}</pre>
                    <div className="pt-2">
                      <label className="text-xs font-bold text-slate-300 mr-3">Compute Local File SHA-256:</label>
                      <input
                        type="file"
                        onChange={async (e) => {
                          const f = e.target.files?.[0];
                          if (!f) return;
                          const buf = await f.arrayBuffer();
                          const digest = await crypto.subtle.digest('SHA-256', buf);
                          setFileChecksum(`${f.name} (${f.size} bytes) -> SHA-256: ${toHex(digest)}`);
                        }}
                        className="text-xs text-slate-300"
                      />
                      {fileChecksum && <p className="mt-2 text-xs font-mono text-emerald-300 break-all">{fileChecksum}</p>}
                    </div>
                  </div>
                )}

                {activeTool === 'cipherstream' && (
                  <div className="space-y-4">
                    <h3 className="text-lg font-black uppercase text-blue-300">CipherStream — AES-256-GCM Encrypt / Decrypt</h3>
                    <div className="grid md:grid-cols-2 gap-4">
                      <input
                        value={cipherKey}
                        onChange={(e) => setCipherKey(e.target.value)}
                        placeholder="Passphrase"
                        className="bg-black/60 border border-white/15 rounded-xl px-4 py-3 text-xs font-mono text-white"
                      />
                      <input
                        value={cipherPlain}
                        onChange={(e) => setCipherPlain(e.target.value)}
                        placeholder="Plaintext"
                        className="bg-black/60 border border-white/15 rounded-xl px-4 py-3 text-xs font-mono text-white"
                      />
                    </div>
                    <div className="flex gap-3">
                      <button onClick={handleEncryptAes} className="px-5 py-2.5 bg-blue-600 rounded-xl text-xs font-black uppercase">Encrypt AES-256-GCM</button>
                      <button onClick={handleDecryptAes} disabled={!cipherOut} className="px-5 py-2.5 bg-emerald-600 disabled:opacity-40 rounded-xl text-xs font-black uppercase">Decrypt Back</button>
                    </div>
                    {cipherOut && <pre className="bg-black/70 border border-white/10 rounded-xl p-4 text-xs font-mono text-amber-300 overflow-auto">{cipherOut}</pre>}
                  </div>
                )}

                {activeTool === 'vulnsense' && (
                  <div className="space-y-4">
                    <h3 className="text-lg font-black uppercase text-blue-300">VulnSense AI — Defensive Mitigation Advisor</h3>
                    <div className="flex gap-3">
                      <input
                        value={vulnQuery}
                        onChange={(e) => setVulnQuery(e.target.value)}
                        className="flex-grow bg-black/60 border border-white/15 rounded-xl px-4 py-3 text-sm text-white"
                      />
                      <button onClick={runVulnSense} disabled={vulnLoading} className="px-6 py-3 bg-blue-600 rounded-xl text-xs font-black uppercase">
                        {vulnLoading ? 'Analyzing...' : 'Generate Defense'}
                      </button>
                    </div>
                    {vulnOut && <pre className="bg-black/70 border border-white/10 rounded-xl p-4 text-xs whitespace-pre-wrap text-slate-200 max-h-80 overflow-auto">{vulnOut}</pre>}
                  </div>
                )}
              </div>
            </motion.div>
          )}

          {activeTab === 'terminal' && (
            <motion.div key="terminal" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="max-w-4xl mx-auto">
              <div className="bg-[#050507] border border-white/15 rounded-3xl p-6 md:p-8 space-y-4 font-mono">
                <div className="flex items-center gap-2 text-xs text-slate-400 border-b border-white/10 pb-3">
                  <ActivityIcon className="w-4 h-4 text-blue-400" />
                  Live Defensive Security Terminal
                </div>
                <div className="h-80 overflow-y-auto space-y-1.5 text-xs text-emerald-300">
                  {terminalLog.map((line, idx) => (
                    <pre key={idx} className="whitespace-pre-wrap break-all">{line}</pre>
                  ))}
                </div>
                <form onSubmit={runTerminalCmd} className="flex gap-2 border-t border-white/10 pt-3">
                  <span className="text-blue-400 py-2">root@bharatcloud:~$</span>
                  <input
                    value={cmdInput}
                    onChange={(e) => setCmdInput(e.target.value)}
                    placeholder='Try "dns github.com" or "headers https://example.com"'
                    className="flex-grow bg-transparent outline-none text-xs text-white"
                  />
                  <button type="submit" className="px-4 py-1.5 bg-blue-600 rounded-lg text-xs font-bold">Run</button>
                </form>
              </div>
            </motion.div>
          )}

          {activeTab === 'config' && (
            <motion.div key="config" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="max-w-3xl mx-auto bg-white/5 border border-white/10 rounded-3xl p-8 space-y-6">
              <div className="flex items-center justify-between">
                <div>
                  <h2 className="text-xl font-black uppercase">Cryptographic Secret Key Vault</h2>
                  <p className="text-xs text-slate-400 mt-1">Generate 192-bit CSPRNG API keys locally using crypto.getRandomValues.</p>
                </div>
                <button onClick={generateSecretKey} className="px-5 py-3 bg-blue-600 hover:bg-blue-500 rounded-xl text-xs font-black uppercase">
                  + Generate Key
                </button>
              </div>
              <div className="space-y-3">
                {generatedKeys.length === 0 ? (
                  <p className="text-xs text-slate-500">No keys generated yet. Click Generate Key above.</p>
                ) : (
                  generatedKeys.map((k, idx) => (
                    <div key={k} className="flex items-center justify-between p-4 bg-black/50 border border-white/10 rounded-2xl font-mono text-xs">
                      <span className="truncate mr-4 text-emerald-300">{k}</span>
                      <button
                        onClick={() => {
                          navigator.clipboard.writeText(k);
                          setCopiedIdx(idx);
                          setTimeout(() => setCopiedIdx(null), 1500);
                        }}
                        className="px-3 py-1.5 bg-white/10 rounded-lg flex items-center gap-1.5 text-[11px] shrink-0"
                      >
                        {copiedIdx === idx ? <CheckIcon className="w-3.5 h-3.5 text-emerald-400" /> : <CopyIcon className="w-3.5 h-3.5" />}
                        {copiedIdx === idx ? 'Copied' : 'Copy'}
                      </button>
                    </div>
                  ))
                )}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
};
