
import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
    SearchIcon, DownloadIcon, LayoutGridIcon, ShieldIcon, 
    DatabaseIcon, CpuIcon, ZapIcon, StarIcon, ArrowLeftIcon,
    CheckCircleIcon, ClockIcon, BriefcaseIcon, MonitorIcon,
    PlusIcon, PlayIcon, LayersIcon, GamepadIcon
} from './icons';

interface Game {
  id: string;
  name: string;
  version: string;
  size: string;
  category: string;
  rating: number;
  downloads: string;
  description: string;
  requirements: {
    os: string;
    cpu: string;
    ram: string;
    gpu: string;
  };
  features: string[];
}

const gameCategories = ['All', 'Action', 'Adventure', 'RPG', 'Strategy', 'Simulation', 'Horror', 'Indie'];

const gameLibrary: Game[] = [
  {
    id: 'g1',
    name: 'Cyberpunk 2077',
    version: '2.1 Ultimate Edition',
    size: '70 GB',
    category: 'RPG',
    rating: 4.8,
    downloads: '2.5M',
    description: 'An open-world, action-adventure story set in Night City, a megalopolis obsessed with power, glamour and body modification.',
    requirements: {
      os: 'Windows 10/11 64-bit',
      cpu: 'Core i7-12700 / Ryzen 7 7800X',
      ram: '16GB RAM',
      gpu: 'RTX 3080 / RX 6800 XT'
    },
    features: ['Pre-Installed', 'DLCs Included', 'Portable Version', 'High-Res Textures']
  },
  {
    id: 'g2',
    name: 'Elden Ring',
    version: '1.10 Shadow of Erdtree',
    size: '60 GB',
    category: 'Action',
    rating: 4.9,
    downloads: '4.2M',
    description: 'Rise, Tarnished, and be guided by grace to brandish the power of the Elden Ring and become an Elden Lord in the Lands Between.',
    requirements: {
      os: 'Windows 10',
      cpu: 'Core i5-8400 / Ryzen 3 3300X',
      ram: '12GB RAM',
      gpu: 'GTX 1060 / RX 580'
    },
    features: ['Full DLC Access', 'Offline Mode', 'Controller Support', 'Safe Download']
  },
  {
    id: 'g3',
    name: 'Baldur\'s Gate 3',
    version: 'Patch 6 Digital Deluxe',
    size: '125 GB',
    category: 'RPG',
    rating: 5.0,
    downloads: '1.8M',
    description: 'Gather your party, and return to the Forgotten Realms in a tale of fellowship and betrayal, sacrifice and survival, and the lure of absolute power.',
    requirements: {
      os: 'Windows 10/11 x64',
      cpu: 'Core i7-9700K / Ryzen 7 3700X',
      ram: '16GB RAM',
      gpu: 'RTX 2060 / RX 5700 XT'
    },
    features: ['Deluxe Content', 'Experimental Fixes', 'No Install Needed', 'Voice Overs']
  },
  {
    id: 'g4',
    name: 'Cities: Skylines II',
    version: '1.0.19 Premium',
    size: '50 GB',
    category: 'Simulation',
    rating: 4.2,
    downloads: '950K',
    description: 'Build a city from the ground up and transform it into a thriving metropolis with the most realistic city builder ever.',
    requirements: {
      os: 'Windows 10',
      cpu: 'Core i5-12600K / Ryzen 5 5800X',
      ram: '16GB RAM',
      gpu: 'RTX 3070 / RX 6800'
    },
    features: ['All Add-ons', 'Performance Mod', 'Asset Pack', 'Easy Setup']
  }
];

export const GameHubView: React.FC<{ onBack: () => void }> = ({ onBack }) => {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedGame, setSelectedGame] = useState<Game | null>(null);
  const [isDownloading, setIsDownloading] = useState(false);
  const [downloadProgress, setDownloadProgress] = useState(0);
  const [checkingHardware, setCheckingHardware] = useState(false);
  const [hardwareScore, setHardwareScore] = useState<number | null>(null);

  const filteredGames = gameLibrary.filter(g => {
    const matchesCategory = selectedCategory === 'All' || g.category === selectedCategory;
    const matchesSearch = g.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                         g.description.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const handleDownload = () => {
    if (isDownloading) return;
    setIsDownloading(true);
    setDownloadProgress(0);
    
    const interval = setInterval(() => {
      setDownloadProgress(prev => {
        if (prev >= 100) {
          clearInterval(interval);
          setTimeout(() => {
            setIsDownloading(false);
            setDownloadProgress(0);
            alert(`Setup for ${selectedGame?.name} has been extracted successfully!`);
          }, 1000);
          return 100;
        }
        return prev + Math.floor(Math.random() * 8) + 2;
      });
    }, 300);
  };

  const simulateHardwareCheck = () => {
    setCheckingHardware(true);
    setHardwareScore(null);
    setTimeout(() => {
      setCheckingHardware(false);
      setHardwareScore(Math.floor(Math.random() * 30) + 70); // 70-100 range
    }, 2000);
  };

  return (
    <div className="flex flex-col h-full bg-[#0d0f14] text-slate-300 relative overflow-hidden font-sans">
      {/* Gamer Header */}
      <header className="bg-[#141820] border-b border-emerald-500/10 p-8 md:p-12 sticky top-0 z-30 shadow-2xl">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row md:items-center justify-between gap-6">
              <div className="flex items-center gap-6">
                <button 
                  onClick={selectedGame ? () => { setSelectedGame(null); setIsDownloading(false); setHardwareScore(null); } : onBack}
                  className="p-4 bg-emerald-500/5 rounded-2xl border border-emerald-500/20 hover:bg-emerald-500 hover:text-white transition-all group active:scale-90"
                >
                  <ArrowLeftIcon className="w-5 h-5" />
                </button>
                <div>
                  <div className="flex items-center gap-2 mb-1">
                    <GamepadIcon className="w-4 h-4 text-emerald-500 animate-pulse fill-current" />
                    <h1 className="text-[10px] font-black uppercase tracking-[0.4em] text-emerald-500/80 font-mono">Steam Unlocked Archive</h1>
                  </div>
                  <h2 className="text-4xl font-black text-white tracking-tighter italic uppercase underline decoration-emerald-500/20 decoration-8 underline-offset-4">Game Archive</h2>
                </div>
              </div>

          <div className="flex-grow max-w-xl relative">
            <div className="absolute left-6 top-1/2 -translate-y-1/2">
              <SearchIcon className="w-5 h-5 text-white/20" />
            </div>
            <input 
              type="text" 
              placeholder="Search 10,000+ Pre-Installed Games..."
              className="w-full pl-14 pr-6 py-4 bg-white/5 border-white/10 border rounded-2xl text-white font-bold focus:ring-4 focus:ring-emerald-500/10 placeholder:text-white/20 outline-none transition-all"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>
        </div>
      </header>

      <main className="flex-grow p-6 md:p-12 overflow-y-auto no-scrollbar">
        <div className="max-w-7xl mx-auto">
          {!selectedGame ? (
            <div className="space-y-12">
              {/* Category Filter */}
              <div className="flex gap-4 overflow-x-auto pb-4 no-scrollbar">
                {gameCategories.map(cat => (
                  <button
                    key={cat}
                    onClick={() => setSelectedCategory(cat)}
                    className={`px-8 py-3 rounded-xl text-[10px] font-black uppercase tracking-widest whitespace-nowrap transition-all border ${
                      selectedCategory === cat 
                        ? 'bg-emerald-600 border-emerald-500 text-white shadow-[0_0_30px_rgba(16,185,129,0.3)] translate-y-[-2px]' 
                        : 'bg-white/5 border-white/5 text-slate-500 hover:border-emerald-500/50 hover:text-emerald-400'
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>

              {/* Game Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {filteredGames.length > 0 ? (
                  filteredGames.map((game) => (
                    <motion.div
                      key={game.id}
                      layoutId={game.id}
                      onClick={() => setSelectedGame(game)}
                      className="group p-8 bg-white/5 border border-white/10 rounded-[2.5rem] hover:bg-white/[0.08] hover:border-emerald-500/50 transition-all duration-500 cursor-pointer relative overflow-hidden"
                    >
                      <div className="flex justify-between items-start mb-10">
                        <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-emerald-600 to-cyan-600 flex items-center justify-center shadow-2xl group-hover:rotate-6 transition-transform">
                          <GamepadIcon className="w-9 h-9 text-white fill-current" />
                        </div>
                        <div className="text-right">
                          <span className="text-[10px] font-black uppercase text-emerald-500 tracking-widest px-4 py-1.5 bg-emerald-500/10 rounded-xl border border-emerald-500/20">{game.category}</span>
                          <div className="flex items-center gap-1 text-amber-400 mt-3 justify-end">
                            <StarIcon className="w-3.5 h-3.5 fill-current" />
                            <span className="text-[11px] font-black tracking-widest">{game.rating}</span>
                          </div>
                        </div>
                      </div>

                      <h3 className="text-3xl font-black text-white uppercase italic tracking-tighter mb-2 group-hover:text-emerald-400 transition-colors line-clamp-1 leading-tight">{game.name}</h3>
                      <p className="text-[11px] font-bold text-slate-500 uppercase tracking-widest leading-normal mb-8 line-clamp-2 italic italic">"{game.description}"</p>
                      
                      <div className="mt-auto flex items-center justify-between pt-8 border-t border-white/5">
                        <div className="flex flex-col">
                          <span className="text-[9px] font-black text-slate-500 uppercase tracking-widest leading-none mb-1">Setup Size</span>
                          <span className="text-sm font-black text-white uppercase italic">{game.size}</span>
                        </div>
                        <div className="flex items-center gap-4">
                          <div className="text-right">
                            <span className="text-[9px] font-black text-slate-500 uppercase tracking-widest leading-none block mb-1">Global Plays</span>
                            <span className="text-sm font-black text-white uppercase italic">{game.downloads}</span>
                          </div>
                          <div className="w-14 h-14 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center text-slate-400 group-hover:bg-emerald-600 group-hover:text-white transition-all shadow-3xl group-hover:scale-110">
                            <DownloadIcon className="w-6 h-6" />
                          </div>
                        </div>
                      </div>
                    </motion.div>
                  ))
                ) : (
                  <div className="col-span-full py-24 text-center opacity-20">
                    <GamepadIcon className="w-24 h-24 mx-auto mb-6 text-white" />
                    <h4 className="text-2xl font-black uppercase italic tracking-widest">No games found in archive matching "{searchQuery}"</h4>
                  </div>
                )}
              </div>
            </div>
          ) : (
            <AnimatePresence mode="wait">
              <motion.div
                key="game-details"
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95 }}
                className="bg-[#141820] rounded-[4rem] p-10 md:p-20 border border-white/5 shadow-3xl relative overflow-hidden"
              >
                {/* Download Overlay */}
                <AnimatePresence>
                  {isDownloading && (
                    <motion.div 
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      className="absolute inset-0 z-50 bg-black/95 backdrop-blur-xl flex flex-col items-center justify-center p-12 text-center"
                    >
                       <motion.div 
                        animate={{ scale: [1, 1.1, 1], rotate: [0, 90, 180, 270, 360] }}
                        transition={{ repeat: Infinity, duration: 3 }}
                        className="w-24 h-24 rounded-[2rem] bg-emerald-600/20 border border-emerald-500/40 flex items-center justify-center mb-10"
                       >
                          <DownloadIcon className="w-10 h-10 text-emerald-500" />
                       </motion.div>
                       <h3 className="text-5xl font-black text-white uppercase italic tracking-tighter mb-2">Decrypting Game Data</h3>
                       <p className="text-[10px] font-black text-white/30 uppercase tracking-[0.4em] mb-12">Steam Unlocked Global Mirror • Speed: 85 MB/s</p>
                       <div className="w-full max-w-xl h-3 bg-white/5 rounded-full overflow-hidden border border-white/10">
                          <motion.div className="h-full bg-emerald-500 shadow-[0_0_20px_rgba(16,185,129,0.5)]" initial={{ width: 0 }} animate={{ width: `${downloadProgress}%` }} />
                       </div>
                       <div className="text-3xl font-black text-emerald-500 font-mono mt-6 tracking-widest">{downloadProgress}%</div>
                    </motion.div>
                  )}
                </AnimatePresence>

                <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-emerald-500/5 blur-[150px] rounded-full -translate-y-1/2 translate-x-1/2 pointer-events-none"></div>
                
                <div className="flex flex-col lg:flex-row gap-20 relative z-10">
                  <div className="lg:w-1/3 flex flex-col items-center text-center">
                    <div className="w-64 h-64 rounded-[4rem] bg-gradient-to-br from-emerald-600 to-cyan-600 flex items-center justify-center border border-white/10 shadow-[0_0_70px_rgba(16,185,129,0.3)] mb-12 group transition-transform hover:scale-105">
                      <GamepadIcon className="w-32 h-32 text-white drop-shadow-2xl fill-current" />
                    </div>
                    <h2 className="text-5xl font-black text-white uppercase italic tracking-tighter leading-[0.9] mb-4">{selectedGame.name}</h2>
                    <div className="text-[11px] font-black uppercase text-emerald-500 tracking-[0.4em] mb-12 px-8 py-2.5 bg-emerald-500/10 rounded-full border border-emerald-500/20">{selectedGame.version}</div>
                    
                    <div className="w-full grid grid-cols-2 gap-6 mb-12">
                      <div className="p-8 bg-white/5 rounded-[2rem] border border-white/5 group hover:border-emerald-500/30 transition-all">
                        <div className="text-3xl font-black text-white italic tracking-tighter">{selectedGame.size}</div>
                        <div className="text-[10px] font-black text-slate-500 uppercase tracking-widest mt-1">Archive Size</div>
                      </div>
                      <div className="p-8 bg-white/5 rounded-[2rem] border border-white/5 group hover:border-emerald-500/30 transition-all">
                        <div className="text-3xl font-black text-white italic tracking-tighter">{selectedGame.downloads}</div>
                        <div className="text-[10px] font-black text-slate-500 uppercase tracking-widest mt-1">Global Plays</div>
                      </div>
                    </div>

                    <button 
                      onClick={handleDownload}
                      disabled={isDownloading}
                      className="w-full py-8 bg-emerald-600 text-white rounded-[2.5rem] font-black uppercase text-sm tracking-[0.3em] shadow-[0_25px_60px_rgba(16,185,129,0.3)] hover:bg-emerald-500 hover:shadow-emerald-600/40 active:scale-95 transition-all flex items-center justify-center gap-4 group disabled:opacity-50"
                    >
                      <DownloadIcon className="w-7 h-7 transition-transform group-hover:translate-y-2" />
                      Free Download
                    </button>
                    <p className="text-[10px] font-black text-slate-500 uppercase tracking-[0.3em] mt-8 italic flex items-center gap-3">
                       <ShieldIcon className="w-4 h-4 text-emerald-500" />
                       MD5 Verified • Virus Free
                    </p>
                  </div>

                  <div className="lg:w-2/3 space-y-16">
                    <div className="space-y-8">
                      <h4 className="text-[11px] font-black text-emerald-500 uppercase tracking-[0.4em] mb-6 flex items-center gap-3 font-mono">
                        <LayersIcon className="w-5 h-5 text-cyan-500" />
                        Release Metadata
                      </h4>
                      <p className="text-2xl font-medium text-slate-400 italic leading-[1.6] font-mono border-l-4 border-emerald-600 pl-8">
                        "{selectedGame.description} This version is the {selectedGame.version}, fully patched for high-performance stable gameplay. All premium DLCs and bonus soundtracks are included in this standalone archive."
                      </p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-16">
                      <div className="space-y-10">
                        <div className="flex items-center justify-between">
                           <h4 className="text-[11px] font-black text-white uppercase tracking-[0.3em] flex items-center gap-3">
                             <CpuIcon className="w-5 h-5 text-amber-500" />
                             Hardware Req
                           </h4>
                           <button 
                            onClick={simulateHardwareCheck}
                            className="text-[9px] font-black text-emerald-500 uppercase tracking-widest hover:text-white transition-colors"
                           >
                              {checkingHardware ? 'Detecting...' : 'Scan PC'}
                           </button>
                        </div>
                        
                        <div className="grid grid-cols-1 gap-4">
                          {[
                            { label: 'OS', val: selectedGame.requirements.os },
                            { label: 'CPU', val: selectedGame.requirements.cpu },
                            { label: 'RAM', val: selectedGame.requirements.ram },
                            { label: 'GPU', val: selectedGame.requirements.gpu }
                          ].map((req, i) => (
                            <div key={i} className="flex flex-col p-6 bg-white/5 rounded-2xl border border-white/5 hover:bg-white/[0.08] transition-colors">
                              <span className="text-[10px] font-bold text-slate-500 uppercase tracking-widest mb-1">{req.label}</span>
                              <span className="text-[11px] font-black text-white uppercase italic">{req.val}</span>
                            </div>
                          ))}
                        </div>

                        {hardwareScore !== null && (
                           <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="p-6 bg-emerald-600/10 border border-emerald-500/30 rounded-3xl text-center">
                              <div className="text-[10px] font-black text-emerald-500 uppercase tracking-widest mb-2">Compatibility Score</div>
                              <div className="text-4xl font-black text-emerald-500 italic tracking-tighter">{hardwareScore}%</div>
                              <p className="text-[9px] font-bold text-slate-500 uppercase mt-2">Optimal settings detected for this configuration.</p>
                           </motion.div>
                        )}
                      </div>

                      <div className="space-y-10">
                        <h4 className="text-[11px] font-black text-white uppercase tracking-[0.3em] flex items-center gap-3">
                          <CheckCircleIcon className="w-5 h-5 text-emerald-500" />
                          Verified Features
                        </h4>
                        <div className="space-y-4">
                          {selectedGame.features.map((feat, i) => (
                            <div key={i} className="flex items-center gap-6 p-6 bg-white/5 rounded-2xl border border-white/5 group hover:border-emerald-500/40 transition-all">
                              <div className="w-10 h-10 rounded-full bg-emerald-500/10 text-emerald-500 flex items-center justify-center border border-emerald-500/20 group-hover:bg-emerald-600 group-hover:text-white transition-colors">
                                <CheckCircleIcon className="w-5 h-5" />
                              </div>
                              <span className="text-xs font-black text-slate-300 uppercase italic tracking-tight">{feat}</span>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>

                    <div className="p-12 bg-gradient-to-r from-emerald-600/10 to-cyan-600/10 rounded-[3.5rem] border border-white/5 flex flex-col md:flex-row items-center justify-between gap-10 group">
                       <div className="flex items-center gap-8">
                          <div className="w-20 h-20 bg-white/5 rounded-[1.5rem] flex items-center justify-center text-emerald-500 shadow-3xl border border-white/10 group-hover:scale-110 group-hover:rotate-6 transition-all duration-500">
                             <MonitorIcon className="w-10 h-10" />
                          </div>
                          <div>
                             <h4 className="text-2xl font-black text-white uppercase italic tracking-tighter">Controller Support?</h4>
                             <p className="text-[11px] font-bold text-slate-500 uppercase tracking-widest mt-1">DualSense, Xbox Elite, and Steam Deck inputs are native.</p>
                          </div>
                       </div>
                       <button className="px-10 py-5 bg-white/10 border border-white/10 text-white rounded-2xl font-black uppercase text-xs tracking-widest hover:bg-emerald-600 hover:border-emerald-500 transition-all shadow-2xl whitespace-nowrap">Hardware FAQ</button>
                    </div>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          )}
        </div>
      </main>
    </div>
  );
};
