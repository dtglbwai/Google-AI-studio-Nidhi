
import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  ArrowLeftIcon, EditIcon, ZapIcon, 
  LayersIcon, GitCommitIcon, LayoutIcon, 
  DatabaseIcon, CloudIcon, GlobeIcon,
  SearchIcon, SparklesIcon, ChevronRightIcon,
  CheckCircleIcon, CodeIcon, BoxIcon
} from './icons';

interface TinaFeature {
  id: string;
  title: string;
  description: string;
  icon: React.ElementType;
  gradient: string;
}

const tinaFeatures: TinaFeature[] = [
  {
    id: 'visual-editing',
    title: 'Visual Editing',
    description: 'Edit your site in real-time with an intuitive, on-page visual editor. No more back-and-forth between CMS and site.',
    icon: EditIcon,
    gradient: 'from-blue-500 to-cyan-400'
  },
  {
    id: 'git-backed',
    title: 'Git-Backed Architecture',
    description: 'Your content lives in your repository. Use Markdown, MDX, or JSON. Perfect version control for content and code.',
    icon: GitCommitIcon,
    gradient: 'from-purple-500 to-indigo-500'
  },
  {
    id: 'tina-cloud',
    title: 'Tina Cloud',
    description: 'Scalable auth, content database, and media management. Enterprise-grade infrastructure for your Jamstack site.',
    icon: CloudIcon,
    gradient: 'from-orange-500 to-amber-500'
  },
  {
    id: 'dynamic-blocks',
    title: 'Dynamic Blocks',
    description: 'Build complex pages using custom React components as content blocks. Total flexibility for editors and devs.',
    icon: BoxIcon,
    gradient: 'from-pink-500 to-rose-500'
  },
  {
    id: 'branching',
    title: 'Branching & Previews',
    description: 'Create branches for new features or content updates. Preview everything before it goes live.',
    icon: LayersIcon,
    gradient: 'from-emerald-500 to-teal-500'
  },
  {
    id: 'graphql-api',
    title: 'GraphQL API',
    description: 'A powerful, auto-generated GraphQL API to query your content. Type-safe and performant.',
    icon: CodeIcon,
    gradient: 'from-cyan-500 to-blue-500'
  }
];

export const TinaCMSView: React.FC<{ onBack: () => void }> = ({ onBack }) => {
  const [hoveredFeature, setHoveredFeature] = useState<string | null>(null);

  return (
    <div className="min-h-screen bg-[#080808] text-white font-sans flex flex-col selection:bg-orange-500/30 overflow-hidden h-screen relative">
      {/* Tina Style Background */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className="absolute top-[-10%] right-[-10%] w-[50%] h-[50%] bg-orange-500/10 blur-[120px] rounded-full animate-pulse" />
        <div className="absolute bottom-[-10%] left-[-10%] w-[50%] h-[50%] bg-blue-600/10 blur-[120px] rounded-full animate-pulse" style={{ animationDelay: '2s' }} />
        
        {/* Animated Mesh */}
        <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/micro-carbon.png')] opacity-20" />
      </div>

      {/* Header */}
      <header className="px-8 py-5 flex items-center justify-between border-b border-white/5 bg-black/60 backdrop-blur-3xl sticky top-0 z-50">
        <div className="flex items-center gap-6">
          <button 
            onClick={onBack}
            className="p-3 bg-white/5 hover:bg-white/10 border border-white/10 rounded-2xl transition-all hover:scale-105 active:scale-95 group"
          >
            <ArrowLeftIcon className="w-5 h-5 text-orange-400 group-hover:-translate-x-1 transition-transform" />
          </button>
          <div className="flex flex-col">
            <h1 className="text-2xl font-black italic tracking-tighter uppercase leading-none bg-gradient-to-r from-orange-400 via-rose-500 to-blue-600 bg-clip-text text-transparent">
              TINA.IO CMS HUB
            </h1>
            <div className="flex items-center gap-2 mt-1">
               <ZapIcon className="w-3 h-3 text-orange-500" />
               <span className="text-[10px] font-black uppercase tracking-[0.3em] text-orange-500/80">VISUAL CONTENT ENGINE</span>
            </div>
          </div>
        </div>

        <div className="flex items-center gap-4">
           <button className="px-6 py-2 bg-white/5 border border-white/10 rounded-xl text-[10px] font-black uppercase tracking-widest hover:bg-white/10 transition-all">
              DOCUMENTATION
           </button>
           <div className="px-4 py-2 bg-orange-500/10 border border-orange-500/30 rounded-full flex items-center gap-2">
              <SparklesIcon className="w-3 h-3 text-orange-400" />
              <span className="text-[10px] font-black uppercase tracking-wider text-orange-400">V4.0.0 Stable</span>
           </div>
        </div>
      </header>

      <main className="flex-grow overflow-y-auto p-8 lg:p-16 relative z-10">
        <div className="max-w-7xl mx-auto space-y-24">
          
          {/* Hero Section */}
          <section className="relative group">
             <div className="absolute inset-0 bg-gradient-to-r from-orange-600/20 to-blue-600/20 blur-[100px] opacity-50 group-hover:opacity-70 transition-opacity" />
             <div className="relative z-10 flex flex-col items-center text-center space-y-8 py-12">
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="inline-flex items-center gap-3 px-4 py-2 bg-white/5 border border-white/10 rounded-full"
                >
                   <GitCommitIcon className="w-4 h-4 text-orange-500" />
                   <span className="text-xs font-black uppercase tracking-widest text-slate-400">GIT-BACKED HEADLESS CMS</span>
                </motion.div>
                
                <h2 className="text-7xl lg:text-9xl font-black italic tracking-tighter leading-none uppercase">
                   EDIT YOUR SITE, <br />
                   <span className="text-orange-500 italic">VISUALLY.</span>
                </h2>
                
                <p className="text-slate-400 text-xl font-medium max-w-3xl leading-relaxed italic">
                   The ultimate CMS for modern React frameworks. Tina combines the power of Git with the ease of visual editing.
                </p>
                
                <div className="flex flex-wrap justify-center gap-6 pt-6">
                   <button className="px-12 py-5 bg-orange-600 text-white font-black uppercase tracking-widest text-xs rounded-2xl hover:bg-orange-50 shadow-2xl shadow-orange-600/20 hover:text-black transition-all transform hover:-translate-y-1">
                      GET STARTED FOR FREE
                   </button>
                   <button className="px-12 py-5 bg-white/5 border border-white/10 font-black uppercase tracking-widest text-xs rounded-2xl hover:bg-white/10 transition-all flex items-center gap-3">
                      LEARN MORE <ChevronRightIcon className="w-4 h-4" />
                   </button>
                </div>
             </div>
          </section>

          {/* Features Grid */}
          <section className="space-y-12">
             <div className="flex flex-col items-center text-center space-y-4">
                <h3 className="text-4xl font-black italic tracking-tighter uppercase">THE TINA STACK</h3>
                <div className="w-24 h-1 bg-gradient-to-r from-orange-500 to-rose-500 rounded-full" />
             </div>

             <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {tinaFeatures.map((feature) => (
                   <motion.div
                     key={feature.id}
                     onMouseEnter={() => setHoveredFeature(feature.id)}
                     onMouseLeave={() => setHoveredFeature(null)}
                     initial={{ opacity: 0, y: 30 }}
                     whileInView={{ opacity: 1, y: 0 }}
                     viewport={{ once: true }}
                     className="relative p-10 bg-white/5 border border-white/10 rounded-[3rem] overflow-hidden group hover:bg-white/[0.08] transition-all"
                   >
                      <div className={`absolute inset-0 bg-gradient-to-br ${feature.gradient} opacity-0 group-hover:opacity-[0.03] transition-opacity`} />
                      
                      <div className="relative z-10 space-y-6">
                         <div className={`w-16 h-16 bg-gradient-to-br ${feature.gradient} rounded-2xl flex items-center justify-center group-hover:scale-110 transition-transform shadow-xl`}>
                            <feature.icon className="w-8 h-8 text-black" />
                         </div>
                         
                         <h4 className="text-2xl font-black italic uppercase tracking-tighter group-hover:text-orange-400 transition-colors">
                            {feature.title}
                         </h4>
                         
                         <p className="text-slate-500 text-base font-bold leading-relaxed italic">
                            {feature.description}
                         </p>
                         
                         <div className="pt-4 flex items-center gap-2 text-[10px] font-black uppercase tracking-widest text-orange-500 group-hover:text-white transition-colors cursor-pointer">
                            EXPLORE {feature.title} <ChevronRightIcon className="w-3 h-3" />
                         </div>
                      </div>
                   </motion.div>
                ))}
             </div>
          </section>

          {/* Integration section */}
          <section className="relative p-16 bg-white/[0.03] border border-white/10 rounded-[4rem] overflow-hidden">
             <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-10" />
             <div className="relative z-10 flex flex-col lg:flex-row items-center gap-16">
                <div className="flex-grow space-y-8">
                   <h3 className="text-5xl font-black italic uppercase tracking-tighter leading-none">
                      DEVOPS MEETS <br />
                      <span className="text-blue-500 mt-2 block font-black">MARKETING.</span>
                   </h3>
                   <p className="text-slate-400 text-lg font-bold italic leading-relaxed">
                      Developers keep their favorite tools (Next.js, Hugo, Gatsby) and a Git-based workflow. Content editors get a world-class visual editing experience.
                   </p>
                   <ul className="space-y-4">
                      {['Real-time dynamic previews', 'Schema with TypeScript support', 'Markdown & MDX formatted content', 'Cloud-hosted database layer'].map((item, i) => (
                        <li key={i} className="flex items-center gap-4 text-sm font-black uppercase tracking-tight text-white/80">
                           <CheckCircleIcon className="w-5 h-5 text-emerald-500" />
                           {item}
                        </li>
                      ))}
                   </ul>
                </div>
                
                <div className="lg:w-[400px] space-y-4">
                   <div className="p-8 bg-black border border-white/10 rounded-[2rem] shadow-2xl relative">
                      <div className="absolute top-0 right-0 p-4">
                         <div className="w-3 h-3 bg-red-500 rounded-full animate-pulse" />
                      </div>
                      <div className="flex items-center gap-3 mb-6">
                         <CodeIcon className="w-5 h-5 text-blue-400" />
                         <span className="text-[10px] font-black uppercase tracking-widest text-blue-400">tina-schema.ts</span>
                      </div>
                      <div className="font-mono text-[11px] text-slate-400 space-y-2">
                         <div className="text-purple-400">defineConfig</div>
                         <div className="pl-4">schema: {'{'}</div>
                         <div className="pl-8">collections: [</div>
                         <div className="pl-12">name: 'post',</div>
                         <div className="pl-12">label: 'Blog Posts',</div>
                         <div className="pl-12">fields: [...]</div>
                         <div className="pl-8">]</div>
                         <div className="pl-4">{'}'}</div>
                      </div>
                   </div>
                </div>
             </div>
          </section>

          {/* CTA Footer */}
          <section className="py-20 border-t border-white/5 flex flex-col items-center text-center space-y-10">
             <div className="space-y-4">
                <h3 className="text-4xl lg:text-6xl font-black italic uppercase tracking-tighter">READY TO UPGRADE YOUR CMS?</h3>
                <p className="text-slate-500 text-lg font-bold uppercase tracking-widest italic">Join thousands of teams building with Tina.</p>
             </div>
             <button className="px-16 py-6 bg-gradient-to-r from-orange-600 to-rose-600 text-white font-black uppercase tracking-[0.3em] text-sm rounded-[2.5rem] hover:scale-105 transition-all shadow-[0_0_50px_rgba(249,115,22,0.3)]">
                DEPLOY TO TINA CLOUD
             </button>
          </section>

        </div>
      </main>

      {/* Footer Meta */}
      <footer className="px-10 py-4 bg-black border-t border-white/5 flex items-center justify-between mt-auto">
         <div className="flex items-center gap-10">
            <div className="flex items-center gap-3">
               <div className="w-2 h-2 rounded-full bg-orange-500 shadow-[0_0_10px_rgba(249,115,22,0.8)] animate-pulse" />
               <span className="text-[10px] font-black uppercase tracking-widest text-orange-500">Tina Cloud: Online</span>
            </div>
            <div className="hidden sm:flex items-center gap-3">
               <DatabaseIcon className="w-3 h-3 text-slate-600" />
               <span className="text-[10px] font-bold text-slate-600 uppercase tracking-widest italic">Indexing GitHub Repositories...</span>
            </div>
         </div>
         <div className="flex items-center gap-6">
            <span className="text-[10px] font-black uppercase tracking-[0.4em] text-white/5 italic">JAMSTACK BHARAT CLOUD INFRASTRUCTURE</span>
         </div>
      </footer>
    </div>
  );
};
