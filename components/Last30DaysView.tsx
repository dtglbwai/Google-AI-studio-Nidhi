
import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  ArrowLeftIcon, SearchIcon, SparklesIcon, 
  CodeIcon, VideoIcon, MusicIcon, 
  ImageIcon, MessageSquareIcon, GlobeIcon,
  ChevronRightIcon, ExternalLinkIcon, TrendingUpIcon,
  ZapIcon, StarIcon, ClockIcon
} from './icons';

interface AITool {
  id: string;
  name: string;
  description: string;
  category: string;
  url: string;
  icon: React.ElementType;
  isNew?: boolean;
  rating?: number;
  tags: string[];
}

const last30DaysTools: AITool[] = [
  {
    id: 'claude-3-5',
    name: 'Claude 3.5 Sonnet',
    description: 'Anthropic\'s most intelligent and capable model to date, setting new benchmarks for reasoning.',
    category: 'Reasoning',
    url: 'https://claude.ai',
    icon: MessageSquareIcon,
    isNew: true,
    rating: 4.9,
    tags: ['coding', 'reasoning', 'chat']
  },
  {
    id: 'luma-dream',
    name: 'Luma Dream Machine',
    description: 'A revolutionary video generation model that creates high-quality, realistic videos from text and images.',
    category: 'Video',
    url: 'https://lumalabs.ai',
    icon: VideoIcon,
    isNew: true,
    rating: 4.8,
    tags: ['video', 'generative-ai']
  },
  {
    id: 'stable-diffusion-3',
    name: 'Stable Diffusion 3',
    description: 'The latest text-to-image model from Stability AI, featuring significantly improved quality and prompt adherence.',
    category: 'Image',
    url: 'https://stability.ai',
    icon: ImageIcon,
    isNew: true,
    rating: 4.7,
    tags: ['images', 'art', 'open-source']
  },
  {
    id: 'suno-v3-5',
    name: 'Suno AI v3.5',
    description: 'The most advanced AI music generator, capable of creating full 4-minute songs with incredible quality.',
    category: 'Music',
    url: 'https://suno.com',
    icon: MusicIcon,
    rating: 4.9,
    tags: ['music', 'audio']
  },
  {
    id: 'groq-lpu',
    name: 'Groq LPU',
    description: 'Ultra-fast AI inference platform that delivers LLM responses at unprecedented speeds.',
    category: 'Inference',
    url: 'https://groq.com',
    icon: ZapIcon,
    rating: 4.9,
    tags: ['hardware', 'speed', 'dev']
  },
  {
    id: 'perplexity-pages',
    name: 'Perplexity Pages',
    description: 'AI-powered content creation tool that gathers research and formats it into beautiful, shareable articles.',
    category: 'Search',
    url: 'https://perplexity.ai',
    icon: SearchIcon,
    isNew: true,
    rating: 4.6,
    tags: ['research', 'content']
  },
  {
    id: 'cursor-editor',
    name: 'Cursor AI Editor',
    description: 'The AI-first code editor built on VS Code, providing deep integration with LLMs for seamless coding.',
    category: 'Coding',
    url: 'https://cursor.com',
    icon: CodeIcon,
    rating: 4.9,
    tags: ['coding', 'ide']
  },
  {
    id: 'v0-dev',
    name: 'Vercel V0',
    description: 'AI-powered UI generator specifically designed for React and Tailwind CSS components.',
    category: 'Design',
    url: 'https://v0.dev',
    icon: GlobeIcon,
    rating: 4.7,
    tags: ['ui', 'react', 'design']
  }
];

export const Last30DaysView: React.FC<{ onBack: () => void }> = ({ onBack }) => {
  const [activeCategory, setActiveCategory] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');

  const categories = ['All', ...Array.from(new Set(last30DaysTools.map(t => t.category)))];

  const filteredTools = last30DaysTools.filter(tool => {
    const matchesCategory = activeCategory === 'All' || tool.category === activeCategory;
    const matchesSearch = tool.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          tool.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          tool.tags.some(tag => tag.toLowerCase().includes(searchQuery.toLowerCase()));
    return matchesCategory && matchesSearch;
  });

  return (
    <div className="min-h-screen bg-[#050505] text-white font-sans flex flex-col selection:bg-cyan-500/30 overflow-hidden h-screen">
      {/* Dynamic 3D Background Elements */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden">
        <div className="absolute top-[-10%] right-[-10%] w-[50%] h-[50%] bg-cyan-500/10 blur-[120px] rounded-full animate-pulse" />
        <div className="absolute bottom-[-10%] left-[-10%] w-[50%] h-[50%] bg-blue-600/10 blur-[120px] rounded-full animate-pulse" style={{ animationDelay: '2s' }} />
        <div className="absolute top-[20%] left-[10%] w-px h-[60%] bg-gradient-to-b from-transparent via-cyan-500/20 to-transparent shadow-[0_0_20px_rgba(6,182,212,0.1)]" />
        <div className="absolute top-[20%] right-[10%] w-px h-[60%] bg-gradient-to-b from-transparent via-blue-500/20 to-transparent shadow-[0_0_20px_rgba(59,130,246,0.1)]" />
      </div>

      {/* Glass Header */}
      <header className="px-8 py-5 flex items-center justify-between border-b border-white/5 bg-black/40 backdrop-blur-2xl sticky top-0 z-50">
        <div className="flex items-center gap-6">
          <button 
            onClick={onBack}
            className="p-3 bg-white/5 hover:bg-white/10 border border-white/10 rounded-2xl transition-all hover:scale-105 active:scale-95 group"
          >
            <ArrowLeftIcon className="w-5 h-5 text-cyan-400 group-hover:-translate-x-1 transition-transform" />
          </button>
          <div className="flex flex-col">
            <h1 className="text-2xl font-black italic tracking-tighter uppercase leading-none bg-gradient-to-r from-cyan-400 via-blue-500 to-indigo-600 bg-clip-text text-transparent">
              THE LAST 30 DAYS
            </h1>
            <div className="flex items-center gap-2 mt-1">
               <TrendingUpIcon className="w-3 h-3 text-cyan-500" />
               <span className="text-[10px] font-black uppercase tracking-[0.3em] text-cyan-500/80">AI REVOLUTION INDEX</span>
            </div>
          </div>
        </div>

        <div className="flex-grow max-w-2xl mx-12 hidden md:block relative group">
           <div className="absolute inset-0 bg-cyan-500/5 blur-xl group-focus-within:bg-cyan-500/10 transition-all rounded-full pointer-events-none" />
           <SearchIcon className="absolute left-5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500 group-focus-within:text-cyan-400 transition-colors" />
           <input 
             value={searchQuery}
             onChange={(e) => setSearchQuery(e.target.value)}
             placeholder="Search the frontier of artificial intelligence..."
             className="w-full bg-white/5 border border-white/10 rounded-2xl pl-12 pr-6 py-4 placeholder:text-slate-600 text-sm font-medium focus:outline-none focus:border-cyan-500/50 focus:bg-white/10 transition-all"
           />
        </div>

        <div className="flex items-center gap-3">
           <div className="px-4 py-2 bg-cyan-500/10 border border-cyan-500/30 rounded-full flex items-center gap-2">
              <SparklesIcon className="w-3 h-3 text-cyan-400" />
              <span className="text-[10px] font-black uppercase tracking-wider text-cyan-400">Live Updates</span>
           </div>
        </div>
      </header>

      <div className="flex-grow flex overflow-hidden">
        {/* Navigation Sidebar */}
        <aside className="w-80 border-r border-white/5 bg-black/20 backdrop-blur-md p-6 flex flex-col gap-8 hidden lg:flex">
           <div>
              <span className="text-[10px] font-black text-slate-500 uppercase tracking-[0.2em] mb-4 block">Intelligence Layers</span>
              <div className="space-y-1">
                 {categories.map((cat) => (
                   <button
                     key={cat}
                     onClick={() => setActiveCategory(cat)}
                     className={`w-full flex items-center justify-between px-5 py-4 rounded-2xl transition-all group ${
                       activeCategory === cat 
                       ? 'bg-gradient-to-r from-cyan-600 to-blue-700 text-white shadow-lg shadow-cyan-900/40' 
                       : 'text-slate-500 hover:bg-white/5 hover:text-white'
                     }`}
                   >
                     <span className="text-xs font-black uppercase tracking-tight">{cat}</span>
                     {activeCategory === cat && <ChevronRightIcon className="w-4 h-4" />}
                   </button>
                 ))}
              </div>
           </div>

           <div className="mt-auto p-6 bg-gradient-to-br from-cyan-500/10 to-blue-600/10 rounded-[2rem] border border-cyan-500/20 relative overflow-hidden group">
              <div className="absolute top-[-20%] right-[-20%] w-32 h-32 bg-cyan-400 shadow-[0_0_60px_rgba(34,211,238,0.5)] blur-3xl opacity-20 group-hover:scale-150 transition-transform duration-700" />
              <h3 className="text-sm font-black italic tracking-tighter uppercase mb-2 relative z-10">AI INSIGHTS 2026</h3>
              <p className="text-[10px] text-slate-400 font-bold leading-relaxed mb-4 relative z-10">Get the full report on the state of generative AI in India and beyond.</p>
              <button
                onClick={() => {
                  const content = ['# AI INSIGHTS 2026 — FRONTIER REPORT', '', ...last30DaysTools.map(t => `## ${t.name} (${t.category})\nRating: ${t.rating}/5\nURL: ${t.url}\n${t.description}\n`)].join('\n');
                  const blob = new Blob([content], { type: 'text/markdown' });
                  const url = URL.createObjectURL(blob);
                  const a = document.createElement('a');
                  a.href = url;
                  a.download = 'ai-insights-2026-frontier-report.md';
                  document.body.appendChild(a);
                  a.click();
                  a.remove();
                  URL.revokeObjectURL(url);
                }}
                className="w-full py-3 bg-white text-black text-[10px] font-black uppercase tracking-widest rounded-xl hover:bg-cyan-400 transition-colors relative z-10"
              >
                 DOWNLOAD REPORT
              </button>
           </div>
        </aside>

        {/* Tools Feed */}
        <main className="flex-grow overflow-y-auto p-8 relative">
           <div className="max-w-6xl mx-auto space-y-12">
              {/* Featured Banner */}
              <div className="relative p-12 bg-[#0a0a0a] border border-white/5 rounded-[3rem] overflow-hidden group">
                 <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/10 via-transparent to-indigo-600/10" />
                 <div className="absolute right-0 top-0 w-1/2 h-full bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] opacity-10" />
                 
                 <div className="relative z-10 flex flex-col md:flex-row items-center gap-12">
                    <div className="space-y-6 flex-grow">
                       <div className="flex items-center gap-3">
                          <span className="px-3 py-1 bg-cyan-500 text-black text-[9px] font-black uppercase tracking-widest rounded-full">MUST READ</span>
                          <span className="text-slate-500 text-[10px] font-bold uppercase tracking-widest italic">Updated 2 hours ago</span>
                       </div>
                       <h2 className="text-5xl lg:text-7xl font-black italic tracking-tighter uppercase leading-[0.8]">
                          THE FRONTIER <br />
                          <span className="text-cyan-400 mt-2 block">OF INNOVATION.</span>
                       </h2>
                       <p className="text-slate-400 text-lg font-medium max-w-xl italic">
                          A curated selection of the most powerful AI tools and agents released in the global tech ecosystem over the past 30 days.
                       </p>
                    </div>
                    <div className="flex-shrink-0 relative">
                       <div className="w-64 h-64 bg-cyan-500/20 rounded-[3rem] border border-cyan-500/30 flex items-center justify-center animate-pulse rotate-3 group-hover:rotate-6 transition-transform">
                          <ZapIcon className="w-32 h-32 text-cyan-400" />
                       </div>
                    </div>
                 </div>
              </div>

              {/* Tools Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6 pb-20">
                 <AnimatePresence>
                    {filteredTools.map((tool, i) => (
                      <motion.div
                        key={tool.id}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, scale: 0.9 }}
                        transition={{ delay: i * 0.05 }}
                        whileHover={{ y: -8 }}
                        className="group p-8 bg-white/5 border border-white/10 rounded-[2.5rem] hover:border-cyan-500/30 hover:bg-white/[0.08] transition-all relative overflow-hidden h-full flex flex-col"
                      >
                         <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-cyan-500/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                         
                         <div className="flex items-start justify-between mb-8">
                            <div className="p-4 bg-black/40 rounded-2xl border border-white/10 group-hover:border-cyan-500/40 transition-colors shadow-2xl relative">
                               <div className="absolute inset-0 bg-cyan-500/10 blur-xl opacity-0 group-hover:opacity-100 transition-opacity" />
                               <tool.icon className="w-6 h-6 text-cyan-400 relative z-10" />
                            </div>
                            <div className="flex flex-col items-end gap-2">
                               {tool.isNew && (
                                 <span className="px-3 py-1 bg-indigo-600 text-[8px] font-black uppercase tracking-widest rounded-full shadow-lg shadow-indigo-600/20">NEW</span>
                               )}
                               <div className="flex items-center gap-1.5 px-3 py-1 bg-black/40 border border-white/10 rounded-full">
                                  <StarIcon className="w-2.5 h-2.5 text-amber-400 fill-amber-400" />
                                  <span className="text-[10px] font-black text-slate-300">{tool.rating}</span>
                               </div>
                            </div>
                         </div>

                         <div className="flex-grow space-y-3">
                            <h3 className="text-xl font-black italic uppercase tracking-tighter group-hover:text-cyan-400 transition-colors">{tool.name}</h3>
                            <span className="text-[9px] font-black text-cyan-500 uppercase tracking-[0.2em]">{tool.category}</span>
                            <p className="text-xs font-bold text-slate-500 leading-relaxed italic">{tool.description}</p>
                         </div>

                         <div className="mt-8 pt-6 border-t border-white/5 flex items-center justify-between">
                            <div className="flex gap-2">
                               {tool.tags.slice(0, 2).map((tag, idx) => (
                                 <span key={idx} className="text-[8px] font-black text-slate-600 uppercase tracking-[0.1em]">#{tag}</span>
                               ))}
                            </div>
                            <a href={tool.url} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 text-[10px] font-black uppercase tracking-widest text-cyan-400 hover:text-white transition-colors">
                               OPEN TOOL <ChevronRightIcon className="w-3 h-3" />
                            </a>
                         </div>
                      </motion.div>
                    ))}
                 </AnimatePresence>
              </div>
           </div>
        </main>
      </div>

      {/* Futuristic Status Bar */}
      <footer className="px-10 py-3 bg-black border-t border-white/5 flex items-center justify-between mt-auto">
         <div className="flex items-center gap-10">
            <div className="flex items-center gap-3">
               <div className="w-2 h-2 rounded-full bg-cyan-500 shadow-[0_0_10px_rgba(6,182,212,0.8)] animate-pulse" />
               <span className="text-[10px] font-black uppercase tracking-widest text-cyan-500">Node Cluster: Active</span>
            </div>
            <div className="hidden sm:flex items-center gap-3">
               <ClockIcon className="w-3 h-3 text-slate-600" />
               <span className="text-[10px] font-bold text-slate-600 uppercase tracking-widest italic">Last Synced: {new Date().toLocaleTimeString()}</span>
            </div>
         </div>
         <div className="flex items-center gap-6">
            <span className="text-[10px] font-black uppercase tracking-[0.5em] text-white/10 italic">FRONTIER INTELLIGENCE PLATFORM</span>
         </div>
      </footer>
    </div>
  );
};
