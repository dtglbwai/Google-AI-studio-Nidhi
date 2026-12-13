
import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  ArrowLeftIcon, SearchIcon, SparklesIcon, 
  MessageSquareIcon, GlobeIcon, ImageIcon, 
  ZapIcon, TerminalIcon, CpuIcon, 
  LayersIcon, 
  ShieldIcon, StarIcon, ActivityIcon,
  ExternalLinkIcon, RobotIcon
} from './icons';

interface ModelInfo {
  id: string;
  name: string;
  provider: string;
  description: string;
  color: string;
}

const models: ModelInfo[] = [
  { id: 'gpt4', name: 'GPT-4o', provider: 'OpenAI', description: 'Omni-capable model for text, audio, and vision.', color: 'emerald' },
  { id: 'claude3', name: 'Claude 3.5 Sonnet', provider: 'Anthropic', description: 'High reasoning, nuanced coding ability.', color: 'amber' },
  { id: 'gemini', name: 'Gemini 1.5 Pro', provider: 'Google', description: 'Massive context window & native multimodality.', color: 'blue' },
  { id: 'flux', name: 'FLUX.1', provider: 'Black Forest', description: 'State-of-the-art image generation.', color: 'indigo' },
];

export const HeliumAIView: React.FC<{ onBack: () => void }> = ({ onBack }) => {
  const [selectedModel, setSelectedModel] = useState<ModelInfo>(models[2]);
  const [query, setQuery] = useState('');
  const [chatHistory, setChatHistory] = useState<{role: 'user' | 'ai', text: string}[]>([]);

  const handleSend = () => {
    if (!query.trim()) return;
    const newHistory = [...chatHistory, { role: 'user' as const, text: query }];
    setChatHistory(newHistory);
    setQuery('');
    
    // Simulate AI response
    setTimeout(() => {
      setChatHistory(prev => [...prev, { 
        role: 'ai', 
        text: `As ${selectedModel.name}, I've analyzed your request. This is a simulated high-fidelity response using Helium's local compute pipeline.` 
      }]);
    }, 1000);
  };

  return (
    <div className="min-h-screen bg-[#020203] text-white pt-24 pb-12 px-6 relative overflow-hidden font-sans">
      {/* Cinematic Background */}
      <div className="fixed inset-0 pointer-events-none z-0">
          <div className="absolute top-[-10%] right-[-10%] w-[80%] h-[80%] bg-blue-600/10 blur-[180px] rounded-full animate-pulse"></div>
          <div className="absolute bottom-[-10%] left-[-10%] w-[60%] h-[60%] bg-indigo-600/5 blur-[150px] rounded-full animate-float"></div>
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(255,255,255,0.02)_1px,transparent_1px)] bg-[length:40px_40px]"></div>
      </div>

      <div className="max-w-7xl mx-auto relative z-10 h-full flex flex-col">
        {/* Header */}
        <header className="flex flex-col md:flex-row items-center justify-between mb-12 gap-8">
          <div className="flex items-center gap-6">
            <button 
              onClick={onBack}
              className="p-4 bg-white/5 rounded-2xl hover:bg-white/10 transition-all border border-white/10 group backdrop-blur-xl"
            >
              <ArrowLeftIcon className="w-6 h-6 group-hover:-translate-x-1 transition-transform" />
            </button>
            <div>
              <div className="flex items-center gap-4">
                 <h1 className="text-4xl font-black tracking-tighter uppercase text-white flex items-center gap-3">
                   HELIUM AI
                   <SparklesIcon className="w-8 h-8 text-blue-500 animate-pulse" />
                 </h1>
                 <div className="hidden sm:block px-3 py-1 bg-white/5 border border-white/10 rounded-full text-[10px] font-black uppercase tracking-widest text-slate-400">SIDEKICK V2</div>
              </div>
              <span className="text-[10px] font-bold text-slate-500 uppercase tracking-[0.5em] mt-2 block italic">Integrated Intelligence Layer for Enterprise</span>
            </div>
          </div>

          <div className="flex items-center gap-6">
             <div className="flex flex-col items-end">
                <div className="text-[10px] font-black tracking-widest text-emerald-400 uppercase flex items-center gap-2">
                   <ActivityIcon className="w-3 h-3 anim-pulse" />
                   System Optimal
                </div>
                <div className="text-[9px] font-bold text-slate-500 mt-1 uppercase">Latency: 14ms</div>
             </div>
             <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-blue-500 to-indigo-600 p-[2px]">
                <div className="w-full h-full bg-[#020203] rounded-[14px] flex items-center justify-center">
                   <RobotIcon className="w-6 h-6 text-white" />
                </div>
             </div>
          </div>
        </header>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 flex-grow">
          
          {/* Sidebar - Model Selection */}
          <div className="lg:col-span-3 space-y-6">
             <div className="bg-white/5 border border-white/10 rounded-[2.5rem] p-8 backdrop-blur-xl">
                <h3 className="text-[10px] font-black text-slate-500 uppercase tracking-[0.3em] mb-8">Model Matrix</h3>
                <div className="space-y-4">
                   {models.map(model => (
                     <button
                       key={model.id}
                       onClick={() => setSelectedModel(model)}
                       className={`w-full p-5 rounded-2xl border transition-all text-left flex items-center gap-4 group ${
                         selectedModel.id === model.id 
                         ? `bg-${model.color}-500/10 border-${model.color}-500/50` 
                         : 'bg-transparent border-white/5 hover:border-white/20'
                       }`}
                     >
                        <div className={`w-10 h-10 rounded-xl bg-white/5 flex items-center justify-center border border-white/5 group-hover:scale-110 transition-transform`}>
                           {model.id === 'flux' ? <ImageIcon className="w-5 h-5" /> : <CpuIcon className="w-5 h-5" /> }
                        </div>
                        <div>
                           <div className="text-xs font-black uppercase text-white mb-1">{model.name}</div>
                           <div className="text-[9px] font-bold text-slate-500 uppercase tracking-tight">{model.provider}</div>
                        </div>
                     </button>
                   ))}
                </div>
             </div>

             <div className="p-8 bg-gradient-to-br from-indigo-900/20 to-blue-900/20 border border-white/10 rounded-[2.5rem] backdrop-blur-xl">
                <div className="flex items-center gap-4 mb-4">
                   <ShieldIcon className="w-5 h-5 text-indigo-400" />
                   <h4 className="text-[10px] font-black text-white uppercase tracking-widest">Self-Hosted Proxy</h4>
                </div>
                <p className="text-[10px] text-slate-400 font-medium leading-relaxed italic">Helium routes all requests through a secure, encrypted relay. No data is stored on external servers.</p>
             </div>
          </div>

          {/* Main Console */}
          <div className="lg:col-span-9 flex flex-col">
             
             {/* Chat Monitor */}
             <div className="bg-white/5 border border-white/10 rounded-[3rem] p-10 flex-grow mb-8 backdrop-blur-xl relative overflow-hidden flex flex-col min-h-[500px]">
                <div className="absolute top-0 right-0 w-64 h-64 bg-blue-500/5 blur-3xl rounded-full"></div>
                
                <div className="flex-grow space-y-8 overflow-y-auto no-scrollbar max-h-[600px] pr-4">
                   {chatHistory.length === 0 ? (
                     <div className="h-full flex flex-col items-center justify-center text-center py-20">
                        <div className="w-20 h-20 bg-white/5 rounded-3xl flex items-center justify-center text-blue-500 border border-white/10 mb-8 animate-float">
                           <LayersIcon className="w-10 h-10" />
                        </div>
                        <h2 className="text-3xl font-black italic tracking-tight mb-4">How can I assist your workflow?</h2>
                        <div className="grid grid-cols-2 gap-4 max-w-md w-full">
                           {['Draft pitch desk', 'Summarize notes', 'Generate visual', 'Code feature'].map(hint => (
                             <button key={hint} className="p-4 bg-white/5 border border-white/5 rounded-2xl text-[10px] font-black uppercase tracking-widest text-slate-500 hover:text-white hover:border-blue-500/30 transition-all">
                                {hint}
                             </button>
                           ))}
                        </div>
                     </div>
                   ) : (
                     chatHistory.map((chat, i) => (
                       <motion.div 
                         initial={{ opacity: 0, y: 10 }}
                         animate={{ opacity: 1, y: 0 }}
                         key={i} 
                         className={`flex ${chat.role === 'user' ? 'justify-end' : 'justify-start'}`}
                       >
                          <div className={`max-w-[80%] p-6 rounded-[2rem] border ${
                            chat.role === 'user' 
                            ? 'bg-blue-600/10 border-blue-500/20 text-blue-50 rounded-tr-none text-right' 
                            : 'bg-white/5 border-white/10 text-slate-300 rounded-tl-none'
                          }`}>
                             <div className="text-[8px] font-black uppercase tracking-widest mb-2 opacity-40">
                                {chat.role === 'user' ? 'USER_PROMPT' : `${selectedModel.name.toUpperCase()}_OUT`}
                             </div>
                             <p className="text-sm font-medium leading-relaxed italic">{chat.text}</p>
                          </div>
                       </motion.div>
                     ))
                   )}
                </div>

                {/* Input Control Overlay */}
                <div className="mt-8 relative">
                   <div className="absolute inset-0 bg-blue-500/20 blur-2xl rounded-full opacity-50"></div>
                   <div className="relative bg-[#0c0e12]/80 border border-white/10 rounded-[2.5rem] p-3 flex items-center shadow-2xl focus-within:border-blue-500/50 transition-all group">
                      <div className="p-4 bg-white/5 rounded-2xl flex items-center justify-center text-slate-500 group-focus-within:text-blue-500 transition-colors">
                        <TerminalIcon className="w-6 h-6" />
                      </div>
                      <input 
                        type="text" 
                        placeholder={`Message ${selectedModel.name}...`} 
                        className="bg-transparent border-none focus:ring-0 text-lg font-bold w-full text-white placeholder:text-slate-700 px-6 italic"
                        value={query}
                        onChange={(e) => setQuery(e.target.value)}
                        onKeyDown={(e) => e.key === 'Enter' && handleSend()}
                      />
                      <button 
                        onClick={handleSend}
                        className="px-8 py-4 bg-blue-600 text-white rounded-[1.8rem] font-black uppercase text-[10px] tracking-widest hover:bg-blue-500 transition-all flex items-center gap-3 shadow-xl shadow-blue-900/20"
                      >
                         Execute
                         <ZapIcon className="w-4 h-4" />
                      </button>
                   </div>
                </div>
             </div>

             {/* Bottom Tools Grid */}
             <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                {[
                  { label: 'Web Browsing', icon: GlobeIcon, color: 'text-cyan-400' },
                  { label: 'Code Execution', icon: TerminalIcon, color: 'text-emerald-400' },
                  { label: 'File Analysis', icon: LayersIcon, color: 'text-amber-400' },
                  { label: 'Vault Access', icon: ShieldIcon, color: 'text-rose-400' }
                ].map((tool, i) => (
                  <button key={i} className="p-6 bg-white/5 border border-white/10 rounded-3xl group hover:border-white/20 transition-all flex flex-col items-center text-center">
                     <div className={`w-12 h-12 rounded-2xl bg-white/5 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform`}>
                        <tool.icon className={`w-6 h-6 ${tool.color}`} />
                     </div>
                     <span className="text-[9px] font-black text-slate-500 uppercase tracking-widest group-hover:text-white transition-colors">{tool.label}</span>
                  </button>
                ))}
             </div>
          </div>
        </div>

      </div>

      {/* Decorative Glitch Overlay */}
      <div className="fixed inset-0 pointer-events-none opacity-[0.03] z-50">
         <div className="w-full h-0.5 bg-white/20 absolute top-1/4 animate-scan"></div>
         <div className="w-full h-0.5 bg-white/10 absolute top-2/3 animate-scan" style={{ animationDelay: '2s' }}></div>
      </div>

      <style>{`
        .no-scrollbar::-webkit-scrollbar { display: none; }
        .no-scrollbar { -ms-overflow-style: none; scrollbar-width: none; }
        @keyframes scan {
          from { transform: translateY(-100vh); }
          to { transform: translateY(100vh); }
        }
        .animate-scan { animation: scan 4s linear infinite; }
        .animate-float {
          animation: float 6s ease-in-out infinite;
        }
        @keyframes float {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-20px); }
        }
      `}</style>
    </div>
  );
};
