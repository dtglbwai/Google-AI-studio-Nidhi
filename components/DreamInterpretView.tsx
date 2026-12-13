
import React, { useState } from 'react';
import { interpretDream, generateImage } from '../services/geminiService';
import type { DreamEntry } from '../types';
import { SparklesIcon, RefreshCwIcon, BrainCircuitIcon } from './icons';

interface DreamInterpretViewProps {
  onSave: (entry: DreamEntry) => void;
}

export const DreamInterpretView: React.FC<DreamInterpretViewProps> = ({ onSave }) => {
  const [description, setDescription] = useState('');
  const [loading, setLoading] = useState(false);
  const [loadingStage, setLoadingStage] = useState('');
  const [result, setResult] = useState<DreamEntry | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const handleInterpret = async () => {
    if (!description.trim()) return;
    
    setLoading(true);
    setErrorMsg(null);
    setLoadingStage('Consulting the Collective Unconscious...');
    
    try {
      const interpretation = await interpretDream(description);
      setLoadingStage('Visualizing your subconscious landscape...');
      
      const imagePrompt = `A high-detail cinematic surrealist masterpiece visualization of this dream: ${description}. The atmosphere is ${interpretation.mood}. 8k resolution.`;
      const base64Image = await generateImage(imagePrompt, '1K');
      
      const newEntry: DreamEntry = {
        id: Date.now().toString(),
        timestamp: Date.now(),
        description,
        interpretation,
        imageUrl: `data:image/png;base64,${base64Image}`
      };
      
      setResult(newEntry);
      onSave(newEntry);
    } catch (e) {
      console.error(e);
      setErrorMsg(e instanceof Error ? e.message : "The dream connection was lost. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  if (result) {
    return (
      <div className="max-w-6xl mx-auto p-8 animate-in fade-in slide-in-from-bottom-8 duration-700 min-h-screen">
        <button 
          onClick={() => setResult(null)}
          className="mb-8 text-secondary hover:text-primary font-bold flex items-center gap-2 transition-colors uppercase text-xs tracking-widest"
        >
          ← Record New Dream
        </button>

        <div className="grid lg:grid-cols-2 gap-12">
          {/* Visual Window */}
          <div className="space-y-6">
            <div className="relative group rounded-[3rem] overflow-hidden shadow-2xl border-4 border-white aspect-square bg-slate-100">
              <img src={result.imageUrl} alt="Dream Visualization" className="w-full h-full object-cover" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end p-10">
                <p className="text-white font-black uppercase text-xs tracking-[0.2em]">Subconscious Rendering</p>
              </div>
            </div>
            <div className="p-8 bg-white border border-border-primary rounded-[2.5rem] shadow-sm italic text-secondary leading-relaxed">
              <h4 className="text-[10px] font-black uppercase tracking-widest text-tertiary mb-3">Your Memory</h4>
              "{result.description}"
            </div>
          </div>

          {/* Analysis Section */}
          <div className="space-y-10">
            <div>
                <span className="px-3 py-1 bg-violet-100 text-violet-600 rounded-full text-[10px] font-black uppercase tracking-widest mb-4 inline-block">
                    Mood: {result.interpretation.mood}
                </span>
                <h2 className="text-5xl font-black text-primary tracking-tighter mb-4">{result.interpretation.summary}</h2>
            </div>

            <div className="space-y-4">
              <h3 className="text-xs font-black text-tertiary uppercase tracking-[0.3em]">Core Symbolism</h3>
              <div className="grid gap-4">
                {result.interpretation.symbols.map((s, i) => (
                    <div key={i} className="p-6 bg-white border border-border-primary rounded-3xl hover:border-violet-300 transition-all shadow-sm">
                        <h5 className="font-black text-primary mb-1 uppercase text-sm tracking-tight">{s.symbol}</h5>
                        <p className="text-sm text-secondary leading-relaxed">{s.meaning}</p>
                    </div>
                ))}
              </div>
            </div>

            <div className="p-8 bg-gradient-to-br from-violet-600 to-indigo-700 rounded-[3rem] text-white shadow-xl shadow-violet-200 relative overflow-hidden">
               <BrainCircuitIcon className="absolute -right-4 -bottom-4 w-32 h-32 opacity-10 rotate-12" />
               <h4 className="font-black uppercase tracking-widest text-xs mb-3 opacity-70">Jungian Oracle Insight</h4>
               <p className="text-lg font-medium leading-relaxed italic">"{result.interpretation.psychologicalInsight}"</p>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-3xl mx-auto py-24 px-6 text-center animate-in fade-in duration-1000 min-h-screen">
      <div className="inline-block p-2 px-5 rounded-full bg-accent-light border border-accent/20 text-[10px] font-black uppercase tracking-[0.4em] text-accent mb-10">
        Dream Oracle AI
      </div>
      <h2 className="text-6xl md:text-8xl font-black text-primary mb-8 tracking-tighter bharat-3d-text">Decode Your Soul.</h2>
      <p className="text-secondary text-xl mb-16 max-w-xl mx-auto font-medium">
        Speak your dream into existence. Our AI interprets deep symbolism and paints a cinematic window into your subconscious.
      </p>

      {errorMsg && (
        <div className="mb-8 p-4 rounded-2xl bg-rose-50 border border-rose-200 text-rose-700 text-sm font-medium text-left">
          {errorMsg}
        </div>
      )}

      <div className="relative group">
        <textarea
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          placeholder="I was standing on a floating island made of gold, watching the clouds rain clockwork gears..."
          className="w-full h-56 bg-white border-2 border-border-primary rounded-[3rem] p-10 text-xl text-primary placeholder-slate-300 focus:outline-none focus:ring-4 focus:ring-violet-500/10 focus:border-violet-500/50 transition-all resize-none shadow-2xl"
        />
        
        <button
          onClick={handleInterpret}
          disabled={loading || !description.trim()}
          className={`absolute bottom-8 right-8 px-10 py-5 rounded-[2rem] font-black uppercase tracking-widest text-sm transition-all flex items-center gap-3 ${
            loading || !description.trim() 
              ? 'bg-slate-100 text-slate-400 cursor-not-allowed' 
              : 'bg-gradient-to-r from-violet-600 to-indigo-600 text-white shadow-2xl shadow-violet-500/30 hover:scale-105 active:scale-95'
          }`}
        >
          {loading ? (
            <span className="flex items-center gap-3">
              <RefreshCwIcon className="w-5 h-5 animate-spin" />
              {loadingStage}
            </span>
          ) : (
            <>Visualize Dream <SparklesIcon className="w-5 h-5" /></>
          )}
        </button>
      </div>

      <div className="mt-20 flex flex-wrap justify-center gap-10 text-[10px] font-black uppercase tracking-widest text-tertiary">
         <span className="flex items-center gap-2"><SparklesIcon className="w-4 h-4 text-accent" /> Symbolism Analysis</span>
         <span className="flex items-center gap-2"><SparklesIcon className="w-4 h-4 text-accent" /> Subconscious Art</span>
         <span className="flex items-center gap-2"><SparklesIcon className="w-4 h-4 text-accent" /> Jungian Insights</span>
      </div>
    </div>
  );
};
