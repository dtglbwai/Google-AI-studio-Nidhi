
import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  ArrowLeftIcon, SearchIcon, SparklesIcon, 
  ImageIcon, VideoIcon, ZapIcon, 
  ArrowUpIcon, GlobeIcon, PlayIcon,
  MonitorIcon, LayoutIcon, MicIcon
} from './icons';

type PixnovaModule = 'search' | 'studio' | 'video' | 'motion' | 'gallery';

interface GalleryItem {
  id: string;
  type: 'image' | 'video';
  url: string;
  prompt: string;
  author: string;
}

const mockGallery: GalleryItem[] = [
  { id: '1', type: 'image', url: 'https://images.unsplash.com/photo-1620641788421-7a1c342ea42e?auto=format&fit=crop&q=80&w=400', prompt: 'Cyberpunk city at night, neon lights, hyperrealistic', author: '@alex_ai' },
  { id: '2', type: 'image', url: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&q=80&w=400', prompt: 'Abstract fluid art, gold and black palette, 8k', author: '@mira_creative' },
  { id: '3', type: 'image', url: 'https://images.unsplash.com/photo-1635805737707-575885ab0820?auto=format&fit=crop&q=80&w=400', prompt: 'Majestic cosmic nebula, deep space photography', author: '@nebula_scout' },
  { id: '4', type: 'image', url: 'https://images.unsplash.com/photo-1614728263952-84ea256f96ec?auto=format&fit=crop&q=80&w=400', prompt: 'Futuristic solar system base, cinematic lighting', author: '@mars_bound' },
];

export const PixnovaView: React.FC<{ onBack: () => void }> = ({ onBack }) => {
  const [activeModule, setActiveModule] = useState<PixnovaModule | null>(null);
  const [prompt, setPrompt] = useState('');
  const [isGenerating, setIsGenerating] = useState(false);

  const handleGenerate = () => {
    if (!prompt) return;
    setIsGenerating(true);
    setTimeout(() => setIsGenerating(false), 3000);
  };

  const navItems = [
    { id: 'search', label: 'Visual Search', icon: SearchIcon, desc: 'Advanced AI image & reverse lookup' },
    { id: 'studio', label: 'Image Studio', icon: ImageIcon, desc: 'Generate hyper-realistic art from text' },
    { id: 'video', label: 'AI Video', icon: VideoIcon, desc: 'Text-to-Video generation in 4K' },
    { id: 'motion', label: 'Image Motion', icon: ZapIcon, desc: 'Animate static shots with AI' },
    { id: 'gallery', label: 'Feed', icon: GlobeIcon, desc: 'Community masterpiece collection' },
  ];

  return (
    <div className="min-h-screen bg-[#020408] text-white pt-24 pb-12 px-6 relative overflow-hidden">
      {/* Background Ambience */}
      <div className="fixed inset-0 pointer-events-none -z-10">
        <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-indigo-600/10 blur-[150px] rounded-full translate-x-1/3 -translate-y-1/3"></div>
        <div className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-violet-600/10 blur-[150px] rounded-full -translate-x-1/3 translate-y-1/3"></div>
        <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/stardust.png')] opacity-10"></div>
      </div>

      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <header className="flex flex-col md:flex-row items-center justify-between mb-16 gap-8">
          <div className="flex items-center gap-6">
            <button 
              onClick={activeModule ? () => setActiveModule(null) : onBack}
              className="p-4 bg-white/5 rounded-2xl hover:bg-white/10 transition-all border border-white/10 group"
            >
              <ArrowLeftIcon className="w-6 h-6 group-hover:-translate-x-1 transition-transform" />
            </button>
            <div>
              <div className="flex items-center gap-3">
                 <h1 className="text-4xl font-black italic tracking-tighter uppercase text-white">PIXNOVA.AI</h1>
                 <div className="px-3 py-1 bg-indigo-500/20 rounded-full border border-indigo-500/30 text-[10px] font-black uppercase text-indigo-400 tracking-widest">Enterprise</div>
              </div>
              <span className="text-[11px] font-medium text-slate-500 uppercase tracking-[0.4em] mt-1 block">The Ultimate Creative AI Suite</span>
            </div>
          </div>

          <div className="flex items-center gap-4 bg-white/5 p-1.5 rounded-2xl border border-white/5">
             {['Studio', 'Community', 'Docs'].map(item => (
               <button key={item} className="px-6 py-2.5 rounded-xl text-[10px] font-black uppercase tracking-widest text-slate-400 hover:text-white transition-colors">{item}</button>
             ))}
          </div>
        </header>

        {!activeModule ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
             {/* Featured Carousel Placeholder */}
             <div className="lg:col-span-2 relative h-[400px] rounded-[3rem] overflow-hidden border border-white/10 group">
                <img 
                  src="https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&q=80&w=1200" 
                  alt="Featured" 
                  className="w-full h-full object-cover grayscale-[0.2] transition-transform duration-1000 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#020408] via-transparent to-transparent"></div>
                <div className="absolute bottom-12 left-12 right-12">
                   <div className="flex items-center gap-3 mb-4">
                      <SparklesIcon className="w-6 h-6 text-indigo-400" />
                      <span className="text-xs font-black uppercase tracking-widest text-indigo-400">Model: Nova-Gen-V3</span>
                   </div>
                   <h2 className="text-4xl font-black uppercase italic tracking-tight mb-4">Unleash Infinite Creativity</h2>
                   <p className="text-lg text-slate-400 font-medium max-w-xl italic">Experience the cutting edge of AI-driven visual arts. From concepts to reality in seconds.</p>
                </div>
                <div className="absolute top-8 right-8">
                   <div className="px-6 py-3 bg-white/10 backdrop-blur-md rounded-2xl border border-white/10 text-[10px] font-black uppercase tracking-widest">
                      Live Feed Active
                   </div>
                </div>
             </div>

             {/* Module Navigation Grid */}
             <div className="grid grid-cols-1 gap-6">
                {navItems.map((item, i) => (
                  <motion.button
                    key={item.id}
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.1 }}
                    onClick={() => setActiveModule(item.id as PixnovaModule)}
                    className="p-8 bg-white/5 border border-white/10 rounded-[2.5rem] hover:bg-white/[0.08] hover:border-indigo-500/40 transition-all text-left flex items-center gap-8 group"
                  >
                    <div className="w-14 h-14 rounded-2xl bg-indigo-500 flex items-center justify-center text-white shadow-xl group-hover:scale-110 group-hover:rotate-6 transition-transform">
                       <item.icon className="w-7 h-7" />
                    </div>
                    <div>
                       <h3 className="text-xl font-black uppercase italic text-white mb-1">{item.label}</h3>
                       <p className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">{item.desc}</p>
                    </div>
                  </motion.button>
                ))}
             </div>
          </div>
        ) : (
          <AnimatePresence mode="wait">
            <motion.div
              key={activeModule}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="space-y-12"
            >
              {activeModule === 'studio' && (
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
                   <div className="lg:col-span-1 space-y-8">
                      <div className="bg-white/5 border border-white/10 rounded-[2.5rem] p-10">
                         <h3 className="text-xl font-black uppercase italic mb-8 flex items-center gap-3">
                           <ImageIcon className="w-6 h-6 text-indigo-400" />
                           Creative Prompt
                         </h3>
                         <textarea 
                           placeholder="Describe your imagination..." 
                           className="w-full h-48 bg-white/5 border border-white/10 rounded-3xl p-6 text-white placeholder:text-slate-600 focus:ring-2 focus:ring-indigo-500/50 resize-none font-medium italic"
                           value={prompt}
                           onChange={(e) => setPrompt(e.target.value)}
                         />
                         
                         <div className="mt-8 space-y-6">
                            <div className="flex justify-between items-center text-[10px] font-black uppercase tracking-widest text-slate-500">
                               <span>Creativity Slider</span>
                               <span className="text-indigo-400">92% High</span>
                            </div>
                            <div className="h-1.5 bg-white/5 rounded-full overflow-hidden">
                               <div className="h-full w-[92%] bg-indigo-500"></div>
                            </div>
                         </div>

                         <button 
                           onClick={handleGenerate}
                           disabled={isGenerating}
                           className="w-full py-6 bg-gradient-to-r from-indigo-600 to-violet-600 text-white rounded-3xl font-black uppercase tracking-[0.2em] mt-10 hover:shadow-[0_20px_40px_rgba(79,70,229,0.3)] transition-all flex items-center justify-center gap-4 disabled:opacity-50"
                         >
                           {isGenerating ? (
                             <div className="flex items-center gap-4">
                               <div className="w-5 h-5 border-4 border-white/30 border-t-white rounded-full animate-spin"></div>
                               Dreaming...
                             </div>
                           ) : (
                             <>
                               <SparklesIcon className="w-6 h-6" />
                               Generate Art
                             </>
                           )}
                         </button>
                      </div>

                      <div className="bg-white/5 border border-white/10 rounded-[2.5rem] p-10 h-auto">
                         <h4 className="text-[11px] font-black uppercase tracking-widest text-slate-500 mb-6">Advanced Settings</h4>
                         <div className="grid grid-cols-2 gap-4">
                            {['Urtra HD', 'Wide 16:9', 'RAW Format', 'No VAE'].map(setting => (
                              <div key={setting} className="p-4 bg-white/5 rounded-2xl border border-white/5 flex items-center justify-center text-[9px] font-black uppercase tracking-widest text-slate-400 italic">
                                {setting}
                              </div>
                            ))}
                         </div>
                      </div>
                   </div>

                   <div className="lg:col-span-2">
                      <div className="bg-white/[0.03] border border-white/10 rounded-[3.5rem] p-4 h-full relative flex items-center justify-center overflow-hidden min-h-[600px] group">
                         {isGenerating ? (
                            <div className="text-center space-y-6">
                               <div className="w-32 h-32 bg-indigo-500/20 rounded-full flex items-center justify-center animate-pulse mx-auto border border-indigo-500/30">
                                  <MonitorIcon className="w-12 h-12 text-indigo-400" />
                               </div>
                               <div className="text-[11px] font-black uppercase tracking-[0.4em] text-indigo-400">Synthesizing Layers</div>
                            </div>
                         ) : (
                            <div className="w-full h-full relative">
                               <img 
                                 src="https://images.unsplash.com/photo-1620641788421-7a1c342ea42e?auto=format&fit=crop&q=80&w=1200" 
                                 className="w-full h-full object-cover rounded-[3rem] opacity-40 group-hover:opacity-60 transition-opacity"
                                 alt="Preview"
                                />
                                <div className="absolute inset-0 flex flex-col items-center justify-center text-center p-12">
                                   <div className="w-20 h-20 bg-white/10 backdrop-blur-xl rounded-full flex items-center justify-center border border-white/20 mb-8 opacity-0 group-hover:opacity-100 transition-opacity cursor-pointer">
                                      <ArrowUpIcon className="w-8 h-8" />
                                   </div>
                                   <h4 className="text-2xl font-black uppercase italic tracking-tight mb-4 opacity-50">Studio Canvas Ready</h4>
                                   <p className="text-[10px] font-black uppercase tracking-[0.3em] text-indigo-400">Enter a prompt to create your first masterpiece</p>
                                </div>
                            </div>
                         )}
                      </div>
                   </div>
                </div>
              )}

              {activeModule === 'gallery' && (
                <div className="space-y-12">
                   <div className="flex items-center justify-between">
                      <h3 className="text-2xl font-black uppercase italic flex items-center gap-4">
                        <GlobeIcon className="w-8 h-8 text-indigo-500" />
                        Masterpiece Feed
                      </h3>
                      <div className="flex gap-4">
                         {['Trending', 'Latest', 'Following'].map(filter => (
                            <button key={filter} className={`px-6 py-2 rounded-xl text-[10px] font-black uppercase tracking-widest border transition-all ${filter === 'Trending' ? 'bg-indigo-500 border-indigo-400 text-white shadow-lg shadow-indigo-500/20' : 'bg-white/5 border-white/10 text-slate-500 hover:text-white'}`}>{filter}</button>
                         ))}
                      </div>
                   </div>

                   <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                     {mockGallery.map(item => (
                       <motion.div 
                         key={item.id} 
                         className="group p-4 bg-white/5 border border-white/10 rounded-[2.5rem] hover:bg-white/[0.08] hover:border-indigo-500/30 transition-all cursor-pointer relative"
                         whileHover={{ y: -8 }}
                       >
                         <div className="aspect-square rounded-[2rem] overflow-hidden mb-6 relative">
                            <img src={item.url} alt="Gallery" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
                            <div className="absolute top-4 right-4 p-2 bg-black/40 backdrop-blur-md rounded-xl text-white">
                               <LayoutIcon className="w-4 h-4" />
                            </div>
                         </div>
                         <h4 className="text-xs font-black uppercase italic text-white mb-2 line-clamp-1">{item.prompt}</h4>
                         <div className="flex items-center justify-between">
                            <span className="text-[9px] font-bold text-slate-500 uppercase tracking-widest">By {item.author}</span>
                            <div className="flex gap-2 text-indigo-400">
                               <div className="w-2 h-2 rounded-full bg-indigo-500 animate-pulse"></div>
                               <span className="text-[8px] font-bold">LIVE</span>
                            </div>
                         </div>
                       </motion.div>
                     ))}
                   </div>

                   <div className="p-12 bg-white/5 border border-white/10 rounded-[3rem] text-center border-dashed border-indigo-500/20 group hover:border-indigo-500/40 transition-colors">
                      <div className="w-16 h-16 bg-white/5 rounded-2xl flex items-center justify-center text-slate-600 mx-auto mb-6 group-hover:text-indigo-400 transition-colors">
                         <PlayIcon className="w-8 h-8" />
                      </div>
                      <h4 className="text-xl font-black uppercase italic mb-2">Want to see more?</h4>
                      <p className="text-[10px] font-black uppercase tracking-widest text-slate-500">Unlock the full global archive with Pixnova Pro</p>
                      <button className="mt-8 px-10 py-4 bg-white/5 border border-white/10 rounded-2xl text-[10px] font-black uppercase tracking-widest hover:bg-white/10 transition-all">Explore Full Gallery</button>
                   </div>
                </div>
              )}

              {(activeModule === 'video' || activeModule === 'motion' || activeModule === 'search') && (
                <div className="py-24 text-center space-y-8 bg-white/5 border border-white/10 rounded-[3rem]">
                   <div className="w-24 h-24 bg-indigo-500/10 rounded-full flex items-center justify-center mx-auto border border-indigo-500/20">
                      <LayoutIcon className="w-10 h-10 text-indigo-400" />
                   </div>
                   <div>
                     <h3 className="text-3xl font-black uppercase italic tracking-tight mb-3">{activeModule} Module Initializing</h3>
                     <p className="text-[11px] font-black uppercase tracking-[0.4em] text-slate-500">Connecting to global GPU cluster...</p>
                   </div>
                   <div className="flex justify-center gap-4">
                      {[1, 2, 3].map(i => (
                        <div key={i} className="w-2 h-2 rounded-full bg-indigo-500 animate-bounce" style={{ animationDelay: `${i * 0.2}s` }}></div>
                      ))}
                   </div>
                   <button 
                    onClick={() => setActiveModule(null)}
                    className="mt-12 px-8 py-3 bg-white/5 border border-white/10 rounded-xl text-[10px] font-black uppercase tracking-widest hover:bg-white/10 transition-all"
                   >
                     System Reset
                   </button>
                </div>
              )}
            </motion.div>
          </AnimatePresence>
        )}
      </div>

      {/* Footer Branding */}
      <footer className="mt-24 border-t border-white/10 pt-12 pb-6 max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-8 opacity-40">
         <div className="flex items-center gap-4">
            <SparklesIcon className="w-6 h-6 text-indigo-500" />
            <span className="text-[10px] font-black uppercase tracking-[0.4em]">Powered by Pixnova Neural Engine</span>
         </div>
         <div className="flex gap-8">
            {['Privacy', 'Terms', 'Support', 'API'].map(link => (
              <a key={link} href="#" className="text-[10px] font-black uppercase tracking-widest hover:text-indigo-400 transition-colors">{link}</a>
            ))}
         </div>
      </footer>
    </div>
  );
};
