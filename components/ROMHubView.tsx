
import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
    SearchIcon, DownloadIcon, MonitorIcon, ShieldIcon, 
    CpuIcon, SmartphoneIcon, GlobeIcon, LayersIcon, 
    ZapIcon, StarIcon, ArrowLeftIcon, PlayIcon, 
    ClockIcon, CheckCircleIcon, HeadsetIcon
} from './icons';

interface ROMAsset {
  id: string;
  name: string;
  console: string;
  size: string;
  region: string;
  rating: number;
  downloads: string;
  description: string;
  releaseDate: string;
}

const consoleCategories = [
  'All', 'Nintendo DS', 'Gameboy Advance', 'PlayStation Portable', 'Nintendo 64', 'Super Nintendo', 'SEGA Genesis'
];

const romDatabase: ROMAsset[] = [
  {
    id: 'r1',
    name: 'Pokémon Emerald Version',
    console: 'Gameboy Advance',
    size: '16 MB',
    region: 'USA',
    rating: 4.9,
    downloads: '12.5M',
    description: 'The definitive Gen 3 Pokémon experience with Rayquaza and the Battle Frontier.',
    releaseDate: '2004'
  },
  {
    id: 'r2',
    name: 'Super Mario 64',
    console: 'Nintendo 64',
    size: '12 MB',
    region: 'Global',
    rating: 4.9,
    downloads: '8.2M',
    description: 'The revolutionary 3D platformer that defined an entire generation of gaming.',
    releaseDate: '1996'
  },
  {
    id: 'r3',
    name: 'The Legend of Zelda: Ocarina of Time',
    console: 'Nintendo 64',
    size: '32 MB',
    region: 'USA',
    rating: 5.0,
    downloads: '9.1M',
    description: 'Widely considered one of the greatest games of all time. Hero of Time\'s journey.',
    releaseDate: '1998'
  },
  {
    id: 'r4',
    name: 'Grand Theft Auto: Liberty City Stories',
    console: 'PlayStation Portable',
    size: '1.2 GB',
    region: 'Europe',
    rating: 4.7,
    downloads: '5.4M',
    description: 'Full GTA experience on the go. Return to Liberty City in this PSP masterpiece.',
    releaseDate: '2005'
  },
  {
    id: 'r5',
    name: 'Mario Kart DS',
    console: 'Nintendo DS',
    size: '64 MB',
    region: 'Global',
    rating: 4.8,
    downloads: '10.2M',
    description: 'The first Mario Kart with online play and some of the best tracks in the series.',
    releaseDate: '2005'
  }
];

export const ROMHubView: React.FC<{ onBack: () => void }> = ({ onBack }) => {
  const [selectedConsole, setSelectedConsole] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedROM, setSelectedROM] = useState<ROMAsset | null>(null);
  const [isDownloading, setIsDownloading] = useState(false);
  const [downloadProgress, setDownloadProgress] = useState(0);

  const filteredROMs = romDatabase.filter(r => {
    const matchesConsole = selectedConsole === 'All' || r.console === selectedConsole;
    const matchesSearch = r.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                         r.description.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesConsole && matchesSearch;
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
            alert(`Download Complete: ${selectedROM?.name} is ready for emulation!`);
          }, 1000);
          return 100;
        }
        return prev + Math.floor(Math.random() * 15) + 5;
      });
    }, 400);
  };

  return (
    <div className="flex flex-col h-full bg-[#0a0a0c] text-slate-300 relative overflow-hidden font-sans">
      {/* Neon Header */}
      <header className="bg-[#111114] border-b border-white/5 p-8 md:p-12 sticky top-0 z-30 shadow-2xl">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="flex items-center gap-6">
            <button 
              onClick={selectedROM ? () => { setSelectedROM(null); setIsDownloading(false); } : onBack}
              className="p-4 bg-white/5 rounded-2xl border border-white/10 hover:bg-rose-500 hover:text-white transition-all group active:scale-90"
            >
              <ArrowLeftIcon className="w-5 h-5" />
            </button>
            <div>
              <div className="flex items-center gap-2 mb-1">
                <PlayIcon className="w-4 h-4 text-rose-500 animate-pulse fill-current" />
                <h1 className="text-[10px] font-black uppercase tracking-[0.4em] text-rose-500/80 font-mono">HexROM Global Archive</h1>
              </div>
              <h2 className="text-4xl font-black text-white tracking-tighter italic uppercase">ROM & Emulator Hub</h2>
            </div>
          </div>

          <div className="flex-grow max-w-xl relative">
            <div className="absolute left-6 top-1/2 -translate-y-1/2">
              <SearchIcon className="w-5 h-5 text-white/20" />
            </div>
            <input 
              type="text" 
              placeholder="Search Retro Classics, BIOS, or Patches..."
              className="w-full pl-14 pr-6 py-4 bg-white/5 border-white/10 border rounded-2xl text-white font-bold focus:ring-4 focus:ring-rose-500/20 placeholder:text-white/20 outline-none transition-all"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>
        </div>
      </header>

      <main className="flex-grow p-6 md:p-12 overflow-y-auto no-scrollbar">
        <div className="max-w-7xl mx-auto">
          {!selectedROM ? (
            <div className="space-y-24">
              <div className="space-y-12">
                {/* Console Selection */}
                <div className="flex gap-4 overflow-x-auto pb-4 no-scrollbar scroll-smooth">
                  {consoleCategories.map(cat => (
                    <button
                      key={cat}
                      onClick={() => setSelectedConsole(cat)}
                      className={`px-8 py-3 rounded-xl text-[10px] font-black uppercase tracking-widest whitespace-nowrap transition-all border ${
                        selectedConsole === cat 
                          ? 'bg-rose-600 border-rose-500 text-white shadow-[0_0_30px_rgba(225,29,72,0.4)] translate-y-[-2px]' 
                          : 'bg-white/5 border-white/5 text-slate-500 hover:border-rose-500/50 hover:text-rose-400'
                      }`}
                    >
                      {cat}
                    </button>
                  ))}
                </div>

                {/* Game Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                  {filteredROMs.length > 0 ? (
                    filteredROMs.map((rom) => (
                      <motion.div
                        key={rom.id}
                        layoutId={rom.id}
                        onClick={() => setSelectedROM(rom)}
                        className="group p-8 bg-white/5 border border-white/10 rounded-[2.5rem] hover:bg-white/[0.08] hover:border-rose-500/30 transition-all duration-500 cursor-pointer relative overflow-hidden"
                      >
                        <div className="flex justify-between items-start mb-8">
                          <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-rose-500 to-amber-500 flex items-center justify-center shadow-lg group-hover:rotate-12 group-hover:scale-110 transition-transform">
                            <PlayIcon className="w-8 h-8 text-white fill-current" />
                          </div>
                          <div className="text-right">
                            <span className="text-[9px] font-black uppercase text-rose-500 tracking-widest px-3 py-1 bg-rose-500/10 rounded-lg border border-rose-500/20">{rom.region}</span>
                            <div className="flex items-center gap-1 text-amber-400 mt-3 justify-end">
                              <StarIcon className="w-3 h-3 fill-current" />
                              <span className="text-[10px] font-black tracking-widest">{rom.rating}</span>
                            </div>
                          </div>
                        </div>

                        <h3 className="text-2xl font-black text-white uppercase italic tracking-tight mb-2 group-hover:text-rose-400 transition-colors leading-tight">{rom.name}</h3>
                        <div className="text-[9px] font-black text-rose-500/40 uppercase tracking-[0.3em] mb-6 font-mono">{rom.console}</div>
                        
                        <div className="mt-auto flex items-center justify-between pt-8 border-t border-white/5">
                          <div className="flex flex-col">
                            <span className="text-[8px] font-black text-slate-500 uppercase tracking-widest leading-none mb-1">Archive Size</span>
                            <span className="text-xs font-black text-white uppercase italic">{rom.size}</span>
                          </div>
                          <div className="flex items-center gap-4">
                            <div className="text-right">
                              <span className="text-[8px] font-black text-slate-500 uppercase tracking-widest leading-none block mb-1">Hits</span>
                              <span className="text-xs font-black text-white uppercase italic">{rom.downloads}</span>
                            </div>
                            <div className="p-4 bg-white/5 border border-white/10 rounded-2xl text-slate-400 group-hover:bg-rose-600 group-hover:text-white transition-all shadow-xl group-hover:scale-110">
                              <DownloadIcon className="w-5 h-5" />
                            </div>
                          </div>
                        </div>
                      </motion.div>
                    ))
                  ) : (
                    <div className="col-span-full py-20 text-center">
                      <SearchIcon className="w-16 h-16 text-white/5 mx-auto mb-6" />
                      <h4 className="text-xl font-black text-white/20 uppercase italic tracking-widest">No classic found matching "{searchQuery}"</h4>
                    </div>
                  )}
                </div>
              </div>

              {/* Emulators Section */}
              <section className="pt-12 border-t border-white/10">
                <div className="flex items-center justify-between mb-10">
                  <h3 className="text-xl font-black text-white uppercase italic tracking-tight flex items-center gap-3">
                    <CpuIcon className="w-6 h-6 text-indigo-500" />
                    Essential Emulators & BIOS
                  </h3>
                  <button className="text-[10px] font-black text-indigo-500 uppercase tracking-widest hover:text-white transition-colors italic">Bios Center</button>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                  {[
                    { name: 'mGBA Pro', for: 'GBA / GBC', icon: SmartphoneIcon, size: '4.2 MB' },
                    { name: 'DeSmuME X', for: 'Nintendo DS', icon: LayersIcon, size: '12 MB' },
                    { name: 'PPSSPP Gold', for: 'PlayStation', icon: MonitorIcon, size: '25 MB' },
                    { name: 'RetroArch', for: 'Universal', icon: ZapIcon, size: '150 MB' },
                  ].map((emu, i) => (
                    <div key={i} className="p-6 bg-white/5 border border-white/5 rounded-2xl hover:border-indigo-500/50 hover:bg-white/[0.08] transition-all cursor-pointer group">
                      <div className="w-12 h-12 bg-indigo-500/10 rounded-xl flex items-center justify-center mb-4 group-hover:bg-indigo-500 transition-colors">
                        <emu.icon className="w-6 h-6 text-indigo-400 group-hover:text-white" />
                      </div>
                      <h4 className="text-sm font-black text-white uppercase italic mb-1">{emu.name}</h4>
                      <div className="text-[9px] font-bold text-slate-500 uppercase tracking-widest">{emu.for}</div>
                    </div>
                  ))}
                </div>
              </section>
            </div>
          ) : (
            <AnimatePresence mode="wait">
              <motion.div
                key="details"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 1.05 }}
                className="bg-[#111114] rounded-[4rem] p-10 md:p-20 border border-white/5 shadow-3xl relative overflow-hidden"
              >
                {/* Simulated Download Loader Overlay */}
                <AnimatePresence>
                  {isDownloading && (
                    <motion.div 
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      className="absolute inset-0 z-50 bg-black/90 backdrop-blur-md flex flex-col items-center justify-center p-12 text-center"
                    >
                      <motion.div 
                        animate={{ rotate: 360 }}
                        transition={{ repeat: Infinity, duration: 2, ease: "linear" }}
                        className="w-32 h-32 rounded-full border-4 border-rose-500/20 border-t-rose-500 mb-10 shadow-[0_0_50px_rgba(225,29,72,0.3)]"
                      />
                      <h3 className="text-4xl font-black text-white uppercase italic tracking-tighter mb-4">Downloading Archive</h3>
                      <div className="w-full max-w-md bg-white/5 h-2 rounded-full overflow-hidden mb-4 border border-white/10">
                        <motion.div 
                          className="h-full bg-rose-600"
                          initial={{ width: 0 }}
                          animate={{ width: `${downloadProgress}%` }}
                        />
                      </div>
                      <div className="text-2xl font-black text-rose-500 font-mono tracking-widest">{downloadProgress}%</div>
                      <p className="text-[10px] font-black text-white/30 uppercase tracking-[0.4em] mt-10">Decrypting SSL Stream • Verified by HexROM Security</p>
                    </motion.div>
                  )}
                </AnimatePresence>

                <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-rose-500/5 blur-[150px] rounded-full -translate-y-1/2 translate-x-1/2 pointer-events-none"></div>
                
                <div className="flex flex-col lg:flex-row gap-20 relative z-10">
                  <div className="lg:w-1/3 flex flex-col items-center">
                    <div className="w-64 h-64 rounded-[3.5rem] bg-gradient-to-br from-rose-600 to-amber-600 flex items-center justify-center shadow-[0_0_70px_rgba(225,29,72,0.4)] mb-12 group transition-transform hover:rotate-3">
                      <PlayIcon className="w-28 h-28 text-white drop-shadow-2xl fill-current" />
                    </div>
                    <h2 className="text-5xl font-black text-white uppercase italic tracking-tighter text-center leading-[0.9] mb-6">{selectedROM.name}</h2>
                    <div className="flex flex-wrap justify-center gap-3 mb-10">
                       <span className="text-[10px] font-black uppercase text-rose-500 tracking-widest px-6 py-2 bg-rose-500/10 rounded-full border border-rose-500/20">{selectedROM.console}</span>
                       <span className="text-[10px] font-black uppercase text-amber-500 tracking-widest px-6 py-2 bg-amber-500/10 rounded-full border border-amber-500/20">{selectedROM.region}</span>
                       <span className="text-[10px] font-black uppercase text-indigo-500 tracking-widest px-6 py-2 bg-indigo-500/10 rounded-full border border-indigo-500/20">v1.0.42</span>
                    </div>

                    <button 
                      onClick={handleDownload}
                      disabled={isDownloading}
                      className="w-full py-8 bg-rose-600 text-white rounded-[2.5rem] font-black uppercase text-sm tracking-[0.3em] shadow-2xl hover:bg-rose-500 hover:shadow-rose-600/40 active:scale-95 transition-all flex items-center justify-center gap-4 group"
                    >
                      <DownloadIcon className="w-7 h-7 transition-transform group-hover:translate-y-1" />
                      Download Now
                    </button>
                    <div className="flex items-center gap-3 mt-8">
                       <ShieldIcon className="w-4 h-4 text-emerald-500" />
                       <span className="text-[9px] font-black text-slate-500 uppercase tracking-widest italic">Encrypted Connection • High Speed Mirror</span>
                    </div>
                  </div>

                  <div className="lg:w-2/3 space-y-16">
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
                      {[
                        { label: 'Release', val: selectedROM.releaseDate, icon: ClockIcon },
                        { label: 'File Size', val: selectedROM.size, icon: LayersIcon },
                        { label: 'Community', val: `${selectedROM.rating}/5.0`, icon: StarIcon },
                        { label: 'Total Hits', val: selectedROM.downloads, icon: ZapIcon },
                      ].map((stat, i) => (
                        <div key={i} className="p-8 bg-white/5 rounded-[2rem] border border-white/5 hover:border-rose-500/30 transition-all group">
                          <stat.icon className="w-5 h-5 text-rose-500/40 mb-4 group-hover:text-rose-500 transition-colors" />
                          <div className="text-[9px] font-black text-slate-500 uppercase tracking-widest mb-1">{stat.label}</div>
                          <div className="text-xl font-black text-white uppercase italic">{stat.val}</div>
                        </div>
                      ))}
                    </div>

                    <div className="space-y-8">
                      <h4 className="text-[11px] font-black text-rose-500 uppercase tracking-[0.4em] flex items-center gap-3 font-mono">
                        <GlobeIcon className="w-4 h-4" />
                        Archive Metadata
                      </h4>
                      <p className="text-xl font-medium text-slate-400 italic leading-[1.6] font-mono border-l-4 border-rose-600 pl-8">
                        "{selectedROM.description} Relive the glory days of retro gaming. This archive includes the original game data, pre-patched for high-performance emulation on modern hardware. HexROM guarantees 100% compatibility with recommended emulators."
                      </p>
                    </div>

                    <div className="p-10 bg-indigo-600/10 rounded-[3.5rem] border border-indigo-500/20 flex flex-col md:flex-row items-center justify-between gap-10">
                       <div className="flex items-center gap-8">
                          <div className="w-20 h-20 bg-indigo-600 rounded-[1.5rem] flex items-center justify-center text-white shadow-2xl shadow-indigo-600/50">
                             <HeadsetIcon className="w-10 h-10" />
                          </div>
                          <div>
                             <h4 className="text-2xl font-black text-white uppercase italic tracking-tighter">Recommended Core</h4>
                             <p className="text-[11px] font-bold text-indigo-400 uppercase tracking-widest mt-1">mGBA Pro x64 optimized for {selectedROM.console}</p>
                          </div>
                       </div>
                       <button className="px-10 py-5 bg-indigo-600 text-white rounded-2xl font-black uppercase text-xs tracking-widest hover:bg-indigo-500 transition-all shadow-xl whitespace-nowrap">Get Emulator</button>
                    </div>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          )}
        </div>
      </main>

      {/* Decorative Matrix Background */}
      <div className="absolute top-0 right-0 w-full h-[500px] bg-gradient-to-b from-rose-500/5 to-transparent pointer-events-none"></div>
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 opacity-[0.03] pointer-events-none select-none">
          <span className="text-[300px] font-black uppercase italic tracking-tighter">RETRO</span>
      </div>
    </div>
  );
};
