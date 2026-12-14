import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  ArrowLeftIcon, SearchIcon, UserIcon,
  GlobeIcon, ActivityIcon, DownloadIcon,
  ExternalLinkIcon, ShieldIcon, TerminalIcon,
  ZapIcon, CheckCircleIcon, AlertCircleIcon
} from './icons';
import { checkOsintProfiles } from '../services/geminiService';

interface SearchResult {
  platform: string;
  category: string;
  status: 'found' | 'not_found' | 'error';
  httpStatus?: number;
  url: string;
}

export const WhatsMyNameView: React.FC<{ onBack: () => void }> = ({ onBack }) => {
  const [username, setUsername] = useState('');
  const [isSearching, setIsSearching] = useState(false);
  const [results, setResults] = useState<SearchResult[]>([]);
  const [activeFilter, setActiveFilter] = useState('All');
  const [error, setError] = useState<string | null>(null);
  const [scannedTarget, setScannedTarget] = useState<string | null>(null);

  const categories = ['All', 'Found Only', ...Array.from(new Set(results.map((r) => r.category)))];

  const handleSearch = async () => {
    const clean = username.trim();
    if (!clean || isSearching) return;

    setIsSearching(true);
    setError(null);
    setResults([]);
    setScannedTarget(clean);

    try {
      const data = await checkOsintProfiles(clean);
      const list: SearchResult[] = Array.isArray(data.results) ? data.results : [];
      setResults(list);
      setActiveFilter('All');
    } catch (err) {
      setError(err instanceof Error ? err.message : 'OSINT enumeration failed');
    } finally {
      setIsSearching(false);
    }
  };

  const filteredResults = results.filter((r) => {
    if (activeFilter === 'All') return true;
    if (activeFilter === 'Found Only') return r.status === 'found';
    return r.category === activeFilter;
  });

  const stats = {
    total: results.length,
    found: results.filter((r) => r.status === 'found').length,
    notFound: results.filter((r) => r.status === 'not_found').length,
    errors: results.filter((r) => r.status === 'error').length,
  };

  const exportCsv = () => {
    if (results.length === 0) return;
    const header = 'Username,Platform,Category,Status,HTTP_Status,Profile_URL\n';
    const rows = results
      .map((r) =>
        [
          scannedTarget || username,
          r.platform,
          r.category,
          r.status,
          r.httpStatus ?? '',
          r.url,
        ]
          .map((v) => `"${String(v).replace(/"/g, '""')}"`)
          .join(',')
      )
      .join('\n');
    const blob = new Blob([header + rows], { type: 'text/csv;charset=utf-8' });
    const link = document.createElement('a');
    link.href = URL.createObjectURL(blob);
    link.download = `osint-${scannedTarget || 'report'}.csv`;
    link.click();
    URL.revokeObjectURL(link.href);
  };

  const exportJson = () => {
    if (results.length === 0) return;
    const blob = new Blob([JSON.stringify({ username: scannedTarget, checkedAt: new Date().toISOString(), results }, null, 2)], {
      type: 'application/json',
    });
    const link = document.createElement('a');
    link.href = URL.createObjectURL(blob);
    link.download = `osint-${scannedTarget || 'report'}.json`;
    link.click();
    URL.revokeObjectURL(link.href);
  };

  return (
    <div className="min-h-screen bg-[#020408] text-white pt-12 pb-12 px-6 relative overflow-hidden font-sans">
      <div className="fixed inset-0 pointer-events-none -z-10 opacity-20 bg-[linear-gradient(rgba(0,255,255,0.05)_1px,transparent_1px),linear-gradient(90deg,rgba(0,255,255,0.05)_1px,transparent_1px)] bg-[size:40px_40px]"></div>

      <div className="max-w-7xl mx-auto relative z-10">
        <header className="flex flex-col md:flex-row items-center justify-between mb-12 gap-8">
          <div className="flex items-center gap-6">
            <button
              onClick={onBack}
              className="p-4 bg-white/5 rounded-2xl hover:bg-white/10 transition-all border border-white/10 group backdrop-blur-3xl"
            >
              <ArrowLeftIcon className="w-6 h-6 group-hover:-translate-x-1 transition-transform" />
            </button>
            <div>
              <div className="flex items-center gap-4">
                <h1 className="text-3xl md:text-4xl font-black italic tracking-tighter uppercase text-white flex items-center gap-3">
                  WHATS MY NAME
                  <TerminalIcon className="w-8 h-8 text-cyan-400" />
                </h1>
                <div className="px-3 py-1 bg-cyan-400/20 rounded-full border border-cyan-400/30 text-[10px] font-black uppercase text-cyan-400 tracking-widest leading-none">
                  Live OSINT Probe
                </div>
              </div>
              <span className="text-[11px] font-medium text-slate-400 uppercase tracking-[0.35em] mt-1 block">
                Real-Time HTTP Multi-Platform Username Enumeration
              </span>
            </div>
          </div>

          <div className="flex items-center gap-6 p-1 bg-white/5 border border-white/10 rounded-2xl backdrop-blur-xl">
            <div className="px-6 py-2 border-r border-white/10">
              <div className="text-[9px] font-black text-slate-500 uppercase tracking-widest mb-1">Probe Engine</div>
              <div className="flex items-center gap-2">
                <div className={`w-2 h-2 rounded-full animate-pulse ${isSearching ? 'bg-cyan-400' : 'bg-emerald-400'}`}></div>
                <span className="text-[10px] font-black uppercase text-white tracking-widest">{isSearching ? 'Probing HTTP' : 'Ready'}</span>
              </div>
            </div>
            <div className="px-6 py-2">
              <div className="text-[9px] font-black text-slate-500 uppercase tracking-widest mb-1">Live Checks</div>
              <span className="text-[10px] font-black uppercase text-white tracking-widest">8 Direct Endpoints</span>
            </div>
          </div>
        </header>

        <div className="mb-10 relative group max-w-4xl mx-auto">
          <div className="relative flex flex-col sm:flex-row items-center p-2 bg-[#0a0f18] border border-white/10 rounded-[2rem] shadow-2xl gap-2">
            <div className="flex items-center w-full">
              <div className="p-4 bg-white/5 rounded-full mx-2">
                <UserIcon className="w-6 h-6 text-cyan-400" />
              </div>
              <input
                type="text"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && handleSearch()}
                placeholder="Enter handle (e.g. torvalds, octocat, gaearon)"
                className="flex-grow bg-transparent border-none focus:outline-none text-lg font-bold text-white placeholder:text-slate-600 px-3 py-3"
              />
            </div>
            <button
              onClick={handleSearch}
              disabled={isSearching || !username.trim()}
              className="w-full sm:w-auto px-8 py-4 bg-cyan-500 text-black rounded-[1.5rem] font-black uppercase text-xs tracking-[0.2em] hover:bg-cyan-300 disabled:opacity-50 transition-all flex items-center justify-center gap-3 shrink-0"
            >
              {isSearching ? <ActivityIcon className="w-4 h-4 animate-spin" /> : <SearchIcon className="w-4 h-4" />}
              {isSearching ? 'Scanning...' : 'Scan Live'}
            </button>
          </div>
          {error && (
            <div className="mt-4 p-4 rounded-2xl bg-rose-500/10 border border-rose-500/30 text-rose-300 text-xs font-semibold flex items-center gap-2">
              <AlertCircleIcon className="w-4 h-4 shrink-0" />
              {error}
            </div>
          )}
        </div>

        {results.length > 0 && (
          <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} className="mb-10 grid grid-cols-2 md:grid-cols-4 gap-5">
            {[
              { label: 'Platforms Checked', value: stats.total, color: 'text-cyan-400', icon: ZapIcon },
              { label: 'Profiles Found', value: stats.found, color: 'text-emerald-400', icon: CheckCircleIcon },
              { label: 'Not Found (404)', value: stats.notFound, color: 'text-slate-400', icon: ShieldIcon },
              { label: 'Probe Errors', value: stats.errors, color: 'text-rose-400', icon: AlertCircleIcon },
            ].map((stat, i) => (
              <div key={i} className="bg-white/5 border border-white/10 p-6 rounded-3xl">
                <div className="flex items-center justify-between mb-3">
                  <stat.icon className={`w-5 h-5 ${stat.color}`} />
                  <div className="text-[9px] font-black text-slate-400 uppercase tracking-[0.2em]">{stat.label}</div>
                </div>
                <div className={`text-3xl font-black italic tracking-tighter ${stat.color}`}>{stat.value}</div>
              </div>
            ))}
          </motion.div>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          <div className="lg:col-span-3 space-y-6">
            <div className="bg-white/5 border border-white/10 rounded-[2rem] p-6">
              <div className="flex items-center gap-3 mb-5">
                <GlobeIcon className="w-5 h-5 text-cyan-400" />
                <h3 className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Filter Results</h3>
              </div>
              <div className="space-y-2">
                {categories.map((cat) => (
                  <button
                    key={cat}
                    onClick={() => setActiveFilter(cat)}
                    className={`w-full text-left px-4 py-3 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all ${
                      activeFilter === cat ? 'bg-cyan-500 text-black' : 'text-slate-400 hover:text-white hover:bg-white/5'
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>
            </div>

            <div className="p-6 bg-gradient-to-br from-cyan-900/40 to-blue-900/40 border border-cyan-400/20 rounded-[2rem] space-y-4">
              <DownloadIcon className="w-7 h-7 text-cyan-400" />
              <h4 className="text-lg font-black italic text-white uppercase">Intel Export</h4>
              <p className="text-[11px] text-slate-300 leading-relaxed">Download verified HTTP reachability records in CSV or JSON format.</p>
              <div className="space-y-2">
                <button
                  onClick={exportCsv}
                  disabled={results.length === 0}
                  className="w-full py-3 bg-white text-black rounded-xl font-black uppercase text-[10px] tracking-widest hover:bg-cyan-200 disabled:opacity-40 transition-all"
                >
                  Download CSV
                </button>
                <button
                  onClick={exportJson}
                  disabled={results.length === 0}
                  className="w-full py-3 bg-white/10 text-white rounded-xl font-black uppercase text-[10px] tracking-widest hover:bg-white/20 disabled:opacity-40 transition-all"
                >
                  Download JSON
                </button>
              </div>
            </div>
          </div>

          <div className="lg:col-span-9 bg-white/5 border border-white/10 rounded-[2.5rem] overflow-hidden flex flex-col min-h-[500px]">
            <div className="p-6 md:p-8 border-b border-white/10 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <ActivityIcon className="w-6 h-6 text-cyan-400" />
                <h2 className="text-lg font-black uppercase italic tracking-tighter">
                  Live Scan Matrix {scannedTarget ? `• @${scannedTarget}` : ''}
                </h2>
              </div>
            </div>

            <div className="flex-grow overflow-auto p-6 md:p-8">
              {isSearching ? (
                <div className="h-full flex flex-col items-center justify-center py-20 gap-4">
                  <ActivityIcon className="w-12 h-12 text-cyan-400 animate-spin" />
                  <p className="text-xs font-black uppercase tracking-widest text-cyan-300">Querying live public endpoints...</p>
                </div>
              ) : results.length === 0 ? (
                <div className="h-full flex flex-col items-center justify-center text-center opacity-50 py-20">
                  <TerminalIcon className="w-14 h-14 mb-4" />
                  <div className="text-xs font-black uppercase tracking-widest">Awaiting Target Handle</div>
                  <div className="text-[11px] text-slate-400 mt-2">Enter any public handle above to verify active profiles across GitHub, GitLab, Reddit, PyPI, HackerNews & more.</div>
                </div>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <AnimatePresence mode="popLayout">
                    {filteredResults.map((res, i) => (
                      <motion.div
                        key={res.platform}
                        initial={{ opacity: 0, scale: 0.96 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ delay: i * 0.03 }}
                        className={`p-5 rounded-2xl border flex items-center justify-between transition-all ${
                          res.status === 'found'
                            ? 'bg-emerald-400/10 border-emerald-400/30'
                            : res.status === 'error'
                            ? 'bg-rose-400/10 border-rose-400/30'
                            : 'bg-white/5 border-white/10 opacity-75'
                        }`}
                      >
                        <div className="flex items-center gap-4">
                          <div className={`p-3 rounded-xl ${
                            res.status === 'found' ? 'bg-emerald-400/20 text-emerald-300' :
                            res.status === 'error' ? 'bg-rose-400/20 text-rose-300' :
                            'bg-white/5 text-slate-500'
                          }`}>
                            {res.status === 'found' ? <CheckCircleIcon className="w-5 h-5" /> : <ShieldIcon className="w-5 h-5" />}
                          </div>
                          <div>
                            <div className="text-sm font-black text-white">{res.platform}</div>
                            <div className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">
                              {res.category} • {res.status === 'found' ? `Active (HTTP ${res.httpStatus || 200})` : res.status === 'error' ? 'Timeout/Blocked' : `Not Found (${res.httpStatus || 404})`}
                            </div>
                          </div>
                        </div>

                        {res.status === 'found' && (
                          <a
                            href={res.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="p-2.5 bg-emerald-500/20 text-emerald-200 rounded-xl hover:bg-cyan-500 hover:text-black transition-all"
                            title="Open Verified Profile"
                          >
                            <ExternalLinkIcon className="w-4 h-4" />
                          </a>
                        )}
                      </motion.div>
                    ))}
                  </AnimatePresence>
                </div>
              )}
            </div>
          </div>
        </div>

        <footer className="mt-16 pt-8 border-t border-white/10 flex flex-col md:flex-row items-center justify-between gap-4 opacity-60">
          <div className="flex items-center gap-3">
            <ShieldIcon className="w-5 h-5 text-cyan-400" />
            <span className="text-[10px] font-black uppercase tracking-[0.3em]">Server-Verified Public Handle Enumeration</span>
          </div>
          <span className="text-[10px] font-bold uppercase tracking-widest text-slate-400">
            Queries public HTTP endpoints only • No credentials stored
          </span>
        </footer>
      </div>
    </div>
  );
};
