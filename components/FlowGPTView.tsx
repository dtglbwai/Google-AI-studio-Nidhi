
import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  ArrowLeftIcon, SparklesIcon, MessageSquareIcon, 
  CodeIcon, CopyIcon, SearchIcon, ZapIcon, 
  SendIcon, ClipboardListIcon, FileCodeIcon
} from './icons';

interface Prompt {
  id: string;
  title: string;
  author: string;
  description: string;
  content: string;
  category: 'Coding' | 'Creative' | 'Business' | 'Academic' | 'Roleplay';
  stars: number;
  tags: string[];
}

const mockPrompts: Prompt[] = [
  {
    id: '1',
    title: 'Socratic Tutor',
    author: 'EduMind',
    description: 'Transform AI into a mentor that asks probing questions instead of giving direct answers.',
    content: 'You are a Socratic tutor. When I ask a question, do not give me the answer. Instead, ask me a question that helps me think through the problem myself. Your goal is to guide me to the conclusion through inquiry.',
    category: 'Academic',
    stars: 1240,
    tags: ['education', 'learning', 'pedagogy']
  },
  {
    id: '2',
    title: 'Clean Code Archon',
    author: 'DevMaster',
    description: 'A specialized persona for refactoring messy code into production-ready SOLID structures.',
    content: 'Act as a Senior Software Engineer. I will provide a code snippet. Your task is to refactor it focusing on readability, performance, and the SOLID principles. Explain every change you make.',
    category: 'Coding',
    stars: 5600,
    tags: ['refactoring', 'architecture', 'best-practices']
  },
  {
    id: '3',
    title: 'Steampunk Worldbuilder',
    author: 'StoryWeaver',
    description: 'Generated detailed, immersive lore for steampunk-themed tabletop or novel settings.',
    content: 'You are an expert world-builder specializing in Steampunk aesthetics. Describe a city powered by whale oil and gears. Include details on social hierarchy, architecture, and a unique piece of technology.',
    category: 'Creative',
    stars: 890,
    tags: ['fiction', 'worldbuilding', 'steampunk']
  },
  {
    id: '4',
    title: 'SQL Performance Optimizer',
    author: 'DBA_Pro',
    description: 'Identify bottlenecks in SQL queries and suggest indexes or structural improvements.',
    content: 'Analyze the following SQL query for performance issues. Suggest specific optimizations, including indexing strategies and query rewriting for PostgreSQL 15.',
    category: 'Coding',
    stars: 2100,
    tags: ['database', 'sql', 'performance']
  }
];

export const FlowGPTView: React.FC<{ onBack: () => void }> = ({ onBack }) => {
  const [activeTab, setActiveTab] = useState<'marketplace' | 'lab'>('marketplace');
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedPrompt, setSelectedPrompt] = useState<Prompt | null>(null);
  const [labContent, setLabContent] = useState('');
  const [isSimulating, setIsSimulating] = useState(false);
  const [simResponse, setSimResponse] = useState('');

  const filteredPrompts = mockPrompts.filter(p => 
    p.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
    p.category.toLowerCase().includes(searchTerm.toLowerCase()) ||
    p.tags.some(t => t.toLowerCase().includes(searchTerm.toLowerCase()))
  );

  const handleSimulate = () => {
    if (!labContent.trim()) return;
    setIsSimulating(true);
    setSimResponse('');
    
    // Simulate AI thinking
    setTimeout(() => {
      setSimResponse("Simulation output: This prompt is highly effective for its intended category. Based on common LLM behaviors, this would result in a structured, analytical response with high adherence to the provided constraints.");
      setIsSimulating(false);
    }, 1500);
  };

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text);
    // Add toast logic here if available
  };

  return (
    <div className="min-h-screen bg-[#040406] text-white pt-24 pb-12 px-6 relative overflow-hidden font-sans">
      {/* Dynamic Background */}
      <div className="fixed inset-0 pointer-events-none -z-10">
        <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-purple-600/5 blur-[160px] rounded-full translate-x-1/3 -translate-y-1/3 animate-pulse"></div>
        <div className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-blue-600/5 blur-[140px] rounded-full -translate-x-1/3 translate-y-1/3"></div>
      </div>

      <div className="max-w-7xl mx-auto relative z-10">
        {/* Header */}
        <header className="flex flex-col md:flex-row items-center justify-between mb-16 gap-8 text-center md:text-left">
          <div className="flex items-center gap-6">
            <button 
              onClick={onBack}
              className="p-4 bg-white/5 rounded-2xl hover:bg-white/10 transition-all border border-white/10 group backdrop-blur-3xl"
            >
              <ArrowLeftIcon className="w-6 h-6 group-hover:-translate-x-1 transition-transform" />
            </button>
            <div>
              <div className="flex items-center gap-4 justify-center md:justify-start">
                 <h1 className="text-4xl font-black italic tracking-tighter uppercase text-white flex items-center gap-3">
                   FLOW GPT
                   <ZapIcon className="w-8 h-8 text-purple-400" />
                 </h1>
                 <div className="px-3 py-1 bg-purple-400/20 rounded-full border border-purple-400/30 text-[10px] font-black uppercase text-purple-400 tracking-widest leading-none">PREMIUM PROMPTS</div>
              </div>
              <span className="text-[11px] font-medium text-slate-500 uppercase tracking-[0.5em] mt-2 block">Professional-Grade Prompt Engineering Hub</span>
            </div>
          </div>

          <div className="flex items-center gap-4 bg-white/5 p-1.5 rounded-2xl border border-white/10 backdrop-blur-xl">
             <button 
               onClick={() => setActiveTab('marketplace')}
               className={`px-8 py-3 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all ${activeTab === 'marketplace' ? 'bg-purple-600 text-white shadow-xl shadow-purple-500/20' : 'text-slate-500 hover:text-white'}`}
             >
                Marketplace
             </button>
             <button 
               onClick={() => setActiveTab('lab')}
               className={`px-8 py-3 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all ${activeTab === 'lab' ? 'bg-purple-600 text-white shadow-xl shadow-purple-500/20' : 'text-slate-500 hover:text-white'}`}
             >
                Prompt Lab
             </button>
          </div>
        </header>

        <AnimatePresence mode="wait">
          {activeTab === 'marketplace' ? (
            <motion.div 
              key="marketplace"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="space-y-12"
            >
               {/* Search Bar */}
               <div className="relative group max-w-3xl mx-auto">
                 <div className="absolute inset-y-0 left-8 flex items-center pointer-events-none">
                    <SearchIcon className="w-5 h-5 text-slate-600" />
                 </div>
                 <input 
                   type="text"
                   value={searchTerm}
                   onChange={(e) => setSearchTerm(e.target.value)}
                   placeholder="Discover prompts by persona, category, or author..."
                   className="w-full bg-[#0d0d12] border border-white/5 rounded-[2.5rem] py-6 pl-20 pr-10 text-lg font-bold text-white placeholder:text-slate-800 italic focus:ring-2 focus:ring-purple-500/20 transition-all outline-none"
                 />
               </div>

               {/* Prompt Grid */}
               <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                  {filteredPrompts.map((p, i) => (
                    <motion.div 
                      key={p.id}
                      initial={{ opacity: 0, scale: 0.9 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ delay: i * 0.05 }}
                      className="bg-white/2 border border-white/5 p-10 rounded-[3rem] hover:bg-white/5 hover:border-purple-500/20 transition-all group backdrop-blur-xl relative overflow-hidden"
                    >
                       <div className="flex justify-between items-start mb-8">
                          <div className="p-4 bg-purple-500/10 rounded-2xl border border-purple-500/20 text-purple-400 group-hover:scale-110 transition-transform">
                             {p.category === 'Coding' ? <CodeIcon className="w-6 h-6" /> : <MessageSquareIcon className="w-6 h-6" />}
                          </div>
                          <div className="flex items-center gap-2 text-[10px] font-black text-slate-600 uppercase tracking-widest bg-white/5 px-3 py-1 rounded-full">
                             <SparklesIcon className="w-3 h-3 text-amber-400" />
                             {p.stars}
                          </div>
                       </div>

                       <h3 className="text-2xl font-black italic uppercase tracking-tighter mb-3 leading-none">{p.title}</h3>
                       <div className="text-[10px] font-black text-purple-400/60 uppercase tracking-widest mb-6">By {p.author}</div>
                       <p className="text-[11px] text-slate-500 font-medium leading-relaxed mb-10 italic">{p.description}</p>
                       
                       <div className="flex items-center gap-3 flex-wrap mb-10">
                          {p.tags.map(tag => (
                            <span key={tag} className="px-3 py-1 bg-white/5 border border-white/5 rounded-lg text-[8px] font-black uppercase text-slate-600 tracking-widest">#{tag}</span>
                          ))}
                       </div>

                       <div className="flex gap-4">
                          <button 
                            onClick={() => { setSelectedPrompt(p); setActiveTab('lab'); setLabContent(p.content); }}
                            className="flex-grow py-4 bg-purple-600 text-white rounded-2xl font-black uppercase text-[10px] tracking-widest hover:bg-purple-500 shadow-xl shadow-purple-600/10 transition-all"
                          >
                             Use Prompt
                          </button>
                          <button 
                            onClick={() => copyToClipboard(p.content)}
                            className="px-6 py-4 bg-white/5 border border-white/10 rounded-2xl hover:bg-white/10 transition-all flex items-center justify-center"
                          >
                             <CopyIcon className="w-4 h-4 text-slate-400" />
                          </button>
                       </div>
                    </motion.div>
                  ))}
               </div>
            </motion.div>
          ) : (
            <motion.div 
              key="lab"
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.98 }}
              className="grid grid-cols-1 lg:grid-cols-12 gap-12"
            >
               {/* Prompt Canvas */}
               <div className="lg:col-span-12 xl:col-span-8 flex flex-col gap-8">
                  <div className="bg-[#08080a] border border-white/10 rounded-[3rem] p-10 shadow-2xl relative overflow-hidden backdrop-blur-3xl min-h-[500px] flex flex-col">
                     <div className="border-b border-white/5 pb-8 mb-8 flex items-center justify-between">
                        <div className="flex items-center gap-4">
                           <FileCodeIcon className="w-6 h-6 text-purple-400" />
                           <h2 className="text-xl font-black italic tracking-tighter uppercase">Prompt Canvas</h2>
                        </div>
                        <div className="flex gap-4">
                           <button className="flex items-center gap-2 px-6 py-2 bg-white/5 border border-white/10 rounded-xl text-[9px] font-black uppercase tracking-widest hover:text-white transition-all">
                              <ClipboardListIcon className="w-3 h-3" />
                              History
                           </button>
                        </div>
                     </div>
                     
                     <textarea 
                        value={labContent}
                        onChange={(e) => setLabContent(e.target.value)}
                        placeholder="Construct your high-level system instructions here..."
                        className="flex-grow bg-transparent border-none focus:ring-0 text-lg font-bold text-slate-300 placeholder:text-slate-800 leading-relaxed resize-none italic p-0"
                     />

                     <div className="pt-8 border-t border-white/5 flex items-center justify-between">
                        <div className="text-[10px] font-black text-slate-600 uppercase tracking-widest">
                           {labContent.length} Characters | {labContent.split(' ').filter(x => x).length} Tokens
                        </div>
                        <div className="flex gap-4">
                           <button 
                             onClick={() => setLabContent('')}
                             className="px-6 py-3 border border-white/10 rounded-2xl text-[10px] font-black uppercase tracking-widest hover:bg-white/5 transition-all text-slate-400"
                           >
                              Reset
                           </button>
                           <button 
                             onClick={handleSimulate}
                             disabled={isSimulating}
                             className="px-10 py-3 bg-purple-600 text-white rounded-2xl font-black uppercase text-[10px] tracking-widest hover:bg-purple-500 shadow-2xl shadow-purple-600/20 transition-all flex items-center gap-3"
                           >
                              {isSimulating ? <RefreshCcwIcon className="w-4 h-4 animate-spin" /> : <SendIcon className="w-4 h-4" />}
                              {isSimulating ? 'Analyzing...' : 'Simulate Engine'}
                           </button>
                        </div>
                     </div>
                  </div>

                  {/* Simulation Result */}
                  <AnimatePresence>
                    {simResponse && (
                      <motion.div 
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="p-10 bg-emerald-400/5 border border-emerald-400/20 rounded-[3rem] backdrop-blur-xl"
                      >
                         <div className="flex items-center gap-4 mb-6">
                            <SparklesIcon className="w-6 h-6 text-emerald-400" />
                            <h3 className="text-sm font-black uppercase tracking-[0.2em] text-emerald-400">Heuristic Analysis Results</h3>
                         </div>
                         <p className="text-sm font-bold italic text-slate-400 leading-relaxed">{simResponse}</p>
                      </motion.div>
                    )}
                  </AnimatePresence>
               </div>

               {/* Configuration Sidebar */}
               <div className="lg:col-span-12 xl:col-span-4 space-y-8">
                  <div className="bg-white/5 border border-white/10 rounded-[3rem] p-10 backdrop-blur-xl">
                     <h3 className="text-[10px] font-black text-slate-500 uppercase tracking-widest mb-10">Optimization Presets</h3>
                     <div className="space-y-4">
                        {[
                          { name: 'Constraint Extraction', icon: ClipboardListIcon },
                          { name: 'Role Infusion', icon: MessageSquareIcon },
                          { name: 'Step-by-Step Chain', icon: ZapIcon },
                          { name: 'Few-Shot Injection', icon: CodeIcon }
                        ].map(opt => (
                          <button key={opt.name} className="w-full p-6 bg-white/2 border border-white/5 rounded-3xl text-left hover:bg-white/5 hover:border-purple-500/20 transition-all group flex items-center justify-between">
                             <div className="flex items-center gap-4">
                                <opt.icon className="w-5 h-5 text-slate-600 group-hover:text-purple-400 transition-colors" />
                                <span className="text-[10px] font-black uppercase tracking-widest text-slate-400 group-hover:text-white transition-colors">{opt.name}</span>
                             </div>
                             <div className="w-2 h-2 rounded-full bg-slate-800 group-hover:bg-purple-500 shadow-[0_0_10px_rgba(168,85,247,0.5)]"></div>
                          </button>
                        ))}
                     </div>
                  </div>

                  <div className="p-10 bg-gradient-to-br from-purple-900/40 to-blue-900/40 border border-purple-500/20 rounded-[3rem] relative overflow-hidden group">
                     <div className="absolute top-0 right-0 w-32 h-32 bg-white/5 rotate-45 translate-x-12 -translate-y-12 transition-transform group-hover:scale-110"></div>
                     <ZapIcon className="w-8 h-8 text-purple-400 mb-6" />
                     <h4 className="text-xl font-black italic text-white mb-2 leading-none uppercase tracking-tighter">Chain of Thought</h4>
                     <p className="text-[10px] text-slate-400 font-medium leading-relaxed italic mb-8">Automatically inject logical reasoning structures into your active prompt to increase adherence and accuracy for complex tasks.</p>
                     <button className="w-full py-4 bg-white text-black rounded-2xl font-black uppercase text-[10px] tracking-widest hover:scale-105 transition-all shadow-xl shadow-black/20">Inject Rationalizer</button>
                  </div>
               </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Global Footer Monitor */}
        <footer className="mt-32 pt-12 border-t border-white/5 flex flex-col md:flex-row items-center justify-between gap-8 opacity-40 hover:opacity-100 transition-opacity duration-500">
           <div className="flex items-center gap-6">
              <div className="flex items-center gap-2">
                 <div className="w-2 h-2 rounded-full bg-purple-500 animate-pulse"></div>
                 <span className="text-[10px] font-black uppercase tracking-[0.5em]">Global Prompt Index: L0-ENGINE ACTIVE</span>
              </div>
              <div className="h-4 w-px bg-white/10 hidden md:block"></div>
              <span className="text-[10px] font-black uppercase tracking-[0.5em] hidden md:block">FlowGPT Matrix Sync: 4,500+ Prompts</span>
           </div>
           
           <div className="flex gap-12">
              <div className="flex items-center gap-3 group cursor-pointer">
                 <CopyIcon className="w-4 h-4 text-slate-500 group-hover:text-purple-400 transition-colors" />
                 <span className="text-[10px] font-black uppercase tracking-widest text-slate-600 group-hover:text-purple-400 transition-colors">Documentation</span>
              </div>
              <div className="flex items-center gap-3 group cursor-pointer">
                 <MessageSquareIcon className="w-4 h-4 text-slate-500 group-hover:text-purple-400 transition-colors" />
                 <span className="text-[10px] font-black uppercase tracking-widest text-slate-600 group-hover:text-purple-400 transition-colors">Community</span>
              </div>
           </div>
        </footer>
      </div>

      <style>{`
        .no-scrollbar::-webkit-scrollbar { display: none; }
        .no-scrollbar { -ms-overflow-style: none; scrollbar-width: none; }
        @keyframes pulse { 0%, 100% { opacity: 0.1; } 50% { opacity: 0.05; } }
      `}</style>
    </div>
  );
};

const RefreshCcwIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
  <svg 
    {...props} 
    xmlns="http://www.w3.org/2000/svg" 
    width="24" 
    height="24" 
    viewBox="0 0 24 24" 
    fill="none" 
    stroke="currentColor" 
    strokeWidth="2" 
    strokeLinecap="round" 
    strokeLinejoin="round"
  >
    <path d="M21 12a9 9 0 0 0-9-9 9.75 9.75 0 0 0-6.74 2.74L3 8" />
    <path d="M3 3v5h5" />
    <path d="M3 12a9 9 0 0 0 9 9 9.75 9.75 0 0 0 6.74-2.74L21 16" />
    <path d="M16 16h5v5" />
  </svg>
);
