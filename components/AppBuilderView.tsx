
import React, { useState } from 'react';
import { DesktopIcon, CodeIcon, RefreshCwIcon, PlayIcon, DownloadIcon } from './icons';
import { ResultDisplay } from './ResultDisplay';
import { generateContent } from '../services/geminiService';
import { GEMINI_MODEL_FLASH } from '../constants';
import type { Conversation } from '../types';

export const AppBuilderView: React.FC = () => {
  const [prompt, setPrompt] = useState('');
  const [isGenerating, setIsGenerating] = useState(false);
  const [result, setResult] = useState<Conversation | null>(null);
  const [activeTab, setActiveTab] = useState<'preview' | 'code'>('code');

  const generateApp = async () => {
    if (!prompt.trim()) return;
    setIsGenerating(true);
    
    try {
      const systemPrompt = `You are an expert React Native and Web developer. 
      The user will describe an application they want to build. 
      You must generate a single-file React component (using Tailwind CSS for styling) that implements the requested functionality. 
      
      Rules:
      1. Provide ONLY the code within a markdown code block (e.g., \`\`\`tsx ... \`\`\`).
      2. The code should be a complete, functional React component named 'GeneratedApp'.
      3. Use 'lucide-react' for icons if needed (assume it's available).
      4. Use Tailwind CSS for all styling.
      5. Include any necessary logic (useState, useEffect) within the component.
      6. Do not include explanations outside the code block unless absolutely necessary for setup.
      `;

      const response = await generateContent(prompt, [], {
        model: GEMINI_MODEL_FLASH,
        temperature: 0.5,
        maxOutputTokens: 8192,
        systemInstruction: systemPrompt
      });

      setResult({
        userQuery: prompt,
        aiResponse: response.text || "Failed to generate code.",
        sources: response.sources,
        files: []
      });
      setActiveTab('code');

    } catch (error) {
      console.error(error);
      setResult({
        userQuery: prompt,
        aiResponse: "Error generating app. Please try again.",
        sources: [],
        files: [],
        error: (error as Error).message
      });
    } finally {
      setIsGenerating(false);
    }
  };

  const openInBrowser = (url: string) => window.open(url, '_blank');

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
                    <p className="text-secondary text-sm font-medium uppercase tracking-widest opacity-60">Text-to-App Generator</p>
                </div>
            </div>
        </div>
      </header>

      <main className="flex-grow overflow-y-auto p-8">
        <div className="max-w-7xl mx-auto grid lg:grid-cols-[400px,1fr] gap-8 h-full">
            
            {/* Control Panel */}
            <div className="flex flex-col gap-6">
                <div className="bg-surface p-6 rounded-[2rem] border border-border-primary shadow-sm">
                    <label className="block text-sm font-bold text-primary mb-2">App Description</label>
                    <textarea 
                        value={prompt}
                        onChange={(e) => setPrompt(e.target.value)}
                        placeholder="Describe your app... e.g., 'A personal finance tracker with a chart and expense list'"
                        className="w-full h-48 bg-app border border-border-primary rounded-2xl p-4 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 resize-none"
                    />
                    <button 
                        onClick={generateApp}
                        disabled={isGenerating || !prompt.trim()}
                        className={`w-full mt-4 py-4 rounded-xl font-bold text-white transition-all flex items-center justify-center gap-2 ${
                            isGenerating ? 'bg-slate-300 cursor-not-allowed' : 'bg-indigo-600 hover:bg-indigo-700 shadow-lg hover:shadow-xl hover:-translate-y-0.5'
                        }`}
                    >
                        {isGenerating ? <RefreshCwIcon className="w-5 h-5 animate-spin" /> : <PlayIcon className="w-5 h-5" />}
                        Generate App
                    </button>
                </div>

                <div className="bg-surface p-6 rounded-[2rem] border border-border-primary shadow-sm">
                    <h3 className="font-bold text-primary mb-4">Capabilities</h3>
                    <ul className="space-y-3 text-sm text-secondary">
                        <li className="flex items-center gap-2"><CodeIcon className="w-4 h-4 text-accent" /> React + Tailwind CSS</li>
                        <li className="flex items-center gap-2"><DesktopIcon className="w-4 h-4 text-accent" /> Responsive UI Components</li>
                        <li className="flex items-center gap-2"><RefreshCwIcon className="w-4 h-4 text-accent" /> State Management Logic</li>
                    </ul>
                </div>
            </div>

            {/* Output Area */}
            <div className="flex flex-col h-full bg-surface rounded-[2.5rem] border border-border-primary shadow-lg overflow-hidden">
                <div className="flex items-center justify-between p-4 border-b border-border-primary bg-slate-50/50">
                    <div className="flex gap-2">
                        <button 
                            onClick={() => setActiveTab('code')}
                            className={`px-4 py-2 rounded-lg text-xs font-bold uppercase tracking-wider transition-all ${activeTab === 'code' ? 'bg-indigo-100 text-indigo-700' : 'text-secondary hover:bg-slate-100'}`}
                        >
                            Code
                        </button>
                        <button 
                            onClick={() => setActiveTab('preview')}
                            className={`px-4 py-2 rounded-lg text-xs font-bold uppercase tracking-wider transition-all ${activeTab === 'preview' ? 'bg-indigo-100 text-indigo-700' : 'text-secondary hover:bg-slate-100'}`}
                        >
                            Preview
                        </button>
                    </div>
                    {result && (
                        <button className="p-2 text-secondary hover:text-primary transition-colors" title="Download">
                            <DownloadIcon className="w-5 h-5" />
                        </button>
                    )}
                </div>

                <div className="flex-grow overflow-auto p-0">
                    {result ? (
                        activeTab === 'code' ? (
                            <div className="p-6">
                                <ResultDisplay turn={result} isLoading={false} openInBrowser={openInBrowser} />
                            </div>
                        ) : (
                            <div className="flex items-center justify-center h-full text-secondary p-12 text-center">
                                <div>
                                    <DesktopIcon className="w-16 h-16 mx-auto mb-4 opacity-20" />
                                    <p>Live preview is currently simulated. Use the Code tab to copy and run locally.</p>
                                </div>
                            </div>
                        )
                    ) : (
                        <div className="flex flex-col items-center justify-center h-full text-center text-secondary p-12">
                            <div className="w-24 h-24 bg-slate-50 rounded-full flex items-center justify-center mb-6">
                                <CodeIcon className="w-10 h-10 text-slate-300" />
                            </div>
                            <h3 className="text-xl font-bold text-primary mb-2">Ready to Build</h3>
                            <p className="max-w-md">Enter a description on the left to generate a full React application structure.</p>
                        </div>
                    )}
                </div>
            </div>
        </div>
      </main>
    </div>
  );
};
