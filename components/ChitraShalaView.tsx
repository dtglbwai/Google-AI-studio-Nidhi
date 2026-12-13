import React, { useState } from 'react';
import { ImageIcon, SparklesIcon, DownloadIcon, RefreshCwIcon, Trash2Icon } from './icons';
import { generateImage as callGenerateImage } from '../services/geminiService';

export const ChitraShalaView: React.FC = () => {
  const [prompt, setPrompt] = useState('');
  const [isGenerating, setIsGenerating] = useState(false);
  const [aspectRatio, setAspectRatio] = useState<'1:1' | '16:9' | '9:16' | '3:4' | '4:3'>('1:1');
  const [quality, setQuality] = useState<'1K' | '2K' | '4K'>('1K');
  const [generatedImage, setGeneratedImage] = useState<string | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const generateImage = async () => {
    if (!prompt.trim()) return;
    setIsGenerating(true);
    setErrorMsg(null);
    try {
      const imageData = await callGenerateImage(prompt, quality, aspectRatio);
      if (imageData) {
        setGeneratedImage(`data:image/png;base64,${imageData}`);
      }
    } catch (err) {
      console.error(err);
      setErrorMsg(err instanceof Error ? err.message : "Image generation failed. Please try again.");
    } finally {
      setIsGenerating(false);
    }
  };

  return (
    <div className="flex-grow flex flex-col h-full bg-app">
      <header className="flex-shrink-0 bg-surface border-b border-border-primary p-6">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
            <div className="flex items-center space-x-4">
                <div className="p-3 rounded-2xl bg-violet-100 shadow-inner">
                    <ImageIcon className="w-8 h-8 text-violet-600" />
                </div>
                <div>
                    <h1 className="text-3xl font-black text-primary tracking-tight">ChitraShala</h1>
                    <p className="text-secondary text-sm font-medium uppercase tracking-widest opacity-60">High-Fidelity Pro Image Studio</p>
                </div>
            </div>
        </div>
      </header>

      <main className="flex-grow overflow-y-auto p-8">
        <div className="max-w-7xl mx-auto grid lg:grid-cols-[1fr,350px] gap-12 h-full">
            {/* Display Area */}
            <div className="flex flex-col h-full">
                {errorMsg && (
                    <div className="mb-6 p-4 rounded-2xl bg-rose-50 border border-rose-200 text-rose-700 text-sm font-medium">
                        {errorMsg}
                    </div>
                )}

                <div className="flex-grow bg-white rounded-[3rem] border border-border-primary shadow-2xl overflow-hidden flex items-center justify-center relative group aspect-square lg:aspect-auto min-h-[500px]">
                    {generatedImage ? (
                        <>
                            <img src={generatedImage} alt="Generated" className="w-full h-full object-contain" />
                            <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-4">
                                <a href={generatedImage} download="bharatai-art.png" className="p-4 bg-white rounded-full shadow-xl hover:scale-110 active:scale-95 transition-all text-primary">
                                    <DownloadIcon className="w-6 h-6" />
                                </a>
                                <button onClick={() => setGeneratedImage(null)} className="p-4 bg-white rounded-full shadow-xl hover:scale-110 active:scale-95 transition-all text-rose-500">
                                    <Trash2Icon className="w-6 h-6" />
                                </button>
                            </div>
                        </>
                    ) : (
                        <div className="text-center p-12">
                            <div className="w-24 h-24 rounded-full bg-slate-50 flex items-center justify-center mx-auto mb-6 shadow-inner">
                                <SparklesIcon className="w-12 h-12 text-slate-200" />
                            </div>
                            <h2 className="text-2xl font-bold text-slate-300">Enter a prompt to create your masterpiece</h2>
                            <p className="text-slate-400 mt-2">Studio-quality images up to 4K resolution.</p>
                        </div>
                    )}

                    {isGenerating && (
                        <div className="absolute inset-0 bg-white/80 backdrop-blur-sm z-20 flex flex-col items-center justify-center">
                            <div className="w-16 h-16 border-4 border-violet-600 border-t-transparent rounded-full animate-spin"></div>
                            <p className="mt-6 text-xl font-black text-violet-600 uppercase tracking-widest animate-pulse">Painting your vision...</p>
                        </div>
                    )}
                </div>

                <div className="mt-8 relative">
                    <textarea 
                        value={prompt}
                        onChange={(e) => setPrompt(e.target.value)}
                        placeholder="Describe the image you want to create... e.g., A cinematic landscape of the Himalayas at sunset, hyper-realistic, 8k"
                        className="w-full h-32 bg-white rounded-[2rem] border border-border-primary p-8 pr-48 text-lg text-primary placeholder:text-text-tertiary focus:outline-none focus:ring-4 focus:ring-violet-500/10 focus:border-violet-500/50 shadow-xl transition-all resize-none"
                    />
                    <button 
                        onClick={generateImage}
                        disabled={isGenerating || !prompt.trim()}
                        className={`absolute right-4 bottom-4 px-10 py-4 rounded-2xl font-black text-white transition-all flex items-center gap-3 ${
                            isGenerating || !prompt.trim() 
                            ? 'bg-slate-200 cursor-not-allowed' 
                            : 'bg-gradient-to-r from-violet-600 to-indigo-600 shadow-xl shadow-violet-500/30 hover:scale-105 active:scale-95'
                        }`}
                    >
                        {isGenerating ? <RefreshCwIcon className="w-5 h-5 animate-spin" /> : <SparklesIcon className="w-5 h-5" />}
                        GENERATE
                    </button>
                </div>
            </div>

            {/* Sidebar Controls */}
            <aside className="space-y-8">
                <section>
                    <h3 className="text-xs font-black text-secondary uppercase tracking-[0.2em] mb-4">Aspect Ratio</h3>
                    <div className="grid grid-cols-2 gap-3">
                        {(['1:1', '16:9', '9:16', '3:4', '4:3'] as const).map(ratio => (
                            <button 
                                key={ratio}
                                onClick={() => setAspectRatio(ratio)}
                                className={`px-4 py-3 rounded-xl border text-sm font-bold transition-all ${aspectRatio === ratio ? 'bg-violet-600 text-white border-violet-600 shadow-lg' : 'bg-white text-secondary border-border-primary hover:border-violet-300'}`}
                            >
                                {ratio}
                            </button>
                        ))}
                    </div>
                </section>

                <section>
                    <h3 className="text-xs font-black text-secondary uppercase tracking-[0.2em] mb-4">Image Quality</h3>
                    <div className="space-y-3">
                        {(['1K', '2K', '4K'] as const).map(size => (
                            <button 
                                key={size}
                                onClick={() => setQuality(size)}
                                className={`w-full px-6 py-4 rounded-xl border flex items-center justify-between transition-all ${quality === size ? 'bg-violet-50 border-violet-200 text-violet-700 ring-2 ring-violet-600/10' : 'bg-white border-border-primary text-secondary hover:bg-slate-50'}`}
                            >
                                <span className="font-bold">{size} Resolution</span>
                                {quality === size && <div className="w-2 h-2 rounded-full bg-violet-600"></div>}
                            </button>
                        ))}
                    </div>
                </section>

                <div className="p-6 bg-amber-50 rounded-2xl border border-amber-100">
                    <p className="text-xs text-amber-800 font-medium leading-relaxed">
                        ChitraShala uses <strong>Gemini 3.1 Flash Lite Image</strong> (1K) and <strong>Nano Banana 2.1</strong> (2K/4K).
                    </p>
                </div>
            </aside>
        </div>
      </main>
    </div>
  );
};
