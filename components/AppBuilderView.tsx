import React, { useState, useMemo } from 'react';
import { DesktopIcon, CodeIcon, RefreshCwIcon, PlayIcon, DownloadIcon, CheckIcon, CopyIcon } from './icons';
import { ResultDisplay } from './ResultDisplay';
import { generateContent } from '../services/geminiService';
import { GEMINI_MODEL_FLASH } from '../constants';
import type { Conversation } from '../types';

const extractCodeBlock = (markdown: string): string => {
  const match = markdown.match(/```(?:tsx|jsx|typescript|javascript|html)?\s*([\s\S]*?)```/i);
  return (match ? match[1] : markdown).trim();
};

const buildPreviewHtml = (markdown: string): string => {
  const rawCode = extractCodeBlock(markdown);
  if (!rawCode) {
    return '<html><body style="font-family:sans-serif;padding:24px;color:#334155;">No code generated yet.</body></html>';
  }

  // If raw HTML document was returned, render directly
  if (/^\s*<!doctype html|^\s*<html/i.test(rawCode)) {
    return rawCode;
  }

  // Strip module import/export statements so Babel standalone UMD can evaluate GeneratedApp cleanly
  const cleanedCode = rawCode
    .replace(/^import\s+[\s\S]*?from\s+['"][^'"]+['"];?\s*$/gm, '')
    .replace(/^import\s+['"][^'"]+['"];?\s*$/gm, '')
    .replace(/export\s+default\s+/g, '')
    .replace(/export\s+(const|function|class)\s+/g, '$1 ');

  return `<!DOCTYPE html>
<html>
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1" />
  <script src="https://cdn.tailwindcss.com"></script>
  <script crossorigin src="https://unpkg.com/react@18/umd/react.production.min.js"></script>
  <script crossorigin src="https://unpkg.com/react-dom@18/umd/react-dom.production.min.js"></script>
  <script src="https://unpkg.com/@babel/standalone/babel.min.js"></script>
  <style>
    body { margin: 0; font-family: ui-sans-serif, system-ui, sans-serif; background: #f8fafc; color: #0f172a; }
    #preview-error { display: none; margin: 20px; padding: 16px; border-radius: 12px; background: #fef2f2; border: 1px solid #fecaca; color: #991b1b; font-size: 13px; white-space: pre-wrap; }
  </style>
</head>
<body>
  <div id="root"></div>
  <pre id="preview-error"></pre>
  <script>
    const { useState, useEffect, useRef, useMemo, useCallback, useReducer, Fragment } = React;
    // Lightweight icon shim for lucide-react names inside preview
    const __mkIcon = (name) => function ShimIcon(props) {
      return React.createElement('span', {
        className: props && props.className ? props.className + ' inline-flex items-center justify-center' : 'inline-flex items-center justify-center',
        style: { width: '1em', height: '1em', fontSize: '0.85em', border: '1px solid currentColor', borderRadius: '4px' },
        title: name
      }, name.slice(0, 1));
    };
    const IconProxy = new Proxy({}, { get: (_, prop) => __mkIcon(String(prop)) });
    window.onerror = function(msg) {
      const box = document.getElementById('preview-error');
      box.style.display = 'block';
      box.textContent = 'Preview Runtime Notice: ' + msg;
    };
  </script>
  <script type="text/babel" data-presets="react,typescript">
    try {
      ${cleanedCode}
      const RootComp = typeof GeneratedApp !== 'undefined' ? GeneratedApp : (typeof App !== 'undefined' ? App : null);
      if (!RootComp) {
        throw new Error('Component GeneratedApp not found in generated output.');
      }
      ReactDOM.createRoot(document.getElementById('root')).render(<RootComp />);
    } catch (err) {
      const box = document.getElementById('preview-error');
      box.style.display = 'block';
      box.textContent = 'Preview Render Error: ' + (err && err.message ? err.message : String(err));
    }
  </script>
</body>
</html>`;
};

const STARTER_IDEAS = [
  'A personal finance tracker with category breakdown bars and expense list',
  'A Pomodoro focus timer with task checklist and session counter',
  'An invoice builder with line items, GST calculation, and total summary',
];

export const AppBuilderView: React.FC = () => {
  const [prompt, setPrompt] = useState('');
  const [isGenerating, setIsGenerating] = useState(false);
  const [result, setResult] = useState<Conversation | null>(null);
  const [activeTab, setActiveTab] = useState<'preview' | 'code'>('preview');
  const [copied, setCopied] = useState(false);

  const generateApp = async () => {
    if (!prompt.trim()) return;
    setIsGenerating(true);

    try {
      const systemPrompt = `You are an expert React and Tailwind developer.
Generate a single-file interactive React component named 'GeneratedApp' using Tailwind CSS for styling.

Rules:
1. Return ONLY the code inside one \`\`\`tsx ... \`\`\` markdown code block.
2. Do NOT import external packages (use React hooks from global React: useState, useEffect, useMemo, useRef). Use simple inline SVGs or unicode symbols instead of external icon libraries.
3. Name the root component function/const 'GeneratedApp' and export it as default.
4. Make all interactive buttons, forms, filters, and state updates genuinely functional.`;

      const response = await generateContent(prompt, [], {
        model: GEMINI_MODEL_FLASH,
        temperature: 0.4,
        maxOutputTokens: 8192,
        systemInstruction: systemPrompt
      });

      setResult({
        userQuery: prompt,
        aiResponse: response.text || 'Failed to generate code.',
        sources: response.sources,
        files: []
      });
      setActiveTab('preview');
    } catch (error) {
      console.error(error);
      setResult({
        userQuery: prompt,
        aiResponse: 'Error generating app. Please try again.',
        sources: [],
        files: [],
        error: (error as Error).message
      });
      setActiveTab('code');
    } finally {
      setIsGenerating(false);
    }
  };

  const previewHtml = useMemo(() => (result?.aiResponse ? buildPreviewHtml(result.aiResponse) : ''), [result]);

  const handleDownload = () => {
    if (!result?.aiResponse) return;
    const code = extractCodeBlock(result.aiResponse);
    const blob = new Blob([code], { type: 'text/plain;charset=utf-8' });
    const link = document.createElement('a');
    link.href = URL.createObjectURL(blob);
    link.download = 'GeneratedApp.tsx';
    link.click();
    URL.revokeObjectURL(link.href);
  };

  const handleCopyCode = () => {
    if (!result?.aiResponse) return;
    navigator.clipboard.writeText(extractCodeBlock(result.aiResponse));
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  };



  return (
    <div className="flex-grow flex flex-col h-full bg-app">
      <header className="flex-shrink-0 bg-surface border-b border-border-primary p-6">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center space-x-4">
            <div className="p-3 rounded-2xl bg-indigo-100 shadow-inner">
              <DesktopIcon className="w-8 h-8 text-indigo-600" />
            </div>
            <div>
              <h1 className="text-3xl font-black text-primary tracking-tight">Nirman App Builder</h1>
              <p className="text-secondary text-sm font-medium uppercase tracking-widest opacity-60">Live React App Generator & Sandbox</p>
            </div>
          </div>
        </div>
      </header>

      <main className="flex-grow overflow-y-auto p-6 md:p-8">
        <div className="max-w-7xl mx-auto grid lg:grid-cols-[400px,1fr] gap-8 h-full">
          <div className="flex flex-col gap-6">
            <div className="bg-surface p-6 rounded-[2rem] border border-border-primary shadow-sm">
              <label className="block text-sm font-bold text-primary mb-2">App Description</label>
              <textarea
                value={prompt}
                onChange={(e) => setPrompt(e.target.value)}
                placeholder="Describe your app... e.g., 'A personal finance tracker with category chart and expense list'"
                className="w-full h-44 bg-app border border-border-primary rounded-2xl p-4 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 resize-none"
              />
              <button
                onClick={generateApp}
                disabled={isGenerating || !prompt.trim()}
                className={`w-full mt-4 py-4 rounded-xl font-bold text-white transition-all flex items-center justify-center gap-2 ${
                  isGenerating || !prompt.trim() ? 'bg-slate-400 cursor-not-allowed' : 'bg-indigo-600 hover:bg-indigo-700 shadow-lg hover:shadow-xl'
                }`}
              >
                {isGenerating ? <RefreshCwIcon className="w-5 h-5 animate-spin" /> : <PlayIcon className="w-5 h-5" />}
                {isGenerating ? 'Building App...' : 'Generate Live App'}
              </button>
            </div>

            <div className="bg-surface p-6 rounded-[2rem] border border-border-primary shadow-sm space-y-3">
              <h3 className="font-bold text-primary text-sm">Quick Starter Prompts</h3>
              {STARTER_IDEAS.map((idea) => (
                <button
                  key={idea}
                  onClick={() => setPrompt(idea)}
                  className="w-full text-left p-3 rounded-xl bg-app hover:bg-indigo-50 border border-border-primary text-xs font-medium text-secondary hover:text-indigo-700 transition-colors"
                >
                  {idea}
                </button>
              ))}
            </div>
          </div>

          <div className="flex flex-col min-h-[540px] h-full bg-surface rounded-[2.5rem] border border-border-primary shadow-lg overflow-hidden">
            <div className="flex items-center justify-between p-4 border-b border-border-primary bg-slate-50/50">
              <div className="flex gap-2">
                <button
                  onClick={() => setActiveTab('preview')}
                  className={`px-4 py-2 rounded-lg text-xs font-bold uppercase tracking-wider transition-all ${activeTab === 'preview' ? 'bg-indigo-100 text-indigo-700' : 'text-secondary hover:bg-slate-100'}`}
                >
                  Live Preview
                </button>
                <button
                  onClick={() => setActiveTab('code')}
                  className={`px-4 py-2 rounded-lg text-xs font-bold uppercase tracking-wider transition-all ${activeTab === 'code' ? 'bg-indigo-100 text-indigo-700' : 'text-secondary hover:bg-slate-100'}`}
                >
                  Source Code
                </button>
              </div>
              {result && (
                <div className="flex items-center gap-2">
                  <button
                    onClick={handleCopyCode}
                    className="px-3 py-1.5 rounded-lg bg-app border border-border-primary text-xs font-semibold text-primary flex items-center gap-1.5 hover:bg-slate-100"
                    title="Copy Generated TSX"
                  >
                    {copied ? <CheckIcon className="w-4 h-4 text-emerald-600" /> : <CopyIcon className="w-4 h-4" />}
                    {copied ? 'Copied' : 'Copy TSX'}
                  </button>
                  <button
                    onClick={handleDownload}
                    className="px-3 py-1.5 rounded-lg bg-indigo-600 text-white text-xs font-semibold flex items-center gap-1.5 hover:bg-indigo-700"
                    title="Download GeneratedApp.tsx"
                  >
                    <DownloadIcon className="w-4 h-4" />
                    Download
                  </button>
                </div>
              )}
            </div>

            <div className="flex-grow overflow-auto">
              {result ? (
                activeTab === 'code' ? (
                  <div className="p-6">
                    <ResultDisplay turn={result} isLoading={false} />
                  </div>
                ) : (
                  <iframe
                    title="Nirman Live App Sandbox"
                    sandbox="allow-scripts"
                    srcDoc={previewHtml}
                    className="w-full h-full min-h-[500px] border-0 bg-white"
                  />
                )
              ) : (
                <div className="flex flex-col items-center justify-center h-full text-center text-secondary p-12">
                  <div className="w-24 h-24 bg-slate-50 rounded-full flex items-center justify-center mb-6">
                    <CodeIcon className="w-10 h-10 text-slate-300" />
                  </div>
                  <h3 className="text-xl font-bold text-primary mb-2">Ready to Build</h3>
                  <p className="max-w-md">Enter an app description or click a starter prompt to generate and interact with a live React application.</p>
                </div>
              )}
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};
