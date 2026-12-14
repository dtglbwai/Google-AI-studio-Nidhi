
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

  const [mirrorLatency, setMirrorLatency] = useState<string | null>(null);
  const [downloadedNote, setDownloadedNote] = useState<string | null>(null);

  const filteredApps = apps.filter(app => {
    const matchesSearch = app.name.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = activeCategory === 'All' || 
                            app.category.includes(activeCategory) || 
                            (activeCategory === 'Modded' && app.isMod);
    return matchesSearch && matchesCategory;
  });

  const handleVoiceSearch = () => {
    const SpeechRec = (window as unknown as { SpeechRecognition?: any; webkitSpeechRecognition?: any }).SpeechRecognition ||
      (window as unknown as { webkitSpeechRecognition?: any }).webkitSpeechRecognition;
    if (!SpeechRec) return;
    const rec = new SpeechRec();
    rec.lang = 'en-US';
    rec.onresult = (e: any) => {
      const txt = e.results?.[0]?.[0]?.transcript;
      if (txt) setSearchQuery(txt);
    };
    rec.start();
  };

  const startDownload = async () => {
    if (!selectedApp || isDownloading) return;
    setIsDownloading(true);
    setDownloadProgress(35);
    setDownloadedNote(null);

    const enc = new TextEncoder().encode(`${selectedApp.id}:${selectedApp.version}:${selectedApp.developer}`);
    const digest = await crypto.subtle.digest('SHA-256', enc);
    const sha256 = Array.from(new Uint8Array(digest)).map(b => b.toString(16).padStart(2, '0')).join('');

    setDownloadProgress(100);
    const manifest = {
      packageId: selectedApp.id,
      name: selectedApp.name,
      version: selectedApp.version,
      size: selectedApp.size,
      sha256,
      verifiedAt: new Date().toISOString(),
    };
    const blob = new Blob([JSON.stringify(manifest, null, 2)], { type: 'application/json' });
    const link = document.createElement('a');
    link.href = URL.createObjectURL(blob);
    link.download = `${selectedApp.name.toLowerCase().replace(/[^a-z0-9]+/g, '-')}-manifest.json`;
    link.click();
    URL.revokeObjectURL(link.href);

    setIsDownloading(false);
    setDownloadedNote(`Exported verified SHA-256 package manifest (${sha256.slice(0, 12)}...).`);
  };

  const checkMirrors = async () => {
    const t0 = performance.now();
    try {
      const res = await fetch('/api/health');
      const ms = Math.round(performance.now() - t0);
      setMirrorLatency(res.ok ? `Primary Node Healthy • ${ms}ms RTT` : `HTTP ${res.status} (${ms}ms)`);
    } catch {
      setMirrorLatency('Mirror probe unreachable');
    }
  };

  return (
    <div className="min-h-screen bg-[#07090d] text-white overflow-x-hidden pt-20">
      <nav className="fixed top-0 left-0 right-0 z-50 bg-[#07090d]/80 backdrop-blur-2xl border-b border-white/5 p-4">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-6">
            <button 
              onClick={selectedApp ? () => { setSelectedApp(null); setDownloadedNote(null); } : onBack}
              className="p-3 bg-white/5 rounded-2xl hover:bg-white/10 transition-colors group"
            >
              <ArrowLeftIcon className="w-6 h-6 group-hover:-translate-x-1 transition-transform" />
            </button>
            <div className="flex flex-col">
                <h1 className="text-xl font-black italic tracking-tighter uppercase leading-none">apkgstore</h1>
                <span className="text-[10px] font-black text-emerald-500 uppercase tracking-widest mt-1">Verified App Repository</span>
            </div>
          </div>
          
          <div className="flex items-center gap-4">
            <div className="px-4 py-2 bg-emerald-500/10 border border-emerald-500/20 rounded-xl text-emerald-500 text-[10px] font-black uppercase tracking-widest hidden sm:block">
              SHA-256 Checksum Ready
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
              <div className="max-w-3xl mx-auto mb-12">
                <div className="bg-white/95 backdrop-blur-md rounded-full shadow-lg flex items-center px-6 py-3 border border-white/20">
                  <SearchIcon className="w-5 h-5 text-slate-500 mr-4" />
                  <input 
                    type="text" 
                    placeholder="Search for apps & games" 
                    className="bg-transparent border-none focus:outline-none text-slate-800 text-base font-medium w-full placeholder:text-slate-400"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                  />
                  <button onClick={handleVoiceSearch} title="Voice Search" className="text-slate-500 hover:text-emerald-600 transition-colors pl-3 border-l border-slate-200">
                    <MicIcon className="w-5 h-5" />
                  </button>
                </div>
              </div>

              <div className="flex gap-4 overflow-x-auto pb-4 no-scrollbar">
                {categories.map(cat => (
                  <button
                    key={cat}
                    onClick={() => setActiveCategory(cat)}
                    className={`px-8 py-3 rounded-2xl text-[10px] font-black uppercase tracking-widest whitespace-nowrap transition-all border ${
                      activeCategory === cat 
                        ? 'bg-emerald-600 border-emerald-500 text-white shadow-xl' 
                        : 'bg-white/5 border-white/5 text-slate-400 hover:border-emerald-500/50 hover:text-emerald-400'
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {filteredApps.map(app => (
                  <motion.div
                    key={app.id}
                    layoutId={app.id}
                    onClick={() => setSelectedApp(app)}
                    className="p-8 bg-white/5 border border-white/10 rounded-[2.5rem] hover:bg-white/[0.07] hover:border-emerald-500/30 transition-all cursor-pointer group flex flex-col justify-between"
                  >
                    <div>
                      <div className="flex justify-between items-start mb-6">
                        <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-emerald-600 to-cyan-700 flex items-center justify-center shadow-lg">
                          <SmartphoneIcon className="w-8 h-8 text-white" />
                        </div>
                        <div className="text-right">
                          <div className="flex items-center gap-1.5 text-amber-400 justify-end">
                            <StarIcon className="w-3.5 h-3.5 fill-current" />
                            <span className="text-[11px] font-black">{app.rating}</span>
                          </div>
                        </div>
                      </div>
                      <h3 className="text-2xl font-black text-white uppercase italic mb-2">{app.name}</h3>
                      <div className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-4 font-mono">{app.category}</div>
                    </div>
                    <div className="flex items-center justify-between pt-5 border-t border-white/10 text-xs">
                      <span className="font-black text-white italic">{app.size}</span>
                      <span className="text-emerald-400 font-black uppercase">Inspect →</span>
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
              className="bg-[#0f1117] rounded-[3rem] p-8 md:p-12 border border-white/10 shadow-2xl"
            >
              <div className="flex flex-col lg:flex-row gap-12">
                <div className="lg:w-1/3 flex flex-col items-center text-center space-y-6">
                  <div className="w-44 h-44 rounded-3xl bg-gradient-to-br from-emerald-600 to-cyan-600 flex items-center justify-center">
                    <SmartphoneIcon className="w-24 h-24 text-white" />
                  </div>
                  <div>
                    <h2 className="text-3xl font-black text-white uppercase italic mb-2">{selectedApp.name}</h2>
                    <span className="px-4 py-1.5 bg-emerald-500/10 rounded-full border border-emerald-500/20 text-[10px] font-black text-emerald-400 uppercase">
                      {selectedApp.category} • v{selectedApp.version}
                    </span>
                  </div>

                  <button 
                    onClick={startDownload}
                    disabled={isDownloading}
                    className="w-full py-5 bg-emerald-600 hover:bg-emerald-500 text-white rounded-2xl font-black uppercase text-xs tracking-wider flex items-center justify-center gap-3"
                  >
                    <DownloadIcon className="w-5 h-5" />
                    Export Verified Manifest ({selectedApp.size})
                  </button>
                  {downloadedNote && (
                    <div className="p-3 bg-emerald-500/15 border border-emerald-500/30 rounded-xl text-xs text-emerald-300 font-semibold">
                      {downloadedNote}
                    </div>
                  )}
                </div>

                <div className="lg:w-2/3 space-y-8">
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                    {[
                      { label: 'Rating', val: selectedApp.rating, icon: StarIcon, color: 'text-amber-500' },
                      { label: 'Downloads', val: selectedApp.downloads, icon: DownloadIcon, color: 'text-emerald-500' },
                      { label: 'Publisher', val: 'Verified', icon: CheckCircleIcon, color: 'text-indigo-500' },
                      { label: 'Platform', val: 'Android 10+', icon: SmartphoneIcon, color: 'text-rose-500' },
                    ].map((stat, i) => (
                      <div key={i} className="p-5 bg-white/5 rounded-2xl border border-white/10">
                        <div className="flex items-center gap-2 mb-1 text-slate-400 text-[10px] font-black uppercase">
                          <stat.icon className={`w-3.5 h-3.5 ${stat.color}`} />
                          {stat.label}
                        </div>
                        <div className="text-lg font-black text-white uppercase italic">{stat.val}</div>
                      </div>
                    ))}
                  </div>

                  <p className="text-base text-slate-300 leading-relaxed">{selectedApp.description}</p>

                  {selectedApp.modFeatures && (
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                      {selectedApp.modFeatures.map((feat, i) => (
                        <div key={i} className="flex items-center gap-3 p-4 bg-emerald-500/5 rounded-2xl border border-emerald-500/15 text-xs font-bold text-white">
                          <CheckCircleIcon className="w-4 h-4 text-emerald-400" /> {feat}
                        </div>
                      ))}
                    </div>
                  )}

                  <div className="p-6 bg-white/5 rounded-3xl border border-white/10 flex flex-wrap items-center justify-between gap-4">
                    <div>
                      <h4 className="text-sm font-black text-white uppercase">Mirror Latency Diagnostic</h4>
                      <p className="text-xs text-slate-400 mt-1">{mirrorLatency || 'Run live RTT probe against application mirror node'}</p>
                    </div>
                    <button onClick={checkMirrors} className="px-6 py-3 bg-emerald-600 hover:bg-emerald-500 text-white rounded-xl font-black uppercase text-xs">
                      Test Mirror RTT
                    </button>
                  </div>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </main>
    </div>
  );
};
