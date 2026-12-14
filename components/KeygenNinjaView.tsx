import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  SearchIcon, KeyIcon, ShieldIcon,
  ArrowLeftIcon, TerminalIcon, CpuIcon,
  ActivityIcon, CheckCircleIcon,
  DownloadIcon, CopyIcon, PlusIcon
} from './icons';

interface LicenseEntry {
  id: string;
  name: string;
  platform: 'Windows' | 'Mac' | 'Linux' | 'Cloud';
  version: string;
  date: string;
  format: string;
  keyValue: string;
}

const STORAGE_KEY = 'bharatcloud_license_vault_v1';

const generateCsprngSegment = (len: number, charset = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789') => {
  const bytes = new Uint8Array(len);
  window.crypto.getRandomValues(bytes);
  let out = '';
  for (let i = 0; i < len; i++) {
    out += charset[bytes[i] % charset.length];
  }
  return out;
};

const createFormattedKey = (format: string) => {
  if (format === 'UUID-v4') return window.crypto.randomUUID().toUpperCase();
  if (format === 'API-Token') return `bcloud_live_${generateCsprngSegment(24, 'abcdefghijklmnopqrstuvwxyz0123456789')}`;
  return `${generateCsprngSegment(5)}-${generateCsprngSegment(5)}-${generateCsprngSegment(5)}-${generateCsprngSegment(5)}`;
};

const initialEntries: LicenseEntry[] = [
  { id: '1', name: 'Bharatcloud Enterprise Node', platform: 'Linux', version: 'v4.2 LTS', date: '2026-06-01', format: 'Serial-20', keyValue: createFormattedKey('Serial-20') },
  { id: '2', name: 'Studio Creative Suite Seat', platform: 'Mac', version: 'v2026.1', date: '2026-05-20', format: 'Serial-20', keyValue: createFormattedKey('Serial-20') },
  { id: '3', name: 'Edge Gateway Webhook Key', platform: 'Cloud', version: 'v3.0', date: '2026-05-14', format: 'API-Token', keyValue: createFormattedKey('API-Token') },
  { id: '4', name: 'Workstation Endpoint Agent', platform: 'Windows', version: 'v11.4', date: '2026-04-28', format: 'UUID-v4', keyValue: createFormattedKey('UUID-v4') },
];

export const KeygenNinjaView: React.FC<{ onBack: () => void }> = ({ onBack }) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [platformFilter, setPlatformFilter] = useState<string>('All');
  const [entries, setEntries] = useState<LicenseEntry[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      return saved ? JSON.parse(saved) : initialEntries;
    } catch {
      return initialEntries;
    }
  });
  const [selectedEntry, setSelectedEntry] = useState<LicenseEntry | null>(null);
  const [isCopying, setIsCopying] = useState(false);
  const [newProductName, setNewProductName] = useState('');
  const [newFormat, setNewFormat] = useState<'Serial-20' | 'UUID-v4' | 'API-Token'>('Serial-20');
  const [newPlatform, setNewPlatform] = useState<LicenseEntry['platform']>('Cloud');

  useEffect(() => {
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify(entries)); } catch {}
  }, [entries]);

  const filteredEntries = entries.filter(s => {
    const matchesSearch = s.name.toLowerCase().includes(searchQuery.toLowerCase()) || s.keyValue.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesPlatform = platformFilter === 'All' || s.platform === platformFilter;
    return matchesSearch && matchesPlatform;
  });

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text);
    setIsCopying(true);
    setTimeout(() => setIsCopying(false), 1800);
  };

  const handleGenerateNew = (e: React.FormEvent) => {
    e.preventDefault();
    const label = newProductName.trim() || `Custom App License #${entries.length + 1}`;
    const entry: LicenseEntry = {
      id: `lic_${Date.now()}`,
      name: label,
      platform: newPlatform,
      version: 'v1.0',
      date: new Date().toISOString().slice(0, 10),
      format: newFormat,
      keyValue: createFormattedKey(newFormat),
    };
    setEntries((prev) => [entry, ...prev]);
    setSelectedEntry(entry);
    setNewProductName('');
  };

  const regenerateKey = (entry: LicenseEntry) => {
    const freshKey = createFormattedKey(entry.format);
    const updated = { ...entry, keyValue: freshKey, date: new Date().toISOString().slice(0, 10) };
    setEntries((prev) => prev.map((e) => (e.id === entry.id ? updated : e)));
    setSelectedEntry(updated);
  };

  const downloadLicenseFile = (entry: LicenseEntry) => {
    const body = `BHARATCLOUDAI CRYPTOGRAPHIC LICENSE CERTIFICATE\nProduct: ${entry.name}\nPlatform: ${entry.platform}\nFormat: ${entry.format}\nIssued: ${entry.date}\nKey: ${entry.keyValue}\n`;
    const blob = new Blob([body], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${entry.name.toLowerCase().replace(/[^a-z0-9]+/g, '_')}.lic`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="min-h-screen bg-[#050608] text-white pt-10 pb-12 px-6 relative overflow-hidden font-mono">
      <div className="max-w-7xl mx-auto relative z-10">
        <header className="flex flex-col md:flex-row items-center justify-between mb-12 gap-8">
          <div className="flex items-center gap-6">
            <button
              onClick={selectedEntry ? () => setSelectedEntry(null) : onBack}
              className="p-4 bg-white/5 rounded-2xl hover:bg-white/10 transition-all border border-white/10 group"
            >
              <ArrowLeftIcon className="w-6 h-6 group-hover:-translate-x-1 transition-transform" />
            </button>
            <div>
              <div className="flex items-center gap-4">
                <h1 className="text-4xl font-black tracking-tighter uppercase text-white">KEYGEN NINJA</h1>
                <div className="hidden sm:block px-3 py-1 bg-emerald-500/10 border border-emerald-500/20 text-[10px] font-black uppercase text-emerald-400 tracking-widest">CSPRNG ACTIVE</div>
              </div>
              <span className="text-[10px] font-bold text-slate-500 uppercase tracking-[0.4em] mt-2 block">WebCrypto License & Token Generator</span>
            </div>
          </div>
          <span className="text-xs font-bold text-slate-400 uppercase">{entries.length} Keys in Local Vault</span>
        </header>

        {/* Generator Form */}
        <form onSubmit={handleGenerateNew} className="bg-white/5 border border-white/10 rounded-3xl p-6 mb-10 grid grid-cols-1 md:grid-cols-4 gap-4">
          <input
            type="text"
            value={newProductName}
            onChange={(e) => setNewProductName(e.target.value)}
            placeholder="App / Service Name (e.g. SaaS Pro Seat)"
            className="px-4 py-3 rounded-xl bg-black/50 border border-white/15 text-xs text-white outline-none focus:border-rose-500"
          />
          <select
            value={newPlatform}
            onChange={(e) => setNewPlatform(e.target.value as LicenseEntry['platform'])}
            className="px-4 py-3 rounded-xl bg-black/50 border border-white/15 text-xs text-white"
          >
            <option value="Cloud">Cloud</option>
            <option value="Linux">Linux</option>
            <option value="Windows">Windows</option>
            <option value="Mac">Mac</option>
          </select>
          <select
            value={newFormat}
            onChange={(e) => setNewFormat(e.target.value as 'Serial-20' | 'UUID-v4' | 'API-Token')}
            className="px-4 py-3 rounded-xl bg-black/50 border border-white/15 text-xs text-white"
          >
            <option value="Serial-20">20-Char License Key</option>
            <option value="UUID-v4">UUID v4 Identifier</option>
            <option value="API-Token">Bearer API Token</option>
          </select>
          <button
            type="submit"
            className="px-6 py-3 bg-rose-600 hover:bg-rose-500 text-white rounded-xl font-black uppercase text-xs tracking-wider flex items-center justify-center gap-2"
          >
            <PlusIcon className="w-4 h-4" /> Generate Key
          </button>
        </form>

        <AnimatePresence mode="wait">
          {!selectedEntry ? (
            <motion.div key="list" initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} className="space-y-8">
              <div className="bg-[#0c0e12]/80 border border-white/10 rounded-2xl p-3 flex items-center">
                <SearchIcon className="w-5 h-5 text-slate-500 ml-3" />
                <input
                  type="text"
                  placeholder="Filter stored keys by application or prefix..."
                  className="bg-transparent border-none outline-none text-sm font-bold w-full text-white px-4"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                />
              </div>

              <div className="bg-white/5 border border-white/10 rounded-[2.5rem] overflow-hidden">
                <div className="p-8 border-b border-white/10 flex flex-wrap items-center justify-between gap-4">
                  <h3 className="text-lg font-black uppercase italic text-white flex items-center gap-3">
                    <TerminalIcon className="w-5 h-5 text-indigo-400" />
                    Issued Cryptographic Keys
                  </h3>
                  <div className="flex flex-wrap gap-2">
                    {['All', 'Cloud', 'Linux', 'Windows', 'Mac'].map(tab => (
                      <button
                        key={tab}
                        onClick={() => setPlatformFilter(tab)}
                        className={`px-4 py-2 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all ${
                          platformFilter === tab ? 'bg-rose-600 text-white' : 'bg-white/5 text-slate-400 hover:text-white'
                        }`}
                      >
                        {tab}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="divide-y divide-white/5">
                  {filteredEntries.map(entry => (
                    <div
                      key={entry.id}
                      onClick={() => setSelectedEntry(entry)}
                      className="p-6 md:p-8 flex flex-col md:flex-row items-start md:items-center justify-between hover:bg-white/[0.03] transition-colors cursor-pointer gap-4"
                    >
                      <div className="flex items-center gap-6">
                        <div className="w-12 h-12 bg-white/5 rounded-2xl flex items-center justify-center text-rose-500 border border-white/10">
                          <KeyIcon className="w-6 h-6" />
                        </div>
                        <div>
                          <h4 className="text-base font-black text-white uppercase italic">{entry.name}</h4>
                          <div className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mt-1">
                            {entry.platform} • {entry.format} • {entry.date}
                          </div>
                        </div>
                      </div>

                      <div className="flex items-center gap-4">
                        <code className="text-xs text-emerald-400 bg-black/50 px-3 py-1.5 rounded-lg border border-white/10">{entry.keyValue}</code>
                        <button
                          type="button"
                          onClick={(e) => { e.stopPropagation(); copyToClipboard(entry.keyValue); }}
                          className="p-2.5 bg-white/5 hover:bg-white/15 rounded-xl border border-white/10"
                          title="Copy Key"
                        >
                          <CopyIcon className="w-4 h-4 text-slate-300" />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          ) : (
            <motion.div
              key="detail"
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              className="bg-[#0c0e12] border border-white/10 rounded-[3rem] p-10 md:p-16 space-y-10 shadow-2xl"
            >
              <div className="flex flex-wrap items-center justify-between gap-6">
                <div>
                  <h2 className="text-4xl font-black text-white uppercase italic tracking-tighter mb-2">{selectedEntry.name}</h2>
                  <div className="flex gap-3 text-xs text-slate-400">
                    <span className="px-3 py-1 bg-white/5 rounded-full">{selectedEntry.platform}</span>
                    <span className="px-3 py-1 bg-white/5 rounded-full">{selectedEntry.format}</span>
                    <span className="px-3 py-1 bg-emerald-500/10 text-emerald-400 rounded-full">Issued {selectedEntry.date}</span>
                  </div>
                </div>
                <div className="flex gap-3">
                  <button
                    onClick={() => regenerateKey(selectedEntry)}
                    className="px-5 py-3 bg-white/10 hover:bg-white/20 rounded-xl text-xs font-bold uppercase flex items-center gap-2"
                  >
                    <ActivityIcon className="w-4 h-4" /> Rotate Key
                  </button>
                  <button
                    onClick={() => downloadLicenseFile(selectedEntry)}
                    className="px-5 py-3 bg-rose-600 hover:bg-rose-500 rounded-xl text-xs font-bold uppercase flex items-center gap-2"
                  >
                    <DownloadIcon className="w-4 h-4" /> Export .lic
                  </button>
                </div>
              </div>

              <div className="p-8 bg-white/5 border border-white/10 rounded-3xl flex flex-col md:flex-row items-center justify-between gap-6">
                <div className="space-y-2">
                  <div className="text-xs font-black text-rose-500 uppercase tracking-widest flex items-center gap-2">
                    <ShieldIcon className="w-4 h-4" /> Generated Key (CSPRNG)
                  </div>
                  <div className="text-2xl md:text-4xl font-black text-white tracking-wider break-all">{selectedEntry.keyValue}</div>
                </div>
                <button
                  onClick={() => copyToClipboard(selectedEntry.keyValue)}
                  className="px-6 py-4 bg-emerald-600 hover:bg-emerald-500 rounded-2xl text-xs font-black uppercase tracking-wider flex items-center gap-2 shrink-0"
                >
                  {isCopying ? <CheckCircleIcon className="w-4 h-4" /> : <CopyIcon className="w-4 h-4" />}
                  {isCopying ? 'Copied!' : 'Copy Key'}
                </button>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-xs text-slate-400">
                <div className="p-6 bg-white/5 rounded-2xl border border-white/5 space-y-2">
                  <div className="text-white font-bold uppercase flex items-center gap-2"><CpuIcon className="w-4 h-4 text-indigo-400" /> Entropy Guarantee</div>
                  <p>Generated strictly in-browser via WebCrypto `window.crypto.getRandomValues()` with zero external transmission.</p>
                </div>
                <div className="p-6 bg-white/5 rounded-2xl border border-white/5 space-y-2">
                  <div className="text-white font-bold uppercase flex items-center gap-2"><CheckCircleIcon className="w-4 h-4 text-emerald-400" /> Ready for Integration</div>
                  <p>Download as a structured `.lic` certificate or rotate at any time for key hygiene compliance.</p>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
};
