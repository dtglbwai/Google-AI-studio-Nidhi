
import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  ArrowLeftIcon, SparklesIcon, ImageIcon, 
  PaletteIcon, PaintBrushIcon, CropIcon,
  LayersIcon, ZapIcon, SearchIcon,
  DownloadIcon, ScreenShareIcon, ActivityIcon,
  PlusIcon, StarIcon, SettingsIcon,
  MonitorIcon
} from './icons';

interface ArtGeneration {
  id: string;
  prompt: string;
  url: string;
  status: 'completed' | 'generating';
  timestamp: number;
}

const mockGallery: ArtGeneration[] = [
  { id: '1', prompt: 'Cyberpunk city in cherry blossom season, 8k, cinematic', url: 'https://images.unsplash.com/photo-1614728263952-84ea206f99b6?w=800&q=80', status: 'completed', timestamp: Date.now() - 100000 },
  { id: '2', prompt: 'Ethereal forest with floating bioluminescent jellyfish', url: 'https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=800&q=80', status: 'completed', timestamp: Date.now() - 200000 },
  { id: '3', prompt: 'Steampunk airship docking at a Victorian floating island', url: 'https://images.unsplash.com/photo-1534447677768-be436bb09401?w=800&q=80', status: 'completed', timestamp: Date.now() - 300000 },
  { id: '4', prompt: 'Zen garden on Mars with red sand and chrome rocks', url: 'https://images.unsplash.com/photo-1506744038136-46273834b3fb?w=800&q=80', status: 'completed', timestamp: Date.now() - 400000 },
];

export const PixzensView: React.FC<{ onBack: () => void }> = ({ onBack }) => {
  const [activeTab, setActiveTab] = useState<'create' | 'gallery' | 'remix'>('create');
  const [prompt, setPrompt] = useState('');
  const [isGenerating, setIsGenerating] = useState(false);
  const [generations, setGenerations] = useState<ArtGeneration[]>(mockGallery);

  const handleGenerate = () => {
    if (!prompt.trim()) return;
    setIsGenerating(true);
    
    // Simulate generation
    setTimeout(() => {
      const newGen: ArtGeneration = {
        id: Math.random().toString(36).substr(2, 9),
        prompt: prompt,
        url: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=800&q=80', // Default colorful abstract
        status: 'completed',
        timestamp: Date.now()
      };
      setGenerations([newGen, ...generations]);
      setIsGenerating(false);
      setPrompt('');
      setActiveTab('gallery');
    }, 3000);
  };

  return (
    <div className="min-h-screen bg-[#050505] text-white pt-24 pb-12 px-6 relative overflow-hidden font-sans">
      {/* Background Ambience */}
      <div className="fixed inset-0 pointer-events-none -z-10">
        <div className="absolute top-0 left-0 w-[1000px] h-[1000px] bg-orange-500/5 blur-[180px] rounded-full -translate-x-1/2 -translate-y-1/2"></div>
        <div className="absolute bottom-0 right-0 w-[800px] h-[800px] bg-rose-500/5 blur-[150px] rounded-full translate-x-1/4 translate-y-1/4"></div>
        <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] opacity-10"></div>
      </div>

      <div className="max-w-7xl mx-auto relative z-10 h-full flex flex-col">
        {/* Header */}
        <header className="flex flex-col md:flex-row items-center justify-between mb-16 gap-8">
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
                   PIXZENS
                   <PaletteIcon className="w-8 h-8 text-orange-500" />
                 </h1>
                 <div className="px-3 py-1 bg-orange-500/20 rounded-full border border-orange-500/30 text-[10px] font-black uppercase text-orange-400 tracking-widest leading-none">Studio v4.2</div>
              </div>
              <span className="text-[11px] font-medium text-slate-500 uppercase tracking-[0.5em] mt-1 block">Hyper-Realistic AI Art & Design Ecosystem</span>
            </div>
          </div>

          <div className="flex items-center gap-6">
             <div className="flex flex-col items-end">
                <div className="text-[9px] font-black text-orange-400 uppercase tracking-widest flex items-center gap-2">
                   <ActivityIcon className="w-3 h-3 animate-pulse" />
                   Neural Engine Active
                </div>
                <div className="text-[10px] font-bold text-slate-500 mt-1 uppercase">VRAM: 24.1 GB / 80 GB</div>
             </div>
             <div className="p-3 bg-white/5 border border-white/10 rounded-2xl">
                <SettingsIcon className="w-5 h-5 text-slate-400" />
             </div>
          </div>
        </header>

        {/* Global Navigation Tabs */}
        <div className="flex gap-4 mb-16 p-2 bg-white/5 border border-white/10 rounded-[2.5rem] w-fit mx-auto backdrop-blur-xl">
           {[
             { id: 'create', label: 'Art Studio', icon: PaintBrushIcon },
             { id: 'gallery', label: 'Zen Gallery', icon: ImageIcon },
             { id: 'remix', label: 'Advanced Remix', icon: ActivityIcon }
           ].map(tab => (
             <button
               key={tab.id}
               onClick={() => setActiveTab(tab.id as any)}
               className={`px-10 py-3 rounded-[2rem] text-[10px] font-black uppercase tracking-widest flex items-center gap-3 transition-all ${
                 activeTab === tab.id 
                 ? 'bg-white text-black shadow-2xl shadow-white/20' 
                 : 'text-slate-500 hover:text-white'
               }`}
             >
               <tab.icon className="w-4 h-4" />
               {tab.label}
             </button>
           ))}
        </div>

        <AnimatePresence mode="wait">
          {activeTab === 'create' && (
            <motion.div 
              key="create"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="grid grid-cols-1 lg:grid-cols-12 gap-12"
            >
               {/* Prompt Input Area */}
               <div className="lg:col-span-8 flex flex-col gap-8">
                  <div className="bg-[#0c0c0c] border border-white/10 rounded-[3rem] p-10 backdrop-blur-3xl relative overflow-hidden flex flex-col group">
                     <div className="absolute top-0 right-0 w-64 h-64 bg-orange-500/5 blur-3xl rounded-full translate-x-1/2 -translate-y-1/2 group-focus-within:bg-orange-500/10 transition-colors"></div>
                     
                     <div className="text-[10px] font-black text-slate-500 uppercase tracking-widest mb-6 flex items-center gap-2">
                        <SparklesIcon className="w-4 h-4 text-orange-500" />
                        Prompt Architecture
                     </div>

                     <textarea 
                        className="w-full bg-transparent border-none focus:ring-0 text-3xl font-black italic text-white placeholder:text-slate-900 resize-none min-h-[200px] no-scrollbar leading-tight"
                        placeholder="A hyper-realistic zen workspace in the clouds..."
                        value={prompt}
                        onChange={(e) => setPrompt(e.target.value)}
                     />

                     <div className="mt-8 pt-8 border-t border-white/5 flex flex-col md:flex-row items-center justify-between gap-8">
                        <div className="flex gap-4">
                           <button className="px-6 py-3 bg-white/5 border border-white/5 rounded-2xl text-[10px] font-black uppercase tracking-widest text-slate-400 hover:text-white hover:border-white/20 transition-all">
                              Upload Ref
                           </button>
                           <button className="px-6 py-3 bg-white/5 border border-white/5 rounded-2xl text-[10px] font-black uppercase tracking-widest text-slate-400 hover:text-white hover:border-white/20 transition-all">
                              Negative Pro
                           </button>
                        </div>
                        
                        <button 
                           onClick={handleGenerate}
                           disabled={isGenerating}
                           className={`px-12 py-5 bg-orange-600 text-white rounded-3xl font-black uppercase text-xs tracking-[0.2em] hover:bg-orange-500 transition-all flex items-center gap-4 shadow-2xl shadow-orange-900/40 relative overflow-hidden ${isGenerating ? 'opacity-50 cursor-wait' : ''}`}
                        >
                           {isGenerating ? (
                             <>Manifesting... <ActivityIcon className="w-5 h-5 animate-spin" /></>
                           ) : (
                             <>Generate Art <ZapIcon className="w-5 h-5 fill-current" /></>
                           )}
                           {isGenerating && <div className="absolute inset-0 bg-white/10 animate-[shimmer_1.5s_infinite]"></div>}
                        </button>
                     </div>
                  </div>

                  <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                     {[
                       { label: 'Aspect Ratio', value: '16:9', icon: CropIcon },
                       { label: 'Sample Steps', value: '50', icon: LayersIcon },
                       { label: 'Guidance Scale', value: '7.5', icon: SettingsIcon },
                       { label: 'Output Format', value: 'WebP', icon: DownloadIcon }
                     ].map((item, i) => (
                       <div key={i} className="p-6 bg-white/5 border border-white/5 rounded-[2rem] flex flex-col gap-2 group hover:border-white/10 transition-all">
                          <item.icon className="w-5 h-5 text-slate-600 group-hover:text-orange-500 transition-colors" />
                          <div className="text-[9px] font-black text-slate-500 uppercase tracking-widest">{item.label}</div>
                          <div className="text-sm font-black italic text-white">{item.value}</div>
                       </div>
                     ))}
                  </div>
               </div>

               {/* Engine Presets Sidebar */}
               <div className="lg:col-span-4 space-y-8">
                  <div className="bg-white/5 border border-white/10 rounded-[3rem] p-10 backdrop-blur-xl">
                     <h3 className="text-[10px] font-black text-slate-500 uppercase tracking-widest mb-8">Model Variants</h3>
                     <div className="space-y-4">
                        {[
                          { name: 'Pixzens Pro', desc: 'Optimal for photorealism', color: 'orange' },
                          { name: 'Zen Bloom', desc: 'Soft, ethereal aesthetic', color: 'rose' },
                          { name: 'Cyber Chroma', desc: 'Neon & high contrast', color: 'indigo' },
                          { name: 'Pencil Sketch', desc: 'Hand-drawn textures', color: 'slate' }
                        ].map((model, i) => (
                          <button key={i} className={`w-full p-6 rounded-3xl border text-left transition-all group ${i === 0 ? 'bg-orange-500/10 border-orange-500/50' : 'bg-white/5 border-white/5 hover:border-white/20'}`}>
                             <div className="text-xs font-black uppercase text-white mb-1 group-hover:italic transition-all">{model.name}</div>
                             <div className="text-[9px] font-bold text-slate-500 uppercase tracking-tight">{model.desc}</div>
                          </button>
                        ))}
                     </div>
                  </div>

                  <div className="p-8 bg-gradient-to-br from-orange-900/30 to-rose-900/30 border border-white/10 rounded-[3rem] relative overflow-hidden group">
                     <div className="absolute top-0 right-0 w-32 h-32 bg-white/5 rotate-45 translate-x-12 -translate-y-12 transition-transform group-hover:scale-110"></div>
                     <StarIcon className="w-8 h-8 text-orange-400 mb-4" />
                     <h4 className="text-xl font-black italic text-white mb-2 leading-none">Unlimited Access</h4>
                     <p className="text-[10px] text-slate-400 font-medium leading-relaxed italic mb-8">Join Pixzens Infinity and get unlimited GPU hours, early access to new models, and commercial licensing.</p>
                     <button className="w-full py-4 bg-white text-black rounded-2xl font-black uppercase text-[10px] tracking-widest hover:scale-105 active:scale-95 transition-all">Upgrade Now</button>
                  </div>
               </div>
            </motion.div>
          )}

          {activeTab === 'gallery' && (
            <motion.div 
              key="gallery"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8"
            >
               {generations.map((gen, i) => (
                 <motion.div 
                   key={gen.id} 
                   initial={{ opacity: 0, y: 20 }}
                   animate={{ opacity: 1, y: 0 }}
                   transition={{ delay: i * 0.1 }}
                   className="group relative aspect-square rounded-[2.5rem] overflow-hidden border border-white/10 shadow-2xl"
                 >
                    <img src={gen.url} alt={gen.prompt} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-1000 grayscale group-hover:grayscale-0" />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                    <div className="absolute inset-0 p-8 flex flex-col justify-end opacity-0 group-hover:opacity-100 transition-opacity duration-300 transform translate-y-4 group-hover:translate-y-0 transition-transform">
                       <p className="text-xs font-medium text-white italic mb-6 line-clamp-2">"{gen.prompt}"</p>
                       <div className="flex gap-4">
                          <button className="p-3 bg-white/10 rounded-xl hover:bg-orange-500 transition-colors">
                             <DownloadIcon className="w-4 h-4" />
                          </button>
                          <button className="p-3 bg-white/10 rounded-xl hover:bg-orange-500 transition-colors">
                             <ScreenShareIcon className="w-4 h-4" />
                          </button>
                          <button className="p-3 bg-white/10 rounded-xl hover:bg-orange-500 transition-colors">
                             <PlusIcon className="w-4 h-4" />
                          </button>
                       </div>
                    </div>
                 </motion.div>
               ))}
            </motion.div>
          )}
        </AnimatePresence>

        {/* Global Footer */}
        <footer className="mt-auto pt-16 border-t border-white/5 flex flex-col md:flex-row items-center justify-between gap-8 opacity-40 hover:opacity-100 transition-opacity duration-500">
           <div className="flex items-center gap-6">
              <div className="flex items-center gap-2">
                 <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></div>
                 <span className="text-[10px] font-black uppercase tracking-[0.4em]">Grid Status: Optimal</span>
              </div>
              <div className="h-4 w-px bg-white/10"></div>
              <span className="text-[10px] font-black uppercase tracking-[0.4em]">1.2M Images Created Today</span>
           </div>
           
           <div className="flex gap-12">
              <div className="flex items-center gap-3 group cursor-pointer">
                 <ScreenShareIcon className="w-4 h-4 text-slate-500 group-hover:text-white transition-colors" />
                 <span className="text-[10px] font-black uppercase tracking-widest text-slate-600 group-hover:text-white transition-colors">API Docs</span>
              </div>
              <div className="flex items-center gap-3 group cursor-pointer">
                 <MonitorIcon className="w-4 h-4 text-slate-500 group-hover:text-white transition-colors" />
                 <span className="text-[10px] font-black uppercase tracking-widest text-slate-600 group-hover:text-white transition-colors">Support</span>
              </div>
           </div>
        </footer>
      </div>

      <style>{`
        @keyframes shimmer {
          0% { transform: translateX(-100%); }
          100% { transform: translateX(100%); }
        }
        .no-scrollbar::-webkit-scrollbar { display: none; }
        .no-scrollbar { -ms-overflow-style: none; scrollbar-width: none; }
        .animate-spin { animation: spin 2s linear infinite; }
        @keyframes spin {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
      `}</style>
    </div>
  );
};
