
import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  ArrowLeftIcon, VideoIcon, SparklesIcon, 
  LayersIcon, ActivityIcon, PlayIcon,
  ChevronRightIcon, PlusIcon, SendIcon,
  CheckCircleIcon, UploadIcon, SearchIcon
} from './icons';

interface VideoClip {
  id: string;
  thumbnail: string;
  duration: string;
  virality: number;
  status: 'ready' | 'processing' | 'failed';
}

const mockClips: VideoClip[] = [
  { id: '1', thumbnail: 'https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&q=80&w=400', duration: '0:58', virality: 92, status: 'ready' },
  { id: '2', thumbnail: 'https://images.unsplash.com/photo-1461749280684-dccba630e2f6?auto=format&fit=crop&q=80&w=400', duration: '0:45', virality: 88, status: 'ready' },
  { id: '3', thumbnail: 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&q=80&w=400', duration: '1:12', virality: 74, status: 'ready' },
];

export const MagicRollView: React.FC<{ onBack: () => void }> = ({ onBack }) => {
  const [url, setUrl] = useState('');
  const [isProcessing, setIsProcessing] = useState(false);
  const [progress, setProgress] = useState(0);

  const handleMagicRoll = () => {
    if (!url) return;
    setIsProcessing(true);
    let p = 0;
    const interval = setInterval(() => {
      p += 2;
      setProgress(p);
      if (p >= 100) {
        clearInterval(interval);
        setTimeout(() => setIsProcessing(false), 500);
      }
    }, 50);
  };

  return (
    <div className="min-h-screen bg-[#070708] text-white font-sans selection:bg-indigo-500/30">
      {/* Background Glows */}
      <div className="fixed top-[-10%] left-[-10%] w-[50%] h-[50%] bg-indigo-600/10 blur-[120px] rounded-full pointer-events-none"></div>
      <div className="fixed bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-purple-600/10 blur-[120px] rounded-full pointer-events-none"></div>

      {/* Modern Header */}
      <header className="sticky top-0 z-50 px-6 py-4 border-b border-white/5 backdrop-blur-xl bg-black/40">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-6">
            <button 
              onClick={onBack}
              className="p-2.5 hover:bg-white/5 rounded-xl transition-all border border-white/5 hover:border-white/20 group"
            >
              <ArrowLeftIcon className="w-5 h-5 text-white/50 group-hover:text-white transition-colors" />
            </button>
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-gradient-to-tr from-indigo-600 to-purple-500 rounded-xl flex items-center justify-center shadow-lg shadow-indigo-600/20">
                <SparklesIcon className="w-6 h-6 text-white" />
              </div>
              <div>
                <h1 className="text-lg font-black tracking-tighter leading-none uppercase italic">MAGICROLL.AI</h1>
                <p className="text-[10px] font-black text-indigo-400 uppercase tracking-[0.3em] mt-1 leading-none">Content Multiplier</p>
              </div>
            </div>
          </div>

          <div className="hidden md:flex items-center gap-4">
             <div className="px-4 py-2 bg-white/5 border border-white/10 rounded-xl flex items-center gap-2">
                <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></div>
                <span className="text-[10px] font-black uppercase text-white/40 tracking-widest">AI Engine Live</span>
             </div>
             <button className="px-6 py-2.5 bg-indigo-600 text-white rounded-xl text-[10px] font-black uppercase tracking-widest hover:bg-indigo-500 transition-all shadow-xl shadow-indigo-600/20">
                Upgrade Pro
             </button>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-6 py-12 lg:py-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-20">
          
          {/* Left: Input & Call to Action */}
          <div className="lg:col-span-12 space-y-12 text-center max-w-4xl mx-auto">
             <motion.div
               initial={{ opacity: 0, y: 30 }}
               animate={{ opacity: 1, y: 0 }}
               className="space-y-6"
             >
                <div className="inline-flex items-center gap-3 px-4 py-2 bg-white/5 border border-white/10 rounded-full">
                   <ActivityIcon className="w-4 h-4 text-indigo-400" />
                   <span className="text-[10px] uppercase font-black tracking-widest text-white/60">Viral Video Generator</span>
                </div>
                <h2 className="text-5xl lg:text-7xl font-black tracking-tighter leading-[0.9] uppercase italic">
                  TURN LONG <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 to-purple-400">VIDEOS</span> <br />
                  INTO VIRAL <span className="text-white/30">SHORTS.</span>
                </h2>
                <p className="text-lg text-white/40 font-medium leading-relaxed max-w-2xl mx-auto">
                  Our AI automatically finds the most engaging parts of your video, adds captions, tracks faces, and resizes for TikTok, Reels, & Shorts.
                </p>
             </motion.div>

             <div className="relative group max-w-2xl mx-auto">
                <div className="absolute -inset-1 bg-gradient-to-r from-indigo-600 to-purple-600 rounded-[2.5rem] blur opacity-25 group-hover:opacity-40 transition duration-1000"></div>
                <div className="relative bg-[#0a0a0c] border border-white/10 rounded-[2.5rem] p-3 flex flex-col md:flex-row items-center gap-3">
                   <div className="flex-grow flex items-center px-6 gap-4 w-full">
                      <VideoIcon className="w-5 h-5 text-indigo-400 shrink-0" />
                      <input 
                        value={url}
                        onChange={(e) => setUrl(e.target.value)}
                        placeholder="Paste YouTube or Google Drive link..."
                        className="w-full bg-transparent border-none outline-none text-sm font-bold text-white placeholder:text-white/20 py-4"
                      />
                   </div>
                   <button 
                     onClick={handleMagicRoll}
                     className="w-full md:w-auto px-10 py-5 bg-white text-black rounded-2xl font-black uppercase text-[12px] tracking-widest hover:scale-[1.02] transition-all shrink-0 shadow-2xl flex items-center justify-center gap-3"
                   >
                     {isProcessing ? 'Processing...' : 'Generate Shorts'}
                     <SparklesIcon className="w-4 h-4" />
                   </button>
                </div>

                {isProcessing && (
                  <div className="mt-8 space-y-4 px-10">
                     <div className="flex justify-between items-end mb-2">
                        <span className="text-[10px] font-black uppercase text-indigo-400">AI CLIP EXTRACTION</span>
                        <span className="text-xs font-black italic">{progress}%</span>
                     </div>
                     <div className="h-2 bg-white/5 rounded-full overflow-hidden border border-white/5">
                        <motion.div 
                          className="h-full bg-indigo-500 shadow-[0_0_15px_rgba(99,102,241,0.5)]"
                          initial={{ width: 0 }}
                          animate={{ width: `${progress}%` }}
                        />
                     </div>
                     <div className="flex justify-center gap-8 py-2">
                        <div className="flex items-center gap-2 opacity-50">
                           <div className="w-1 h-1 rounded-full bg-indigo-400 animate-pulse"></div>
                           <span className="text-[9px] font-black uppercase tracking-widest text-white/60">Face Tracking</span>
                        </div>
                        <div className="flex items-center gap-2 opacity-50">
                           <div className="w-1 h-1 rounded-full bg-indigo-400 animate-pulse delay-75"></div>
                           <span className="text-[9px] font-black uppercase tracking-widest text-white/60">Auto Captions</span>
                        </div>
                        <div className="flex items-center gap-2 opacity-50">
                           <div className="w-1 h-1 rounded-full bg-indigo-400 animate-pulse delay-150"></div>
                           <span className="text-[9px] font-black uppercase tracking-widest text-white/60">Trim Logic</span>
                        </div>
                     </div>
                  </div>
                )}
             </div>
          </div>

          {/* Results Grid */}
          <div className="lg:col-span-8 space-y-10">
             <div className="flex items-center justify-between px-2">
                <h3 className="text-xs font-black uppercase tracking-[0.3em] text-white/30">RECENT GENERATIONS</h3>
                <div className="flex gap-2">
                   <button className="px-4 py-2 bg-white/5 rounded-xl text-[10px] font-black uppercase tracking-widest text-white/60 border border-white/5">All clips</button>
                   <button className="px-4 py-2 hover:bg-white/5 rounded-xl text-[10px] font-black uppercase tracking-widest text-white/30 transition-colors">Drafts</button>
                </div>
             </div>

             <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {mockClips.map((clip) => (
                  <motion.div 
                    key={clip.id}
                    whileHover={{ y: -8 }}
                    className="group relative bg-white/5 border border-white/10 rounded-3xl overflow-hidden shadow-2xl"
                  >
                     <div className="aspect-[9/16] relative">
                        <img src={clip.thumbnail} className="w-full h-full object-cover opacity-60 group-hover:scale-105 transition-transform duration-700" alt="Short thumbnail" />
                        <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent"></div>
                        
                        {/* Status badge */}
                        <div className="absolute top-4 left-4 flex items-center gap-2 px-3 py-1.5 bg-black/60 backdrop-blur-md rounded-full border border-white/10">
                           <div className="w-1.5 h-1.5 rounded-full bg-emerald-500 shadow-[0_0_10px_#10b981]"></div>
                           <span className="text-[9px] font-black uppercase text-white/80">{clip.duration}</span>
                        </div>

                        {/* Play overlay */}
                        <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                           <div className="w-14 h-14 bg-white rounded-full flex items-center justify-center shadow-2xl scale-90 group-hover:scale-100 transition-all">
                              <PlayIcon className="w-6 h-6 text-black fill-current ml-1" />
                           </div>
                        </div>

                        <div className="absolute bottom-6 left-6 right-6">
                           <div className="flex items-end justify-between">
                              <div>
                                 <div className="text-[10px] font-black uppercase text-white/40 mb-1">Clip IQ Score</div>
                                 <div className="text-3xl font-black italic text-white tracking-tighter">{clip.virality}%</div>
                              </div>
                              <div className="flex flex-col items-end">
                                 <div className="text-[9px] font-black uppercase text-white/30 mb-2">Confidence</div>
                                 <div className="flex gap-0.5">
                                    {[1, 2, 3, 4, 5].map(i => (
                                      <div key={i} className={`w-1 h-3 rounded-full ${i <= 4 ? 'bg-indigo-500 shadow-[0_0_8px_#6366f1]' : 'bg-white/10'}`}></div>
                                    ))}
                                 </div>
                              </div>
                           </div>
                        </div>
                     </div>
                     <div className="p-6 flex gap-3">
                        <button className="flex-grow py-3 bg-white text-black rounded-xl font-black uppercase text-[10px] tracking-widest hover:scale-[1.02] transition-all">Edit Script</button>
                        <button className="p-3 bg-white/5 hover:bg-white/10 rounded-xl transition-colors border border-white/5">
                           <LayersIcon className="w-4 h-4 text-white" />
                        </button>
                     </div>
                  </motion.div>
                ))}
                <button className="border-2 border-dashed border-white/5 rounded-3xl flex flex-col items-center justify-center gap-4 hover:border-indigo-500/30 hover:bg-indigo-500/5 transition-all group">
                   <div className="w-14 h-14 bg-white/5 rounded-2xl flex items-center justify-center group-hover:scale-110 transition-transform">
                      <PlusIcon className="w-6 h-6 text-white/20 group-hover:text-indigo-400" />
                   </div>
                   <span className="text-[10px] font-black uppercase tracking-widest text-white/20">New Batch</span>
                </button>
             </div>
          </div>

          {/* Right Sidebar: AI Services */}
          <div className="lg:col-span-4 space-y-10">
             <div className="bg-[#0c0c0e] border border-white/5 rounded-[2.5rem] p-10 space-y-10">
                <div>
                   <h3 className="text-xs font-black uppercase tracking-[0.2em] text-white/30 mb-8">AI POWERED TOOLS</h3>
                   <div className="space-y-4">
                      {[
                        { title: 'Auto Framing', icon: SearchIcon, desc: 'Tracks subjects automatically', color: 'text-amber-400' },
                        { title: 'Sub Generative', icon: MessageSquareIcon, desc: 'Synced emojis & captions', color: 'text-indigo-400' },
                        { title: 'B-Roll Agent', icon: LayersIcon, desc: 'Auto-inserts stock footage', color: 'text-rose-400' },
                        { title: 'Noise Clean', icon: ActivityIcon, desc: 'Studio quality audio', color: 'text-emerald-400' },
                      ].map((tool, i) => (
                        <div key={i} className="group p-5 bg-white/[0.02] border border-white/[0.03] rounded-3xl hover:bg-white/5 transition-all">
                           <div className="flex items-center gap-5">
                              <div className={`p-4 bg-white/5 rounded-2xl ${tool.color}`}>
                                 <tool.icon className="w-5 h-5" />
                              </div>
                              <div>
                                 <h4 className="text-sm font-black uppercase italic tracking-tight">{tool.title}</h4>
                                 <p className="text-[10px] font-bold text-white/40 mt-1 uppercase tracking-widest">{tool.desc}</p>
                              </div>
                           </div>
                        </div>
                      ))}
                   </div>
                </div>

                <div className="pt-10 border-t border-white/5">
                   <div className="bg-gradient-to-br from-indigo-600/20 to-purple-600/20 p-8 rounded-3xl border border-white/10 relative overflow-hidden group">
                      <div className="absolute top-0 right-0 p-4 opacity-10">
                         <PlayIcon className="w-20 h-20 rotate-12 transition-transform group-hover:scale-110" />
                      </div>
                      <h4 className="text-lg font-black uppercase italic tracking-tighter mb-2">Weekly Creator Insights</h4>
                      <p className="text-[10px] font-bold text-white/40 leading-relaxed uppercase tracking-widest mb-6">Learn which templates are trending on TikTok and IG Reels this week.</p>
                      <button className="flex items-center gap-2 text-[10px] font-black uppercase tracking-[0.2em] text-white group-hover:gap-4 transition-all">
                         View Templates <ChevronRightIcon className="w-4 h-4 text-indigo-400" />
                      </button>
                   </div>
                </div>
             </div>

             <div className="bg-amber-100 rounded-[2.5rem] p-10 text-black">
                <div className="flex items-center gap-3 mb-6">
                   <div className="w-8 h-8 bg-black rounded-lg flex items-center justify-center">
                      <VideoIcon className="w-4 h-4 text-amber-100" />
                   </div>
                   <h3 className="text-[10px] font-black uppercase tracking-[0.3em]">PRO TIP</h3>
                </div>
                <p className="text-sm font-bold leading-relaxed opacity-70 italic">
                  "Videos with high-contrast, kinetic captions (larger words, changing colors) tend to have 40% higher retention on short-form platforms."
                </p>
             </div>
          </div>
        </div>
      </main>

      {/* Footer Branding */}
      <footer className="mt-32 pt-20 pb-12 border-t border-white/5 flex flex-col items-center gap-8">
         <div className="flex items-center gap-12 opacity-30 grayscale hover:grayscale-0 transition-all cursor-default">
            <div className="flex items-center gap-3">
               <span className="text-2xl">🎬</span>
               <span className="text-[10px] font-black uppercase tracking-[0.6em]">Creator Engine v0.8</span>
            </div>
            <div className="h-4 w-px bg-white/20"></div>
            <span className="text-[10px] font-black uppercase tracking-[0.6em]">Sync with 12 Social API's</span>
         </div>
      </footer>
    </div>
  );
};

const MessageSquareIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
  <svg {...props} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
  </svg>
);
