
import React, { useState } from 'react';
import { getSymbolMeaning } from '../services/geminiService';

export const DictionaryView: React.FC = () => {
  const [query, setQuery] = useState('');
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<string | null>(null);

  const runLookup = async (term: string) => {
    if (!term.trim()) return;
    setQuery(term);
    setLoading(true);
    try {
      const meaning = await getSymbolMeaning(term);
      setResult(meaning);
    } catch {
      setResult("The library of dreams is dusty today. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const handleSearch = async (e: React.FormEvent) => {
    e.preventDefault();
    await runLookup(query);
  };

  return (
    <div className="max-w-2xl mx-auto py-12 animate-in fade-in duration-500">
      <div className="text-center mb-12">
        <h2 className="text-4xl font-bold mb-4">Symbol Library</h2>
        <p className="text-slate-400">Decode the recurring messages from your mind.</p>
      </div>

      <form onSubmit={handleSearch} className="flex gap-4 mb-12">
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search a symbol (e.g., Water, Flying, Spiders)..."
          className="flex-grow bg-white/5 border border-white/10 rounded-2xl px-6 py-4 text-white focus:outline-none focus:ring-2 focus:ring-violet-500 transition-all shadow-inner"
        />
        <button
          type="submit"
          disabled={loading}
          className="bg-white text-black font-bold px-8 py-4 rounded-2xl hover:bg-slate-200 transition-all disabled:opacity-50"
        >
          {loading ? '...' : 'Seek'}
        </button>
      </form>

      {result && (
        <div className="p-8 bg-white/5 rounded-3xl border border-white/10 animate-in zoom-in-95 duration-300">
          <h3 className="text-2xl font-bold mb-4 flex items-center gap-3">
            <span className="text-fuchsia-500">📖</span> {query}
          </h3>
          <p className="text-slate-300 leading-relaxed text-lg italic">
            {result}
          </p>
        </div>
      )}

      {!result && !loading && (
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
          {['Water', 'Teeth falling out', 'Flying', 'Being chased', 'Public nakedness', 'Falling'].map((s) => (
            <button
              key={s}
              onClick={() => runLookup(s)}
              className="p-4 bg-white/5 border border-white/5 rounded-xl text-sm text-slate-400 hover:bg-white/10 hover:text-white transition-all text-left"
            >
              Explore {s} →
            </button>
          ))}
        </div>
      )}
    </div>
  );
};
