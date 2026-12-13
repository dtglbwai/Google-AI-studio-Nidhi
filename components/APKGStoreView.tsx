
import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  SearchIcon, SmartphoneIcon, DownloadIcon, ShieldIcon, 
  StarIcon, ArrowLeftIcon, LayersIcon, ZapIcon, 
  CheckCircleIcon, SparklesIcon, ExternalLinkIcon, 
  MonitorIcon, CpuIcon, GlobeIcon, 
  GamepadIcon, ClockIcon, LayoutIcon, MicIcon
} from './icons';

interface AppData {
  id: string;
  name: string;
  category: string;
  version: string;
  size: string;
  downloads: string;
  rating: number;
  developer: string;
  description: string;
  modFeatures?: string[];
  screenshots: string[];
  isMod: boolean;
  securityVerified: boolean;
}

const apps: AppData[] = [
  {
    id: 'apk-1',
    name: 'Spotify Premium Mod',
    category: 'Music & Audio',
    version: '8.8.96.364',
    size: '32.4 MB',
    downloads: '1.2M+',
    rating: 4.8,
    developer: 'Spotify AB (Modded by apkgstore)',
    description: 'Listen to millions of songs and podcasts for free. Enjoy unlimited skips, no ads, and high-quality audio with this premium unlocked version.',
    modFeatures: ['No Ads', 'Unlimited Skips', 'High Quality Unlocked', 'Connect Unlocked'],
    screenshots: [],
    isMod: true,
    securityVerified: true
  },
  {
    id: 'apk-2',
    name: 'WhatsApp Aero',
    category: 'Communication',
    version: '9.91',
    size: '68.1 MB',
    downloads: '850K+',
    rating: 4.7,
    developer: 'Hazar Bozkurt',
    description: 'Experience WhatsApp with ultimate customization. Change themes, hide online status, and send larger files with ease.',
    modFeatures: ['Anti-Ban', 'Custom Themes', 'Hide Blue Ticks', 'Extended Media Limit'],
    screenshots: [],
    isMod: true,
    securityVerified: true
  },
  {
    id: 'apk-3',
    name: 'Minecraft Pocket Edition',
    category: 'Games',
    version: '1.20.50.03',
    size: '184 MB',
    downloads: '2.5M+',
    rating: 4.6,
    developer: 'Mojang Studios',
    description: 'Explore infinite worlds and build everything from the simplest of homes to the grandest of castles. Play in creative mode with unlimited resources or mine deep into the world in survival mode.',
    modFeatures: ['Unlocked Skins', 'Unlocked Textures', 'Premium Content Access'],
    screenshots: [],
    isMod: true,
    securityVerified: true
  },
  {
    id: 'apk-4',
    name: 'Canva Pro Unlocked',
    category: 'Design & Art',
    version: '2.241.0',
    size: '28.5 MB',
    downloads: '500K+',
    rating: 4.9,
    developer: 'Canva',
    description: 'Make design and video editing amazingly simple. Create social media posts, videos, flyers, and more with all premium assets unlocked.',
    modFeatures: ['Pro Features Unlocked', 'Premium Assets Access', 'Remove Watermark'],
    screenshots: [],
    isMod: true,
    securityVerified: true
  },
  {
    id: 'apk-5',
    name: 'Netflix Premium',
    category: 'Entertainment',
    version: '8.95.1',
    size: '42.1 MB',
    downloads: '1.5M+',
    rating: 4.5,
    developer: 'Netflix, Inc.',
    description: 'Watch TV shows and movies recommended just for you. Unlimited 4K streaming without subscription fees.',
    modFeatures: ['Unlimited Viewing', '4K Support', 'Multiple Screens Unlocked'],
    screenshots: [],
    isMod: true,
    securityVerified: true
  },
  {
    id: 'apk-6',
    name: 'PUBG Mobile Mod',
    category: 'Action Games',
    version: '2.9.0',
    size: '750 MB',
    downloads: '5M+',
    rating: 4.4,
    developer: 'Level Infinite',
    description: 'The original battle royale on mobile. High-octane survival gameplay with massive maps and tactical depth.',
    modFeatures: ['Antenna View', 'No Recoil', 'Wallhack Support (Beta)'],
    screenshots: [],
    isMod: true,
    securityVerified: true
  }
];

const categories = ['All', 'Games', 'Apps', 'Modded', 'Tools', 'Productivity', 'Social'];

export const APKGStoreView: React.FC<{ onBack: () => void }> = ({ onBack }) => {
  const [selectedApp, setSelectedApp] = useState<AppData | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState('All');
  const [isDownloading, setIsDownloading] = useState(false);
  const [downloadProgress, setDownloadProgress] = useState(0);

  const filteredApps = apps.filter(app => {
    const matchesSearch = app.name.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = activeCategory === 'All' || 
                            app.category.includes(activeCategory) || 
                            (activeCategory === 'Modded' && app.isMod);
    return matchesSearch && matchesCategory;
  });

  const startDownload = () => {
    setIsDownloading(true);
    setDownloadProgress(0);
    const interval = setInterval(() => {
      setDownloadProgress(prev => {
        if (prev >= 100) {
          clearInterval(interval);
          setTimeout(() => setIsDownloading(false), 1000);
          return 100;
        }
        return prev + Math.random() * 10;
      });
    }, 200);
  };

  return (
    <div className="min-h-screen bg-[#07090d] text-white overflow-x-hidden pt-20">
      {/* Navigation & Header */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-[#07090d]/80 backdrop-blur-2xl border-b border-white/5 p-4">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-6">
            <button 
              onClick={selectedApp ? () => setSelectedApp(null) : onBack}
              className="p-3 bg-white/5 rounded-2xl hover:bg-white/10 transition-colors group"
            >
              <ArrowLeftIcon className="w-6 h-6 group-hover:-translate-x-1 transition-transform" />
            </button>
            <div className="flex flex-col">
                <h1 className="text-xl font-black italic tracking-tighter uppercase leading-none">apkgstore</h1>
                <span className="text-[10px] font-black text-emerald-500 uppercase tracking-widest mt-1">Operational Node</span>
            </div>
          </div>
          
          <div className="flex items-center gap-4">
            <div className="px-4 py-2 bg-emerald-500/10 border border-emerald-500/20 rounded-xl text-emerald-500 text-[10px] font-black uppercase tracking-widest hidden sm:block">
              Servers: Global
            </div>
          </div>
        </div>
      </nav>

      <main className="max-w-7xl mx-auto p-6 md:p-12">
        <AnimatePresence mode="wait">
          {!selectedApp ? (
            <motion.div
              key="list"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="space-y-12"
            >
              {/* Play Store Style Search Bar */}
              <div className="max-w-3xl mx-auto mb-16">
                <div className="bg-white/95 backdrop-blur-md rounded-full shadow-[0_4px_20px_rgba(0,0,0,0.4)] flex items-center px-6 py-3 border border-white/20 group focus-within:ring-4 focus-within:ring-emerald-500/20 transition-all">
                  <SearchIcon className="w-5 h-5 text-slate-500 mr-4" />
                  <input 
                    type="text" 
                    placeholder="Search for apps & games" 
                    className="bg-transparent border-none focus:ring-0 text-slate-800 text-base font-medium w-full placeholder:text-slate-400"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                  />
                  <div className="flex items-center gap-4 border-l border-slate-200 pl-4 ml-2">
                    <button className="text-slate-500 hover:text-emerald-600 transition-colors">
                      <MicIcon className="w-5 h-5" />
                    </button>
                    <div className="w-8 h-8 rounded-full bg-gradient-to-br from-emerald-500 to-cyan-500 flex items-center justify-center text-[10px] font-black text-white shadow-sm ring-2 ring-white/50">
                       AI
                    </div>
                  </div>
                </div>
              </div>

              {/* Category Chips */}
              <div className="flex gap-4 overflow-x-auto pb-4 no-scrollbar">
                {categories.map(cat => (
                  <button
                    key={cat}
                    onClick={() => setActiveCategory(cat)}
                    className={`px-8 py-3 rounded-2xl text-[10px] font-black uppercase tracking-widest whitespace-nowrap transition-all border ${
                      activeCategory === cat 
                        ? 'bg-emerald-600 border-emerald-500 text-white shadow-xl translate-y-[-2px]' 
                        : 'bg-white/5 border-white/5 text-slate-500 hover:border-emerald-500/50 hover:text-emerald-400'
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>

              {/* Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {filteredApps.map(app => (
                  <motion.div
                    key={app.id}
                    layoutId={app.id}
                    onClick={() => setSelectedApp(app)}
                    className="p-8 bg-white/5 border border-white/10 rounded-[2.5rem] hover:bg-white/[0.07] hover:border-emerald-500/30 transition-all duration-500 cursor-pointer group relative overflow-hidden"
                  >
                    <div className="absolute top-0 right-0 w-32 h-32 bg-emerald-500/5 blur-[60px] rounded-full group-hover:bg-emerald-500/10 transition-colors"></div>
                    
                    <div className="flex justify-between items-start mb-8 relative z-10">
                      <div className="w-16 h-16 rounded-[1.5rem] bg-gradient-to-br from-emerald-600 to-cyan-700 flex items-center justify-center shadow-lg group-hover:scale-110 group-hover:rotate-6 transition-transform duration-500">
                        <SmartphoneIcon className="w-8 h-8 text-white" />
                      </div>
                      <div className="text-right">
                        {app.isMod && (
                          <div className="text-[9px] font-black text-amber-500 uppercase tracking-widest bg-amber-500/10 px-3 py-1 rounded-full border border-amber-500/20 mb-3 inline-block">MOD Unlocked</div>
                        )}
                        <div className="flex items-center gap-1.5 text-amber-400 justify-end">
                          <StarIcon className="w-3.5 h-3.5 fill-current" />
                          <span className="text-[11px] font-black">{app.rating}</span>
                        </div>
                      </div>
                    </div>

                    <h3 className="text-2xl font-black text-white uppercase italic tracking-tight mb-2 leading-tight group-hover:text-emerald-400 transition-colors">{app.name}</h3>
                    <div className="text-[10px] font-bold text-slate-500 uppercase tracking-widest mb-6 font-mono">{app.category}</div>
                    
                    <div className="flex items-center justify-between pt-6 border-t border-white/5 mt-auto relative z-10">
                      <div className="flex flex-col">
                        <span className="text-[8px] font-black text-slate-500 uppercase tracking-widest mb-1">Archive Size</span>
                        <span className="text-xs font-black text-white italic">{app.size}</span>
                      </div>
                      <div className="flex items-center gap-4">
                         <div className="text-right hidden sm:block">
                            <span className="text-[8px] font-black text-slate-500 uppercase tracking-widest mb-1">Users</span>
                            <span className="text-xs font-black text-white italic">{app.downloads}</span>
                         </div>
                         <div className="w-12 h-12 bg-white/5 border border-white/10 rounded-2xl flex items-center justify-center text-slate-400 group-hover:bg-emerald-600 group-hover:text-white group-hover:scale-110 transition-all shadow-xl">
                            <DownloadIcon className="w-5 h-5" />
                         </div>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          ) : (
            <motion.div
              key="details"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="bg-[#0f1117] rounded-[3.5rem] p-10 md:p-14 border border-white/5 shadow-2xl relative overflow-hidden"
            >
              <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-emerald-500/5 blur-[120px] rounded-full -translate-y-1/2 translate-x-1/2 pointer-events-none"></div>
              
              <div className="flex flex-col lg:flex-row gap-16 relative z-10">
                {/* Left Col: Visuals & Core Actions */}
                <div className="lg:w-1/3 flex flex-col items-center">
                  <div className="w-64 h-64 rounded-[3.5rem] bg-gradient-to-br from-emerald-600 to-cyan-600 flex items-center justify-center shadow-[0_0_60px_rgba(16,185,129,0.2)] mb-12 group transition-transform hover:scale-105">
                    <SmartphoneIcon className="w-32 h-32 text-white drop-shadow-2xl" />
                  </div>
                  
                  <div className="text-center mb-10 w-full">
                    <h2 className="text-4xl font-black text-white uppercase italic tracking-tight mb-4">{selectedApp.name}</h2>
                    <div className="flex justify-center gap-3">
                       <span className="px-5 py-2 bg-emerald-500/10 rounded-full border border-emerald-500/20 text-[10px] font-black text-emerald-500 uppercase tracking-widest">{selectedApp.category}</span>
                       <span className="px-5 py-2 bg-white/5 rounded-full border border-white/10 text-[10px] font-black text-slate-400 uppercase tracking-widest">v{selectedApp.version}</span>
                    </div>
                  </div>

                  <div className="w-full space-y-4">
                    <button 
                      onClick={startDownload}
                      disabled={isDownloading}
                      className="w-full py-8 bg-emerald-600 text-white rounded-[2.5rem] font-black uppercase text-sm tracking-[0.2em] shadow-[0_20px_40px_rgba(16,185,129,0.3)] hover:scale-105 active:scale-95 transition-all flex flex-col items-center justify-center relative overflow-hidden group disabled:opacity-80"
                    >
                      {isDownloading ? (
                        <div className="w-full px-10">
                           <div className="flex justify-between text-[10px] mb-2 px-2">
                              <span>Downloading...</span>
                              <span>{Math.round(downloadProgress)}%</span>
                           </div>
                           <div className="w-full h-2 bg-white/20 rounded-full overflow-hidden">
                              <motion.div 
                                className="h-full bg-white" 
                                initial={{ width: 0 }}
                                animate={{ width: `${downloadProgress}%` }}
                              />
                           </div>
                        </div>
                      ) : (
                        <div className="flex items-center gap-4">
                           <DownloadIcon className="w-8 h-8 group-hover:translate-y-1 transition-transform" />
                           Download APK ({selectedApp.size})
                        </div>
                      )}
                    </button>
                    
                    <div className="p-8 bg-white/5 rounded-3xl border border-white/5 flex flex-col items-center text-center group hover:border-emerald-500/20 transition-colors">
                       <div className="flex items-center gap-3 mb-2 text-emerald-500">
                          <ShieldIcon className="w-5 h-5 fill-emerald-500 animate-pulse" />
                          <span className="text-[11px] font-black uppercase tracking-widest">Security Verified</span>
                       </div>
                       <p className="text-[10px] font-bold text-slate-500 uppercase leading-relaxed">Scanned by Google Play Protect & ESET Mobile Security. 100% Virus Free.</p>
                    </div>
                  </div>
                </div>

                {/* Right Col: Detailed Stats & Description */}
                <div className="lg:w-2/3 space-y-12 pb-10">
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                    {[
                      { label: 'Rating', val: selectedApp.rating, icon: StarIcon, color: 'text-amber-500' },
                      { label: 'Downloads', val: selectedApp.downloads, icon: DownloadIcon, color: 'text-emerald-500' },
                      { label: 'Developer', val: 'Verified', icon: CheckCircleIcon, color: 'text-indigo-500' },
                      { label: 'Platform', val: 'Android 10+', icon: SmartphoneIcon, color: 'text-rose-500' },
                    ].map((stat, i) => (
                      <div key={i} className="p-6 bg-white/5 rounded-3xl border border-white/5">
                        <div className="flex items-center gap-2 mb-2 text-slate-500">
                          <stat.icon className={`w-3.5 h-3.5 ${stat.color}`} />
                          <span className="text-[9px] font-black uppercase text-slate-500 tracking-widest">{stat.label}</span>
                        </div>
                        <div className="text-xl font-black text-white uppercase italic">{stat.val}</div>
                      </div>
                    ))}
                  </div>

                  <div className="space-y-6">
                    <h4 className="text-[11px] font-black text-emerald-500 uppercase tracking-widest flex items-center gap-3">
                      <SparklesIcon className="w-5 h-5 text-indigo-500" />
                      Application Details
                    </h4>
                    <p className="text-xl font-medium text-slate-400 italic leading-relaxed font-mono">
                      {selectedApp.description} All digital assets and server-side components are optimized for maximum stability and speed.
                    </p>
                  </div>

                  {selectedApp.modFeatures && (
                    <div className="space-y-8">
                       <h4 className="text-[11px] font-black text-white uppercase tracking-widest flex items-center gap-3">
                         <ZapIcon className="w-5 h-5 text-amber-500" />
                         MOD Features Unlocked
                       </h4>
                       <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                          {selectedApp.modFeatures.map((feat, i) => (
                            <div key={i} className="flex items-center gap-4 p-5 bg-emerald-500/5 rounded-2xl border border-emerald-500/10 group hover:border-emerald-500/30 transition-colors">
                               <div className="w-8 h-8 rounded-full bg-emerald-500/20 text-emerald-500 flex items-center justify-center">
                                  <CheckCircleIcon className="w-4 h-4" />
                               </div>
                               <span className="text-xs font-black text-white uppercase italic tracking-tight">{feat}</span>
                            </div>
                          ))}
                       </div>
                    </div>
                  )}

                  <div className="p-10 bg-gradient-to-r from-emerald-600/10 to-indigo-600/10 rounded-[3rem] border border-white/5 flex flex-col md:flex-row items-center justify-between gap-10 group">
                    <div className="flex items-center gap-8">
                      <div className="w-16 h-16 bg-white/5 rounded-2xl flex items-center justify-center text-emerald-500 shadow-xl border border-white/10 group-hover:scale-110 transition-transform">
                        <MonitorIcon className="w-8 h-8" />
                      </div>
                      <div>
                        <h4 className="text-xl font-black text-white uppercase italic mb-1">Mirror Support?</h4>
                        <p className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">Global CDN mirrors available. Fast downloads in all regions.</p>
                      </div>
                    </div>
                    <button className="px-10 py-5 bg-white/5 border border-white/10 text-white rounded-2xl font-black uppercase text-[10px] tracking-widest hover:border-emerald-500/50 hover:bg-emerald-600 transition-all">Check Mirrors</button>
                  </div>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </main>

      {/* Decorative BG Elements */}
      <div className="absolute top-0 right-0 w-full h-[600px] bg-gradient-to-b from-emerald-500/5 to-transparent pointer-events-none -z-10"></div>
      <div className="fixed bottom-10 right-10 opacity-[0.03] pointer-events-none select-none z-0">
          <span className="text-[200px] font-black uppercase italic tracking-tighter">DROPS</span>
      </div>
    </div>
  );
};
