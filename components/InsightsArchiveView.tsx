import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  SearchIcon, GlobeIcon, ZapIcon, StarIcon,
  ArrowLeftIcon, ClockIcon,
  MonitorIcon, NewspaperIcon, TrendingUpIcon,
  UsersIcon, MegaphoneIcon, CheckCircleIcon, SparklesIcon, DownloadIcon
} from './icons';
import { generateContent } from '../services/geminiService';

interface Article {
  id: string;
  title: string;
  category: string;
  author: string;
  date: string;
  readTime: string;
  excerpt: string;
  content: string;
  tags: string[];
}

const categories = ['All', 'Business', 'Technology', 'Marketing', 'Finance', 'Startup', 'Strategy'];

const insightsDatabase: Article[] = [
  {
    id: 'a1',
    title: 'The Evolution of Decentralized Finance in 2026',
    category: 'Finance',
    author: 'Elena Vance',
    date: 'June 12, 2026',
    readTime: '8 min',
    excerpt: 'How blockchain-native smart contracts are redefining traditional banking infrastructures globally.',
    content: 'The landscape of finance is undergoing a tectonic shift. As we navigate through 2026, the integration of decentralized protocols into mainstream brokerage is no longer a fringe concept but a regulatory reality. Institutional settlement rails increasingly rely on audited smart-contract liquidity pools for cross-border treasury movement.',
    tags: ['DeFi', 'Blockchain', 'Future of Money']
  },
  {
    id: 'a2',
    title: 'AI-Driven Marketing: Personalization at Scale',
    category: 'Marketing',
    author: 'Marcus Thorne',
    date: 'June 10, 2026',
    readTime: '6 min',
    excerpt: 'Leveraging generative agents to create hyper-targeted campaigns without compromising user privacy.',
    content: 'Marketing has moved beyond broad demographics toward intent modeling and real-time creative adaptation. Using modern multimodal architectures, teams synthesize localized campaign variants while preserving strict first-party privacy boundaries.',
    tags: ['AI', 'Marketing Tech', 'CRM']
  },
  {
    id: 'a3',
    title: 'Sustainability as a Core Business Metric',
    category: 'Business',
    author: 'Sarah Chen',
    date: 'June 08, 2026',
    readTime: '10 min',
    excerpt: 'Why ESG compliance is becoming the primary driver for institutional investment in the mid-2020s.',
    content: 'Profitability is increasingly linked to resource efficiency and verifiable supply-chain governance. Institutional funds now price energy intensity and carbon-neutral operations directly into cost of capital.',
    tags: ['ESG', 'Business Growth', 'Ethics']
  },
  {
    id: 'a4',
    title: 'The Hybrid Work Paradox: Solutions for 2026',
    category: 'Technology',
    author: 'David Miller',
    date: 'June 05, 2026',
    readTime: '7 min',
    excerpt: 'Designing high-trust distributed engineering & operations organizations with asynchronous rituals.',
    content: 'Remote work was step one. Structured asynchronous execution with deliberate synchronous sprint summits is step two. Teams that standardize decision logs outperform office-only peers on cycle time.',
    tags: ['Future of Work', 'Hybrid', 'Collaboration']
  }
];

const SUBSCRIBERS_KEY = 'bharatcloud_insights_subscribers_v1';
const BOOKMARKS_KEY = 'bharatcloud_insights_bookmarks_v1';

export const InsightsArchiveView: React.FC<{ onBack: () => void }> = ({ onBack }) => {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedArticle, setSelectedArticle] = useState<Article | null>(null);
  const [email, setEmail] = useState('');
  const [subscribers, setSubscribers] = useState<string[]>(() => {
    try {
      const saved = localStorage.getItem(SUBSCRIBERS_KEY);
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });
  const [bookmarks, setBookmarks] = useState<string[]>(() => {
    try {
      const saved = localStorage.getItem(BOOKMARKS_KEY);
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });
  const [subscribedNotice, setSubscribedNotice] = useState(false);
  const [aiBrief, setAiBrief] = useState<string | null>(null);
  const [isGeneratingBrief, setIsGeneratingBrief] = useState(false);

  useEffect(() => {
    try { localStorage.setItem(SUBSCRIBERS_KEY, JSON.stringify(subscribers)); } catch {}
  }, [subscribers]);

  useEffect(() => {
    try { localStorage.setItem(BOOKMARKS_KEY, JSON.stringify(bookmarks)); } catch {}
  }, [bookmarks]);

  const filteredArticles = insightsDatabase.filter(a => {
    const matchesCategory = selectedCategory === 'All' || a.category === selectedCategory;
    const matchesSearch = a.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         a.excerpt.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         a.tags.some(tag => tag.toLowerCase().includes(searchQuery.toLowerCase()));
    return matchesCategory && matchesSearch;
  });

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    const cleaned = email.trim().toLowerCase();
    if (!cleaned || !cleaned.includes('@')) return;
    if (!subscribers.includes(cleaned)) {
      setSubscribers((prev) => [cleaned, ...prev]);
    }
    setEmail('');
    setSubscribedNotice(true);
    setTimeout(() => setSubscribedNotice(false), 3500);
  };

  const toggleBookmark = (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    setBookmarks((prev) => prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]);
  };

  const handleGenerateBrief = async (article: Article) => {
    setIsGeneratingBrief(true);
    try {
      const prompt = `Produce a concise 4-bullet executive action brief and sector impact report for the following article:\nTitle: ${article.title}\nCategory: ${article.category}\nSummary: ${article.content}`;
      const res = await generateContent(prompt);
      setAiBrief(res.text || 'Unable to generate executive brief.');
    } catch (err) {
      setAiBrief(`Brief generation error: ${err instanceof Error ? err.message : 'Unknown error'}`);
    } finally {
      setIsGeneratingBrief(false);
    }
  };

  const handleDownloadKit = (article: Article) => {
    const text = `EXECUTIVE STRATEGY PLAYBOOK\n===========================\nTitle: ${article.title}\nCategory: ${article.category}\nAuthor: ${article.author} (${article.date})\n\nExecutive Summary:\n${article.excerpt}\n\nAnalysis:\n${article.content}\n\n${aiBrief ? `AI Action Brief:\n${aiBrief}\n` : ''}\nTags: ${article.tags.join(', ')}\n`;
    const blob = new Blob([text], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${article.id}_executive_kit.txt`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="flex flex-col h-full bg-[#fafafa] text-slate-900 relative overflow-hidden font-sans">
      {/* Editorial Header */}
      <header className="bg-white border-b border-slate-200 p-8 md:p-12 sticky top-0 z-30 shadow-sm">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="flex items-center gap-6">
            <button
              onClick={() => {
                if (selectedArticle) {
                  setSelectedArticle(null);
                  setAiBrief(null);
                } else {
                  onBack();
                }
              }}
              className="p-4 bg-slate-50 rounded-2xl border border-slate-200 hover:bg-black hover:text-white transition-all group active:scale-90"
            >
              <ArrowLeftIcon className="w-5 h-5" />
            </button>
            <div>
              <div className="flex items-center gap-2 mb-1">
                <NewspaperIcon className="w-4 h-4 text-emerald-600" />
                <h1 className="text-[10px] font-black uppercase tracking-[0.4em] text-emerald-600/80 font-mono">Bharat Insights Network</h1>
              </div>
              <h2 className="text-4xl font-black text-black tracking-tighter uppercase leading-none">Enterprise Pulse</h2>
            </div>
          </div>

          <div className="flex-grow max-w-xl relative">
            <div className="absolute left-6 top-1/2 -translate-y-1/2">
              <SearchIcon className="w-5 h-5 text-slate-300" />
            </div>
            <input
              type="text"
              placeholder="Search Business, Tech, or Market Trends..."
              className="w-full pl-14 pr-6 py-4 bg-slate-50 border-slate-200 border rounded-2xl text-black font-semibold focus:ring-4 focus:ring-emerald-500/10 placeholder:text-slate-400 outline-none transition-all"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>
        </div>
      </header>

      <main className="flex-grow p-6 md:p-12 overflow-y-auto no-scrollbar bg-slate-50/50">
        <div className="max-w-7xl mx-auto">
          {!selectedArticle ? (
            <div className="space-y-12">
              {/* Category Nav */}
              <div className="flex gap-4 overflow-x-auto pb-4 no-scrollbar">
                {categories.map(cat => (
                  <button
                    key={cat}
                    onClick={() => setSelectedCategory(cat)}
                    className={`px-8 py-3 rounded-xl text-[10px] font-black uppercase tracking-widest whitespace-nowrap transition-all border ${
                      selectedCategory === cat
                        ? 'bg-black border-black text-white shadow-xl translate-y-[-2px]'
                        : 'bg-white border-slate-200 text-slate-500 hover:border-emerald-600/50 hover:text-emerald-600'
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>

              {/* Featured / Hero Article */}
              {searchQuery === '' && selectedCategory === 'All' && (
                <div className="relative group cursor-pointer overflow-hidden rounded-[3rem] bg-white border border-slate-200 shadow-2xl transition-transform hover:scale-[1.01]" onClick={() => setSelectedArticle(insightsDatabase[0])}>
                  <div className="flex flex-col md:flex-row min-h-[420px]">
                    <div className="md:w-1/2 p-12 md:p-16 flex flex-col justify-center">
                      <span className="text-[10px] font-black uppercase text-emerald-600 tracking-[0.3em] mb-6 block">Featured Analysis</span>
                      <h3 className="text-4xl md:text-5xl font-black text-black tracking-tighter uppercase mb-6 leading-[1.1]">{insightsDatabase[0].title}</h3>
                      <p className="text-lg text-slate-500 mb-10 line-clamp-3 font-medium italic">{insightsDatabase[0].excerpt}</p>
                      <div className="flex items-center gap-6">
                        <div className="flex items-center gap-3">
                          <div className="w-10 h-10 rounded-full bg-slate-100 flex items-center justify-center text-slate-400">
                            <UsersIcon className="w-5 h-5" />
                          </div>
                          <div>
                            <span className="text-[10px] font-black uppercase text-black block">{insightsDatabase[0].author}</span>
                            <span className="text-[8px] font-black uppercase text-slate-400 tracking-widest">Industry Expert</span>
                          </div>
                        </div>
                        <div className="h-8 w-px bg-slate-200"></div>
                        <span className="text-[10px] font-black uppercase text-slate-400 tracking-widest">{insightsDatabase[0].readTime} Read</span>
                      </div>
                    </div>
                    <div className="md:w-1/2 bg-slate-100 flex items-center justify-center relative">
                      <GlobeIcon className="w-48 h-48 text-white stroke-[0.5]" />
                      <div className="absolute inset-0 bg-gradient-to-br from-emerald-600/10 to-transparent"></div>
                    </div>
                  </div>
                </div>
              )}

              {/* Grid Header */}
              <div className="flex items-center justify-between mb-8">
                <h4 className="text-[10px] font-black uppercase tracking-[0.3em] text-slate-400 font-mono">
                  Archive Access • {filteredArticles.length} Articles • {bookmarks.length} Saved
                </h4>
                <div className="flex gap-2 items-center">
                  <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
                  <span className="text-[8px] font-black uppercase text-emerald-600 tracking-widest">Live Updates Active</span>
                </div>
              </div>

              {/* Article Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {filteredArticles.length > 0 ? (
                  filteredArticles.map((article) => {
                    const isSaved = bookmarks.includes(article.id);
                    return (
                      <motion.div
                        key={article.id}
                        layoutId={article.id}
                        onClick={() => setSelectedArticle(article)}
                        className="group p-10 bg-white border border-slate-200 rounded-[2.5rem] hover:border-emerald-600/30 hover:shadow-2xl transition-all duration-500 cursor-pointer flex flex-col"
                      >
                        <div className="flex justify-between items-start mb-8">
                          <span className="text-[9px] font-black uppercase text-emerald-600 tracking-widest px-3 py-1 bg-emerald-50 rounded-lg border border-emerald-100">{article.category}</span>
                          <div className="flex items-center gap-3 text-slate-400">
                            <button
                              type="button"
                              onClick={(e) => toggleBookmark(article.id, e)}
                              className={`p-1.5 rounded-lg border ${isSaved ? 'bg-amber-50 border-amber-200 text-amber-500' : 'border-slate-200 text-slate-400 hover:text-amber-500'}`}
                              title={isSaved ? 'Remove bookmark' : 'Save article'}
                            >
                              <StarIcon className="w-4 h-4" />
                            </button>
                            <div className="flex items-center gap-1">
                              <ClockIcon className="w-4 h-4" />
                              <span className="text-[10px] font-black">{article.readTime}</span>
                            </div>
                          </div>
                        </div>

                        <h3 className="text-2xl font-black text-black uppercase tracking-tight mb-4 group-hover:text-emerald-600 transition-colors line-clamp-2 leading-tight italic">{article.title}</h3>
                        <p className="text-sm font-medium text-slate-500 leading-relaxed mb-10 line-clamp-3 italic">"{article.excerpt}"</p>

                        <div className="mt-auto flex items-center justify-between pt-8 border-t border-slate-100">
                          <div className="flex items-center gap-3">
                            <div className="w-8 h-8 rounded-full bg-slate-50 flex items-center justify-center text-slate-400 border border-slate-100 shadow-inner">
                              <UserIcon className="w-4 h-4" />
                            </div>
                            <span className="text-[10px] font-black uppercase text-slate-600">{article.author}</span>
                          </div>
                          <div className="w-10 h-10 rounded-xl bg-slate-50 flex items-center justify-center text-slate-400 group-hover:bg-emerald-600 group-hover:text-white transition-all shadow-sm border border-slate-100">
                            <ZapIcon className="w-5 h-5 fill-current" />
                          </div>
                        </div>
                      </motion.div>
                    );
                  })
                ) : (
                  <div className="col-span-full py-32 text-center">
                    <MegaphoneIcon className="w-16 h-16 text-slate-100 mx-auto mb-6" />
                    <h4 className="text-xl font-black text-slate-300 uppercase italic tracking-widest">No reports found matching your criteria</h4>
                  </div>
                )}
              </div>

              {/* Newsletter / CTA */}
              <section className="bg-black rounded-[3.5rem] p-12 md:p-20 text-white relative overflow-hidden group">
                <div className="absolute top-0 right-0 w-96 h-96 bg-emerald-600/20 blur-[100px] rounded-full translate-x-12 -translate-y-12"></div>
                <div className="absolute bottom-0 left-0 w-64 h-64 bg-slate-800/30 blur-[80px] rounded-full -translate-x-12 translate-y-12"></div>

                <div className="relative z-10 max-w-2xl">
                  <h4 className="text-[10px] font-black uppercase tracking-[0.4em] text-emerald-500 mb-6 font-mono">Join the Intelligence Circle ({subscribers.length} Subscribers)</h4>
                  <h3 className="text-4xl md:text-6xl font-black italic tracking-tighter uppercase mb-10 leading-none">Global Markets Delivered Daily</h3>

                  <form onSubmit={handleSubscribe} className="flex flex-col sm:flex-row gap-4">
                    <input
                      type="email"
                      required
                      placeholder="Enter your professional email..."
                      className="flex-grow bg-white/10 border border-white/10 rounded-2xl px-8 py-5 text-white font-bold placeholder:text-white/30 focus:outline-none focus:ring-4 focus:ring-emerald-500/20 transition-all"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                    />
                    <button
                      type="submit"
                      className="px-10 py-5 rounded-2xl font-black uppercase text-xs tracking-widest transition-all shadow-2xl active:scale-95 flex items-center justify-center gap-3 bg-emerald-600 text-white hover:bg-emerald-500"
                    >
                      {subscribedNotice ? (
                        <>
                          <CheckCircleIcon className="w-4 h-4" />
                          Subscribed
                        </>
                      ) : 'Subscribe'}
                    </button>
                  </form>

                  <p className="text-[9px] font-black text-white/30 uppercase tracking-widest mt-6 italic flex items-center gap-2">
                    <StarIcon className="w-3.5 h-3.5 fill-emerald-600 text-emerald-600" />
                    Saved locally across sessions
                  </p>
                </div>
              </section>
            </div>
          ) : (
            <AnimatePresence mode="wait">
              <motion.div
                key="article-detail"
                initial={{ opacity: 0, y: 40 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95 }}
                className="bg-white rounded-[4rem] p-10 md:p-20 border border-slate-200 shadow-2xl space-y-16 max-w-5xl mx-auto"
              >
                <div className="flex flex-col items-center text-center space-y-8">
                  <div className="flex items-center gap-4">
                    <span className="text-[10px] font-black uppercase text-emerald-600 tracking-widest px-6 py-2 bg-emerald-50 rounded-full border border-emerald-100">{selectedArticle.category}</span>
                    <span className="text-[10px] font-black uppercase text-slate-400 tracking-widest">{selectedArticle.date}</span>
                  </div>
                  <h2 className="text-4xl md:text-7xl font-black text-black italic uppercase tracking-tighter leading-[0.9]">{selectedArticle.title}</h2>
                  <div className="flex items-center gap-6 py-4 px-8 bg-slate-50 rounded-full border border-slate-100">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-full bg-white flex items-center justify-center border border-slate-200 shadow-sm text-slate-400">
                        <UserIcon className="w-5 h-5" />
                      </div>
                      <div className="text-left">
                        <span className="text-xs font-black uppercase text-black block">{selectedArticle.author}</span>
                        <span className="text-[8px] font-black uppercase text-slate-400 tracking-widest">Thought Leader</span>
                      </div>
                    </div>
                    <div className="w-px h-8 bg-slate-200"></div>
                    <div className="flex items-center gap-2 text-slate-500">
                      <ClockIcon className="w-4 h-4" />
                      <span className="text-[10px] font-black uppercase tracking-widest">{selectedArticle.readTime} Read</span>
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-4 gap-12">
                  <aside className="lg:col-span-1 space-y-12">
                    <div className="space-y-6">
                      <h4 className="text-[10px] font-black text-black uppercase tracking-widest flex items-center gap-2">
                        <ZapIcon className="w-4 h-4 text-emerald-600 fill-current" />
                        Key Insights
                      </h4>
                      <div className="space-y-4">
                        {['Regulatory Shifts', 'Technology Adoption', 'Market Sentiment'].map((insight, i) => (
                          <div key={i} className="p-5 bg-slate-50 rounded-2xl border border-slate-100 group hover:border-emerald-500/30 transition-colors">
                            <span className="text-[10px] font-black text-slate-600 uppercase italic tracking-tight">{insight}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                    <div className="p-8 bg-black rounded-3xl text-white">
                      <TrendingUpIcon className="w-10 h-10 text-emerald-500 mb-6" />
                      <h4 className="text-xl font-black italic uppercase tracking-tighter mb-4">AI Executive Brief</h4>
                      <p className="text-[10px] font-bold text-white/50 leading-relaxed uppercase tracking-widest mb-6">
                        Synthesize actionable KPIs & sector risks using Gemini.
                      </p>
                      <button
                        type="button"
                        disabled={isGeneratingBrief}
                        onClick={() => handleGenerateBrief(selectedArticle)}
                        className="w-full py-4 bg-emerald-600 text-white rounded-xl font-black uppercase text-[10px] tracking-widest hover:bg-emerald-500 transition-all flex items-center justify-center gap-2 disabled:opacity-50"
                      >
                        <SparklesIcon className="w-4 h-4" />
                        {isGeneratingBrief ? 'Synthesizing...' : 'Generate AI Report'}
                      </button>
                    </div>
                  </aside>

                  <div className="lg:col-span-3 space-y-10">
                    <div className="prose prose-slate max-w-none">
                      <p className="text-2xl font-medium text-slate-600 leading-relaxed italic mb-12 border-l-4 border-emerald-500 pl-8 font-mono">
                        {selectedArticle.excerpt}
                      </p>
                      <p className="text-lg text-slate-700 leading-[1.8] mb-8 font-medium">
                        {selectedArticle.content}
                      </p>
                      {aiBrief && (
                        <div className="p-6 rounded-2xl bg-emerald-50 border border-emerald-200 text-slate-800 whitespace-pre-wrap text-sm leading-relaxed">
                          <div className="text-xs font-black uppercase text-emerald-700 tracking-wider mb-2">Gemini Executive Action Brief</div>
                          {aiBrief}
                        </div>
                      )}
                    </div>

                    <div className="flex flex-wrap gap-3 pt-12 border-t border-slate-100">
                      {selectedArticle.tags.map((tag, i) => (
                        <span key={i} className="text-[9px] font-black uppercase text-slate-400 tracking-widest px-4 py-2 bg-slate-50 rounded-lg">#{tag}</span>
                      ))}
                    </div>

                    <div className="p-10 bg-emerald-600 text-white rounded-[3rem] flex flex-col md:flex-row items-center justify-between gap-8 shadow-2xl shadow-emerald-500/20">
                      <div className="flex items-center gap-6">
                        <div className="w-16 h-16 bg-white/20 rounded-2xl flex items-center justify-center backdrop-blur-xl">
                          <MonitorIcon className="w-8 h-8 text-white" />
                        </div>
                        <div>
                          <h4 className="text-2xl font-black italic uppercase tracking-tighter">Ready to implement?</h4>
                          <p className="text-[10px] font-bold text-white/60 tracking-widest uppercase">Download the executive transformation playbook for this strategy.</p>
                        </div>
                      </div>
                      <button
                        type="button"
                        onClick={() => handleDownloadKit(selectedArticle)}
                        className="px-10 py-5 bg-black text-white rounded-2xl font-black uppercase text-xs tracking-widest hover:bg-slate-900 transition-all whitespace-nowrap flex items-center gap-2"
                      >
                        <DownloadIcon className="w-4 h-4" />
                        Download Kit
                      </button>
                    </div>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          )}
        </div>
      </main>
    </div>
  );
};

interface UserIconProps extends React.SVGProps<SVGSVGElement> {}
const UserIcon: React.FC<UserIconProps> = (props) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
    <path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2" />
    <circle cx="12" cy="7" r="4" />
  </svg>
);
