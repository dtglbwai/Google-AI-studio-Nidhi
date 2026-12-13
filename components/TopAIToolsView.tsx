
import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  ArrowLeftIcon, SearchIcon, SparklesIcon, 
  ImageIcon, VideoIcon, ZapIcon, 
  CompassIcon, GlobeIcon, LayoutIcon,
  ChatIcon, RobotIcon, CodeIcon,
  PaletteIcon, BrainCircuitIcon, ExternalLinkIcon,
  StarIcon, HeartIcon, PlusIcon
} from './icons';

interface AITool {
  id: string;
  name: string;
  category: string;
  description: string;
  pricing: 'Free' | 'Paid' | 'Freemium';
  rating: number;
  votes: string;
  tags: string[];
  icon: React.ElementType;
  url: string;
}

const mockTools: AITool[] = [
  { id: '1', name: 'ChatGPT', category: 'Chatbot', description: 'Advanced conversational AI by OpenAI for text generation and assistance.', pricing: 'Freemium', rating: 4.9, votes: '2.5M', tags: ['Assistant', 'Text'], icon: ChatIcon, url: 'https://chat.openai.com' },
  { id: '2', name: 'Midjourney', category: 'Image Generation', description: 'High-quality AI art generator via Discord.', pricing: 'Paid', rating: 4.8, votes: '1.2M', tags: ['Art', 'Design'], icon: ImageIcon, url: 'https://midjourney.com' },
  { id: '3', name: 'Claude', category: 'Chatbot', description: 'Helpful, honest, and harmless AI assistant by Anthropic.', pricing: 'Freemium', rating: 4.8, votes: '800K', tags: ['Assistant', 'Long Context'], icon: RobotIcon, url: 'https://claude.ai' },
  { id: '4', name: 'Runway Gen-2', category: 'Video Generation', description: 'Next-generation text-to-video AI model.', pricing: 'Paid', rating: 4.7, votes: '450K', tags: ['Video', 'VFX'], icon: VideoIcon, url: 'https://runwayml.com' },
  { id: '5', name: 'GitHub Copilot', category: 'Coding', description: 'Your AI pair programmer, suggesting code in real-time.', pricing: 'Paid', rating: 4.9, votes: '1.5M', tags: ['Code', 'Development'], icon: CodeIcon, url: 'https://github.com/features/copilot' },
  { id: '6', name: 'Canva Magic', category: 'Design', description: 'AI-powered design tools within the Canva ecosystem.', pricing: 'Freemium', rating: 4.6, votes: '3M', tags: ['Design', 'Marketing'], icon: PaletteIcon, url: 'https://canva.com' },
  { id: '7', name: 'ElevenLabs', category: 'Audio', description: 'Prime AI text-to-speech and voice cloning software.', pricing: 'Freemium', rating: 4.8, votes: '600K', tags: ['Voice', 'Audio'], icon: BrainCircuitIcon, url: 'https://elevenlabs.io' },
];

const categories = ['All', 'Chatbot', 'Image Generation', 'Video Generation', 'Coding', 'Design', 'Audio', 'Marketing', 'Productivity'];

export const TopAIToolsView: React.FC<{ onBack: () => void }> = ({ onBack }) => {
  const [activeCategory, setActiveCategory] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [favorites, setFavorites] = useState<string[]>([]);

  const filteredTools = mockTools.filter(tool => {
    const matchesCategory = activeCategory === 'All' || tool.category === activeCategory;
    const matchesSearch = tool.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          tool.description.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const toggleFavorite = (id: string) => {
    setFavorites(prev => prev.includes(id) ? prev.filter(f => f !== id) : [...prev, id]);
  };

  return (
    <div className="min-h-screen bg-[#030712] text-white pt-24 pb-12 px-6 relative overflow-hidden font-sans">
      {/* Dynamic Background */}
      <div className="fixed inset-0 pointer-events-none -z-10">
        <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-blue-600/10 blur-[150px] rounded-full translate-x-1/3 -translate-y-1/3"></div>
        <div className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-indigo-600/10 blur-[150px] rounded-full -translate-x-1/3 translate-y-1/3"></div>
        <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] opacity-10"></div>
      </div>

      <div className="max-w-7xl mx-auto relative z-10">
        {/* Header */}
        <header className="flex flex-col md:flex-row items-center justify-between mb-16 gap-8">
          <div className="flex items-center gap-6">
            <button 
              onClick={onBack}
              className="p-4 bg-white/5 rounded-2xl hover:bg-white/10 transition-all border border-white/10 group"
            >
              <ArrowLeftIcon className="w-6 h-6 group-hover:-translate-x-1 transition-transform" />
            </button>
            <div>
              <div className="flex items-center gap-3">
                 <h1 className="text-4xl font-black italic tracking-tighter uppercase text-white">TOPAI.TOOLS</h1>
                 <div className="px-3 py-1 bg-blue-500/20 rounded-full border border-blue-500/30 text-[10px] font-black uppercase text-blue-400 tracking-widest">Directory</div>
              </div>
              <span className="text-[11px] font-medium text-slate-500 uppercase tracking-[0.4em] mt-1 block">India's Ultimate AI Discovery Hub</span>
            </div>
          </div>

          <div className="flex items-center gap-4">
             <button className="px-6 py-2.5 bg-white/5 border border-white/10 rounded-xl text-[10px] font-black uppercase tracking-widest text-slate-400 hover:text-white transition-colors flex items-center gap-2">
                <PlusIcon className="w-4 h-4" />
                Submit Tool
             </button>
             <div className="w-10 h-10 rounded-full bg-gradient-to-br from-blue-500 to-indigo-600 flex items-center justify-center border-2 border-white/10 shadow-lg">
                <SparklesIcon className="w-5 h-5 text-white" />
             </div>
          </div>
        </header>

        {/* Play Store Style Search Section */}
        <div className="max-w-3xl mx-auto mb-16 text-center">
            <h2 className="text-5xl font-black uppercase italic tracking-tight mb-8 leading-tight">Find the Best AI <br/><span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-indigo-500">Tools for Any Task</span></h2>
            
            <div className="relative group">
               <div className="absolute -inset-1 bg-gradient-to-r from-blue-600 to-indigo-600 rounded-[2.5rem] blur opacity-20 group-focus-within:opacity-40 transition duration-1000"></div>
               <div className="relative bg-[#0c111d] border border-white/10 rounded-[2.5rem] p-4 flex items-center shadow-2xl transition-all">
                  <SearchIcon className="w-6 h-6 text-slate-500 ml-4 group-focus-within:text-blue-500 transition-colors" />
                  <input 
                    type="text" 
                    placeholder="Search 12,000+ AI tools by name or purpose..." 
                    className="bg-transparent border-none focus:ring-0 text-lg font-bold w-full text-white placeholder:text-slate-600 px-6 italic"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                  />
                  <button className="px-8 py-3 bg-blue-600 text-white rounded-2xl font-black uppercase text-[10px] tracking-widest hover:bg-blue-500 transition-colors shadow-lg shadow-blue-900/20">
                     Explore
                  </button>
               </div>
            </div>
        </div>

        {/* Category Filters */}
        <div className="flex gap-4 overflow-x-auto pb-4 no-scrollbar mb-12">
           {categories.map(cat => (
             <button
               key={cat}
               onClick={() => setActiveCategory(cat)}
               className={`px-8 py-3 rounded-2xl text-[10px] font-black uppercase tracking-widest whitespace-nowrap transition-all border ${
                 activeCategory === cat 
                 ? 'bg-blue-600 border-blue-500 text-white shadow-xl shadow-blue-600/20' 
                 : 'bg-white/5 border-white/10 text-slate-500 hover:text-white hover:border-white/20'
               }`}
             >
               {cat}
             </button>
           ))}
        </div>

        {/* Tools Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
           <AnimatePresence mode="popLayout">
             {filteredTools.map((tool, i) => (
               <motion.div
                 layout
                 key={tool.id}
                 initial={{ opacity: 0, scale: 0.9 }}
                 animate={{ opacity: 1, scale: 1 }}
                 exit={{ opacity: 0, scale: 0.9 }}
                 transition={{ delay: i * 0.05 }}
                 className="group p-8 bg-[#0c111d] border border-white/5 rounded-[3rem] hover:bg-[#121826] hover:border-blue-500/30 transition-all flex flex-col h-full relative"
               >
                 <div className="flex items-start justify-between mb-8">
                    <div className="w-16 h-16 rounded-2xl bg-white/5 flex items-center justify-center border border-white/5 group-hover:border-blue-500/40 transition-colors shadow-inner">
                       <tool.icon className="w-8 h-8 text-blue-400" />
                    </div>
                    <button 
                      onClick={() => toggleFavorite(tool.id)}
                      className={`p-3 rounded-xl transition-all ${favorites.includes(tool.id) ? 'bg-rose-500/20 text-rose-500' : 'bg-white/5 text-slate-600 hover:text-white'}`}
                    >
                       <HeartIcon className={`w-5 h-5 ${favorites.includes(tool.id) ? 'fill-current' : ''}`} />
                    </button>
                 </div>

                 <div className="flex-grow space-y-4">
                    <div className="flex items-center gap-3">
                       <h3 className="text-2xl font-black uppercase italic tracking-tight text-white">{tool.name}</h3>
                       <div className="px-2 py-0.5 bg-emerald-500/10 border border-emerald-500/20 rounded-md text-[8px] font-black uppercase text-emerald-500 tracking-tighter">{tool.pricing}</div>
                    </div>
                    <p className="text-sm text-slate-500 font-medium leading-relaxed italic line-clamp-3">
                       {tool.description}
                    </p>
                    <div className="flex flex-wrap gap-2 pt-2">
                       {tool.tags.map(tag => (
                         <span key={tag} className="text-[9px] font-black uppercase tracking-widest text-slate-600">#{tag}</span>
                       ))}
                    </div>
                 </div>

                 <div className="mt-10 pt-8 border-t border-white/5 flex items-center justify-between">
                    <div className="flex items-center gap-2">
                       <StarIcon className="w-4 h-4 text-amber-500 fill-current" />
                       <span className="text-sm font-black text-white">{tool.rating}</span>
                       <span className="text-[10px] font-bold text-slate-600 uppercase tracking-widest ml-1">{tool.votes}</span>
                    </div>
                    <a 
                      href={tool.url} 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="p-3 bg-blue-600/10 text-blue-400 rounded-xl hover:bg-blue-600 hover:text-white transition-all shadow-lg hover:shadow-blue-600/20"
                    >
                       <ExternalLinkIcon className="w-5 h-5" />
                    </a>
                 </div>
                 
                 {/* Decorative Overlay */}
                 <div className="absolute top-0 right-0 w-32 h-32 bg-blue-500/5 blur-3xl rounded-full opacity-0 group-hover:opacity-100 transition-opacity"></div>
               </motion.div>
             ))}
           </AnimatePresence>
        </div>

        {/* Featured Section */}
        <div className="mt-32 p-12 bg-gradient-to-br from-blue-600/10 to-indigo-600/10 rounded-[4rem] border border-white/10 relative overflow-hidden group">
           <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/circuit-board.png')] opacity-[0.03]"></div>
           <div className="relative z-10 flex flex-col items-center text-center max-w-2xl mx-auto space-y-8">
              <div className="w-20 h-20 bg-blue-600 rounded-3xl flex items-center justify-center text-white shadow-2xl shadow-blue-600/40 rotate-12 group-hover:rotate-0 transition-transform duration-700">
                 <CompassIcon className="w-10 h-10" />
              </div>
              <h3 className="text-3xl font-black uppercase italic tracking-tighter">AI Pulse: Trending This Week</h3>
              <p className="text-lg text-slate-400 font-medium italic">Join 500k+ builders getting the weekly lowdown on the tools shaping the future of enterprise and creative workflows.</p>
              <div className="flex w-full max-w-md gap-4">
                 <input 
                   type="email" 
                   placeholder="Enter your professional email..." 
                   className="flex-grow bg-[#0c111d] border border-white/10 rounded-2xl px-6 font-bold text-white placeholder:text-slate-600 focus:ring-2 focus:ring-blue-500/50 italic"
                 />
                 <button className="px-8 py-4 bg-white text-black rounded-2xl font-black uppercase text-xs tracking-widest hover:scale-105 active:scale-95 transition-all">
                    Join
                 </button>
              </div>
           </div>
        </div>

        {/* Footer Branding */}
        <footer className="mt-24 pt-12 border-t border-white/5 flex flex-col md:flex-row items-center justify-between gap-8 opacity-40 grayscale hover:grayscale-0 transition-all duration-700">
           <div className="flex items-center gap-4">
              <GlobeIcon className="w-6 h-6 text-blue-500" />
              <span className="text-[10px] font-black uppercase tracking-[0.5em]">Global AI Intelligence Feed Active</span>
           </div>
           <div className="flex gap-12">
              {['API Docs', 'Analytics', 'Enterprise', 'Terms'].map(link => (
                <a key={link} href="#" className="text-[10px] font-black uppercase tracking-widest hover:text-blue-500 transition-colors">{link}</a>
              ))}
           </div>
        </footer>
      </div>
    </div>
  );
};
