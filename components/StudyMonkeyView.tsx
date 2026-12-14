import React, { useState, useEffect, useRef } from 'react';
import { motion } from 'motion/react';
import {
  ArrowLeftIcon, GraduationCapIcon, LightbulbIcon, SparklesIcon,
  CalculatorIcon, HistoryIcon, BookOpenIcon, SendIcon,
  PaperclipIcon, CheckCircleIcon, DownloadIcon
} from './icons';
import { generateContent } from '../services/geminiService';
import { GEMINI_MODEL_FLASH } from '../constants';
import type { AttachedFile } from '../types';

interface Message {
  role: 'user' | 'assistant';
  content: string;
  error?: boolean;
}

interface Subject {
  id: string;
  name: string;
  icon: React.ElementType;
  color: string;
  description: string;
}

const subjects: Subject[] = [
  { id: 'math', name: 'Mathematics', icon: CalculatorIcon, color: 'text-amber-500', description: 'Algebra, Geometry, Calculus & Statistics' },
  { id: 'science', name: 'Science', icon: LightbulbIcon, color: 'text-emerald-500', description: 'Physics, Chemistry, Biology & Earth Sciences' },
  { id: 'english', name: 'English', icon: BookOpenIcon, color: 'text-blue-500', description: 'Literature, Grammar & Essay Writing' },
  { id: 'history', name: 'Social Studies', icon: HistoryIcon, color: 'text-rose-500', description: 'World History, Geography & Civics' },
];

export const StudyMonkeyView: React.FC<{ onBack: () => void }> = ({ onBack }) => {
  const [selectedSubject, setSelectedSubject] = useState<Subject>(subjects[0]);
  const [messages, setMessages] = useState<Message[]>([
    { role: 'assistant', content: "Namaste! I'm your StudyMonkey AI Tutor. Choose a subject or paste any homework problem for clear step-by-step guidance." }
  ]);
  const [input, setInput] = useState('');
  const [attachedFile, setAttachedFile] = useState<AttachedFile | null>(null);
  const [isTyping, setIsTyping] = useState(false);
  const [showAnalytics, setShowAnalytics] = useState(false);
  const [solvedCounts, setSolvedCounts] = useState<Record<string, number>>(() => {
    try {
      const saved = localStorage.getItem('studymonkey_progress_v1');
      return saved ? JSON.parse(saved) : { math: 0, science: 0, english: 0, history: 0 };
    } catch {
      return { math: 0, science: 0, english: 0, history: 0 };
    }
  });
  const chatEndRef = useRef<HTMLDivElement>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const handleSend = async (overrideText?: string) => {
    const promptText = (overrideText ?? input).trim();
    if ((!promptText && !attachedFile) || isTyping) return;

    const userMessage: Message = {
      role: 'user',
      content: promptText || `[Attached Problem: ${attachedFile?.name}]`,
    };
    setMessages((prev) => [...prev, userMessage]);
    if (!overrideText) setInput('');
    setIsTyping(true);

    try {
      const conversationContext = messages
        .slice(-6)
        .map((m) => `${m.role === 'user' ? 'Student' : 'Tutor'}: ${m.content}`)
        .join('\n');

      const res = await generateContent(
        `Subject: ${selectedSubject.name}\n\nRecent context:\n${conversationContext}\n\nStudent question:\n${promptText || 'Solve and explain the attached homework file step by step.'}`,
        attachedFile ? [attachedFile] : [],
        {
          model: GEMINI_MODEL_FLASH,
          temperature: 0.3,
          maxOutputTokens: 2048,
          systemInstruction: `You are StudyMonkey, a patient, crystal-clear AI homework tutor specializing in ${selectedSubject.name}. Break every problem down into numbered steps, highlight key formulas or principles, and verify the final answer.`,
        }
      );

      setMessages((prev) => [...prev, { role: 'assistant', content: res.text || 'Unable to generate explanation.' }]);
      setAttachedFile(null);

      setSolvedCounts((prev) => {
        const next = { ...prev, [selectedSubject.id]: (prev[selectedSubject.id] || 0) + 1 };
        try {
          localStorage.setItem('studymonkey_progress_v1', JSON.stringify(next));
        } catch {
          // ignore
        }
        return next;
      });
    } catch (err: any) {
      setMessages((prev) => [
        ...prev,
        { role: 'assistant', content: err?.message || 'Error contacting tutor service.', error: true },
      ]);
    } finally {
      setIsTyping(false);
    }
  };

  const handleFileAttach = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      const result = String(reader.result || '');
      const base64 = result.includes(',') ? result.split(',')[1] : result;
      setAttachedFile({ name: file.name, type: file.type || 'image/png', base64 });
    };
    reader.readAsDataURL(file);
  };

  const handleExportNotes = () => {
    const markdown = messages
      .map((m) => `### ${m.role === 'user' ? 'Question' : 'Tutor Explanation'}\n\n${m.content}\n`)
      .join('\n---\n\n');
    const blob = new Blob([markdown], { type: 'text/markdown' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `study-notes-${selectedSubject.id}.md`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  const totalSolved = Object.values(solvedCounts).reduce((a: number, b: number) => a + b, 0);

  return (
    <div className="min-h-screen bg-[#fafbfc] text-slate-900 font-sans pb-16">
      <input ref={fileInputRef} type="file" accept="image/*,.pdf,.txt" onChange={handleFileAttach} className="hidden" />

      <header className="bg-white border-b border-slate-200 sticky top-0 z-30 px-6 py-4 shadow-sm">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-4">
            <button onClick={onBack} className="p-2 hover:bg-slate-100 rounded-full transition-colors group">
              <ArrowLeftIcon className="w-5 h-5 text-slate-600 group-hover:-translate-x-0.5 transition-transform" />
            </button>
            <div className="flex items-center gap-3">
              <div className="bg-amber-100 p-2 rounded-2xl">
                <GraduationCapIcon className="w-6 h-6 text-amber-600" />
              </div>
              <div>
                <h1 className="text-xl font-black tracking-tight text-slate-900 leading-none">STUDYMONKEY</h1>
                <p className="text-[9px] font-black text-amber-600 uppercase tracking-widest mt-1">
                  24/7 AI Step-by-Step Homework Tutor
                </p>
              </div>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={handleExportNotes}
              className="px-4 py-2 bg-slate-100 hover:bg-slate-200 rounded-xl text-[10px] font-black uppercase tracking-widest text-slate-700 flex items-center gap-2"
            >
              <DownloadIcon className="w-4 h-4" /> Export Notes
            </button>
            <button
              onClick={() => setShowAnalytics((s) => !s)}
              className="px-5 py-2 bg-slate-900 text-white rounded-xl text-[10px] font-black uppercase tracking-widest"
            >
              Solved: {totalSolved}
            </button>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-6 pt-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          <div className="lg:col-span-8 flex flex-col gap-6">
            <div className="bg-white border border-slate-200 rounded-[2rem] shadow-xl flex flex-col h-[640px] overflow-hidden">
              <div className="p-6 border-b border-slate-100 flex items-center justify-between bg-slate-50/70">
                <div className="flex items-center gap-4">
                  <div className="w-11 h-11 bg-amber-400 rounded-2xl flex items-center justify-center shadow">
                    <GraduationCapIcon className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h3 className="text-base font-black text-slate-900">AI Study Tutor — {selectedSubject.name}</h3>
                    <p className="text-[10px] text-slate-500 font-bold uppercase tracking-widest">
                      {selectedSubject.description}
                    </p>
                  </div>
                </div>
                <button
                  onClick={() => fileInputRef.current?.click()}
                  className="px-3 py-2 bg-white border border-slate-200 rounded-xl text-xs font-bold text-slate-700 hover:bg-slate-100 flex items-center gap-2"
                >
                  <PaperclipIcon className="w-4 h-4" /> Attach Problem
                </button>
              </div>

              <div className="flex-grow p-6 overflow-y-auto space-y-6 bg-slate-50/30">
                {messages.map((msg, idx) => (
                  <motion.div
                    key={idx}
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
                  >
                    <div
                      className={`max-w-[82%] p-5 rounded-2xl text-sm leading-relaxed whitespace-pre-wrap ${
                        msg.role === 'user'
                          ? 'bg-slate-900 text-white rounded-tr-none shadow-md'
                          : msg.error
                          ? 'bg-rose-50 border border-rose-200 text-rose-700 rounded-tl-none'
                          : 'bg-white border border-slate-200 text-slate-800 rounded-tl-none shadow-sm'
                      }`}
                    >
                      {msg.content}
                    </div>
                  </motion.div>
                ))}
                {isTyping && (
                  <div className="flex justify-start">
                    <div className="bg-white border border-slate-200 px-4 py-3 rounded-2xl text-xs font-bold text-slate-400">
                      Working through steps...
                    </div>
                  </div>
                )}
                <div ref={chatEndRef} />
              </div>

              <div className="p-6 border-t border-slate-100 bg-white">
                {attachedFile && (
                  <div className="mb-3 px-4 py-2 bg-amber-50 border border-amber-200 rounded-xl flex items-center justify-between text-xs text-amber-800">
                    <span>Attached: {attachedFile.name}</span>
                    <button onClick={() => setAttachedFile(null)} className="font-bold uppercase">Remove</button>
                  </div>
                )}
                <div className="flex items-center gap-3">
                  <input
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                    onKeyDown={(e) => e.key === 'Enter' && handleSend()}
                    placeholder={`Ask a ${selectedSubject.name} question...`}
                    className="flex-grow bg-slate-50 border-2 border-slate-100 rounded-2xl py-4 px-5 text-sm font-bold text-slate-800 placeholder:text-slate-400 focus:border-amber-400 outline-none"
                  />
                  <button
                    onClick={() => handleSend()}
                    disabled={isTyping || (!input.trim() && !attachedFile)}
                    className="p-4 bg-amber-500 hover:bg-amber-600 disabled:opacity-40 rounded-2xl text-white transition-all shadow-lg"
                  >
                    <SendIcon className="w-5 h-5" />
                  </button>
                </div>
                <div className="mt-4 flex flex-wrap items-center justify-center gap-6">
                  {[
                    'Step-by-Step Solutions',
                    'Formula Breakdown',
                    'Essay Critique',
                  ].map((label) => (
                    <div key={label} className="flex items-center gap-1.5">
                      <CheckCircleIcon className="w-3.5 h-3.5 text-emerald-500" />
                      <span className="text-[10px] font-black uppercase text-slate-500 tracking-wider">{label}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-4 space-y-6">
            <div className="bg-white border border-slate-200 rounded-[2rem] p-8 shadow-sm">
              <h3 className="text-[10px] font-black text-slate-400 uppercase tracking-[0.3em] mb-5">CHOOSE SUBJECT</h3>
              <div className="space-y-3">
                {subjects.map((sub) => (
                  <button
                    key={sub.id}
                    onClick={() => setSelectedSubject(sub)}
                    className={`w-full p-4 rounded-2xl border transition-all flex items-center gap-4 text-left ${
                      selectedSubject.id === sub.id
                        ? 'bg-slate-900 border-slate-900 text-white shadow-lg'
                        : 'bg-slate-50 border-slate-100 hover:bg-slate-100 text-slate-900'
                    }`}
                  >
                    <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${selectedSubject.id === sub.id ? 'bg-white/10' : 'bg-white'}`}>
                      <sub.icon className={`w-5 h-5 ${selectedSubject.id === sub.id ? 'text-white' : sub.color}`} />
                    </div>
                    <div className="min-w-0 flex-grow">
                      <div className="text-xs font-black uppercase">{sub.name}</div>
                      <div className="text-[10px] text-slate-400 truncate">{sub.description}</div>
                    </div>
                    <span className="text-[10px] font-black px-2 py-0.5 rounded bg-amber-500/20 text-amber-500">
                      {solvedCounts[sub.id] || 0}
                    </span>
                  </button>
                ))}
              </div>
            </div>

            {showAnalytics && (
              <div className="bg-indigo-600 rounded-[2rem] p-8 text-white shadow-xl space-y-4">
                <div className="flex items-center gap-2">
                  <SparklesIcon className="w-5 h-5" />
                  <h4 className="text-base font-black uppercase">Study Progress Breakdown</h4>
                </div>
                {subjects.map((sub) => (
                  <div key={sub.id} className="space-y-1">
                    <div className="flex justify-between text-xs font-bold">
                      <span>{sub.name}</span>
                      <span>{solvedCounts[sub.id] || 0} solved</span>
                    </div>
                    <div className="h-2 bg-white/20 rounded-full overflow-hidden">
                      <div
                        className="h-full bg-white"
                        style={{ width: `${Math.min(100, (solvedCounts[sub.id] || 0) * 15)}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            )}

            <div className="bg-amber-50 border border-amber-200 rounded-[2rem] p-6 space-y-3">
              <div className="text-[10px] font-black uppercase tracking-widest text-amber-800">Quick Practice Prompts</div>
              {[
                'Solve x^2 - 7x + 12 = 0 using factoring and quadratic formula',
                'Explain Newton’s Third Law with two real-world examples',
                'Give me feedback on a thesis statement about renewable energy',
              ].map((sample) => (
                <button
                  key={sample}
                  onClick={() => handleSend(sample)}
                  className="w-full text-left p-3 rounded-xl bg-white border border-amber-200/70 text-xs font-medium text-amber-900 hover:bg-amber-100/60 transition-colors"
                >
                  {sample}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
