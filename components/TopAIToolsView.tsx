import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  ArrowLeftIcon, SearchIcon, SparklesIcon,
  ImageIcon, VideoIcon, CompassIcon, GlobeIcon,
  ChatIcon, RobotIcon, CodeIcon, PaletteIcon,
  BrainCircuitIcon, ExternalLinkIcon, StarIcon,
  HeartIcon, PlusIcon, XIcon, CheckCircleIcon
} from './icons';

interface AITool {
  id: string;
  name: string;
  category: string;
  description: string;
  pricing: 'Free' | 'Paid' | 'Freemium';
  rating: number;
  votes: string;
  tags: string[];
  url: string;
}

const defaultTools: AITool[] = [
  { id: '1', name: 'ChatGPT', category: 'Chatbot', description: 'Conversational AI for text generation, synthesis, and coding assistance.', pricing: 'Freemium', rating: 4.9, votes: '2.5M', tags: ['Assistant', 'Text'], url: 'https://chat.openai.com' },
  { id: '2', name: 'Midjourney', category: 'Image Generation', description: 'High-fidelity visual synthesis studio.', pricing: 'Paid', rating: 4.8, votes: '1.2M', tags: ['Art', 'Design'], url: 'https://midjourney.com' },
  { id: '3', name: 'Claude', category: 'Chatbot', description: 'Long-context reasoning and coding AI assistant.', pricing: 'Freemium', rating: 4.8, votes: '800K', tags: ['Assistant', 'Context'], url: 'https://claude.ai' },
  { id: '4', name: 'Runway', category: 'Video Generation', description: 'Text-to-video and visual effects generation platform.', pricing: 'Paid', rating: 4.7, votes: '450K', tags: ['Video', 'VFX'], url: 'https://runwayml.com' },
  { id: '5', name: 'GitHub Copilot', category: 'Coding', description: 'Real-time IDE code completion and refactoring assistant.', pricing: 'Paid', rating: 4.9, votes: '1.5M', tags: ['Code', 'IDE'], url: 'https://github.com/features/copilot' },
  { id: '6', name: 'Canva Magic', category: 'Design', description: 'AI layout, copy, and graphic design suite.', pricing: 'Freemium', rating: 4.6, votes: '3M', tags: ['Design', 'Marketing'], url: 'https://canva.com' },
  { id: '7', name: 'ElevenLabs', category: 'Audio', description: 'Neural text-to-speech and dubbing studio.', pricing: 'Freemium', rating: 4.8, votes: '600K', tags: ['Voice', 'Audio'], url: 'https://elevenlabs.io' },
];

const categories = ['All', 'Favorites', 'Chatbot', 'Image Generation', 'Video Generation', 'Coding', 'Design', 'Audio'];
const TOOLS_KEY = 'topaitools_custom_v1';
const FAVS_KEY = 'topaitools_favs_v1';

const getCategoryIcon = (cat: string) => {
  switch (cat) {
    case 'Image Generation': return ImageIcon;
    case 'Video Generation': return VideoIcon;
    case 'Coding': return CodeIcon;
    case 'Design': return PaletteIcon;
    case 'Audio': return BrainCircuitIcon;
    case 'Chatbot': return ChatIcon;
    default: return RobotIcon;
  }
};

export const TopAIToolsView: React.FC<{ onBack: () => void }> = ({ onBack }) => {
  const [activeCategory, setActiveCategory] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [tools, setTools] = useState<AITool[]>(() => {
    try {
      const saved = localStorage.getItem(TOOLS_KEY);
      if (saved) return JSON.parse(saved);
    } catch {
      // ignore
    }
    return defaultTools;
  });
  const [favorites, setFavorites] = useState<string[]>(() => {
    try {
      const saved = localStorage.getItem(FAVS_KEY);
      if (saved) return JSON.parse(saved);
    } catch {
      // ignore
    }
    return [];
  });

  const [submitOpen, setSubmitOpen] = useState(false);
  const [newName, setNewName] = useState('');
  const [newCategory, setNewCategory] = useState('Chatbot');
  const [newUrl, setNewUrl] = useState('');
  const [newDesc, setNewDesc] = useState('');
  const [newPricing, setNewPricing] = useState<'Free' | 'Paid' | 'Freemium'>('Freemium');

  const [newsletterEmail, setNewsletterEmail] = useState('');
  const [newsletterNotice, setNewsletterNotice] = useState<string | null>(null);

  useEffect(() => {
    try {
      localStorage.setItem(TOOLS_KEY, JSON.stringify(tools));
    } catch {
      // ignore
    }
  }, [tools]);

  useEffect(() => {
    try {
      localStorage.setItem(FAVS_KEY, JSON.stringify(favorites));
    } catch {
      // ignore
    }
  }, [favorites]);

  const filteredTools = tools.filter((tool) => {
    const matchesCategory =
      activeCategory === 'All' ||
      (activeCategory === 'Favorites' ? favorites.includes(tool.id) : tool.category === activeCategory);
    const matchesSearch =
      tool.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      tool.description.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const toggleFavorite = (id: string) => {
    setFavorites((prev) => (prev.includes(id) ? prev.filter((f) => f !== id) : [...prev, id]));
  };

  const handleSubmitTool = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newName.trim() || !newUrl.trim()) return;
    const item: AITool = {
      id: `custom-${Date.now()}`,
      name: newName.trim(),
      category: newCategory,
      description: newDesc.trim() || 'Community submitted AI tool.',
      pricing: newPricing,
      rating: 5.0,
      votes: 'New',
      tags: [newCategory.split(' ')[0], newPricing],
      url: /^https?:\/\//i.test(newUrl.trim()) ? newUrl.trim() : `https://${newUrl.trim()}`,
    };
    setTools((prev) => [item, ...prev]);
    setNewName('');
    setNewUrl('');
    setNewDesc('');
    setSubmitOpen(false);
  };

  const handleJoinPulse = (e: React.FormEvent) => {
    e.preventDefault();
    if (!/\S+@\S+\.\S+/.test(newsletterEmail.trim())) {
      setNewsletterNotice('Please enter a valid email address.');
      return;
    }
    try {
      const subs = JSON.parse(localStorage.getItem('topaitools_pulse_subs_v1') || '[]');
      subs.push({ email: newsletterEmail.trim(), date: new Date().toISOString() });
      localStorage.setItem('topaitools_pulse_subs_v1', JSON.stringify(subs));
    } catch {
      // ignore
    }
    setNewsletterNotice(`Subscribed ${newsletterEmail.trim()} to AI Pulse updates.`);
    setNewsletterEmail('');
  };

  return (
    <div className="min-h-screen bg-[#030712] text-white pt-10 pb-12 px-6 relative overflow-hidden font-sans">
      <div className="max-w-7xl mx-auto relative z-10 space-y-12">
        <header className="flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-5">
            <button onClick={onBack} className="p-3.5 bg-white/5 rounded-2xl hover:bg-white/10 border border-white/10">
              <ArrowLeftIcon className="w-6 h-6" />
            </button>
            <div>
              <div className="flex items-center gap-3">
                <h1 className="text-3xl font-black italic tracking-tighter uppercase text-white">TOPAI.TOOLS</h1>
                <div className="px-3 py-1 bg-blue-500/20 rounded-full border border-blue-500/30 text-[10px] font-black uppercase text-blue-400">
                  {tools.length} Tools
                </div>
              </div>
              <span className="text-[11px] font-medium text-slate-400 uppercase tracking-[0.3em] mt-1 block">
                Curated AI Discovery Directory
              </span>
            </div>
          </div>

          <button
            onClick={() => setSubmitOpen(true)}
            className="px-6 py-3 bg-blue-600 hover:bg-blue-500 rounded-xl text-xs font-black uppercase tracking-widest text-white transition-colors flex items-center gap-2"
          >
            <PlusIcon className="w-4 h-4" /> Submit Tool
          </button>
        </header>

        <div className="max-w-3xl mx-auto text-center space-y-6">
          <h2 className="text-4xl md:text-5xl font-black uppercase italic tracking-tight leading-tight">
            Find the Best AI <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-indigo-500">Tools for Any Task</span>
          </h2>
          <div className="bg-[#0c111d] border border-white/10 rounded-3xl p-3 flex items-center shadow-2xl">
            <SearchIcon className="w-5 h-5 text-slate-500 ml-3" />
            <input
              type="text"
              placeholder="Search AI tools by name or purpose..."
              className="bg-transparent border-none focus:outline-none text-base font-bold w-full text-white placeholder:text-slate-600 px-4"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>
        </div>

        <div className="flex gap-3 overflow-x-auto pb-2">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-6 py-2.5 rounded-2xl text-[10px] font-black uppercase tracking-widest whitespace-nowrap transition-all border ${
                activeCategory === cat
                  ? 'bg-blue-600 border-blue-500 text-white'
                  : 'bg-white/5 border-white/10 text-slate-400 hover:text-white'
              }`}
            >
              {cat} {cat === 'Favorites' ? `(${favorites.length})` : ''}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <AnimatePresence mode="popLayout">
            {filteredTools.map((tool) => {
              const Icon = getCategoryIcon(tool.category);
              return (
                <motion.div
                  layout
                  key={tool.id}
                  initial={{ opacity: 0, scale: 0.96 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.96 }}
                  className="p-7 bg-[#0c111d] border border-white/10 rounded-3xl hover:border-blue-500/40 transition-all flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-start justify-between mb-6">
                      <div className="w-14 h-14 rounded-2xl bg-white/5 flex items-center justify-center border border-white/10">
                        <Icon className="w-7 h-7 text-blue-400" />
                      </div>
                      <button
                        onClick={() => toggleFavorite(tool.id)}
                        className={`p-2.5 rounded-xl transition-all ${favorites.includes(tool.id) ? 'bg-rose-500/20 text-rose-400' : 'bg-white/5 text-slate-500 hover:text-white'}`}
                      >
                        <HeartIcon className={`w-5 h-5 ${favorites.includes(tool.id) ? 'fill-current' : ''}`} />
                      </button>
                    </div>
                    <div className="flex items-center gap-3 mb-2">
                      <h3 className="text-xl font-black uppercase italic text-white">{tool.name}</h3>
                      <span className="px-2 py-0.5 bg-emerald-500/10 border border-emerald-500/20 rounded-md text-[9px] font-black uppercase text-emerald-400">
                        {tool.pricing}
                      </span>
                    </div>
                    <p className="text-xs text-slate-400 leading-relaxed mb-4">{tool.description}</p>
                    <div className="flex flex-wrap gap-2">
                      {tool.tags.map((tag) => (
                        <span key={tag} className="text-[10px] font-black uppercase text-slate-500">#{tag}</span>
                      ))}
                    </div>
                  </div>

                  <div className="mt-6 pt-5 border-t border-white/10 flex items-center justify-between">
                    <div className="flex items-center gap-1.5">
                      <StarIcon className="w-4 h-4 text-amber-500 fill-current" />
                      <span className="text-sm font-black text-white">{tool.rating}</span>
                      <span className="text-[10px] font-bold text-slate-500 uppercase ml-1">{tool.votes}</span>
                    </div>
                    <a
                      href={tool.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="px-4 py-2 bg-blue-600/20 text-blue-300 rounded-xl hover:bg-blue-600 hover:text-white transition-all text-xs font-bold flex items-center gap-1.5"
                    >
                      Open <ExternalLinkIcon className="w-3.5 h-3.5" />
                    </a>
                  </div>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </div>

        <div className="p-10 bg-gradient-to-br from-blue-600/15 to-indigo-600/15 rounded-3xl border border-white/10 text-center max-w-2xl mx-auto space-y-5">
          <CompassIcon className="w-10 h-10 text-blue-400 mx-auto" />
          <h3 className="text-2xl font-black uppercase italic">AI Pulse Weekly Digest</h3>
          <form onSubmit={handleJoinPulse} className="flex flex-col sm:flex-row gap-3">
            <input
              type="email"
              value={newsletterEmail}
              onChange={(e) => setNewsletterEmail(e.target.value)}
              placeholder="Enter your professional email..."
              className="flex-grow bg-[#0c111d] border border-white/15 rounded-xl px-4 py-3 text-sm text-white"
            />
            <button type="submit" className="px-7 py-3 bg-white text-black rounded-xl font-black uppercase text-xs hover:bg-blue-100">
              Subscribe
            </button>
          </form>
          {newsletterNotice && (
            <div className="text-xs font-semibold text-emerald-300 flex items-center justify-center gap-2">
              <CheckCircleIcon className="w-4 h-4" />
              {newsletterNotice}
            </div>
          )}
        </div>

        <footer className="pt-8 border-t border-white/10 flex items-center justify-between opacity-60 text-[10px] font-black uppercase tracking-widest">
          <div className="flex items-center gap-3">
            <GlobeIcon className="w-5 h-5 text-blue-400" />
            <span>TopAI Directory • Favorites & Custom Tools Persisted Locally</span>
          </div>
          <SparklesIcon className="w-4 h-4 text-blue-400" />
        </footer>
      </div>

      {submitOpen && (
        <div className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex items-center justify-center p-4" onClick={() => setSubmitOpen(false)}>
          <form onSubmit={handleSubmitTool} onClick={(e) => e.stopPropagation()} className="bg-[#0c111d] border border-white/15 rounded-3xl p-6 max-w-md w-full space-y-4">
            <div className="flex justify-between items-center">
              <h3 className="text-lg font-black uppercase">Submit AI Tool to Directory</h3>
              <button type="button" onClick={() => setSubmitOpen(false)}><XIcon className="w-5 h-5 text-white/50" /></button>
            </div>
            <input value={newName} onChange={(e) => setNewName(e.target.value)} placeholder="Tool Name" required className="w-full bg-black border border-white/15 rounded-xl px-4 py-2.5 text-sm text-white" />
            <input value={newUrl} onChange={(e) => setNewUrl(e.target.value)} placeholder="https://tool-website.com" required className="w-full bg-black border border-white/15 rounded-xl px-4 py-2.5 text-sm text-white" />
            <div className="grid grid-cols-2 gap-3">
              <select value={newCategory} onChange={(e) => setNewCategory(e.target.value)} className="bg-black border border-white/15 rounded-xl px-3 py-2 text-xs text-white">
                {categories.filter((c) => c !== 'All' && c !== 'Favorites').map((c) => <option key={c}>{c}</option>)}
              </select>
              <select value={newPricing} onChange={(e) => setNewPricing(e.target.value as 'Free' | 'Paid' | 'Freemium')} className="bg-black border border-white/15 rounded-xl px-3 py-2 text-xs text-white">
                <option>Freemium</option>
                <option>Free</option>
                <option>Paid</option>
              </select>
            </div>
            <textarea rows={3} value={newDesc} onChange={(e) => setNewDesc(e.target.value)} placeholder="Short description..." className="w-full bg-black border border-white/15 rounded-xl p-3 text-sm text-white" />
            <button type="submit" className="w-full py-3 bg-blue-600 hover:bg-blue-500 rounded-xl font-black uppercase text-xs">
              Add to Directory
            </button>
          </form>
        </div>
      )}
    </div>
  );
};
