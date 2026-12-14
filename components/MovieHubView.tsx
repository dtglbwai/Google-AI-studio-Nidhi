
import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
    SearchIcon, DownloadIcon, LayoutGridIcon, StarIcon, 
    PlayIcon, ArrowLeftIcon, ClockIcon, CheckCircleIcon,
    GlobeIcon, ZapIcon, MonitorIcon, ShieldIcon, 
    LayersIcon, UserIcon, HeartIcon, PlusIcon, FilmIcon
} from './icons';

interface Media {
  id: string;
  title: string;
  year: string;
  quality: string;
  category: string;
  rating: number;
  runtime: string;
  description: string;
  genre: string[];
  director: string;
  cast: string[];
}

const mediaCategories = ['All', 'Action', 'Sci-Fi', 'Horror', 'Drama', 'Comedy', 'Thriller', 'Animation'];

const mediaLibrary: Media[] = [
  {
    id: 'm1',
    title: 'Dune: Part Two',
    year: '2024',
    quality: '4K Ultra HD',
    category: 'Sci-Fi',
    rating: 8.9,
    runtime: '2h 46m',
    description: 'Paul Atreides unites with Chani and the Fremen while on a warpath of revenge against the conspirators who destroyed his family.',
    genre: ['Action', 'Adventure', 'Drama', 'Sci-Fi'],
    director: 'Denis Villeneuve',
    cast: ['Timothée Chalamet', 'Zendaya', 'Rebecca Ferguson']
  },
  {
    id: 'm2',
    title: 'Oppenheimer',
    year: '2023',
    quality: 'Blu-ray 1080p',
    category: 'Drama',
    rating: 8.4,
    runtime: '3h 0m',
    description: 'The story of American scientist J. Robert Oppenheimer and his role in the development of the atomic bomb.',
    genre: ['Biography', 'Drama', 'History'],
    director: 'Christopher Nolan',
    cast: ['Cillian Murphy', 'Emily Blunt', 'Matt Damon']
  },
  {
    id: 'm3',
    title: 'Across the Spider-Verse',
    year: '2023',
    quality: '4K HDR',
    category: 'Animation',
    rating: 8.7,
    runtime: '2h 20m',
    description: 'Miles Morales catapults across the Multiverse, where he encounters a team of Spider-People charged with protecting its very existence.',
    genre: ['Animation', 'Action', 'Adventure'],
    director: 'Joaquim Dos Santos',
    cast: ['Shameik Moore', 'Hailee Steinfeld', 'Oscar Isaac']
  },
  {
    id: 'm4',
    title: 'The Dark Knight',
    year: '2008',
    quality: 'Remastered 4K',
    category: 'Action',
    rating: 9.0,
    runtime: '2h 32m',
    description: 'When the menace known as the Joker wreaks havoc and chaos on the people of Gotham, Batman must accept one of the greatest psychological tests.',
    genre: ['Action', 'Crime', 'Drama'],
    director: 'Christopher Nolan',
    cast: ['Christian Bale', 'Heath Ledger', 'Aaron Eckhart']
  }
];

export const MovieHubView: React.FC<{ onBack: () => void }> = ({ onBack }) => {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedMedia, setSelectedMedia] = useState<Media | null>(null);
  const [isStreaming, setIsStreaming] = useState(false);
  const [streamLoaded, setStreamLoaded] = useState(0);
  const [favorites, setFavorites] = useState<Record<string, boolean>>({});
  const [watchlist, setWatchlist] = useState<Record<string, boolean>>({});
  const [showTvGuide, setShowTvGuide] = useState(false);
  const [actionToast, setActionToast] = useState<string | null>(null);

  const filteredMedia = mediaLibrary.filter(m => {
    const matchesCategory = selectedCategory === 'All' || m.category === selectedCategory;
    const matchesSearch = m.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
                         m.description.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const handleStartStream = () => {
    if (isStreaming) return;
    setIsStreaming(true);
    setStreamLoaded(0);
    
    const interval = setInterval(() => {
      setStreamLoaded(prev => {
        if (prev >= 100) {
          clearInterval(interval);
          return 100;
        }
        return prev + Math.floor(Math.random() * 20) + 10;
      });
    }, 500);
  };

  return (
    <div className="flex flex-col h-full bg-[#050505] text-slate-300 relative overflow-hidden font-sans">
      {/* Cinematic Header */}
      <header className="bg-black/80 backdrop-blur-3xl border-b border-rose-500/10 p-8 md:p-12 sticky top-0 z-30 shadow-2xl">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row md:items-center justify-between gap-6">
              <div className="flex items-center gap-6">
                <button 
                  onClick={selectedMedia ? () => { setSelectedMedia(null); setIsStreaming(false); } : onBack}
                  className="p-4 bg-rose-500/5 rounded-2xl border border-rose-500/20 hover:bg-rose-500 hover:text-white transition-all group active:scale-90"
                >
                  <ArrowLeftIcon className="w-5 h-5" />
                </button>
                <div>
                  <div className="flex items-center gap-2 mb-1">
                    <FilmIcon className="w-4 h-4 text-rose-500 fill-current animate-pulse" />
                    <h1 className="text-[10px] font-black uppercase tracking-[0.4em] text-rose-500/80 font-mono">T-Movie Premium Gallery</h1>
                  </div>
                  <h2 className="text-4xl font-black text-white tracking-tighter italic uppercase">Cinema Hub</h2>
                </div>
              </div>

          <div className="flex-grow max-w-xl relative">
            <div className="absolute left-6 top-1/2 -translate-y-1/2">
              <SearchIcon className="w-5 h-5 text-white/20" />
            </div>
            <input 
              type="text" 
              placeholder="Search Movies, Box Office Hits, or TV Shows..."
              className="w-full pl-14 pr-6 py-4 bg-white/5 border-white/10 border rounded-2xl text-white font-bold focus:ring-4 focus:ring-rose-500/20 placeholder:text-white/20 outline-none transition-all"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>
        </div>
      </header>

      <main className="flex-grow p-6 md:p-12 overflow-y-auto no-scrollbar">
        <div className="max-w-7xl mx-auto">
          {!selectedMedia ? (
            <div className="space-y-12">
              {/* Category Selection */}
              <div className="flex gap-4 overflow-x-auto pb-4 no-scrollbar">
                {mediaCategories.map(cat => (
                  <button
                    key={cat}
                    onClick={() => setSelectedCategory(cat)}
                    className={`px-8 py-3 rounded-xl text-[10px] font-black uppercase tracking-widest whitespace-nowrap transition-all border ${
                      selectedCategory === cat 
                        ? 'bg-rose-600 border-rose-500 text-white shadow-[0_0_40px_rgba(225,29,72,0.5)] translate-y-[-2px]' 
                        : 'bg-white/5 border-white/5 text-slate-500 hover:border-rose-500/50 hover:text-rose-400'
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>

              {/* Media Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
                {filteredMedia.length > 0 ? (
                  filteredMedia.map((media) => (
                    <motion.div
                      key={media.id}
                      layoutId={media.id}
                      onClick={() => setSelectedMedia(media)}
                      className="group flex flex-col bg-white/5 border border-white/10 rounded-[2.5rem] overflow-hidden hover:bg-white/[0.08] hover:border-rose-500/50 transition-all duration-500 cursor-pointer shadow-3xl"
                    >
                      <div className="aspect-[2/3] relative overflow-hidden bg-slate-900 flex items-center justify-center">
                         {/* Placeholder for Poster - Use a dynamic color based on ID */}
                         <div className={`absolute inset-0 bg-gradient-to-br from-rose-900/40 to-black`}></div>
                         <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent opacity-80"></div>
                         <PlayIcon className="w-16 h-16 text-white/10 group-hover:text-rose-500/80 transition-all duration-700 group-hover:scale-[1.8] group-hover:rotate-12 fill-current" />
                         <div className="absolute top-6 right-6">
                           <span className="text-[9px] font-black uppercase bg-rose-600 text-white px-4 py-2 rounded-xl shadow-2xl tracking-widest border border-rose-500/40">{media.quality}</span>
                         </div>
                      </div>
                      <div className="p-8 relative z-20">
                        <h3 className="text-2xl font-black text-white uppercase italic tracking-tight mb-2 group-hover:text-rose-400 transition-colors line-clamp-1 leading-tight">{media.title}</h3>
                        <div className="flex items-center justify-between mb-6">
                          <span className="text-[10px] font-black text-rose-500 uppercase tracking-widest">{media.year} • {media.category}</span>
                          <div className="flex items-center gap-1 text-amber-500 px-2 py-1 bg-amber-500/10 rounded-lg">
                            <StarIcon className="w-3.5 h-3.5 fill-current" />
                            <span className="text-[11px] font-black tracking-widest">{media.rating}</span>
                          </div>
                        </div>
                        <div className="flex items-center gap-3 pt-6 border-t border-white/5">
                          <ClockIcon className="w-4 h-4 text-slate-500" />
                          <span className="text-[10px] font-bold text-slate-500 uppercase tracking-[0.2em]">{media.runtime}</span>
                        </div>
                      </div>
                    </motion.div>
                  ))
                ) : (
                  <div className="col-span-full py-20 text-center opacity-30">
                    <FilmIcon className="w-20 h-20 mx-auto mb-6 text-white" />
                    <h4 className="text-2xl font-black uppercase italic tracking-widest">No results found for "{searchQuery}"</h4>
                  </div>
                )}
              </div>

              {/* Featured Section */}
              <section className="mt-20 relative rounded-[3.5rem] overflow-hidden group">
                 <div className="absolute inset-0 bg-gradient-to-r from-rose-900/40 via-black/80 to-transparent z-10"></div>
                 <div className="relative z-20 p-12 md:p-20 md:w-2/3">
                    <span className="text-[10px] font-black uppercase text-rose-500 tracking-[0.4em] mb-4 block">Recommended for you</span>
                    <h3 className="text-5xl md:text-7xl font-black text-white italic uppercase tracking-tighter mb-8 leading-none">Interstellar</h3>
                    <p className="text-lg font-medium text-slate-400 italic mb-10 leading-relaxed font-mono">When mankind\'s time on Earth is coming to an end, a group of explorers undertake the most important mission in human history; traveling beyond this galaxy to discover whether mankind has a future among the stars.</p>
                    <div className="flex flex-wrap gap-4">
                       <button onClick={() => { setSelectedMedia(mediaLibrary[0]); handleStartStream(); }} className="px-10 py-5 bg-rose-600 text-white rounded-2xl font-black uppercase text-xs tracking-widest hover:scale-105 transition-all shadow-2xl flex items-center gap-3">
                          <PlayIcon className="w-5 h-5 fill-current" />
                          Watch Now
                       </button>
                       <button onClick={() => setSelectedMedia(mediaLibrary[0])} className="px-10 py-5 bg-white/10 border border-white/10 text-white rounded-2xl font-black uppercase text-xs tracking-widest hover:bg-white/20 transition-all shadow-xl">
                          Details
                       </button>
                    </div>
                 </div>
                 {/* Shadow Overlay */}
                 <div className="absolute inset-0 bg-black/40 group-hover:bg-black/20 transition-colors pointer-events-none"></div>
              </section>
            </div>
          ) : (
            <AnimatePresence mode="wait">
              <motion.div
                key="media-details"
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95 }}
                className="bg-[#0f0f12] rounded-[3.5rem] p-10 md:p-14 border border-white/5 shadow-[0_0_100px_rgba(0,0,0,0.8)] relative overflow-hidden"
              >
                <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-rose-500/5 blur-[120px] rounded-full -translate-y-1/2 translate-x-1/2 pointer-events-none"></div>
                
                <div className="flex flex-col lg:flex-row gap-16 relative z-10">
                  <div className="lg:w-1/3">
                    <div className="aspect-[2/3] rounded-[3rem] bg-slate-900 flex items-center justify-center border border-white/10 shadow-2xl relative overflow-hidden group">
                        {/* Stream Overlay */}
                        <AnimatePresence>
                          {isStreaming && (
                            <motion.div 
                              initial={{ opacity: 0 }}
                              animate={{ opacity: 1 }}
                              className="absolute inset-0 z-40 bg-black/95 flex flex-col items-center justify-center p-8 text-center"
                            >
                               {streamLoaded < 100 ? (
                                  <>
                                     <motion.div 
                                      animate={{ rotate: 360 }}
                                      transition={{ repeat: Infinity, duration: 1.5, ease: "linear" }}
                                      className="w-16 h-16 border-4 border-rose-500/20 border-t-rose-500 rounded-full mb-6"
                                     />
                                     <span className="text-[10px] font-black text-rose-500 uppercase tracking-widest animate-pulse">Buffering High-Res Stream {streamLoaded}%</span>
                                  </>
                               ) : (
                                  <div className="flex flex-col items-center gap-6">
                                     <div className="w-20 h-20 bg-rose-600 rounded-full flex items-center justify-center animate-pulse shadow-[0_0_40px_rgba(225,29,72,0.6)]">
                                        <PlayIcon className="w-10 h-10 text-white fill-current" />
                                     </div>
                                     <span className="text-sm font-black text-white uppercase italic tracking-tighter">Now Playing In 4K</span>
                                     <button 
                                      onClick={() => setIsStreaming(false)}
                                      className="text-[9px] font-black text-slate-500 uppercase tracking-widest hover:text-white transition-colors"
                                     >
                                        Stop playback
                                     </button>
                                  </div>
                               )}
                            </motion.div>
                          )}
                        </AnimatePresence>

                        <PlayIcon className="w-24 h-24 text-white/5 group-hover:text-rose-500/40 transition-colors group-hover:scale-110 fill-current" />
                        <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent"></div>
                        <div className="absolute bottom-10 left-10 right-10">
                           <button 
                             onClick={handleStartStream}
                             disabled={isStreaming}
                             className="w-full py-6 bg-rose-600 text-white rounded-2xl font-black uppercase text-xs tracking-widest shadow-2xl hover:scale-105 active:scale-95 transition-all flex items-center justify-center gap-3 disabled:opacity-50"
                           >
                              <PlayIcon className="w-5 h-5 fill-current" />
                              {isStreaming ? 'Loading Theater...' : 'Start Stream'}
                           </button>
                        </div>
                     </div>
                     <div className="mt-8 flex justify-center gap-4">
                        <button onClick={() => { setFavorites(p => ({ ...p, [selectedMedia.id]: !p[selectedMedia.id] })); setActionToast(favorites[selectedMedia.id] ? 'Removed from favorites.' : 'Added to favorites.'); }} className={`p-5 rounded-2xl border transition-all ${favorites[selectedMedia.id] ? 'bg-rose-600 text-white border-rose-500' : 'bg-white/5 border-white/5 hover:bg-rose-500/10 hover:text-rose-500'}`} title="Favorite"><HeartIcon className="w-6 h-6" /></button>
                        <button onClick={() => {
                          const meta = `TITLE: ${selectedMedia.title}\nYEAR: ${selectedMedia.year}\nQUALITY: ${selectedMedia.quality}\nDIRECTOR: ${selectedMedia.director}\nCAST: ${selectedMedia.cast.join(', ')}\nRUNTIME: ${selectedMedia.runtime}`;
                          const blob = new Blob([meta], { type: 'text/plain' });
                          const url = URL.createObjectURL(blob);
                          const a = document.createElement('a');
                          a.href = url;
                          a.download = `${selectedMedia.title.toLowerCase().replace(/[^a-z0-9]+/g, '-')}-media-sheet.txt`;
                          document.body.appendChild(a);
                          a.click();
                          a.remove();
                          URL.revokeObjectURL(url);
                          setActionToast('Exported media sheet.');
                        }} className="p-5 bg-white/5 rounded-2xl border border-white/5 hover:bg-rose-500/10 hover:text-rose-500 transition-all" title="Export Media Info"><DownloadIcon className="w-6 h-6" /></button>
                        <button onClick={() => { setWatchlist(p => ({ ...p, [selectedMedia.id]: !p[selectedMedia.id] })); setActionToast(watchlist[selectedMedia.id] ? 'Removed from watchlist.' : 'Saved to watchlist.'); }} className={`p-5 rounded-2xl border transition-all ${watchlist[selectedMedia.id] ? 'bg-emerald-600 text-white border-emerald-500' : 'bg-white/5 border-white/5 hover:bg-rose-500/10 hover:text-rose-500'}`} title="Watchlist"><PlusIcon className="w-6 h-6" /></button>
                     </div>
                     {actionToast && <p className="text-center text-xs font-bold text-rose-400 mt-3">{actionToast}</p>}
                  </div>

                  <div className="lg:w-2/3 space-y-12">
                    <div>
                      <div className="flex items-center gap-4 mb-4">
                         <span className="text-[10px] font-black text-rose-500 uppercase tracking-widest px-4 py-1.5 bg-rose-500/10 rounded-full">{selectedMedia.year}</span>
                         <span className="text-[10px] font-black text-amber-500 uppercase tracking-widest px-4 py-1.5 bg-amber-500/10 rounded-full flex items-center gap-2">
                            <StarIcon className="w-3.5 h-3.5 fill-current" />
                            {selectedMedia.rating} IMDb
                         </span>
                         <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">{selectedMedia.quality}</span>
                      </div>
                      <h2 className="text-5xl md:text-7xl font-black text-white italic uppercase tracking-tighter mb-8 leading-none">{selectedMedia.title}</h2>
                      <div className="flex flex-wrap gap-3 mb-10">
                         {selectedMedia.genre.map((g, i) => (
                            <span key={i} className="text-[9px] font-black uppercase text-slate-500 tracking-widest border border-white/10 px-4 py-1.5 rounded-lg">{g}</span>
                         ))}
                      </div>
                      <p className="text-xl font-medium text-slate-400 italic leading-relaxed font-mono max-w-3xl">
                        {selectedMedia.description} Experience the full cinematic glory of this masterpiece, optimized for your digital theater. Stream now or download for offline viewing in multiple high-fidelity formats.
                      </p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
                       <div className="space-y-6">
                          <h4 className="text-[10px] font-black text-white uppercase tracking-widest flex items-center gap-3">
                             <UserIcon className="w-4 h-4 text-rose-500" />
                             Cast & Crew
                          </h4>
                          <div className="space-y-4">
                             <div>
                                <span className="text-[8px] font-black text-slate-500 uppercase tracking-widest block mb-1">Director</span>
                                <span className="text-sm font-black text-white uppercase italic">{selectedMedia.director}</span>
                             </div>
                             <div>
                                <span className="text-[8px] font-black text-slate-500 uppercase tracking-widest block mb-1">Starring</span>
                                <div className="space-y-2">
                                   {selectedMedia.cast.map((actor, i) => (
                                      <span key={i} className="text-xs font-black text-slate-300 uppercase italic block">{actor}</span>
                                   ))}
                                </div>
                             </div>
                          </div>
                       </div>

                       <div className="space-y-6">
                          <h4 className="text-[10px] font-black text-white uppercase tracking-widest flex items-center gap-3">
                             <ShieldIcon className="w-4 h-4 text-emerald-500" />
                             Streaming Health
                          </h4>
                          <div className="space-y-4">
                             {[
                                { server: 'Primary CDN (Global)', status: 'Optimal', speed: '450 Mbps' },
                                { server: 'Direct Cloud (Backup)', status: 'High', speed: '210 Mbps' },
                             ].map((srv, i) => (
                                <div key={i} className="p-6 bg-white/5 rounded-3xl border border-white/5 flex items-center justify-between">
                                   <div>
                                      <span className="text-[9px] font-black uppercase text-slate-500 block mb-1">{srv.server}</span>
                                      <span className="text-xs font-black text-white uppercase italic">{srv.speed}</span>
                                   </div>
                                   <div className="w-3 h-3 rounded-full bg-emerald-500 shadow-[0_0_15px_rgba(16,185,129,0.5)] animate-pulse"></div>
                                </div>
                             ))}
                          </div>
                       </div>
                    </div>

                    <div className="p-10 bg-rose-600/10 rounded-[3rem] border border-rose-500/20 flex flex-col lg:flex-row items-center justify-between gap-8 group">
                       <div className="flex items-center gap-8">
                          <div className="w-16 h-16 bg-white/5 border border-white/10 rounded-2xl flex items-center justify-center text-rose-500 shadow-2xl group-hover:rotate-6 transition-transform">
                             <MonitorIcon className="w-8 h-8" />
                          </div>
                          <div>
                             <h4 className="text-xl font-black text-white uppercase italic">Watch on your TV</h4>
                             <p className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">Connect via Chromecast, AirPlay, or T-Movie Smart App for the ultimate experience.</p>
                          </div>
                       </div>
                       <button onClick={() => setShowTvGuide(true)} className="px-10 py-5 bg-rose-600 text-white rounded-2xl font-black uppercase text-xs tracking-widest shadow-2xl hover:bg-rose-500 transition-colors">Setup Guide</button>
                    </div>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          )}
        </div>
      </main>

      {showTvGuide && (
        <div className="fixed inset-0 z-50 bg-black/80 flex items-center justify-center p-4">
          <div className="bg-[#141418] border border-white/10 rounded-3xl max-w-md w-full p-6 text-slate-200 space-y-4">
            <h3 className="text-lg font-black text-white uppercase">Smart TV Casting Guide</h3>
            <p className="text-xs text-slate-400 leading-relaxed">1. Connect your TV and workstation to the same Wi-Fi network.\n2. Enable Chromecast or AirPlay receiver on your TV.\n3. Select "Cast Tab" from your browser menu while playback is active.</p>
            <button onClick={() => setShowTvGuide(false)} className="w-full py-2.5 bg-rose-600 text-white rounded-xl text-xs font-black uppercase">Got It</button>
          </div>
        </div>
      )}

      {/* Decorative Matrix BG */}
      <div className="absolute top-0 right-0 w-full h-[500px] bg-gradient-to-b from-rose-500/5 to-transparent pointer-events-none"></div>
      <div className="absolute bottom-0 left-0 w-full h-96 bg-gradient-to-t from-black to-transparent pointer-events-none"></div>
    </div>
  );
};
