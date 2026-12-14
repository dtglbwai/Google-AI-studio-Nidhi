import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  ArrowLeftIcon, SparklesIcon, MessageSquareIcon,
  CodeIcon, CopyIcon, SearchIcon, ZapIcon,
  SendIcon, ClipboardListIcon, FileCodeIcon, RefreshCcwIcon
} from './icons';
import { generateContent } from '../services/geminiService';
import { GEMINI_MODEL_FLASH } from '../constants';

interface Prompt {
  id: string;
  title: string;
  author: string;
  description: string;
  content: string;
  category: 'Coding' | 'Creative' | 'Business' | 'Academic' | 'Roleplay';
  stars: number;
  tags: string[];
}

const INITIAL_PROMPTS: Prompt[] = [
  {
    id: '1',
    title: 'Socratic Tutor',
    author: 'EduMind',
    description: 'Transform AI into a mentor that asks probing questions instead of giving direct answers.',
    content: 'You are a Socratic tutor. When I ask a question, do not give me the answer immediately. Instead, ask guiding questions that help me reason through the problem myself.',
    category: 'Academic',
    stars: 1240,
    tags: ['education', 'learning', 'pedagogy'],
  },
  {
    id: '2',
    title: 'Clean Code Archon',
    author: 'DevMaster',
    description: 'A specialized persona for refactoring messy code into production-ready SOLID structures.',
    content: 'Act as a Principal Software Engineer. Review the code or architecture I provide, identify bottlenecks or anti-patterns, and produce a clean, well-typed refactor with SOLID principles.',
    category: 'Coding',
    stars: 5600,
    tags: ['refactoring', 'architecture', 'typescript'],
  },
  {
    id: '3',
    title: 'GTM Strategist (India)',
    author: 'BharatGrowth',
    description: 'Build go-to-market launch plans tailored for Indian B2B & D2C digital markets.',
    content: 'You are an expert Indian GTM Strategist. Create a phased 90-day launch strategy including ICP definition, pricing tiers in INR, acquisition channels, and measurable KPIs.',
    category: 'Business',
    stars: 1890,
    tags: ['gtm', 'startup', 'growth'],
  },
  {
    id: '4',
    title: 'SQL Performance Optimizer',
    author: 'DBA_Pro',
    description: 'Identify bottlenecks in SQL queries and suggest indexes or structural improvements.',
    content: 'Analyze SQL queries for performance issues. Suggest composite indexes, query rewrites, and execution plan improvements for PostgreSQL.',
    category: 'Coding',
    stars: 2100,
    tags: ['database', 'sql', 'performance'],
  },
];

export const FlowGPTView: React.FC<{ onBack: () => void }> = ({ onBack }) => {
  const [activeTab, setActiveTab] = useState<'marketplace' | 'lab'>('marketplace');
  const [searchTerm, setSearchTerm] = useState('');
  const [labContent, setLabContent] = useState(INITIAL_PROMPTS[0].content);
  const [testInput, setTestInput] = useState('How do recursion and dynamic programming differ?');
  const [isSimulating, setIsSimulating] = useState(false);
  const [simResponse, setSimResponse] = useState('');
  const [copiedMsg, setCopiedMsg] = useState<string | null>(null);
  const [history, setHistory] = useState<{ prompt: string; output: string }[]>(() => {
    try {
      const saved = localStorage.getItem('flowgpt_lab_history_v1');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });
  const [showHistory, setShowHistory] = useState(false);

  const filteredPrompts = INITIAL_PROMPTS.filter(
    (p) =>
      p.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      p.category.toLowerCase().includes(searchTerm.toLowerCase()) ||
      p.tags.some((t) => t.toLowerCase().includes(searchTerm.toLowerCase()))
  );

  const handleRunPrompt = async () => {
    if (!labContent.trim() || isSimulating) return;
    setIsSimulating(true);
    setSimResponse('');

    try {
      const res = await generateContent(
        testInput.trim() || 'Demonstrate your capabilities using the system instructions above.',
        [],
        {
          model: GEMINI_MODEL_FLASH,
          temperature: 0.5,
          maxOutputTokens: 2048,
          systemInstruction: labContent.trim(),
        }
      );

      const output = res.text || 'No output received.';
      setSimResponse(output);
      const nextHist = [{ prompt: labContent.trim(), output }, ...history].slice(0, 10);
      setHistory(nextHist);
      try {
        localStorage.setItem('flowgpt_lab_history_v1', JSON.stringify(nextHist));
      } catch {
        // ignore
      }
    } catch (err: any) {
      setSimResponse(`Error: ${err?.message || 'Prompt execution failed.'}`);
    } finally {
      setIsSimulating(false);
    }
  };

  const applyTransform = (type: string) => {
    const base = labContent.trim();
    if (!base) return;
    if (type === 'Constraint Extraction') {
      setLabContent(`${base}\n\nConstraints:\n- Be concise and evidence-driven.\n- Avoid fluff or speculation.\n- Format output with clear bullet points.`);
    } else if (type === 'Role Infusion') {
      setLabContent(`Role: You are a world-class domain specialist with 15+ years of production experience.\n\n${base}`);
    } else if (type === 'Step-by-Step Chain') {
      setLabContent(`${base}\n\nReasoning Process: Think step-by-step, verify assumptions before finalizing, and end with a concise summary.`);
    } else if (type === 'Few-Shot Injection') {
      setLabContent(`${base}\n\nExample Input -> Expected Output Format:\nInput: [Sample Request]\nOutput: 1) Diagnosis  2) Action Plan  3) Verification`);
    }
  };

  const copyToClipboard = (text: string, label: string) => {
    navigator.clipboard.writeText(text);
    setCopiedMsg(label);
    setTimeout(() => setCopiedMsg(null), 1800);
  };

  return (
    <div className="min-h-screen bg-[#040406] text-white pt-10 pb-12 px-6 relative overflow-hidden font-sans">
      <div className="max-w-7xl mx-auto relative z-10">
        <header className="flex flex-col md:flex-row items-center justify-between mb-10 gap-6">
          <div className="flex items-center gap-6">
            <button onClick={onBack} className="p-4 bg-white/5 rounded-2xl hover:bg-white/10 transition-all border border-white/10">
              <ArrowLeftIcon className="w-6 h-6" />
            </button>
            <div>
              <div className="flex items-center gap-4">
                <h1 className="text-3xl md:text-4xl font-black italic tracking-tighter uppercase text-white flex items-center gap-3">
                  FLOW GPT
                  <ZapIcon className="w-8 h-8 text-purple-400" />
                </h1>
                <div className="px-3 py-1 bg-purple-400/20 rounded-full border border-purple-400/30 text-[10px] font-black uppercase text-purple-300 tracking-widest">
                  Live Prompt Lab
                </div>
              </div>
              <span className="text-[11px] font-medium text-slate-400 uppercase tracking-[0.4em] mt-1 block">
                Prompt Engineering Hub & Real-Time Execution Sandbox
              </span>
            </div>
          </div>

          <div className="flex items-center gap-3 bg-white/5 p-1.5 rounded-2xl border border-white/10">
            <button
              onClick={() => setActiveTab('marketplace')}
              className={`px-6 py-2.5 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all ${
                activeTab === 'marketplace' ? 'bg-purple-600 text-white' : 'text-slate-400 hover:text-white'
              }`}
            >
              Prompt Library
            </button>
            <button
              onClick={() => setActiveTab('lab')}
              className={`px-6 py-2.5 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all ${
                activeTab === 'lab' ? 'bg-purple-600 text-white' : 'text-slate-400 hover:text-white'
              }`}
            >
              Prompt Lab
            </button>
          </div>
        </header>

        {copiedMsg && (
          <div className="mb-4 px-4 py-2 bg-emerald-500/20 border border-emerald-500/40 rounded-xl text-xs font-bold text-emerald-300 w-fit mx-auto">
            Copied "{copiedMsg}" to clipboard!
          </div>
        )}

        <AnimatePresence mode="wait">
          {activeTab === 'marketplace' ? (
            <motion.div key="marketplace" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="space-y-8">
              <div className="relative max-w-3xl mx-auto">
                <SearchIcon className="w-5 h-5 text-slate-500 absolute left-6 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  placeholder="Discover prompts by persona, category, or tag..."
                  className="w-full bg-[#0d0d12] border border-white/10 rounded-[2rem] py-4 pl-16 pr-8 text-sm font-bold text-white placeholder:text-slate-600 outline-none"
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {filteredPrompts.map((p) => (
                  <div key={p.id} className="bg-white/5 border border-white/10 p-8 rounded-[2rem] flex flex-col justify-between gap-6">
                    <div>
                      <div className="flex justify-between items-start mb-4">
                        <div className="p-3 bg-purple-500/15 rounded-xl text-purple-400">
                          {p.category === 'Coding' ? <CodeIcon className="w-5 h-5" /> : <MessageSquareIcon className="w-5 h-5" />}
                        </div>
                        <span className="text-[10px] font-black text-amber-400 bg-white/5 px-3 py-1 rounded-full flex items-center gap-1">
                          <SparklesIcon className="w-3 h-3" /> {p.stars}
                        </span>
                      </div>
                      <h3 className="text-xl font-black uppercase mb-1">{p.title}</h3>
                      <div className="text-[10px] font-bold text-purple-400 uppercase mb-3">
                        {p.category} • By {p.author}
                      </div>
                      <p className="text-xs text-slate-400 mb-4">{p.description}</p>
                      <div className="flex flex-wrap gap-2">
                        {p.tags.map((tag) => (
                          <span key={tag} className="px-2.5 py-1 bg-white/5 rounded-lg text-[9px] font-bold uppercase text-slate-400">
                            #{tag}
                          </span>
                        ))}
                      </div>
                    </div>

                    <div className="flex gap-3">
                      <button
                        onClick={() => {
                          setLabContent(p.content);
                          setActiveTab('lab');
                        }}
                        className="flex-grow py-3 bg-purple-600 hover:bg-purple-500 text-white rounded-xl font-black uppercase text-[10px] tracking-widest"
                      >
                        Load into Lab
                      </button>
                      <button
                        onClick={() => copyToClipboard(p.content, p.title)}
                        className="px-4 py-3 bg-white/5 border border-white/10 rounded-xl hover:bg-white/10"
                      >
                        <CopyIcon className="w-4 h-4 text-slate-300" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          ) : (
            <motion.div key="lab" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="grid grid-cols-1 lg:grid-cols-12 gap-8">
              <div className="lg:col-span-8 flex flex-col gap-6">
                <div className="bg-[#08080a] border border-white/10 rounded-[2rem] p-8 flex flex-col gap-4">
                  <div className="flex items-center justify-between border-b border-white/10 pb-4">
                    <div className="flex items-center gap-3">
                      <FileCodeIcon className="w-5 h-5 text-purple-400" />
                      <h2 className="text-base font-black uppercase">System Prompt Canvas</h2>
                    </div>
                    <button
                      onClick={() => setShowHistory((h) => !h)}
                      className="flex items-center gap-2 px-4 py-2 bg-white/5 border border-white/10 rounded-xl text-[10px] font-black uppercase"
                    >
                      <ClipboardListIcon className="w-3.5 h-3.5" /> History ({history.length})
                    </button>
                  </div>

                  {showHistory && history.length > 0 && (
                    <div className="p-4 rounded-2xl bg-white/5 border border-white/10 space-y-2 max-h-40 overflow-y-auto">
                      {history.map((h, i) => (
                        <button
                          key={i}
                          onClick={() => {
                            setLabContent(h.prompt);
                            setSimResponse(h.output);
                            setShowHistory(false);
                          }}
                          className="w-full text-left p-2 rounded-lg hover:bg-white/10 text-xs text-slate-300 truncate"
                        >
                          {h.prompt}
                        </button>
                      ))}
                    </div>
                  )}

                  <textarea
                    value={labContent}
                    onChange={(e) => setLabContent(e.target.value)}
                    placeholder="Construct your system instructions here..."
                    className="w-full h-36 bg-transparent border border-white/10 rounded-xl p-4 text-sm font-medium text-slate-200 resize-none outline-none"
                  />

                  <div>
                    <label className="block text-[10px] font-black uppercase text-slate-400 mb-2">User Test Input</label>
                    <input
                      type="text"
                      value={testInput}
                      onChange={(e) => setTestInput(e.target.value)}
                      placeholder="Enter a test message to evaluate your system prompt..."
                      className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-sm text-white outline-none"
                    />
                  </div>

                  <div className="pt-2 flex items-center justify-between">
                    <div className="text-[10px] font-black text-slate-500 uppercase">
                      {labContent.length} Chars • {labContent.split(/\s+/).filter(Boolean).length} Words
                    </div>
                    <div className="flex gap-3">
                      <button
                        onClick={() => setLabContent('')}
                        className="px-5 py-2.5 border border-white/10 rounded-xl text-[10px] font-black uppercase text-slate-400"
                      >
                        Reset
                      </button>
                      <button
                        onClick={handleRunPrompt}
                        disabled={isSimulating || !labContent.trim()}
                        className="px-8 py-2.5 bg-purple-600 hover:bg-purple-500 disabled:opacity-50 text-white rounded-xl font-black uppercase text-[10px] tracking-widest flex items-center gap-2"
                      >
                        {isSimulating ? <RefreshCcwIcon className="w-4 h-4 animate-spin" /> : <SendIcon className="w-4 h-4" />}
                        {isSimulating ? 'Executing...' : 'Execute Prompt'}
                      </button>
                    </div>
                  </div>
                </div>

                {simResponse && (
                  <div className="p-8 bg-emerald-400/5 border border-emerald-400/20 rounded-[2rem]">
                    <div className="flex items-center justify-between mb-4">
                      <div className="flex items-center gap-3">
                        <SparklesIcon className="w-5 h-5 text-emerald-400" />
                        <h3 className="text-xs font-black uppercase tracking-widest text-emerald-400">Live Model Output</h3>
                      </div>
                      <button
                        onClick={() => copyToClipboard(simResponse, 'Output')}
                        className="text-[10px] font-bold uppercase text-slate-400 hover:text-white"
                      >
                        Copy Output
                      </button>
                    </div>
                    <div className="text-sm text-slate-200 whitespace-pre-wrap leading-relaxed">{simResponse}</div>
                  </div>
                )}
              </div>

              <div className="lg:col-span-4 space-y-6">
                <div className="bg-white/5 border border-white/10 rounded-[2rem] p-8">
                  <h3 className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-6">
                    Click to Inject Prompt Boosters
                  </h3>
                  <div className="space-y-3">
                    {[
                      { name: 'Constraint Extraction', icon: ClipboardListIcon },
                      { name: 'Role Infusion', icon: MessageSquareIcon },
                      { name: 'Step-by-Step Chain', icon: ZapIcon },
                      { name: 'Few-Shot Injection', icon: CodeIcon },
                    ].map((opt) => (
                      <button
                        key={opt.name}
                        onClick={() => applyTransform(opt.name)}
                        className="w-full p-4 bg-white/5 border border-white/10 rounded-2xl text-left hover:border-purple-500/40 transition-all flex items-center justify-between"
                      >
                        <div className="flex items-center gap-3">
                          <opt.icon className="w-4 h-4 text-purple-400" />
                          <span className="text-[10px] font-black uppercase tracking-wider">{opt.name}</span>
                        </div>
                        <span className="text-[10px] font-black text-purple-400">+ Inject</span>
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
};
