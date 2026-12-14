import React, { useState, useEffect } from 'react';
import {
  CursorIcon, ExternalLinkIcon, CodeIcon, SparklesIcon,
  RefreshCwIcon, CopyIcon, DownloadIcon, CheckIcon, UploadIcon
} from './icons';
import { generateContent } from '../services/geminiService';
import { GEMINI_MODEL_FLASH } from '../constants';

type ActionMode = 'refactor' | 'bugfix' | 'explain' | 'docs';

interface CodeSession {
  id: string;
  language: string;
  mode: ActionMode;
  instruction: string;
  code: string;
  output: string;
  createdAt: string;
}

const STORAGE_KEY = 'cursor_workbench_v1';

const STARTER_CODE = `export async function fetchUserOrders(userId: string) {
  const res = await fetch('/api/orders?user=' + userId);
  const data = await res.json();
  return data.filter((item: any) => item.status == 'paid');
}`;

export const CursorView: React.FC = () => {
  const [language, setLanguage] = useState('TypeScript / React');
  const [mode, setMode] = useState<ActionMode>('refactor');
  const [code, setCode] = useState(STARTER_CODE);
  const [instruction, setInstruction] = useState('Add proper error handling, strict types, and abort timeout.');
  const [output, setOutput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);
  const [history, setHistory] = useState<CodeSession[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) return JSON.parse(saved);
    } catch {
      // ignore
    }
    return [];
  });

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(history.slice(0, 12)));
    } catch {
      // ignore
    }
  }, [history]);



  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        setCode(reader.result);
      }
    };
    reader.readAsText(file);
  };

  const runPairProgrammer = async () => {
    if (!code.trim()) {
      setError('Paste or upload source code first.');
      return;
    }
    setIsLoading(true);
    setError(null);

    const modeDirectives: Record<ActionMode, string> = {
      refactor: 'Refactor and improve this code cleanly while preserving behavior. Return the updated code and a brief list of improvements.',
      bugfix: 'Perform a deep bug, security, edge-case, and lint audit. List exact issues found and provide the corrected code.',
      explain: 'Explain the execution flow, complexity, and potential side effects clearly step by step.',
      docs: 'Add comprehensive JSDoc / docstrings, parameter descriptions, and usage examples for this code.',
    };

    try {
      const prompt = `Language: ${language}
Task: ${modeDirectives[mode]}
Extra user instruction: ${instruction || 'None'}

Source Code:
\`\`\`
${code}
\`\`\``;

      const res = await generateContent(prompt, [], {
        model: GEMINI_MODEL_FLASH,
        temperature: 0.2,
        maxOutputTokens: 4096,
        systemInstruction: 'You are an expert AI pair programmer embedded in a modern IDE. Be concise, accurate, and actionable.'
      });

      setOutput(res.text);
      setHistory((prev) => [
        {
          id: `${Date.now()}`,
          language,
          mode,
          instruction,
          code,
          output: res.text,
          createdAt: new Date().toLocaleTimeString(),
        },
        ...prev.slice(0, 11),
      ]);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'AI analysis failed');
    } finally {
      setIsLoading(false);
    }
  };

  const copyOutput = () => {
    if (!output) return;
    navigator.clipboard.writeText(output);
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  };

  const downloadOutput = () => {
    if (!output) return;
    const blob = new Blob([output], { type: 'text/markdown;charset=utf-8' });
    const link = document.createElement('a');
    link.href = URL.createObjectURL(blob);
    link.download = `ai-code-${mode}.md`;
    link.click();
    URL.revokeObjectURL(link.href);
  };

  return (
    <div className="min-h-full bg-app p-6 md:p-10">
      <div className="max-w-7xl mx-auto space-y-8">
        <div className="bg-surface border border-border-primary rounded-3xl p-6 md:p-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-6 shadow-sm">
          <div className="flex items-center gap-5">
            <div className="w-16 h-16 rounded-2xl bg-app border border-border-secondary flex items-center justify-center shadow-sm shrink-0">
              <CursorIcon className="w-10 h-10 text-primary" />
            </div>
            <div>
              <h1 className="text-2xl md:text-3xl font-bold text-primary">Cursor AI Pair-Programmer Workbench</h1>
              <p className="text-secondary text-sm max-w-2xl mt-1">
                Live inline code refactoring, bug & security audit, codebase explanation, and doc generation powered by Gemini.
              </p>
            </div>
          </div>
          <a
            href="https://cursor.com/"
            target="_blank"
            rel="noopener noreferrer"
            className="bg-accent hover:bg-accent-hover text-white font-semibold py-2.5 px-5 rounded-xl flex items-center gap-2 transition-colors shrink-0 text-sm"
          >
            <ExternalLinkIcon className="w-4 h-4" />
            <span>Visit Cursor Website</span>
          </a>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <div className="lg:col-span-6 bg-surface border border-border-primary rounded-3xl p-6 space-y-4 shadow-sm">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-2">
                <CodeIcon className="w-5 h-5 text-accent" />
                <span className="font-bold text-primary text-sm">Source Buffer</span>
              </div>
              <div className="flex items-center gap-2">
                <select
                  value={language}
                  onChange={(e) => setLanguage(e.target.value)}
                  className="bg-app border border-border-primary rounded-xl px-3 py-1.5 text-xs font-semibold text-primary"
                >
                  <option>TypeScript / React</option>
                  <option>JavaScript (Node.js)</option>
                  <option>Python</option>
                  <option>Go</option>
                  <option>SQL</option>
                  <option>Rust</option>
                </select>
                <label className="cursor-pointer px-3 py-1.5 bg-app hover:bg-slate-100 border border-border-primary rounded-xl text-xs font-semibold text-primary flex items-center gap-1.5">
                  <UploadIcon className="w-3.5 h-3.5" />
                  Load File
                  <input type="file" accept=".ts,.tsx,.js,.jsx,.py,.go,.sql,.rs,.txt" onChange={handleFileUpload} className="hidden" />
                </label>
              </div>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
              {([
                { id: 'refactor', label: 'Inline Edit' },
                { id: 'bugfix', label: 'Bug & Lint Fix' },
                { id: 'explain', label: 'Explain Code' },
                { id: 'docs', label: 'Generate Docs' },
              ] as const).map((item) => (
                <button
                  key={item.id}
                  onClick={() => setMode(item.id)}
                  className={`py-2 px-3 rounded-xl text-xs font-bold transition-all border ${
                    mode === item.id
                      ? 'bg-accent text-white border-accent shadow-sm'
                      : 'bg-app text-secondary border-border-primary hover:text-primary'
                  }`}
                >
                  {item.label}
                </button>
              ))}
            </div>

            <textarea
              value={code}
              onChange={(e) => setCode(e.target.value)}
              rows={13}
              spellCheck={false}
              placeholder="Paste your code here..."
              className="w-full bg-slate-950 text-emerald-300 font-mono text-xs p-4 rounded-2xl border border-slate-800 focus:outline-none focus:ring-2 focus:ring-accent"
            />

            <div className="flex flex-col sm:flex-row gap-3">
              <input
                value={instruction}
                onChange={(e) => setInstruction(e.target.value)}
                placeholder="Custom prompt (e.g. optimize O(n^2) loop, convert to async/await)..."
                className="flex-grow bg-app border border-border-primary rounded-xl px-4 py-2.5 text-sm text-primary focus:outline-none focus:ring-2 focus:ring-accent"
              />
              <button
                onClick={runPairProgrammer}
                disabled={isLoading}
                className="px-6 py-2.5 bg-accent hover:bg-accent-hover disabled:opacity-50 text-white font-bold rounded-xl text-sm flex items-center justify-center gap-2 transition-all shrink-0"
              >
                {isLoading ? <RefreshCwIcon className="w-4 h-4 animate-spin" /> : <SparklesIcon className="w-4 h-4" />}
                {isLoading ? 'Running...' : 'Run AI Action'}
              </button>
            </div>
            {error && <p className="text-xs text-rose-600 font-semibold">{error}</p>}
          </div>

          <div className="lg:col-span-6 bg-surface border border-border-primary rounded-3xl p-6 flex flex-col shadow-sm">
            <div className="flex items-center justify-between pb-4 border-b border-border-primary">
              <span className="font-bold text-primary text-sm">AI Review & Diff Output</span>
              <div className="flex items-center gap-2">
                <button
                  onClick={copyOutput}
                  disabled={!output}
                  className="px-3 py-1.5 rounded-xl bg-app border border-border-primary text-xs font-semibold text-primary disabled:opacity-40 flex items-center gap-1.5 hover:bg-slate-100"
                >
                  {copied ? <CheckIcon className="w-3.5 h-3.5 text-emerald-600" /> : <CopyIcon className="w-3.5 h-3.5" />}
                  {copied ? 'Copied' : 'Copy'}
                </button>
                <button
                  onClick={downloadOutput}
                  disabled={!output}
                  className="px-3 py-1.5 rounded-xl bg-app border border-border-primary text-xs font-semibold text-primary disabled:opacity-40 flex items-center gap-1.5 hover:bg-slate-100"
                >
                  <DownloadIcon className="w-3.5 h-3.5" />
                  Export
                </button>
              </div>
            </div>

            <div className="flex-grow mt-4 overflow-auto min-h-[320px] max-h-[460px] bg-app rounded-2xl p-4 border border-border-primary">
              {output ? (
                <pre className="whitespace-pre-wrap text-xs font-mono text-primary leading-relaxed">{output}</pre>
              ) : (
                <div className="h-full flex flex-col items-center justify-center text-center text-secondary py-12">
                  <SparklesIcon className="w-10 h-10 opacity-30 mb-3" />
                  <p className="text-sm font-medium">Choose a mode and click Run AI Action to inspect results.</p>
                </div>
              )}
            </div>

            {history.length > 0 && (
              <div className="mt-4 pt-4 border-t border-border-primary">
                <p className="text-[11px] font-bold uppercase tracking-wider text-secondary mb-2">Recent Runs</p>
                <div className="flex gap-2 overflow-x-auto pb-1">
                  {history.slice(0, 5).map((item) => (
                    <button
                      key={item.id}
                      onClick={() => {
                        setCode(item.code);
                        setOutput(item.output);
                        setMode(item.mode);
                        setLanguage(item.language);
                      }}
                      className="px-3 py-1.5 bg-app border border-border-primary rounded-xl text-xs text-primary hover:border-accent shrink-0"
                    >
                      {item.mode.toUpperCase()} • {item.createdAt}
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
