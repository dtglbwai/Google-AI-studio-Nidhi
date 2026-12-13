
import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  ArrowLeftIcon, SparklesIcon, BrainCircuitIcon, 
  ZapIcon, GlobeIcon, TrendingUpIcon, 
  ChevronRightIcon, MessageSquareIcon, CodeIcon,
  SearchIcon, CpuIcon, LayersIcon
} from './icons';

interface GLMFeature {
  title: string;
  description: string;
  icon: React.ElementType;
}

const glmFeatures: GLMFeature[] = [
  {
    title: "Multilingual Mastery",
    description: "Deep understanding of over 100 languages with native-level nuances and cultural context.",
    icon: GlobeIcon
  },
  {
    title: "Vast Context Window",
    description: "Analyze massive documents and complex codebases with a 1M+ token context window.",
    icon: LayersIcon
  },
  {
    title: "Reasoning Core 5.2",
    description: "Advanced logical deduction and problem-solving engine for complex mathematical and coding tasks.",
    icon: BrainCircuitIcon
  },
  {
    title: "Real-time Grounding",
    description: "Synthesize information from the live web with zero-latency integration.",
    icon: SearchIcon
  },
  {
    title: "Multi-Modal Vision",
    description: "Process and understand images, videos, and complex diagrams with unparalleled precision.",
    icon: SparklesIcon
  },
  {
    title: "Low-Latency API",
    description: "Optimized for speed, delivering responses in milliseconds across global edge nodes.",
    icon: ZapIcon
  }
];

export const GLMView: React.FC<{ onBack: () => void }> = ({ onBack }) => {
  const [activeTab, setActiveTab] = useState<'chat' | 'capabilities' | 'docs'>('capabilities');

  return (
    <div className="min-h-screen bg-[#020202] text-white font-sans flex flex-col selection:bg-purple-500/30 overflow-hidden h-screen relative">
      {/* Hyper-Tech Background */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className="absolute top-[-20%] left-[-10%] w-[60%] h-[60%] bg-purple-600/10 blur-[150px] rounded-full animate-pulse" />
        <div className="absolute bottom-[-20%] right-[-10%] w-[60%] h-[60%] bg-blue-600/10 blur-[150px] rounded-full animate-pulse" style={{ animationDelay: '3s' }} />
        
        {/* Animated Grid */}
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:40px_40px] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)]" />
      </div>

      {/* Navigation Header */}
      <header className="px-8 py-5 flex items-center justify-between border-b border-white/5 bg-black/40 backdrop-blur-2xl sticky top-0 z-50">
        <div className="flex items-center gap-6">
          <button 
            onClick={onBack}
            className="p-3 bg-white/5 hover:bg-white/10 border border-white/10 rounded-2xl transition-all hover:scale-105 active:scale-95 group"
          >
            <ArrowLeftIcon className="w-5 h-5 text-purple-400 group-hover:-translate-x-1 transition-transform" />
          </button>
          <div className="flex flex-col">
            <h1 className="text-2xl font-black italic tracking-tighter uppercase leading-none bg-gradient-to-r from-purple-400 via-blue-500 to-indigo-600 bg-clip-text text-transparent">
              GLM 5.2 AI ENGINE
            </h1>
            <div className="flex items-center gap-2 mt-1">
               <CpuIcon className="w-3 h-3 text-purple-500" />
               <span className="text-[10px] font-black uppercase tracking-[0.3em] text-purple-500/80">ULTRA-INTELLIGENCE CORE</span>
            </div>
          </div>
        </div>

        <nav className="flex items-center gap-2 bg-white/5 p-1 rounded-2xl border border-white/10">
           {['chat', 'capabilities', 'docs'].map((tab) => (
             <button
               key={tab}
               onClick={() => setActiveTab(tab as any)}
               className={`px-6 py-2 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all ${
                 activeTab === tab 
                 ? 'bg-purple-600 text-white shadow-lg shadow-purple-600/20' 
                 : 'text-slate-500 hover:text-white hover:bg-white/5'
               }`}
             >
               {tab}
             </button>
           ))}
        </nav>

        <div className="flex items-center gap-3">
           <div className="px-4 py-2 bg-amber-500/10 border border-amber-500/30 rounded-full flex items-center gap-2">
              <TrendingUpIcon className="w-3 h-3 text-amber-500" />
              <span className="text-[10px] font-black uppercase tracking-wider text-amber-500">Tier: Enterprise</span>
           </div>
        </div>
      </header>

      <main className="flex-grow overflow-y-auto p-8 relative z-10">
        <div className="max-w-7xl mx-auto space-y-16">
          {/* Hero Section */}
          <section className="relative p-16 bg-gradient-to-br from-purple-900/20 to-blue-900/20 border border-purple-500/20 rounded-[4rem] overflow-hidden group">
            <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] opacity-10" />
            
            <div className="relative z-10 flex flex-col lg:flex-row items-center gap-16">
              <div className="flex-grow space-y-8">
                <div className="inline-flex items-center gap-2 px-3 py-1 bg-purple-500/20 border border-purple-500/30 rounded-full text-[10px] font-black uppercase tracking-[0.2em] text-purple-400">
                  <SparklesIcon className="w-3 h-3" />
                  Now Deploying: v5.2.0-Alpha
                </div>
                <h2 className="text-6xl lg:text-8xl font-black italic tracking-tighter leading-[0.85] uppercase">
                   THE NEW <br />
                   <span className="bg-gradient-to-r from-purple-400 to-blue-500 bg-clip-text text-transparent italic">STANDARD.</span>
                </h2>
                <p className="text-slate-400 text-xl font-medium max-w-2xl leading-relaxed italic">
                   GLM 5.2 represents the pinnacle of Zhipu AI's research, fusing world-class reasoning with a massive multi-modal knowledge base.
                </p>
                <div className="flex flex-wrap gap-4 pt-4">
                  <button className="px-10 py-5 bg-white text-black font-black uppercase tracking-widest text-xs rounded-2xl hover:bg-purple-400 transition-colors shadow-2xl shadow-white/10">
                     START INTEGRATION
                  </button>
                  <button className="px-10 py-5 bg-white/5 border border-white/10 font-black uppercase tracking-widest text-xs rounded-2xl hover:bg-white/10 transition-all flex items-center gap-3">
                     VIEW API BENCHMARKS <ChevronRightIcon className="w-4 h-4" />
                  </button>
                </div>
              </div>
              
              <div className="lg:w-96 lg:h-96 relative flex items-center justify-center">
                 <div className="absolute inset-0 bg-purple-500/20 blur-[100px] rounded-full animate-pulse" />
                 <motion.div 
                   animate={{ rotate: 360 }}
                   transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
                   className="relative"
                 >
                    <div className="w-80 h-80 border-2 border-dashed border-purple-500/30 rounded-full flex items-center justify-center">
                       <div className="w-64 h-64 border-2 border-dashed border-blue-500/30 rounded-full flex items-center justify-center animate-spin-reverse">
                          <BrainCircuitIcon className="w-32 h-32 text-purple-400 drop-shadow-[0_0_30px_rgba(168,85,247,0.5)]" />
                       </div>
                    </div>
                 </motion.div>
              </div>
            </div>
          </section>

          {/* Features Grid */}
          <section className="space-y-10 pb-20">
             <div className="flex items-end justify-between">
                <div className="space-y-2">
                   <h3 className="text-3xl font-black italic uppercase tracking-tighter">Core Capabilities</h3>
                   <p className="text-slate-500 font-bold uppercase text-[10px] tracking-[0.3em]">Architecting the future of cognition</p>
                </div>
                <div className="h-px flex-grow mx-12 bg-gradient-to-r from-purple-500/50 to-transparent hidden md:block" />
             </div>

             <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {glmFeatures.map((feature, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, scale: 0.95 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    transition={{ delay: i * 0.1 }}
                    viewport={{ once: true }}
                    className="p-10 bg-white/5 border border-white/10 rounded-[3rem] hover:bg-white/[0.08] hover:border-purple-500/30 transition-all group relative overflow-hidden"
                  >
                     <div className="absolute top-0 right-0 p-6 opacity-[0.03] group-hover:opacity-[0.06] transition-opacity">
                        <feature.icon className="w-32 h-32" />
                     </div>
                     <div className="w-14 h-14 bg-purple-500/20 border border-purple-500/30 rounded-2xl flex items-center justify-center mb-8 group-hover:scale-110 transition-transform">
                        <feature.icon className="w-6 h-6 text-purple-400 shadow-[0_0_15px_rgba(168,85,247,0.5)]" />
                     </div>
                     <h4 className="text-xl font-black italic uppercase tracking-tight mb-3 group-hover:text-purple-400 transition-colors">
                        {feature.title}
                     </h4>
                     <p className="text-slate-500 text-sm font-bold leading-relaxed italic">
                        {feature.description}
                     </p>
                  </motion.div>
                ))}
             </div>
          </section>
        </div>
      </main>

      {/* Status Footer */}
      <footer className="px-10 py-4 bg-black border-t border-white/5 flex items-center justify-between mt-auto">
         <div className="flex items-center gap-12">
            <div className="flex items-center gap-3">
               <div className="w-2 h-2 rounded-full bg-purple-500 shadow-[0_0_10px_rgba(168,85,247,0.8)] animate-pulse" />
               <span className="text-[10px] font-black uppercase tracking-widest text-purple-500">Neural Net Status: Optimal</span>
            </div>
            <div className="hidden lg:flex items-center gap-3">
               <ZapIcon className="w-3 h-3 text-slate-600" />
               <span className="text-[10px] font-bold text-slate-600 uppercase tracking-widest italic">Global Throughput: 1.2M req/sec</span>
            </div>
         </div>
         <div className="flex items-center gap-8">
            <span className="text-[10px] font-black uppercase tracking-[0.4em] text-white/10 italic">Zhipu AI x Bharatcloud Hybrid</span>
         </div>
      </footer>
    </div>
  );
};
