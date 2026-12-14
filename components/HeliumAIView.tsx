import React, { useState, useRef } from 'react';
import { motion } from 'motion/react';
import {
  ArrowLeftIcon, SparklesIcon, GlobeIcon,
  ZapIcon, TerminalIcon, CpuIcon,
  LayersIcon, ShieldIcon, ActivityIcon,
  RobotIcon, PaperclipIcon
} from './icons';
import { generateContent } from '../services/geminiService';
import { GEMINI_MODEL_FLASH } from '../constants';
import type { AttachedFile } from '../types';

interface ModelInfo {
  id: string;
  name: string;
  provider: string;
  description: string;
  systemHint: string;
}

const PERSONAS: ModelInfo[] = [
  {
    id: 'hydrogen',
    name: 'Gemini 4 Hydrogen',
    provider: 'Fast Reasoning',
    description: 'High-speed balanced enterprise reasoning and summarization.',
    systemHint: 'You are Helium Sidekick running on Gemini 4 Hydrogen. Give concise, structured, actionable answers.',
  },
  {
    id: 'architect',
    name: 'Systems Architect',
    provider: 'Code & Infra',
    description: 'Focused on clean TypeScript, APIs, cloud architecture, and debugging.',
    systemHint: 'You are a Principal Systems Architect. Provide production-grade code, edge cases, and clear technical trade-offs.',
  },
  {
    id: 'strategist',
    name: 'Growth Strategist',
    provider: 'Business & GTM',
    description: 'Market entry, pitch decks, financial unit economics, and copy.',
    systemHint: 'You are an Indian & Global Enterprise Growth Strategist. Frame recommendations with metrics, risks, and action items.',
  },
  {
    id: 'analyst',
    name: 'Research Analyst',
    provider: 'Web Grounded',
    description: 'Real-time search synthesis with cited sources.',
    systemHint: 'You are a thorough Research Analyst. Use grounded facts and summarize key insights cleanly.',
  },
];

export const HeliumAIView: React.FC<{ onBack: () => void }> = ({ onBack }) => {
  const [selectedModel, setSelectedModel] = useState<ModelInfo>(PERSONAS[0]);
  const [activeMode, setActiveMode] = useState<'standard' | 'web' | 'code' | 'vault'>('standard');
  const [query, setQuery] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [attachedFile, setAttachedFile] = useState<AttachedFile | null>(null);
  const [chatHistory, setChatHistory] = useState<
    { role: 'user' | 'ai'; text: string; sources?: { uri: string; title: string }[]; error?: string }[]
  >([]);
  const [vaultNotes, setVaultNotes] = useState<string[]>(() => {
    try {
      const saved = localStorage.getItem('helium_vault_notes_v1');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  const handleSend = async (overrideQuery?: string) => {
    const promptText = (overrideQuery ?? query).trim();
    if ((!promptText && !attachedFile) || isLoading) return;

    setChatHistory((prev) => [...prev, { role: 'user', text: promptText || `[File: ${attachedFile?.name}]` }]);
    if (!overrideQuery) setQuery('');
    setIsLoading(true);

    try {
      const modeInstruction =
        activeMode === 'code'
          ? ' Format code clearly with runnable snippets and complexity notes.'
          : activeMode === 'web'
          ? ' Use live Google Search grounding when up-to-date facts are helpful.'
          : '';

      const res = await generateContent(
        promptText || 'Analyze the attached file in detail.',
        attachedFile ? [attachedFile] : [],
        {
          model: GEMINI_MODEL_FLASH,
          temperature: 0.4,
          maxOutputTokens: 4096,
          systemInstruction: `${selectedModel.systemHint}${modeInstruction}`,
          tools: activeMode === 'web' || selectedModel.id === 'analyst' ? ['googleSearch'] : undefined,
        }
      );

      setChatHistory((prev) => [
        ...prev,
        { role: 'ai', text: res.text || 'No response received.', sources: res.sources },
      ]);
      setAttachedFile(null);
    } catch (err: any) {
      setChatHistory((prev) => [
        ...prev,
        { role: 'ai', text: err?.message || 'Request failed.', error: err?.message },
      ]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleFileAttach = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      const result = String(reader.result || '');
      const base64 = result.includes(',') ? result.split(',')[1] : result;
      setAttachedFile({
        name: file.name,
        type: file.type || 'text/plain',
        base64,
      });
    };
    reader.readAsDataURL(file);
  };

  const saveToVault = (text: string) => {
    const next = [text, ...vaultNotes].slice(0, 20);
    setVaultNotes(next);
    try {
      localStorage.setItem('helium_vault_notes_v1', JSON.stringify(next));
    } catch {
      // ignore
    }
  };

  return (
    <div className="min-h-screen bg-[#020203] text-white pt-10 pb-12 px-6 relative overflow-hidden font-sans">
      <input ref={fileInputRef} type="file" onChange={handleFileAttach} className="hidden" />
      <div className="fixed inset-0 pointer-events-none z-0">
        <div className="absolute top-[-10%] right-[-10%] w-[70%] h-[70%] bg-blue-600/10 blur-[180px] rounded-full"></div>
      </div>

      <div className="max-w-7xl mx-auto relative z-10 h-full flex flex-col">
        <header className="flex flex-col md:flex-row items-center justify-between mb-10 gap-6">
          <div className="flex items-center gap-6">
            <button
              onClick={onBack}
              className="p-4 bg-white/5 rounded-2xl hover:bg-white/10 transition-all border border-white/10 group"
            >
              <ArrowLeftIcon className="w-6 h-6 group-hover:-translate-x-1 transition-transform" />
            </button>
            <div>
              <div className="flex items-center gap-4">
                <h1 className="text-3xl md:text-4xl font-black tracking-tighter uppercase text-white flex items-center gap-3">
                  HELIUM AI
                  <SparklesIcon className="w-8 h-8 text-blue-500" />
                </h1>
                <div className="px-3 py-1 bg-white/5 border border-white/10 rounded-full text-[10px] font-black uppercase tracking-widest text-blue-400">
                  LIVE SIDEKICK
                </div>
              </div>
              <span className="text-[10px] font-bold text-slate-400 uppercase tracking-[0.4em] mt-1 block">
                Integrated Multi-Mode Intelligence Layer
              </span>
            </div>
          </div>

          <div className="flex items-center gap-4">
            <div className="text-right">
              <div className="text-[10px] font-black tracking-widest text-emerald-400 uppercase flex items-center gap-2">
                <ActivityIcon className="w-3 h-3" />
                Gemini Server Relay Ready
              </div>
              <div className="text-[9px] font-bold text-slate-400 mt-1 uppercase">
                Mode: {activeMode.toUpperCase()}
              </div>
            </div>
            <div className="w-11 h-11 rounded-2xl bg-gradient-to-br from-blue-500 to-indigo-600 flex items-center justify-center">
              <RobotIcon className="w-6 h-6 text-white" />
            </div>
          </div>
        </header>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 flex-grow">
          <div className="lg:col-span-3 space-y-6">
            <div className="bg-white/5 border border-white/10 rounded-[2rem] p-6">
              <h3 className="text-[10px] font-black text-slate-400 uppercase tracking-[0.3em] mb-4">Persona Matrix</h3>
              <div className="space-y-3">
                {PERSONAS.map((model) => (
                  <button
                    key={model.id}
                    onClick={() => setSelectedModel(model)}
                    className={`w-full p-4 rounded-2xl border transition-all text-left flex items-center gap-3 ${
                      selectedModel.id === model.id
                        ? 'bg-blue-500/15 border-blue-500/50'
                        : 'bg-transparent border-white/5 hover:border-white/20'
                    }`}
                  >
                    <div className="w-9 h-9 rounded-xl bg-white/5 flex items-center justify-center flex-shrink-0">
                      <CpuIcon className="w-4 h-4 text-blue-400" />
                    </div>
                    <div>
                      <div className="text-xs font-black uppercase text-white">{model.name}</div>
                      <div className="text-[9px] font-bold text-slate-400 uppercase">{model.provider}</div>
                    </div>
                  </button>
                ))}
              </div>
            </div>

            {activeMode === 'vault' && (
              <div className="bg-white/5 border border-white/10 rounded-[2rem] p-6 space-y-3">
                <div className="flex items-center justify-between">
                  <h4 className="text-[10px] font-black uppercase tracking-widest text-rose-400">Local Vault ({vaultNotes.length})</h4>
                  {vaultNotes.length > 0 && (
                    <button
                      onClick={() => {
                        setVaultNotes([]);
                        localStorage.removeItem('helium_vault_notes_v1');
                      }}
                      className="text-[9px] uppercase text-slate-400 hover:text-white"
                    >
                      Clear
                    </button>
                  )}
                </div>
                {vaultNotes.length === 0 ? (
                  <p className="text-xs text-slate-500">Save any AI response to keep it in your quick-reference vault.</p>
                ) : (
                  <div className="space-y-2 max-h-48 overflow-y-auto">
                    {vaultNotes.map((n, idx) => (
                      <div key={idx} className="p-3 rounded-xl bg-black/40 border border-white/5 text-[11px] text-slate-300 line-clamp-3">
                        {n}
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}
          </div>

          <div className="lg:col-span-9 flex flex-col gap-6">
            <div className="bg-white/5 border border-white/10 rounded-[2.5rem] p-8 flex-grow flex flex-col min-h-[460px]">
              <div className="flex-grow space-y-5 overflow-y-auto max-h-[500px] pr-2">
                {chatHistory.length === 0 ? (
                  <div className="h-full flex flex-col items-center justify-center text-center py-12">
                    <div className="w-16 h-16 bg-white/5 rounded-2xl flex items-center justify-center text-blue-400 border border-white/10 mb-6">
                      <LayersIcon className="w-8 h-8" />
                    </div>
                    <h2 className="text-2xl font-black italic tracking-tight mb-6">How can I assist your workflow?</h2>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 max-w-lg w-full">
                      {[
                        'Draft a Series-A investor pitch outline for an Indian AI SaaS',
                        'Summarize pros and cons of microservices vs modular monolith',
                        'Write a clean TypeScript rate-limiter middleware for Express',
                        'Analyze top digital growth channels for B2B startups in 2026',
                      ].map((hint) => (
                        <button
                          key={hint}
                          onClick={() => handleSend(hint)}
                          className="p-4 bg-white/5 border border-white/10 rounded-2xl text-xs font-bold text-slate-300 hover:text-white hover:border-blue-500/40 transition-all text-left"
                        >
                          {hint}
                        </button>
                      ))}
                    </div>
                  </div>
                ) : (
                  chatHistory.map((chat, i) => (
                    <motion.div
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      key={i}
                      className={`flex ${chat.role === 'user' ? 'justify-end' : 'justify-start'}`}
                    >
                      <div
                        className={`max-w-[85%] p-5 rounded-2xl border ${
                          chat.role === 'user'
                            ? 'bg-blue-600/20 border-blue-500/30 text-blue-50'
                            : chat.error
                            ? 'bg-rose-500/15 border-rose-500/40 text-rose-200'
                            : 'bg-white/5 border-white/10 text-slate-200'
                        }`}
                      >
                        <div className="flex items-center justify-between gap-4 text-[9px] font-black uppercase tracking-widest mb-2 opacity-60">
                          <span>{chat.role === 'user' ? 'YOU' : selectedModel.name.toUpperCase()}</span>
                          {chat.role === 'ai' && !chat.error && (
                            <button onClick={() => saveToVault(chat.text)} className="hover:text-blue-400">
                              + Save to Vault
                            </button>
                          )}
                        </div>
                        <p className="text-sm whitespace-pre-wrap leading-relaxed">{chat.text}</p>
                        {chat.sources && chat.sources.length > 0 && (
                          <div className="mt-3 pt-3 border-t border-white/10 flex flex-wrap gap-2">
                            {chat.sources.slice(0, 4).map((s, idx) => (
                              <a
                                key={idx}
                                href={s.uri}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="text-[10px] px-2.5 py-1 bg-blue-500/20 rounded-lg text-blue-300 hover:underline"
                              >
                                {s.title}
                              </a>
                            ))}
                          </div>
                        )}
                      </div>
                    </motion.div>
                  ))
                )}
              </div>

              {attachedFile && (
                <div className="mt-3 px-4 py-2 bg-blue-500/15 border border-blue-500/30 rounded-xl flex items-center justify-between text-xs text-blue-200">
                  <span>Attached: {attachedFile.name}</span>
                  <button onClick={() => setAttachedFile(null)} className="font-bold uppercase text-[10px]">
                    Remove
                  </button>
                </div>
              )}

              <div className="mt-6 bg-[#0c0e12] border border-white/10 rounded-[2rem] p-2.5 flex items-center gap-2">
                <button
                  onClick={() => fileInputRef.current?.click()}
                  title="Attach file for analysis"
                  className="p-3 bg-white/5 rounded-2xl text-slate-400 hover:text-white transition-colors"
                >
                  <PaperclipIcon className="w-5 h-5" />
                </button>
                <input
                  type="text"
                  placeholder={`Message ${selectedModel.name}...`}
                  className="bg-transparent border-none outline-none text-sm font-bold w-full text-white placeholder:text-slate-600 px-3"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  onKeyDown={(e) => e.key === 'Enter' && handleSend()}
                />
                <button
                  onClick={() => handleSend()}
                  disabled={isLoading || (!query.trim() && !attachedFile)}
                  className="px-6 py-3 bg-blue-600 text-white rounded-2xl font-black uppercase text-[10px] tracking-widest hover:bg-blue-500 disabled:opacity-50 flex items-center gap-2"
                >
                  {isLoading ? 'Running...' : 'Execute'}
                  <ZapIcon className="w-4 h-4" />
                </button>
              </div>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {[
                { id: 'web' as const, label: 'Web Grounding', icon: GlobeIcon, color: 'text-cyan-400' },
                { id: 'code' as const, label: 'Code Mode', icon: TerminalIcon, color: 'text-emerald-400' },
                { id: 'standard' as const, label: 'File Analysis', icon: LayersIcon, color: 'text-amber-400', action: () => fileInputRef.current?.click() },
                { id: 'vault' as const, label: 'Vault Access', icon: ShieldIcon, color: 'text-rose-400' },
              ].map((tool) => (
                <button
                  key={tool.id}
                  onClick={() => {
                    setActiveMode(tool.id);
                    tool.action?.();
                  }}
                  className={`p-4 rounded-2xl border transition-all flex items-center gap-3 ${
                    activeMode === tool.id
                      ? 'bg-white/10 border-blue-500/50'
                      : 'bg-white/5 border-white/10 hover:border-white/25'
                  }`}
                >
                  <tool.icon className={`w-5 h-5 ${tool.color}`} />
                  <span className="text-[10px] font-black uppercase tracking-widest">{tool.label}</span>
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
