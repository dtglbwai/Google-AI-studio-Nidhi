import React, { useState } from 'react';
import { generateVideo as callGenerateVideo } from '../services/geminiService';
import { VideoIcon, SparklesIcon, PlayIcon, RefreshCwIcon, DownloadIcon } from './icons';

export const VeoShalaView: React.FC = () => {
  const [prompt, setPrompt] = useState('');
  const [isGenerating, setIsGenerating] = useState(false);
  const [videoUrl, setVideoUrl] = useState<string | null>(null);
  const [aspectRatio, setAspectRatio] = useState<'16:9' | '9:16'>('16:9');
  const [progressMsg, setProgressMsg] = useState('');
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const generateVideo = async () => {
    if (!prompt.trim()) return;
    setIsGenerating(true);
    setVideoUrl(null);
    setErrorMsg(null);
    setProgressMsg('Generating cinematic video via Omni Flash...');

    try {
      const dataUrl = await callGenerateVideo(prompt, aspectRatio);
      if (dataUrl) {
        setVideoUrl(dataUrl);
      }
    } catch (err) {
      console.error(err);
      setErrorMsg(err instanceof Error ? err.message : "Video generation failed. Please try again.");
    } finally {
      setIsGenerating(false);
      setProgressMsg('');
    }
  };

  return (
    <div className="flex-grow flex flex-col h-full bg-app min-h-screen">
      <header className="flex-shrink-0 bg-surface border-b border-border-primary p-6">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
            <div className="flex items-center space-x-4">
                <div className="p-3 rounded-2xl bg-rose-100 shadow-inner">
                    <VideoIcon className="w-8 h-8 text-rose-600" />
                </div>
                <div>
                    <h1 className="text-3xl font-black text-primary tracking-tight">VeoShala</h1>
                    <p className="text-secondary text-sm font-medium uppercase tracking-widest opacity-60">Cinematic AI Video Generation</p>
                </div>
            </div>
        </div>
      </header>

      <main className="flex-grow overflow-y-auto p-8">
        <div className="max-w-7xl mx-auto space-y-12">
            {errorMsg && (
                <div className="p-4 rounded-2xl bg-rose-50 border border-rose-200 text-rose-700 text-sm font-medium">
                    {errorMsg}
                </div>
            )}

            {/* Video Player Display */}
            <div className="bg-black rounded-[3rem] shadow-2xl overflow-hidden aspect-video relative flex items-center justify-center border-4 border-white/5">
                {videoUrl ? (
                    <>
                        <video src={videoUrl} controls autoPlay loop className="w-full h-full object-cover" />
                        <a 
                            href={videoUrl} 
                            download="bharatai-veo.mp4" 
                            className="absolute top-6 right-6 p-4 bg-white/10 hover:bg-white/20 backdrop-blur-md rounded-full text-white transition-all shadow-xl"
                            title="Download Video"
                        >
                            <DownloadIcon className="w-6 h-6" />
                        </a>
                    </>
                ) : (
                    <div className="text-center p-12 space-y-6">
                        <div className="w-32 h-32 rounded-full bg-slate-900 border border-slate-800 flex items-center justify-center mx-auto shadow-2xl">
                            <PlayIcon className="w-12 h-12 text-slate-700" />
                        </div>
                        <h2 className="text-2xl font-bold text-slate-500">Ready for Action</h2>
                        <p className="text-slate-600 max-w-sm mx-auto">Generate high-quality 720p cinematic videos from text prompts.</p>
                    </div>
                )}

                {isGenerating && (
                    <div className="absolute inset-0 bg-black/80 backdrop-blur-md z-20 flex flex-col items-center justify-center p-12 text-center">
                        <div className="w-20 h-20 border-4 border-rose-600 border-t-transparent rounded-full animate-spin mb-8"></div>
                        <h3 className="text-2xl font-black text-white uppercase tracking-widest mb-4">Rendering Scene</h3>
                        <p className="text-rose-200 animate-pulse text-lg mb-8">{progressMsg}</p>
                        <div className="max-w-xs w-full bg-white/10 rounded-full h-2 overflow-hidden">
                            <div className="h-full bg-rose-600 animate-[progress_150s_linear]" style={{ width: '100%' }}></div>
                        </div>
                    </div>
                )}
            </div>

            {/* Prompt Input & Controls */}
            <div className="max-w-4xl mx-auto w-full space-y-8 animate-in fade-in duration-1000">
                <div className="relative">
                    <textarea 
                        value={prompt}
                        onChange={(e) => setPrompt(e.target.value)}
                        placeholder="Describe the scene you want to bring to life... e.g., A majestic white tiger roaming through a neon-lit cyberpunk jungle, slow motion, 4k cinematic lighting"
                        className="w-full h-44 bg-white rounded-[2.5rem] border border-border-primary p-8 text-xl text-primary placeholder:text-text-tertiary focus:outline-none focus:ring-4 focus:ring-rose-500/10 focus:border-rose-500/50 shadow-xl transition-all resize-none"
                    />
                    <div className="absolute right-6 bottom-6 flex items-center gap-4">
                         <select 
                            value={aspectRatio}
                            onChange={(e) => setAspectRatio(e.target.value as '16:9' | '9:16')}
                            className="bg-app border-none text-xs font-black uppercase tracking-widest rounded-xl px-4 py-2 text-secondary focus:ring-0"
                        >
                            <option value="16:9">Landscape (16:9)</option>
                            <option value="9:16">Portrait (9:16)</option>
                        </select>
                        <button 
                            onClick={generateVideo}
                            disabled={isGenerating || !prompt.trim()}
                            className={`px-12 py-5 rounded-[1.5rem] font-black text-white transition-all flex items-center gap-3 ${
                                isGenerating || !prompt.trim() 
                                ? 'bg-slate-200 cursor-not-allowed text-slate-400' 
                                : 'bg-gradient-to-r from-rose-600 to-pink-600 shadow-xl shadow-rose-500/30 hover:scale-105 active:scale-95'
                            }`}
                        >
                            {isGenerating ? <RefreshCwIcon className="w-6 h-6 animate-spin" /> : <SparklesIcon className="w-6 h-6" />}
                            ACTION!
                        </button>
                    </div>
                </div>
            </div>
        </div>
      </main>
      <style>{`
        @keyframes progress {
            from { transform: translateX(-100%); }
            to { transform: translateX(0); }
        }
      `}</style>
    </div>
  );
};
