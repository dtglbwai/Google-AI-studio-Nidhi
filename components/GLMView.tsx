import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import {
  ArrowLeftIcon, SparklesIcon, BrainCircuitIcon,
  ZapIcon, GlobeIcon, TrendingUpIcon,
  ChevronRightIcon, SearchIcon, CpuIcon, LayersIcon,
  SendIcon, CopyIcon, CheckCircleIcon, CodeIcon
} from './icons';
import { generateContent } from '../services/geminiService';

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

interface ChatMsg {
  role: 'user' | 'assistant';
  text: string;
  latencyMs?: number;
}

const STORAGE_KEY = 'bharatcloud_glm_chat_v1';

export const GLMView: React.FC<{ onBack: () => void }> = ({ onBack }) => {
  const [activeTab, setActiveTab] = useState<'chat' | 'capabilities' | 'docs'>('capabilities');
  const [prompt, setPrompt] = useState('');
  const [systemMode, setSystemMode] = useState<'reasoning' | 'coding' | 'multilingual'>('reasoning');
  const [messages, setMessages] = useState<ChatMsg[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });
  const [isLoading, setIsLoading] = useState(false);
  const [copiedSnippet, setCopiedSnippet] = useState(false);

  useEffect(() => {
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify(messages)); } catch {}
  }, [messages]);

  const handleSend = async (e: React.FormEvent) => {
    e.preventDefault();
    const q = prompt.trim();
    if (!q || isLoading) return;
    setMessages((prev) => [...prev, { role: 'user', text: q }]);
    setPrompt('');
    setIsLoading(true);
    const t0 = performance.now();
    try {
      const prefix =
        systemMode === 'coding'
          ? 'Act as an expert systems engineer. Provide clean, production-grade code and concise explanation.\n\n'
          : systemMode === 'multilingual'
          ? 'Respond fluently with cultural accuracy and provide English + Hindi key takeaways where helpful.\n\n'
          : 'Apply step-by-step analytical reasoning.\n\n';
      const res = await generateContent(prefix + q);
      const latencyMs = Math.round(performance.now() - t0);
      setMessages((prev) => [
        ...prev,
        { role: 'assistant', text: res.text || 'Empty response returned.', latencyMs }
      ]);
    } catch (err) {
      setMessages((prev) => [
        ...prev,
        { role: 'assistant', text: `Error: ${err instanceof Error ? err.message : 'Request failed'}` }
      ]);
    } finally {
      setIsLoading(false);
    }
  };

  const apiSnippet = `const res = await fetch('/api/gemini/generate', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({
    prompt: 'Analyze Q3 cloud cost optimization opportunities',
    model: 'gemini-3.5-flash-lite'
  })
});
const data = await res.json();
console.log(data.text);`;

  const copySnippet = () => {
    navigator.clipboard.writeText(apiSnippet);
    setCopiedSnippet(true);
    setTimeout(() => setCopiedSnippet(false), 1800);
  };

  return (
    <div className="min-h-screen bg-[#020202] text-white font-sans flex flex-col selection:bg-purple-500/30 overflow-hidden h-screen relative">
      {/* Hyper-Tech Background */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className="absolute top-[-20%] left-[-10%] w-[60%] h-[60%] bg-purple-600/10 blur-[150px] rounded-full animate-pulse" />
        <div className="absolute bottom-[-20%] right-[-10%] w-[60%] h-[60%] bg-blue-600/10 blur-[150px] rounded-full animate-pulse" style={{ animationDelay: '3s' }} />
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
          {(['chat', 'capabilities', 'docs'] as const).map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`px-6 py-2 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all ${
                activeTab === tab
                  ? 'bg-purple-600 text-white shadow-lg shadow-purple-600/20'
                  : 'text-slate-500 hover:text-white hover:bg-white/5'
              }`}
            >
              {tab === 'chat' ? 'Live Playground' : tab}
            </button>
          ))}
        </nav>

        <div className="hidden sm:flex items-center gap-3">
          <div className="px-4 py-2 bg-amber-500/10 border border-amber-500/30 rounded-full flex items-center gap-2">
            <TrendingUpIcon className="w-3 h-3 text-amber-500" />
            <span className="text-[10px] font-black uppercase tracking-wider text-amber-500">Tier: Enterprise</span>
          </div>
        </div>
      </header>

      <main className="flex-grow overflow-y-auto p-8 relative z-10">
        <div className="max-w-7xl mx-auto space-y-16">
          {activeTab === 'capabilities' && (
            <>
              <section className="relative p-12 md:p-16 bg-gradient-to-br from-purple-900/20 to-blue-900/20 border border-purple-500/20 rounded-[4rem] overflow-hidden group">
                <div className="relative z-10 flex flex-col lg:flex-row items-center gap-16">
                  <div className="flex-grow space-y-8">
                    <div className="inline-flex items-center gap-2 px-3 py-1 bg-purple-500/20 border border-purple-500/30 rounded-full text-[10px] font-black uppercase tracking-[0.2em] text-purple-400">
                      <SparklesIcon className="w-3 h-3" />
                      Active Inference Gateway
                    </div>
                    <h2 className="text-5xl lg:text-8xl font-black italic tracking-tighter leading-[0.85] uppercase">
                      THE NEW <br />
                      <span className="bg-gradient-to-r from-purple-400 to-blue-500 bg-clip-text text-transparent italic">STANDARD.</span>
                    </h2>
                    <p className="text-slate-400 text-xl font-medium max-w-2xl leading-relaxed italic">
                      Fusing structured reasoning, code generation, and multilingual fluency inside a unified low-latency workspace.
                    </p>
                    <div className="flex flex-wrap gap-4 pt-4">
                      <button
                        onClick={() => setActiveTab('chat')}
                        className="px-10 py-5 bg-white text-black font-black uppercase tracking-widest text-xs rounded-2xl hover:bg-purple-400 transition-colors shadow-2xl shadow-white/10"
                      >
                        OPEN LIVE PLAYGROUND
                      </button>
                      <button
                        onClick={() => setActiveTab('docs')}
                        className="px-10 py-5 bg-white/5 border border-white/10 font-black uppercase tracking-widest text-xs rounded-2xl hover:bg-white/10 transition-all flex items-center gap-3"
                      >
                        VIEW API DOCS & SNIPPETS <ChevronRightIcon className="w-4 h-4" />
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
                        <div className="w-64 h-64 border-2 border-dashed border-blue-500/30 rounded-full flex items-center justify-center">
                          <BrainCircuitIcon className="w-32 h-32 text-purple-400 drop-shadow-[0_0_30px_rgba(168,85,247,0.5)]" />
                        </div>
                      </div>
                    </motion.div>
                  </div>
                </div>
              </section>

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
                      transition={{ delay: i * 0.06 }}
                      viewport={{ once: true }}
                      onClick={() => setActiveTab('chat')}
                      className="cursor-pointer p-10 bg-white/5 border border-white/10 rounded-[3rem] hover:bg-white/[0.08] hover:border-purple-500/30 transition-all group relative overflow-hidden"
                    >
                      <div className="w-14 h-14 bg-purple-500/20 border border-purple-500/30 rounded-2xl flex items-center justify-center mb-8 group-hover:scale-110 transition-transform">
                        <feature.icon className="w-6 h-6 text-purple-400" />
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
            </>
          )}

          {activeTab === 'chat' && (
            <section className="bg-white/5 border border-white/10 rounded-[2.5rem] p-6 md:p-10 flex flex-col h-[72vh]">
              <div className="flex flex-wrap items-center justify-between gap-4 pb-6 border-b border-white/10">
                <div>
                  <h2 className="text-2xl font-black uppercase italic tracking-tight">GLM Reasoning Console</h2>
                  <p className="text-xs text-slate-400">Powered by live server-side Gemini inference</p>
                </div>
                <div className="flex items-center gap-2">
                  {(['reasoning', 'coding', 'multilingual'] as const).map((mode) => (
                    <button
                      key={mode}
                      onClick={() => setSystemMode(mode)}
                      className={`px-4 py-1.5 rounded-xl text-[10px] font-black uppercase tracking-wider border ${
                        systemMode === mode ? 'bg-purple-600 border-purple-400 text-white' : 'bg-white/5 border-white/10 text-slate-400'
                      }`}
                    >
                      {mode}
                    </button>
                  ))}
                  {messages.length > 0 && (
                    <button
                      onClick={() => setMessages([])}
                      className="px-3 py-1.5 rounded-xl text-[10px] font-black uppercase bg-rose-500/10 text-rose-400 border border-rose-500/20"
                    >
                      Clear
                    </button>
                  )}
                </div>
              </div>

              <div className="flex-grow overflow-y-auto py-6 space-y-4">
                {messages.length === 0 ? (
                  <div className="h-full flex flex-col items-center justify-center text-center space-y-4 text-slate-400">
                    <BrainCircuitIcon className="w-12 h-12 text-purple-400/60" />
                    <p className="max-w-md text-sm">Ask any complex reasoning, architecture, SQL/TypeScript, or multilingual synthesis question.</p>
                    <div className="flex flex-wrap justify-center gap-2">
                      {[
                        'Design a fault-tolerant UPI webhook processor',
                        'Compare ScyllaDB vs PostgreSQL partitioning',
                        'Summarize Indian SaaS GTM playbook in Hindi & English'
                      ].map((sample) => (
                        <button
                          key={sample}
                          onClick={() => setPrompt(sample)}
                          className="px-3 py-1.5 rounded-lg bg-white/5 hover:bg-white/10 border border-white/10 text-xs text-purple-300"
                        >
                          {sample}
                        </button>
                      ))}
                    </div>
                  </div>
                ) : (
                  messages.map((m, idx) => (
                    <div key={idx} className={`flex ${m.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                      <div
                        className={`max-w-3xl rounded-2xl px-5 py-4 text-sm whitespace-pre-wrap leading-relaxed ${
                          m.role === 'user'
                            ? 'bg-purple-600 text-white'
                            : 'bg-black/60 border border-white/10 text-slate-200'
                        }`}
                      >
                        {m.text}
                        {m.latencyMs !== undefined && (
                          <div className="text-[10px] text-purple-400 mt-2 font-mono">{m.latencyMs}ms</div>
                        )}
                      </div>
                    </div>
                  ))
                )}
              </div>

              <form onSubmit={handleSend} className="pt-4 border-t border-white/10 flex gap-3">
                <input
                  type="text"
                  value={prompt}
                  onChange={(e) => setPrompt(e.target.value)}
                  placeholder="Enter your prompt for GLM Engine..."
                  className="flex-grow bg-black/50 border border-white/15 rounded-2xl px-5 py-4 text-sm text-white outline-none focus:border-purple-500"
                />
                <button
                  type="submit"
                  disabled={isLoading || !prompt.trim()}
                  className="px-8 py-4 bg-purple-600 hover:bg-purple-500 disabled:opacity-40 text-white rounded-2xl font-black uppercase text-xs tracking-widest flex items-center gap-2"
                >
                  <SendIcon className="w-4 h-4" />
                  {isLoading ? 'Thinking...' : 'Run'}
                </button>
              </form>
            </section>
          )}

          {activeTab === 'docs' && (
            <section className="space-y-8">
              <div className="bg-white/5 border border-white/10 rounded-[2.5rem] p-8 md:p-12">
                <div className="flex items-center justify-between mb-6">
                  <div className="flex items-center gap-3">
                    <CodeIcon className="w-6 h-6 text-purple-400" />
                    <h2 className="text-2xl font-black uppercase italic">REST API Integration</h2>
                  </div>
                  <button
                    onClick={copySnippet}
                    className="px-4 py-2 rounded-xl bg-white/10 hover:bg-white/20 text-xs font-bold flex items-center gap-2"
                  >
                    {copiedSnippet ? <CheckCircleIcon className="w-4 h-4 text-emerald-400" /> : <CopyIcon className="w-4 h-4" />}
                    {copiedSnippet ? 'Copied' : 'Copy Code'}
                  </button>
                </div>
                <pre className="bg-black/80 border border-white/10 rounded-2xl p-6 text-xs md:text-sm text-emerald-300 font-mono overflow-x-auto">
                  {apiSnippet}
                </pre>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {[
                  { metric: '1M Tokens', label: 'Context Window' },
                  { metric: 'JSON / Stream', label: 'Response Formats' },
                  { metric: 'Server Proxy', label: 'Zero Client Secret Exposure' }
                ].map((item) => (
                  <div key={item.label} className="p-6 bg-white/5 border border-white/10 rounded-2xl">
                    <div className="text-2xl font-black text-purple-400 italic">{item.metric}</div>
                    <div className="text-xs uppercase font-bold text-slate-400 mt-1">{item.label}</div>
                  </div>
                ))}
              </div>
            </section>
          )}
        </div>
      </main>

      <footer className="px-10 py-4 bg-black border-t border-white/5 flex items-center justify-between mt-auto">
        <div className="flex items-center gap-3">
          <div className="w-2 h-2 rounded-full bg-purple-500 shadow-[0_0_10px_rgba(168,85,247,0.8)] animate-pulse" />
          <span className="text-[10px] font-black uppercase tracking-widest text-purple-500">Neural Net Status: Optimal</span>
        </div>
        <span className="text-[10px] font-black uppercase tracking-[0.4em] text-white/20 italic">Bharatcloud AI Gateway</span>
      </footer>
    </div>
  );
};
