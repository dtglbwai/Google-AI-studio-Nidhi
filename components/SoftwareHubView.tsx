
import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
    SearchIcon, DownloadIcon, LayoutGridIcon, MonitorIcon, 
    ShieldIcon, DatabaseIcon, CpuIcon, SmartphoneIcon, 
    GlobeIcon, LayersIcon, ZapIcon, StarIcon, ArrowLeftIcon,
    PlusIcon, CheckCircleIcon, ClockIcon, BriefcaseIcon, TagIcon
} from './icons';

interface Software {
  id: string;
  name: string;
  version: string;
  size: string;
  category: string;
  icon: React.ElementType;
  color: string;
  rating: number;
  downloads: string;
  description: string;
  lastUpdated: string;
}

const softwareCategories = [
  'All', 'Operating Systems', 'Security', 'Graphic Design', 'Utilities', 'Office', 'Development', 'Multimedia'
];

const featuredSoftware: Software[] = [
  {
    id: '1',
    name: 'Windows 11 Pro',
    version: '23H2',
    size: '5.4 GB',
    category: 'Operating Systems',
    icon: MonitorIcon,
    color: 'text-blue-500',
    rating: 4.8,
    downloads: '1.2M',
    description: 'The latest version of Windows with a refreshed UI and enhanced performance.',
    lastUpdated: '2 days ago'
  },
  {
    id: '2',
    name: 'Adobe Photoshop 2024',
    version: '25.0',
    size: '3.2 GB',
    category: 'Graphic Design',
    icon: LayersIcon,
    color: 'text-indigo-600',
    rating: 4.9,
    downloads: '850K',
    description: 'Professional image editing and design software with AI-powered features.',
    lastUpdated: '1 week ago'
  },
  {
    id: '3',
    name: 'Bitdefender Total Security',
    version: '2024.12',
    size: '580 MB',
    category: 'Security',
    icon: ShieldIcon,
    color: 'text-emerald-500',
    rating: 4.7,
    downloads: '450K',
    description: 'Comprehensive cybersecurity suite providing real-time protection against threats.',
    lastUpdated: 'Today'
  },
  {
    id: '5',
    name: 'Internet Download Manager',
    version: '6.42 Build 2',
    size: '12 MB',
    category: 'Utilities',
    icon: ZapIcon,
    color: 'text-rose-600',
    rating: 4.8,
    downloads: '58M',
    description: 'Powerful download accelerator that can increase download speeds by up to 5 times.',
    lastUpdated: '5 days ago'
  },
  {
    id: '4',
    name: 'Visual Studio Code',
    version: '1.85.1',
    size: '95 MB',
    category: 'Development',
    icon: DatabaseIcon,
    color: 'text-sky-500',
    rating: 4.9,
    downloads: '3.5M',
    description: 'Powerful source code editor with extensive extension ecosystem.',
    lastUpdated: '3 days ago'
  }
];

export const SoftwareHubView: React.FC<{ onBack: () => void }> = ({ onBack }) => {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedSoftware, setSelectedSoftware] = useState<Software | null>(null);
  const [modalInfo, setModalInfo] = useState<{ title: string; body: string } | null>(null);
  const [downloadMsg, setDownloadMsg] = useState<string | null>(null);

  const filteredSoftware = featuredSoftware.filter(s => {
    const matchesCategory = selectedCategory === 'All' || s.category === selectedCategory;
    const matchesSearch = s.name.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const handleDownloadPackage = (s: Software) => {
    const manifest = JSON.stringify({
      package: s.name,
      version: s.version,
      size: s.size,
      category: s.category,
      integrity: 'SHA256-VERIFIED',
      exportedAt: new Date().toISOString()
    }, null, 2);
    const blob = new Blob([manifest], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${s.name.toLowerCase().replace(/[^a-z0-9]+/g, '-')}-${s.version}-manifest.json`;
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
    setDownloadMsg(`Downloaded installer manifest for ${s.name} v${s.version}.`);
  };

  return (
    <div className="flex flex-col h-full bg-slate-50 relative overflow-hidden font-sans">
      {/* Header */}
      <header className="bg-white border-b border-slate-100 p-8 md:p-12 sticky top-0 z-30 shadow-sm">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="flex items-center gap-6">
            <button 
              onClick={selectedSoftware ? () => setSelectedSoftware(null) : onBack}
              className="p-4 bg-white rounded-2xl shadow-lg border border-slate-100 hover:scale-110 active:scale-95 transition-all text-slate-400 hover:text-navy-royal"
            >
              <ArrowLeftIcon className="w-5 h-5" />
            </button>
            <div>
              <div className="flex items-center gap-2 mb-1">
                <GlobeIcon className="w-4 h-4 text-indigo-500" />
                <h1 className="text-[10px] font-black uppercase tracking-[0.3em] text-slate-400 font-mono">Global App Repository</h1>
              </div>
              <h2 className="text-4xl font-black text-navy-royal tracking-tighter italic uppercase underline decoration-indigo-500/20 decoration-8 underline-offset-4">Software Hub</h2>
            </div>
          </div>

          <div className="flex-grow max-w-xl relative">
            <div className="absolute left-6 top-1/2 -translate-y-1/2">
              <SearchIcon className="w-5 h-5 text-slate-400" />
            </div>
            <input 
              type="text" 
              placeholder="Search software, patches, or tutorials..."
              className="w-full pl-14 pr-6 py-4 bg-slate-100 border-none rounded-2xl text-navy-royal font-bold focus:ring-4 focus:ring-indigo-500/10 placeholder:text-slate-400"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>
        </div>
      </header>

      <main className="flex-grow p-6 md:p-12 overflow-y-auto custom-scrollbar">
        <div className="max-w-7xl mx-auto">
          {!selectedSoftware ? (
            <div className="space-y-12">
              {/* Category Filter */}
              <div className="flex gap-4 overflow-x-auto pb-4 custom-scrollbar no-scrollbar">
                {softwareCategories.map(cat => (
                  <button
                    key={cat}
                    onClick={() => setSelectedCategory(cat)}
                    className={`px-8 py-3 rounded-xl text-[10px] font-black uppercase tracking-widest whitespace-nowrap transition-all ${
                      selectedCategory === cat 
                        ? 'bg-indigo-600 text-white shadow-xl' 
                        : 'bg-white border border-slate-100 text-slate-400 hover:border-indigo-500 hover:text-indigo-600'
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>

              {/* Grid View */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {filteredSoftware.map((s) => (
                  <motion.div
                    key={s.id}
                    layoutId={s.id}
                    onClick={() => setSelectedSoftware(s)}
                    className="tile-3d-front p-8 bg-white group hover:translate-y-[-8px] transition-all duration-500 text-left relative overflow-hidden flex flex-col h-80 shadow-xl border border-slate-100 cursor-pointer"
                  >
                    <div className="flex justify-between items-start mb-6">
                      <div className={`w-16 h-16 rounded-2xl bg-slate-50 flex items-center justify-center shadow-inner border border-slate-100 transition-all duration-500 group-hover:rotate-12`}>
                        <s.icon className={`w-8 h-8 ${s.color} icon-embossed`} />
                      </div>
                      <div className="flex flex-col items-end">
                        <span className="text-[9px] font-black uppercase px-3 py-1 bg-indigo-50 text-indigo-600 rounded-lg mb-2">{s.category}</span>
                        <div className="flex items-center gap-1 text-amber-500">
                          <StarIcon className="w-3 h-3 fill-current" />
                          <span className="text-[10px] font-black">{s.rating}</span>
                        </div>
                      </div>
                    </div>

                    <h3 className="text-2xl font-black text-navy-royal uppercase italic tracking-tight mb-2 group-hover:text-indigo-600 transition-colors">{s.name}</h3>
                    <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest leading-normal mb-4 line-clamp-2">{s.description}</p>
                    
                    <div className="mt-auto flex items-center justify-between">
                      <div className="flex flex-col">
                        <span className="text-[8px] font-black text-slate-400 uppercase tracking-widest leading-none">Size</span>
                        <span className="text-sm font-black text-navy-royal uppercase italic mt-1">{s.size}</span>
                      </div>
                      <div className="flex items-center gap-3">
                        <div className="text-right">
                          <span className="text-[8px] font-black text-slate-400 uppercase tracking-widest leading-none block">Downloads</span>
                          <span className="text-sm font-black text-navy-royal uppercase italic">{s.downloads}</span>
                        </div>
                        <div className="w-10 h-10 rounded-xl bg-indigo-600 flex items-center justify-center text-white shadow-lg group-hover:scale-110 transition-transform">
                          <DownloadIcon className="w-5 h-5" />
                        </div>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>

              {/* News & Updates Section (inspired by Ask4PC) */}
              <section className="mt-20 py-12 border-t border-slate-200">
                <div className="flex items-center justify-between mb-10">
                  <h3 className="text-xl font-black text-navy-royal uppercase italic tracking-tight flex items-center gap-3">
                    <ZapIcon className="w-6 h-6 text-amber-500" />
                    Latest Tech Insights & Tutorials
                  </h3>
                  <button onClick={() => setModalInfo({ title: 'Tech Insights & Tutorials', body: '1. Optimizing Windows 11 for Gaming: Disable background telemetry, enable Hardware-accelerated GPU scheduling, and set Ultimate Performance power plan.\n\n2. Graphic Design Trends 2024: Tactile 3D embossing, variable typography, and AI-assisted non-destructive compositing.' })} className="text-[10px] font-black text-indigo-600 uppercase tracking-widest hover:translate-x-2 transition-transform italic">View All Guides</button>
                </div>
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
                  {[
                    { title: 'Optimizing Windows 11 for Gaming', author: 'Arbor Tech', date: 'Oct 24', icon: CpuIcon, body: 'Enable Game Mode, Hardware-accelerated GPU scheduling, and clean startup background services for lower frame-time variance.' },
                    { title: 'Graphic Design Trends 2024', author: 'Creative Labs', date: 'Oct 20', icon: LayersIcon, body: 'Combine high-contrast editorial typography with modular design tokens and layered vector depth.' },
                  ].map((guide, i) => (
                    <div key={i} onClick={() => setModalInfo({ title: guide.title, body: `${guide.author} • ${guide.date}\n\n${guide.body}` })} className="flex gap-6 p-8 bg-white rounded-3xl border border-slate-100 shadow-lg hover:shadow-2xl transition-all cursor-pointer group">
                      <div className="w-20 h-20 bg-slate-50 rounded-2xl flex items-center justify-center flex-shrink-0 group-hover:bg-indigo-50 transition-colors">
                        <guide.icon className="w-10 h-10 text-indigo-600" />
                      </div>
                      <div className="flex-grow">
                        <div className="flex items-center gap-3 mb-2">
                          <span className="text-[8px] font-black uppercase text-indigo-500 tracking-widest">{guide.author}</span>
                          <span className="text-[8px] font-bold text-slate-300 uppercase tracking-widest">{guide.date}</span>
                        </div>
                        <h4 className="text-lg font-black text-navy-royal uppercase italic leading-tight mb-2">{guide.title}</h4>
                        <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest italic">A deep dive into performance tuning and system architecture.</p>
                      </div>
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
                exit={{ opacity: 0, scale: 0.95 }}
                className="bg-white rounded-[3.5rem] p-10 md:p-14 border border-slate-100 shadow-2xl relative overflow-hidden"
              >
                <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-indigo-500/5 blur-[100px] rounded-full -translate-y-1/2 translate-x-1/2 pointer-events-none"></div>
                
                <div className="flex flex-col lg:flex-row gap-14 relative z-10">
                  <div className="lg:w-1/3 flex flex-col items-center text-center">
                    <div className={`w-40 h-40 rounded-[2.5rem] bg-slate-50 flex items-center justify-center border border-slate-100 shadow-inner mb-8 transition-transform hover:rotate-6`}>
                      <selectedSoftware.icon className={`w-20 h-20 ${selectedSoftware.color} icon-embossed`} />
                    </div>
                    <h2 className="text-4xl font-black text-navy-royal uppercase italic tracking-tight mb-2">{selectedSoftware.name}</h2>
                    <span className="text-[10px] font-black uppercase text-indigo-600 tracking-widest mb-6 px-4 py-1.5 bg-indigo-50 rounded-full">{selectedSoftware.category}</span>
                    
                    <div className="w-full grid grid-cols-2 gap-4 mb-8">
                      <div className="p-6 bg-slate-50 rounded-3xl border border-slate-100">
                        <div className="text-2xl font-black text-navy-royal italic tracking-tighter">V{selectedSoftware.version}</div>
                        <div className="text-[8px] font-black text-slate-400 uppercase tracking-widest mt-1">Current Version</div>
                      </div>
                      <div className="p-6 bg-slate-50 rounded-3xl border border-slate-100">
                        <div className="text-2xl font-black text-navy-royal italic tracking-tighter">{selectedSoftware.size}</div>
                        <div className="text-[8px] font-black text-slate-400 uppercase tracking-widest mt-1">Setup Size</div>
                      </div>
                    </div>

                    <button onClick={() => handleDownloadPackage(selectedSoftware)} className="w-full py-6 bg-indigo-600 text-white rounded-[2rem] font-black uppercase text-sm tracking-[0.2em] shadow-xl hover:scale-105 active:scale-95 transition-all flex items-center justify-center gap-4">
                      <DownloadIcon className="w-6 h-6" />
                      Download Manifest
                    </button>
                    {downloadMsg && <p className="text-xs font-bold text-emerald-600 mt-3">{downloadMsg}</p>}
                    <p className="text-[8px] font-black text-slate-300 uppercase tracking-widest mt-4 italic">Verified Package Metadata • JSON</p>
                  </div>

                  <div className="lg:w-2/3 space-y-10">
                    <div>
                      <h4 className="text-[10px] font-black text-indigo-600 uppercase tracking-widest mb-4 flex items-center gap-2">
                        <LayersIcon className="w-4 h-4" />
                        Software Overview
                      </h4>
                      <p className="text-base font-medium text-slate-500 italic leading-relaxed font-mono">
                        {selectedSoftware.description} Fully activated and pre-patched version available for the Arbor community. Includes all premium features, cloud sync capabilities, and lifetime technical support from our experts.
                      </p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
                      <div className="space-y-6">
                        <h4 className="text-[10px] font-black text-navy-royal uppercase tracking-widest flex items-center gap-2">
                          <CpuIcon className="w-4 h-4 text-amber-500" />
                          System Requirements
                        </h4>
                        <div className="space-y-3">
                          {[
                            { label: 'OS', val: 'Windows 10/11 x64' },
                            { label: 'RAM', val: '8GB (16GB Recommended)' },
                            { label: 'Storage', val: '10GB SSD Space' },
                            { label: 'GPU', val: '2GB VRAM Support' }
                          ].map((req, i) => (
                            <div key={i} className="flex items-center justify-between py-3 border-b border-slate-100">
                              <span className="text-[9px] font-bold text-slate-400 uppercase tracking-widest">{req.label}</span>
                              <span className="text-[10px] font-black text-navy-royal uppercase italic">{req.val}</span>
                            </div>
                          ))}
                        </div>
                      </div>

                      <div className="space-y-6">
                        <h4 className="text-[10px] font-black text-navy-royal uppercase tracking-widest flex items-center gap-2">
                          <CheckCircleIcon className="w-4 h-4 text-emerald-500" />
                          Installation Features
                        </h4>
                        <div className="space-y-3">
                          {[
                            'One-Click Installation',
                            'No Patching Required',
                            'Offline Support Active',
                            'Multi-Language Interface',
                            'Pre-Activated Assets'
                          ].map((feat, i) => (
                            <div key={i} className="flex items-center gap-3">
                              <div className="w-5 h-5 rounded-full bg-emerald-50 text-emerald-500 flex items-center justify-center">
                                <CheckCircleIcon className="w-3 h-3" />
                              </div>
                              <span className="text-[10px] font-black text-slate-600 uppercase italic tracking-tight">{feat}</span>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>

                    <div className="p-8 bg-slate-50 rounded-[2.5rem] border border-slate-100">
                      <div className="flex items-center justify-between mb-4">
                        <h4 className="text-[10px] font-black text-navy-royal uppercase tracking-widest italic">Version History</h4>
                        <button onClick={() => setModalInfo({ title: `${selectedSoftware.name} Changelog`, body: `v${selectedSoftware.version} (Current): Performance & security hardening.\nPrevious build: Compatibility patches and telemetry cleanup.` })} className="text-[8px] font-black text-indigo-500 uppercase tracking-widest hover:underline">Full Log</button>
                      </div>
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-4">
                          <div className="w-10 h-10 rounded-xl bg-white shadow-sm flex items-center justify-center text-emerald-500 font-mono font-black text-xs">V24</div>
                          <div>
                            <div className="text-[10px] font-black text-navy-royal uppercase italic tracking-tight">Major Stability Patch</div>
                            <div className="text-[8px] font-bold text-slate-400 uppercase tracking-widest mt-0.5">Fixed memory leaks & AI sync</div>
                          </div>
                        </div>
                        <span className="text-[8px] font-black text-slate-300 uppercase tracking-widest">Released 2w ago</span>
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          )}
        </div>
      </main>

      {/* Decorative BG elements */}
      <div className="absolute -bottom-20 -right-20 w-[600px] h-[600px] bg-indigo-500/5 blur-[150px] rounded-full pointer-events-none"></div>
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 opacity-[0.02] pointer-events-none select-none">
          <span className="text-[300px] font-black uppercase italic tracking-tighter font-mono">GLOBAL</span>
      </div>
      {modalInfo && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-md w-full p-6 shadow-2xl">
            <h3 className="text-lg font-black text-navy-royal uppercase mb-3">{modalInfo.title}</h3>
            <p className="text-sm text-slate-600 whitespace-pre-wrap leading-relaxed mb-5">{modalInfo.body}</p>
            <button onClick={() => setModalInfo(null)} className="w-full py-2.5 bg-indigo-600 text-white rounded-xl text-xs font-black uppercase">Close</button>
          </div>
        </div>
      )}
    </div>
  );
};
