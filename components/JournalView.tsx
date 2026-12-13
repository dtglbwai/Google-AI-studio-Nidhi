
import React from 'react';
import type { DreamEntry } from '../types';

interface JournalViewProps {
  entries: DreamEntry[];
}

export const JournalView: React.FC<JournalViewProps> = ({ entries }) => {
  if (entries.length === 0) {
    return (
      <div className="py-24 text-center">
        <div className="text-6xl mb-6">🌌</div>
        <h2 className="text-3xl font-bold text-slate-300">Your journal is empty</h2>
        <p className="text-slate-500 mt-2">Record your first dream to start your journey.</p>
      </div>
    );
  }

  return (
    <div className="animate-in fade-in duration-500">
      <div className="flex items-center justify-between mb-12">
        <div>
          <h2 className="text-4xl font-bold tracking-tight">Dream Journal</h2>
          <p className="text-slate-400 mt-2">The collective map of your subconscious nights.</p>
        </div>
        <div className="px-4 py-2 bg-white/5 rounded-xl border border-white/10 text-sm font-medium">
          {entries.length} Total Dreams
        </div>
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
        {entries.map((entry) => (
          <div key={entry.id} className="group bg-white/5 rounded-3xl border border-white/5 overflow-hidden hover:border-violet-500/30 transition-all hover:shadow-2xl hover:shadow-violet-500/10">
            <div className="aspect-[4/3] overflow-hidden">
              <img src={entry.imageUrl} alt="Dream" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
            </div>
            <div className="p-6">
              <div className="flex justify-between items-start mb-3">
                <span className="px-2 py-1 bg-violet-500/20 text-violet-400 rounded text-[10px] font-bold uppercase tracking-wider">
                  {entry.interpretation.mood}
                </span>
                <span className="text-[10px] text-slate-500">
                  {new Date(entry.timestamp).toLocaleDateString()}
                </span>
              </div>
              <h3 className="font-bold text-lg text-white mb-2 line-clamp-1">{entry.interpretation.summary}</h3>
              <p className="text-sm text-slate-400 line-clamp-3 mb-4 italic">"{entry.description}"</p>
              <div className="flex flex-wrap gap-2">
                {entry.interpretation.symbols.slice(0, 2).map((s, i) => (
                  <span key={i} className="text-[10px] text-slate-500 border border-white/5 px-2 py-0.5 rounded-full">
                    #{s.symbol}
                  </span>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
