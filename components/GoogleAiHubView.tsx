
import React, { useState } from 'react';
import { motion } from 'motion/react';
import {
  ArrowLeftIcon, SparklesIcon, FileTextIcon,
  PlayIcon, ImageIcon, NewspaperIcon,
  SearchIcon, ActivityIcon, DatabaseIcon,
  ChevronRightIcon, ZapIcon, ClockIcon,
  CheckCircleIcon, XIcon
} from './icons';
import { generateContent } from '../services/geminiService';
import { GEMINI_MODEL_FLASH } from '../constants';

interface GoogleAITool {
  id: string;
  name: string;
  description: string;
  icon: React.ElementType;
  color: string;
  tagline: string;
}

const googleAITools: GoogleAITool[] = [
  {
    id: 'lens',
    name: 'Google Lens',
    description: 'Search what you see. Identify plants, animals, translate text, and find products instantly using your camera.',
    icon: SearchIcon,
    color: 'text-blue-500',
    tagline: 'Search what you see.'
  },
  {
    id: 'sheets',
    name: 'Sheets AI',
    description: 'Analyze data instantly. Use natural language to generate complex formulas, pivot tables, and data visualizations.',
    icon: DatabaseIcon,
    color: 'text-emerald-500',
    tagline: 'Analyze data instantly.'
  },
  {
    id: 'docs',
    name: 'Docs AI',
    description: 'Write better, faster. Draft emails, essays, and reports with AI-powered suggestions and structural help.',
    icon: FileTextIcon,
    color: 'text-blue-600',
    tagline: 'Write better, faster.'
  },
  {
    id: 'youtube',
    name: 'YouTube Summarizer',
    description: 'Summarize any video. Get key takeaways and main points from long videos in seconds without watching.',
    icon: PlayIcon,
    color: 'text-rose-600',
    tagline: 'Summarize any video.'
  },
  {
    id: 'photos',
    name: 'Photos AI',
    description: 'Edit and enhance like a pro. Use Magic Eraser, Best Take, and AI-powered enhancements for perfect memories.',
    icon: ImageIcon,
    color: 'text-amber-500',
    tagline: 'Edit and enhance like a pro.'
  },
  {
    id: 'gemini',
    name: 'Gemini',
    description: 'Your AI assistant by Google. Chat to get help with writing, planning, learning, and more from Google\'s most capable AI.',
    icon: SparklesIcon,
    color: 'text-indigo-500',
    tagline: 'Your AI assistant by Google.'
  },
  {
    id: 'news',
    name: 'News AI',
    description: 'Get insights from top stories. AI-curated news summaries that give you the full context of global events.',
    icon: NewspaperIcon,
    color: 'text-sky-500',
    tagline: 'Get insights from top stories.'
  },
  {
    id: 'drive',
    name: 'Drive AI',
    description: 'Find anything instantly. Intelligent search and organization for all your files, documents, and assets.',
    icon: DatabaseIcon,
    color: 'text-emerald-600',
    tagline: 'Find anything instantly.'
  }
];

export const GoogleAiHubView: React.FC<{ onBack: () => void }> = ({ onBack }) => {
  const [activeTool, setActiveTool] = useState<GoogleAITool | null>(null);
  const [toolPrompt, setToolPrompt] = useState('');
  const [toolResult, setToolResult] = useState('');
  const [running, setRunning] = useState(false);

  const runTool = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!activeTool || !toolPrompt.trim()) return;
    setRunning(true);
    setToolResult('');
    try {
      const res = await generateContent(
        `Act as ${activeTool.name} (${activeTool.description}). Complete the following user task concisely and accurately:\n\n${toolPrompt}`,
        [],
        { model: GEMINI_MODEL_FLASH, temperature: 0.4, maxOutputTokens: 1000 }
      );
      setToolResult(res.text);
    } catch (err) {
      setToolResult(err instanceof Error ? err.message : 'Request failed.');
    } finally {
      setRunning(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#050505] text-white font-sans pb-20 overflow-hidden relative">
      {/* Abstract Background Orbs */}
      <div className="absolute top-[-20%] left-[-10%] w-[60%] h-[60%] bg-blue-600/10 blur-[150px] rounded-full pointer-events-none"></div>
      <div className="absolute bottom-[-20%] right-[-10%] w-[50%] h-[50%] bg-purple-600/10 blur-[150px] rounded-full pointer-events-none"></div>

      {/* Header */}
      <header className="sticky top-0 z-50 px-6 py-6 border-b border-white/5 backdrop-blur-xl bg-black/40">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-6">
            <button 
              onClick={onBack}
              className="p-3 hover:bg-white/10 rounded-2xl transition-all border border-white/5 hover:border-white/20 group"
            >
              <ArrowLeftIcon className="w-5 h-5 text-white/60 group-hover:text-white group-hover:-translate-x-1 transition-all" />
            </button>
            <div className="flex items-center gap-4">
              <div className="p-3 bg-gradient-to-tr from-blue-600 to-cyan-400 rounded-2xl shadow-xl shadow-blue-600/20">
                <SparklesIcon className="w-6 h-6 text-white" />
              </div>
              <div>
                <h1 className="text-2xl font-black tracking-tighter uppercase italic leading-none">FREE AI TOOLS</h1>
                <p className="text-[10px] font-black text-blue-400 uppercase tracking-[0.4em] mt-1 italic">By Google</p>
              </div>
            </div>
          </div>
          <div className="hidden md:flex items-center gap-8 px-8 py-3 bg-white/5 rounded-2xl border border-white/5 shadow-inner">
             <div className="flex items-center gap-2 group cursor-pointer">
                <ZapIcon className="w-4 h-4 text-amber-400 group-hover:scale-110 transition-transform" />
                <span className="text-[10px] font-bold uppercase tracking-widest text-slate-400 group-hover:text-white transition-colors">Boost Productivity</span>
             </div>
             <div className="h-4 w-px bg-white/10"></div>
             <div className="flex items-center gap-2 group cursor-pointer">
                <ClockIcon className="w-4 h-4 text-emerald-400 group-hover:scale-110 transition-transform" />
                <span className="text-[10px] font-bold uppercase tracking-widest text-slate-400 group-hover:text-white transition-colors">Save Time</span>
             </div>
             <div className="h-4 w-px bg-white/10"></div>
             <div className="flex items-center gap-2 group cursor-pointer">
                <ActivityIcon className="w-4 h-4 text-rose-400 group-hover:scale-110 transition-transform" />
                <span className="text-[10px] font-bold uppercase tracking-widest text-slate-400 group-hover:text-white transition-colors">Work Smarter</span>
             </div>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="max-w-7xl mx-auto px-6 pt-24 pb-12 text-center lg:text-left grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
        <motion.div 
          initial={{ opacity: 0, x: -30 }}
          animate={{ opacity: 1, x: 0 }}
          className="space-y-8"
        >
          <div className="inline-flex items-center gap-3 px-4 py-2 bg-blue-600/20 border border-blue-500/30 rounded-full">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-blue-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-blue-500"></span>
            </span>
            <span className="text-[10px] uppercase font-black tracking-widest text-blue-400 italic">Explore the Future of AI</span>
          </div>
          
          <h2 className="text-6xl lg:text-8xl font-black tracking-tighter leading-[0.85] uppercase italic">
            SMARTER <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-purple-400 to-rose-400">TOOLS.</span> <br />
            FASTER <span className="text-white/40">YOU.</span>
          </h2>
          
          <p className="max-w-xl text-lg text-slate-400 font-medium leading-relaxed">
            Unleash the power of the world's most advanced AI utilities by Google. From intelligent data analysis to professional creativity, everything is at your fingertips. 
          </p>
          
          <div className="flex flex-wrap gap-4 pt-4">
             <div className="flex items-center gap-3 px-6 py-4 bg-white/5 border border-white/10 rounded-2xl">
                <div className="p-2 bg-emerald-500/20 rounded-lg">
                   <CheckCircleIcon className="w-4 h-4 text-emerald-400" />
                </div>
                <span className="text-xs font-black uppercase tracking-tight text-slate-300">100% Free</span>
             </div>
             <div className="flex items-center gap-3 px-6 py-4 bg-white/5 border border-white/10 rounded-2xl">
                <div className="p-2 bg-blue-500/20 rounded-lg">
                   <CheckCircleIcon className="w-4 h-4 text-blue-400" />
                </div>
                <span className="text-xs font-black uppercase tracking-tight text-slate-300">100% Google</span>
             </div>
             <div className="flex items-center gap-3 px-6 py-4 bg-white/5 border border-white/10 rounded-2xl">
                <div className="p-2 bg-rose-500/20 rounded-lg">
                   <CheckCircleIcon className="w-4 h-4 text-rose-400" />
                </div>
                <span className="text-xs font-black uppercase tracking-tight text-slate-300">100% Powerful</span>
             </div>
          </div>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="relative hidden lg:block"
        >
          <div className="absolute inset-0 bg-blue-600/20 blur-[100px] rounded-full ring-1 ring-blue-500/30"></div>
          <div className="grid grid-cols-2 gap-6 relative z-10 p-8 bg-white/5 rounded-[3rem] border border-white/10 backdrop-blur-md">
             <div className="space-y-6 translate-y-8">
                <div className="aspect-[4/5] bg-gradient-to-br from-blue-600/40 to-blue-900/40 rounded-[2rem] border border-blue-500/30 p-8 flex flex-col justify-end group transition-all hover:scale-105">
                   <SearchIcon className="w-12 h-12 text-white mb-4" />
                   <h4 className="text-xl font-black uppercase tracking-tighter italic">LENS AI</h4>
                </div>
                <div className="aspect-[4/3] bg-gradient-to-br from-emerald-600/40 to-emerald-900/40 rounded-[2rem] border border-emerald-500/30 p-8 flex flex-col justify-end group transition-all hover:scale-105">
                   <DatabaseIcon className="w-12 h-12 text-white mb-4" />
                   <h4 className="text-xl font-black uppercase tracking-tighter italic">SHEETS AI</h4>
                </div>
             </div>
             <div className="space-y-6">
                <div className="aspect-[4/3] bg-gradient-to-br from-purple-600/40 to-purple-900/40 rounded-[2rem] border border-purple-500/30 p-8 flex flex-col justify-end group transition-all hover:scale-105">
                   <SparklesIcon className="w-12 h-12 text-white mb-4" />
                   <h4 className="text-xl font-black uppercase tracking-tighter italic">GEMINI</h4>
                </div>
                <div className="aspect-[4/5] bg-gradient-to-br from-rose-600/40 to-rose-900/40 rounded-[2rem] border border-rose-500/30 p-8 flex flex-col justify-end group transition-all hover:scale-105">
                   <PlayIcon className="w-12 h-12 text-white mb-4" />
                   <h4 className="text-xl font-black uppercase tracking-tighter italic">YT SUM</h4>
                </div>
             </div>
          </div>
        </motion.div>
      </section>

      {/* Tools Grid */}
      <section className="max-w-7xl mx-auto px-6 py-32">
        <div className="text-center space-y-4 mb-24">
           <h3 className="text-sm font-black text-blue-400 uppercase tracking-[0.5em] italic">The Full Ecosystem</h3>
           <h4 className="text-5xl font-black tracking-tighter uppercase italic">Explore Professional AI Utilities</h4>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {googleAITools.map((tool, i) => (
            <motion.div 
              key={tool.id}
              whileHover={{ y: -12 }}
              className="group relative bg-[#0a0a0a] border border-white/5 hover:border-white/20 p-10 rounded-[2.5rem] transition-all flex flex-col h-full"
            >
              <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-blue-500/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity"></div>
              
              <div className="mb-8 flex justify-between items-start">
                <div className={`p-4 rounded-2xl bg-white/5 border border-white/5 group-hover:bg-white/10 transition-all ${tool.color}`}>
                  <tool.icon className="w-8 h-8" />
                </div>
                <div className="opacity-0 group-hover:opacity-100 transition-all scale-75 group-hover:scale-100">
                   <ChevronRightIcon className="w-6 h-6 text-white/40" />
                </div>
              </div>

              <div className="space-y-4 mb-8 flex-grow">
                <h5 className="text-xs font-black uppercase tracking-widest text-blue-400 italic">{tool.tagline}</h5>
                <h6 className="text-2xl font-black tracking-tighter uppercase italic">{tool.name}</h6>
                <p className="text-slate-500 text-sm font-medium leading-relaxed group-hover:text-slate-400 transition-colors">
                  {tool.description}
                </p>
              </div>

              <button
                onClick={() => { setActiveTool(tool); setToolPrompt(''); setToolResult(''); }}
                className="w-full py-4 bg-white/5 border border-white/5 rounded-2xl text-[10px] font-black uppercase tracking-widest text-slate-400 group-hover:bg-white group-hover:text-black transition-all shadow-xl group-hover:shadow-white/10 shadow-black/40"
              >
                Launch Tool
              </button>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Live Utility Runner Modal */}
      {activeTool && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-4">
          <div className="bg-[#0f1116] border border-white/10 rounded-3xl max-w-xl w-full p-8 shadow-2xl space-y-5">
            <div className="flex justify-between items-center">
              <div className="flex items-center gap-3">
                <activeTool.icon className={`w-6 h-6 ${activeTool.color}`} />
                <h3 className="text-xl font-black uppercase italic">{activeTool.name} Sandbox</h3>
              </div>
              <button onClick={() => setActiveTool(null)}><XIcon className="w-5 h-5 text-slate-400" /></button>
            </div>
            <p className="text-xs text-slate-400">{activeTool.description}</p>
            <form onSubmit={runTool} className="space-y-3">
              <textarea
                value={toolPrompt}
                onChange={e => setToolPrompt(e.target.value)}
                rows={3}
                placeholder={`Enter prompt or input for ${activeTool.name}...`}
                className="w-full bg-white/5 border border-white/10 rounded-2xl p-4 text-sm text-white outline-none focus:border-blue-500"
                required
              />
              <button type="submit" disabled={running} className="w-full py-3.5 bg-blue-600 hover:bg-blue-500 text-white rounded-xl text-xs font-black uppercase tracking-widest disabled:opacity-50">
                {running ? 'Processing with Gemini...' : `Run ${activeTool.name}`}
              </button>
            </form>
            {toolResult && (
              <div className="p-4 bg-white/5 border border-white/10 rounded-2xl max-h-60 overflow-y-auto text-xs text-slate-200 whitespace-pre-wrap leading-relaxed">
                {toolResult}
              </div>
            )}
          </div>
        </div>
      )}

      {/* Final CTA Branding */}
      <footer className="max-w-7xl mx-auto px-6 pt-20 border-t border-white/5 text-center flex flex-col items-center">
         <div className="flex items-center gap-12 opacity-20 hover:opacity-40 transition-opacity">
            <span className="text-[10px] font-black uppercase tracking-[1em]">POWERED BY GEMINI ENGINE</span>
            <div className="w-2 h-2 rounded-full bg-blue-500"></div>
            <span className="text-[10px] font-black uppercase tracking-[1em]">AI ECOSYSTEM v4.0</span>
         </div>
         <div className="mt-20 flex items-center justify-center gap-4">
            <div className="px-6 py-3 bg-white/5 border border-white/10 rounded-2xl">
               <span className="text-[8px] font-bold uppercase tracking-widest text-slate-500 mr-3">SYSTEM STATUS</span>
               <span className="text-[8px] font-black uppercase tracking-widest text-emerald-400">100% OPERATIONAL</span>
            </div>
         </div>
      </footer>
    </div>
  );
};
