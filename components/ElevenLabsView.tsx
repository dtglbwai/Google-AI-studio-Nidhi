
import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  ArrowLeftIcon, MicIcon, Volume2Icon, 
  SparklesIcon, PlayIcon, DownloadIcon,
  ActivityIcon, ZapIcon, LayersIcon,
  PlusIcon, Trash2Icon, SettingsIcon,
  SearchIcon
} from './icons';

interface Voice {
  id: string;
  name: string;
  labels: string[];
  preview: string;
}

const mockVoices: Voice[] = [
  { id: '1', name: 'Adam', labels: ['News', 'Deep', 'Male'], preview: 'https://elevenlabs.io/static/audio/adam.mp3' },
  { id: '2', name: 'Antoni', labels: ['Calm', 'Narration', 'Male'], preview: 'https://elevenlabs.io/static/audio/antoni.mp3' },
  { id: '3', name: 'Bella', labels: ['Soft', 'Whisper', 'Female'], preview: 'https://elevenlabs.io/static/audio/bella.mp3' },
  { id: '4', name: 'Rachel', labels: ['Professional', 'American', 'Female'], preview: 'https://elevenlabs.io/static/audio/rachel.mp3' },
];

export const ElevenLabsView: React.FC<{ onBack: () => void }> = ({ onBack }) => {
  const [text, setText] = useState('');
  const [selectedVoice, setSelectedVoice] = useState<Voice>(mockVoices[0]);
  const [isGenerating, setIsGenerating] = useState(false);

  const handleGenerate = () => {
    if (!text.trim()) return;
    setIsGenerating(true);
    setTimeout(() => setIsGenerating(false), 2000);
  };

  return (
    <div className="min-h-screen bg-[#050505] text-white pt-24 pb-12 px-6 relative overflow-hidden font-sans">
      {/* Background Visualizer Effect */}
      <div className="fixed inset-0 pointer-events-none -z-10 bg-[radial-gradient(circle_at_50%_50%,rgba(255,255,255,0.02)_1px,transparent_1px)] bg-[length:40px_40px]">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-[600px] bg-emerald-500/5 blur-[200px] rounded-full opacity-50"></div>
      </div>

      <div className="max-w-7xl mx-auto relative z-10 h-full flex flex-col">
        {/* Header */}
        <header className="flex flex-col md:flex-row items-center justify-between mb-16 gap-8">
          <div className="flex items-center gap-6">
            <button 
              onClick={onBack}
              className="p-4 bg-white/5 rounded-2xl hover:bg-white/10 transition-all border border-white/10 group backdrop-blur-xl"
            >
              <ArrowLeftIcon className="w-6 h-6 group-hover:-translate-x-1 transition-transform" />
            </button>
            <div>
              <div className="flex items-center gap-4">
                 <h1 className="text-4xl font-black italic tracking-tighter uppercase text-white flex items-center gap-3">
                   ELEVENLABS
                   <MicIcon className="w-8 h-8 text-emerald-500" />
                 </h1>
                 <div className="px-3 py-1 bg-emerald-500/20 rounded-full border border-emerald-500/30 text-[10px] font-black uppercase text-emerald-500 tracking-widest">Research Lab</div>
              </div>
              <span className="text-[11px] font-medium text-slate-500 uppercase tracking-[0.4em] mt-1 block">Prime AI Speech Synthesis & Voice Cloning</span>
            </div>
          </div>

          <div className="flex items-center gap-4">
             <div className="flex flex-col items-end">
                <div className="text-[9px] font-black text-emerald-400 uppercase tracking-widest">2.5k Characters Remaining</div>
                <div className="w-32 h-1 bg-white/10 rounded-full mt-2 overflow-hidden">
                   <div className="w-2/3 h-full bg-emerald-500"></div>
                </div>
             </div>
          </div>
        </header>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 flex-grow">
          
          {/* Main Area - Text Editor */}
          <div className="lg:col-span-8 flex flex-col">
             <div className="bg-[#0c0c0c] border border-white/10 rounded-[3rem] p-10 flex-grow relative overflow-hidden backdrop-blur-xl flex flex-col min-h-[400px]">
                <div className="absolute top-0 right-0 p-8">
                   <SettingsIcon className="w-5 h-5 text-slate-600 hover:text-white cursor-pointer" />
                </div>
                
                <div className="flex-grow flex flex-col">
                   <textarea
                     className="w-full h-full bg-transparent border-none focus:ring-0 text-2xl font-bold text-white placeholder:text-slate-800 italic resize-none no-scrollbar"
                     placeholder="Enter your text here to generate high-fidelity speech..."
                     value={text}
                     onChange={(e) => setText(e.target.value)}
                   />
                </div>
                
                <div className="mt-8 flex items-center justify-between border-t border-white/5 pt-8">
                   <div className="flex gap-4">
                      <button className="p-4 bg-white/5 rounded-2xl border border-white/5 hover:bg-white/10 transition-all text-slate-500 hover:text-white group">
                         <Volume2Icon className="w-6 h-6" />
                      </button>
                      <button className="p-4 bg-white/5 rounded-2xl border border-white/5 hover:bg-white/10 transition-all text-slate-500 hover:text-white">
                         <ZapIcon className="w-6 h-6" />
                      </button>
                   </div>
                   
                   <button 
                     onClick={handleGenerate}
                     disabled={isGenerating}
                     className={`px-12 py-5 bg-emerald-600 text-white rounded-3xl font-black uppercase text-xs tracking-[0.2em] hover:bg-emerald-500 transition-all flex items-center gap-4 shadow-2xl shadow-emerald-900/30 overflow-hidden relative ${isGenerating ? 'animate-pulse' : ''}`}
                   >
                      {isGenerating ? (
                        <>Generating...<ActivityIcon className="w-5 h-5 animate-pulse" /></>
                      ) : (
                        <>Generate Speech <PlayIcon className="w-5 h-5" /></>
                      )}
                      
                      {isGenerating && (
                        <div className="absolute inset-0 bg-emerald-400/20 translate-x-[-100%] animate-[shimmer_2s_infinite]"></div>
                      )}
                   </button>
                </div>
             </div>
             
             {/* Audio Output / Visualizer */}
             <div className="mt-8 p-10 bg-white/5 border border-white/5 rounded-[3rem] backdrop-blur-xl flex items-center gap-8 group">
                <button className="w-20 h-20 bg-emerald-600 rounded-[2rem] flex items-center justify-center text-white shadow-xl hover:scale-105 active:scale-95 transition-all flex-shrink-0">
                   <PlayIcon className="w-10 h-10 fill-current" />
                </button>
                <div className="flex-grow">
                   <div className="text-[10px] font-black text-slate-500 uppercase tracking-widest mb-4">Master Output Channel</div>
                   <div className="flex items-end gap-1 h-12">
                      {[1,2,3,4,3,2,1,2,3,4,5,6,5,4,3,4,5,6,7,8,7,6,5,4].map((h, i) => (
                        <div key={i} className="flex-grow bg-emerald-500/20 group-hover:bg-emerald-500/60 transition-all rounded-full" style={{ height: `${h * 10}%` }}></div>
                      ))}
                   </div>
                </div>
                <button className="p-6 bg-white/5 rounded-3xl border border-white/10 hover:text-emerald-500 transition-all">
                   <DownloadIcon className="w-6 h-6" />
                </button>
             </div>
          </div>

          {/* Sidebar - Voice Selection */}
          <div className="lg:col-span-4 space-y-8">
             <div className="bg-white/5 border border-white/10 rounded-[3rem] p-10 backdrop-blur-xl h-full flex flex-col">
                <div className="flex items-center justify-between mb-8">
                   <h3 className="text-[10px] font-black text-slate-500 uppercase tracking-[0.3em]">Voice Matrix</h3>
                   <PlusIcon className="w-5 h-5 text-slate-600 hover:text-white cursor-pointer" />
                </div>
                
                <div className="space-y-4 flex-grow">
                   {mockVoices.map(voice => (
                     <div 
                       key={voice.id}
                       onClick={() => setSelectedVoice(voice)}
                       className={`p-6 rounded-[2rem] border cursor-pointer transition-all flex items-center justify-between group ${
                         selectedVoice.id === voice.id 
                         ? 'bg-emerald-500/10 border-emerald-500/50' 
                         : 'bg-white/5 border-white/5 hover:border-white/20'
                       }`}
                     >
                        <div className="flex items-center gap-4">
                           <div className="w-12 h-12 rounded-2xl bg-white/5 flex items-center justify-center text-slate-500 group-hover:text-emerald-500 transition-colors">
                              <Volume2Icon className="w-6 h-6" />
                           </div>
                           <div>
                              <div className="text-sm font-black text-white italic">{voice.name}</div>
                              <div className="flex gap-2 mt-1">
                                 {voice.labels.map(l => (
                                   <span key={l} className="text-[8px] font-bold text-slate-600 uppercase tracking-tighter">{l}</span>
                                 ))}
                              </div>
                           </div>
                        </div>
                        <PlayIcon className={`w-4 h-4 ${selectedVoice.id === voice.id ? 'text-emerald-500' : 'text-slate-800 group-hover:text-slate-600'}`} />
                     </div>
                   ))}
                </div>

                <div className="mt-12 p-8 bg-gradient-to-br from-indigo-900/40 to-blue-900/40 border border-white/10 rounded-[3rem] relative overflow-hidden">
                   <div className="absolute top-0 right-0 w-32 h-32 bg-white/5 rotate-45 translate-x-12 -translate-y-12"></div>
                   <h4 className="text-xl font-black text-white italic mb-2">Voice Clone</h4>
                   <p className="text-[10px] text-slate-400 font-medium tracking-tight mb-8">Create a perfect synthetic clone of any voice from just 60 seconds of sample audio.</p>
                   <button className="w-full py-4 bg-white text-black rounded-2xl font-black uppercase text-[10px] tracking-widest hover:scale-105 active:scale-95 transition-all">Start Cloning</button>
                </div>
             </div>
          </div>
        </div>

        {/* Global Soundscape Footer */}
        <footer className="mt-24 pt-12 border-t border-white/5 flex flex-col md:flex-row items-center justify-between gap-8 opacity-40 grayscale group hover:grayscale-0 transition-all duration-700">
           <div className="flex items-center gap-4">
              <Volume2Icon className="w-6 h-6 text-emerald-500" />
              <span className="text-[10px] font-black uppercase tracking-[0.5em]">Global Audio Neural Feed active</span>
           </div>
           <div className="flex gap-12">
              {['Pricing', 'Voice Library', 'Safety'].map(link => (
                <a key={link} href="#" className="text-[10px] font-black uppercase tracking-widest hover:text-emerald-500 transition-colors">{link}</a>
              ))}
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
      `}</style>
    </div>
  );
};
