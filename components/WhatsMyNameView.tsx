
import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  ArrowLeftIcon, SearchIcon, UserIcon, 
  GlobeIcon, ActivityIcon, DownloadIcon,
  ExternalLinkIcon, ShieldIcon, TerminalIcon,
  ZapIcon, CheckCircleIcon
} from './icons';

interface SearchResult {
  id: string;
  platform: string;
  category: string;
  status: 'searching' | 'found' | 'not_found' | 'error';
  url?: string;
}

const mockPlatforms = [
  { name: 'GitHub', category: 'Tech' },
  { name: 'Twitter', category: 'Social' },
  { name: 'Instagram', category: 'Social' },
  { name: 'Reddit', category: 'Social' },
  { name: 'LinkedIn', category: 'Professional' },
  { name: 'Steam', category: 'Gaming' },
  { name: 'Twitch', category: 'Entertainment' },
  { name: 'Spotify', category: 'Entertainment' },
  { name: 'Pinterest', category: 'Creative' },
  { name: 'Medium', category: 'Creative' },
  { name: 'Dev.to', category: 'Tech' },
  { name: 'Behance', category: 'Creative' },
  { name: 'Dribbble', category: 'Creative' },
  { name: 'Vimeo', category: 'Entertainment' },
  { name: 'TikTok', category: 'Social' },
  { name: 'Discord', category: 'Social' },
  { name: 'SoundCloud', category: 'Entertainment' },
  { name: 'Flickr', category: 'Social' },
  { name: 'Tumblr', category: 'Social' },
  { name: 'Quora', category: 'Social' },
];

export const WhatsMyNameView: React.FC<{ onBack: () => void }> = ({ onBack }) => {
  const [username, setUsername] = useState('');
  const [isSearching, setIsSearching] = useState(false);
  const [results, setResults] = useState<SearchResult[]>([]);
  const [activeFilter, setActiveFilter] = useState('All');
  const [progress, setProgress] = useState(0);

  const categories = ['All', ...new Set(mockPlatforms.map(p => p.category))];

  const handleSearch = () => {
    if (!username.trim()) return;
    
    setIsSearching(true);
    setProgress(0);
    setResults(mockPlatforms.map((p, i) => ({
      id: i.toString(),
      platform: p.name,
      category: p.category,
      status: 'searching'
    })));

    let completed = 0;
    const interval = setInterval(() => {
      completed += 1;
      const progressValue = Math.round((completed / mockPlatforms.length) * 100);
      setProgress(progressValue);

      setResults(prev => prev.map((res, idx) => {
        if (idx === completed - 1) {
          // Simulate randomized results
          const rand = Math.random();
          let status: SearchResult['status'] = 'not_found';
          if (rand > 0.7) status = 'found';
          else if (rand < 0.05) status = 'error';
          
          return {
            ...res,
            status,
            url: status === 'found' ? `https://${res.platform.toLowerCase()}.com/${username}` : undefined
          };
        }
        return res;
      }));

      if (completed >= mockPlatforms.length) {
        clearInterval(interval);
        setIsSearching(false);
      }
    }, 150);
  };

  const filteredResults = activeFilter === 'All' 
    ? results 
    : results.filter(r => r.category === activeFilter);

  const stats = {
    total: results.length,
    found: results.filter(r => r.status === 'found').length,
    notFound: results.filter(r => r.status === 'not_found').length,
    errors: results.filter(r => r.status === 'error').length,
  };

  return (
    <div className="min-h-screen bg-[#020408] text-white pt-24 pb-12 px-6 relative overflow-hidden font-sans">
      {/* OSINT Grid Overlay */}
      <div className="fixed inset-0 pointer-events-none -z-10 opacity-20 bg-[linear-gradient(rgba(0,255,255,0.05)_1px,transparent_1px),linear-gradient(90deg,rgba(0,255,255,0.05)_1px,transparent_1px)] bg-[size:40px_40px]"></div>
      
      {/* Background Ambience */}
      <div className="fixed inset-0 pointer-events-none -z-10">
        <div className="absolute top-1/4 right-1/4 w-[600px] h-[600px] bg-cyan-500/5 blur-[120px] rounded-full"></div>
        <div className="absolute bottom-1/4 left-1/4 w-[500px] h-[500px] bg-blue-500/5 blur-[100px] rounded-full"></div>
      </div>

      <div className="max-w-7xl mx-auto relative z-10">
        {/* Header */}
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
                 <h1 className="text-4xl font-black italic tracking-tighter uppercase text-white flex items-center gap-3">
                   WHATS MY NAME
                   <TerminalIcon className="w-8 h-8 text-cyan-400" />
                 </h1>
                 <div className="px-3 py-1 bg-cyan-400/20 rounded-full border border-cyan-400/30 text-[10px] font-black uppercase text-cyan-400 tracking-widest leading-none">OSINT Engine</div>
              </div>
              <span className="text-[11px] font-medium text-slate-500 uppercase tracking-[0.5em] mt-1 block">Username Enumeration & Multi-Platform Intelligence</span>
            </div>
          </div>

          <div className="flex items-center gap-6 p-1 bg-white/5 border border-white/10 rounded-2xl backdrop-blur-xl">
             <div className="px-6 py-2 border-r border-white/10">
                <div className="text-[9px] font-black text-slate-500 uppercase tracking-widest mb-1">Status</div>
                <div className="flex items-center gap-2">
                   <div className={`w-2 h-2 rounded-full animate-pulse ${isSearching ? 'bg-cyan-400' : 'bg-emerald-400'}`}></div>
                   <span className="text-[10px] font-black uppercase text-white tracking-widest">{isSearching ? 'Scanning' : 'Secure'}</span>
                </div>
             </div>
             <div className="px-6 py-2">
                <div className="text-[9px] font-black text-slate-500 uppercase tracking-widest mb-1">Index Size</div>
                <span className="text-[10px] font-black uppercase text-white tracking-widest">3,400+ Platforms</span>
             </div>
          </div>
        </header>

        {/* Search Bar Section */}
        <div className="mb-12 relative group max-w-4xl mx-auto">
           <div className="absolute inset-0 bg-cyan-400/10 blur-[40px] rounded-full opacity-0 group-focus-within:opacity-100 transition-opacity"></div>
           <div className="relative flex items-center p-2 bg-[#0a0f18] border border-white/10 rounded-[2.5rem] shadow-2xl backdrop-blur-3xl">
              <div className="p-4 bg-white/5 rounded-full mx-2">
                 <UserIcon className="w-6 h-6 text-cyan-400" />
              </div>
              <input 
                type="text"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && handleSearch()}
                placeholder="Target Username (e.g. sherlock123)"
                className="flex-grow bg-transparent border-none focus:ring-0 text-xl font-bold text-white placeholder:text-slate-700 italic px-4"
              />
              <button 
                onClick={handleSearch}
                disabled={isSearching || !username.trim()}
                className={`px-10 py-5 bg-cyan-500 text-black rounded-[2rem] font-black uppercase text-xs tracking-[0.2em] hover:bg-cyan-300 transition-all flex items-center gap-4 ${isSearching ? 'opacity-50 cursor-wait' : ''}`}
              >
                 {isSearching ? <ActivityIcon className="w-4 h-4 animate-spin" /> : <SearchIcon className="w-4 h-4" />}
                 {isSearching ? 'Enumerating' : 'Scan Network'}
              </button>
           </div>
        </div>

        {/* Dash/Stats Display */}
        {results.length > 0 && (
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-12 grid grid-cols-2 md:grid-cols-4 gap-6"
          >
             {[
               { label: 'Network Scan', value: `${progress}%`, color: 'text-cyan-400', icon: ZapIcon },
               { label: 'Targets Identified', value: stats.found, color: 'text-emerald-400', icon: CheckCircleIcon },
               { label: 'Negative Returns', value: stats.notFound, color: 'text-slate-500', icon: ShieldIcon },
               { label: 'Network Errors', value: stats.errors, color: 'text-rose-400', icon: ShieldIcon }
             ].map((stat, i) => (
               <div key={i} className="bg-white/5 border border-white/10 p-6 rounded-3xl backdrop-blur-xl">
                  <div className="flex items-center justify-between mb-4">
                     <stat.icon className={`w-5 h-5 ${stat.color}`} />
                     <div className="text-[9px] font-black text-slate-500 uppercase tracking-[0.2em]">{stat.label}</div>
                  </div>
                  <div className={`text-3xl font-black italic tracking-tighter ${stat.color}`}>{stat.value}</div>
               </div>
             ))}
          </motion.div>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
           {/* Sidebar Filters */}
           <div className="lg:col-span-3 space-y-6">
              <div className="bg-white/5 border border-white/10 rounded-[2.5rem] p-8 backdrop-blur-xl">
                 <div className="flex items-center gap-3 mb-8">
                    <GlobeIcon className="w-5 h-5 text-cyan-400" />
                    <h3 className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Sector Filter</h3>
                 </div>
                 <div className="space-y-2">
                    {categories.map(cat => (
                      <button 
                        key={cat}
                        onClick={() => setActiveFilter(cat)}
                        className={`w-full text-left px-6 py-4 rounded-2xl text-[10px] font-black uppercase tracking-widest transition-all ${
                          activeFilter === cat 
                          ? 'bg-cyan-500 text-black shadow-lg shadow-cyan-500/20' 
                          : 'text-slate-500 hover:text-white hover:bg-white/5'
                        }`}
                      >
                         {cat}
                      </button>
                    ))}
                 </div>
              </div>

              <div className="p-8 bg-gradient-to-br from-cyan-900/40 to-blue-900/40 border border-cyan-400/20 rounded-[2.5rem] relative overflow-hidden group">
                 <div className="absolute top-0 right-0 w-32 h-32 bg-cyan-400/10 rotate-45 translate-x-8 -translate-y-8 transition-transform group-hover:scale-110"></div>
                 <DownloadIcon className="w-8 h-8 text-cyan-400 mb-6" />
                 <h4 className="text-xl font-black italic text-white mb-2 leading-none uppercase">Intel Report</h4>
                 <p className="text-[10px] text-slate-400 font-medium leading-relaxed italic mb-8">Download full enumeration data in JSON or CSV format for analysis.</p>
                 <button className="w-full py-4 bg-white text-black rounded-2xl font-black uppercase text-[10px] tracking-widest hover:scale-105 active:scale-95 transition-all">Download CSV</button>
              </div>
           </div>

           {/* Main Results Table */}
           <div className="lg:col-span-9 bg-white/5 border border-white/10 rounded-[3rem] overflow-hidden backdrop-blur-xl flex flex-col min-h-[600px]">
              <div className="p-10 border-b border-white/10 flex items-center justify-between">
                 <div className="flex items-center gap-4">
                    <ActivityIcon className="w-6 h-6 text-cyan-400" />
                    <h2 className="text-xl font-black uppercase italic tracking-tighter">Scan Results Matrix</h2>
                 </div>
                 {isSearching && (
                   <div className="flex items-center gap-4">
                      <div className="w-48 h-2 bg-white/5 rounded-full overflow-hidden">
                         <motion.div 
                           className="h-full bg-cyan-400"
                           initial={{ width: 0 }}
                           animate={{ width: `${progress}%` }}
                         />
                      </div>
                      <span className="text-[10px] font-black text-cyan-400 uppercase tracking-widest">{progress}%</span>
                   </div>
                 )}
              </div>

              <div className="flex-grow overflow-auto p-10 no-scrollbar">
                 {results.length === 0 ? (
                   <div className="h-full flex flex-col items-center justify-center text-center opacity-40">
                      <TerminalIcon className="w-16 h-16 mb-6" />
                      <div className="text-xs font-black uppercase tracking-widest">Awaiting Command Initialization</div>
                      <div className="text-[10px] font-medium text-slate-500 mt-2 uppercase">Input target username to begin global enumeration</div>
                   </div>
                 ) : (
                   <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <AnimatePresence mode="popLayout">
                        {filteredResults.map((res, i) => (
                          <motion.div 
                            key={res.id}
                            initial={{ opacity: 0, scale: 0.95 }}
                            animate={{ opacity: 1, scale: 1 }}
                            transition={{ delay: i * 0.02 }}
                            className={`p-6 rounded-3xl border flex items-center justify-between transition-all group ${
                              res.status === 'found' 
                              ? 'bg-emerald-400/5 border-emerald-400/20 hover:border-emerald-400/50' 
                              : res.status === 'error'
                              ? 'bg-rose-400/5 border-rose-400/20'
                              : 'bg-white/5 border-white/5'
                            }`}
                          >
                             <div className="flex items-center gap-4">
                                <div className={`p-3 rounded-2xl ${
                                   res.status === 'found' ? 'bg-emerald-400/10 text-emerald-400' :
                                   res.status === 'error' ? 'bg-rose-400/10 text-rose-400' :
                                   'bg-white/5 text-slate-600'
                                }`}>
                                   {res.status === 'found' ? <CheckCircleIcon className="w-5 h-5" /> : 
                                    res.status === 'error' ? <ShieldIcon className="w-5 h-5" /> : 
                                    res.status === 'searching' ? <ActivityIcon className="w-5 h-5 animate-spin" /> : 
                                    <ShieldIcon className="w-5 h-5" />}
                                </div>
                                <div>
                                   <div className="text-sm font-black text-white italic transition-all group-hover:text-cyan-400">{res.platform}</div>
                                   <div className="text-[9px] font-black text-slate-600 uppercase tracking-widest">{res.category}</div>
                                </div>
                             </div>

                             {res.status === 'found' && (
                               <a 
                                 href={res.url} 
                                 target="_blank" 
                                 rel="noopener noreferrer"
                                 className="p-3 bg-white/5 rounded-xl hover:bg-cyan-500 hover:text-black transition-all"
                               >
                                  <ExternalLinkIcon className="w-4 h-4" />
                               </a>
                             )}

                             {res.status === 'searching' && (
                               <div className="text-[10px] font-black text-cyan-400 uppercase tracking-widest animate-pulse">Scanning</div>
                             )}
                          </motion.div>
                        ))}
                      </AnimatePresence>
                   </div>
                 )}
              </div>
           </div>
        </div>

        {/* Footer */}
        <footer className="mt-24 pt-12 border-t border-white/5 flex flex-col md:flex-row items-center justify-between gap-8 opacity-40">
           <div className="flex items-center gap-4">
              <ShieldIcon className="w-6 h-6 text-cyan-400" />
              <span className="text-[10px] font-black uppercase tracking-[0.5em]">Global Username Enumeration Framework ACTIVE</span>
           </div>
           <div className="flex gap-12">
              {['Privacy', 'Legal', 'Source'].map(link => (
                <a key={link} href="#" className="text-[10px] font-black uppercase tracking-widest hover:text-cyan-400 transition-colors">{link}</a>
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
