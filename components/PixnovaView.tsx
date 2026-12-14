import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  ArrowLeftIcon, SearchIcon, SparklesIcon,
  ImageIcon, VideoIcon, ZapIcon,
  GlobeIcon, PlayIcon, MonitorIcon,
  LayoutIcon, DownloadIcon
} from './icons';
import { generateImage, generateVideo, generateContent } from '../services/geminiService';
import { GEMINI_MODEL_FLASH } from '../constants';

type PixnovaModule = 'search' | 'studio' | 'video' | 'motion' | 'gallery';

interface GalleryItem {
  id: string;
  type: 'image' | 'video';
  url: string;
  prompt: string;
  tag: string;
}

export const PixnovaView: React.FC<{ onBack: () => void }> = ({ onBack }) => {
  const [activeModule, setActiveModule] = useState<PixnovaModule | null>('studio');
  const [prompt, setPrompt] = useState('');
  const [aspectRatio, setAspectRatio] = useState<'1:1' | '16:9' | '9:16'>('16:9');
  const [isGenerating, setIsGenerating] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [generatedImageUrl, setGeneratedImageUrl] = useState<string | null>(null);
  const [generatedVideoUrl, setGeneratedVideoUrl] = useState<string | null>(null);
  const [searchResult, setSearchResult] = useState<string>('');
  const [motionPreset, setMotionPreset] = useState<'zoom' | 'pan' | 'float'>('zoom');
  const [gallery, setGallery] = useState<GalleryItem[]>(() => {
    try {
      const saved = localStorage.getItem('pixnova_feed_v1');
      if (saved) return JSON.parse(saved);
    } catch {
      // ignore
    }
    return [];
  });

  const saveToGallery = (item: GalleryItem) => {
    setGallery((prev) => {
      const next = [item, ...prev].slice(0, 12);
      try {
        localStorage.setItem('pixnova_feed_v1', JSON.stringify(next));
      } catch {
        // ignore quota errors
      }
      return next;
    });
  };

  const handleGenerateImage = async () => {
    if (!prompt.trim() || isGenerating) return;
    setIsGenerating(true);
    setError(null);
    try {
      const base64 = await generateImage(prompt.trim(), '1K', aspectRatio);
      const url = `data:image/png;base64,${base64}`;
      setGeneratedImageUrl(url);
      saveToGallery({
        id: `img-${Date.now()}`,
        type: 'image',
        url,
        prompt: prompt.trim(),
        tag: aspectRatio,
      });
    } catch (err: any) {
      setError(err?.message || 'Image synthesis failed.');
    } finally {
      setIsGenerating(false);
    }
  };

  const handleGenerateVideo = async () => {
    if (!prompt.trim() || isGenerating) return;
    setIsGenerating(true);
    setError(null);
    try {
      const videoUrl = await generateVideo(prompt.trim(), aspectRatio === '9:16' ? '9:16' : '16:9');
      setGeneratedVideoUrl(videoUrl);
      saveToGallery({
        id: `vid-${Date.now()}`,
        type: 'video',
        url: videoUrl,
        prompt: prompt.trim(),
        tag: '720p Video',
      });
    } catch (err: any) {
      setError(err?.message || 'Video synthesis failed.');
    } finally {
      setIsGenerating(false);
    }
  };

  const handleVisualConceptSearch = async () => {
    if (!prompt.trim() || isGenerating) return;
    setIsGenerating(true);
    setError(null);
    try {
      const res = await generateContent(
        `Provide an AI creative director's visual research breakdown for: "${prompt}". Include color palette hex codes, camera lens/lighting recommendations, composition rules, and 3 refined generation prompts.`,
        [],
        { model: GEMINI_MODEL_FLASH, temperature: 0.6, maxOutputTokens: 1200, tools: ['googleSearch'] }
      );
      setSearchResult(res.text || '');
    } catch (err: any) {
      setError(err?.message || 'Visual concept search failed.');
    } finally {
      setIsGenerating(false);
    }
  };

  const navItems: { id: PixnovaModule; label: string; icon: React.ElementType; desc: string }[] = [
    { id: 'studio', label: 'Image Studio', icon: ImageIcon, desc: 'Generate art from text' },
    { id: 'video', label: 'AI Video', icon: VideoIcon, desc: 'Text-to-Video (Gemini Omni)' },
    { id: 'motion', label: 'Motion Lab', icon: ZapIcon, desc: 'Animate generated frames' },
    { id: 'search', label: 'Visual Research', icon: SearchIcon, desc: 'Grounded art direction & palettes' },
    { id: 'gallery', label: `Saved Feed (${gallery.length})`, icon: GlobeIcon, desc: 'Your generated masterpieces' },
  ];

  return (
    <div className="min-h-screen bg-[#020408] text-white pt-10 pb-12 px-6 relative overflow-hidden">
      <div className="fixed inset-0 pointer-events-none -z-10">
        <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-indigo-600/10 blur-[150px] rounded-full translate-x-1/3 -translate-y-1/3"></div>
        <div className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-violet-600/10 blur-[150px] rounded-full -translate-x-1/3 translate-y-1/3"></div>
      </div>

      <div className="max-w-7xl mx-auto">
        <header className="flex flex-col md:flex-row items-center justify-between mb-10 gap-6">
          <div className="flex items-center gap-6">
            <button
              onClick={onBack}
              className="p-4 bg-white/5 rounded-2xl hover:bg-white/10 transition-all border border-white/10 group"
            >
              <ArrowLeftIcon className="w-6 h-6 group-hover:-translate-x-1 transition-transform" />
            </button>
            <div>
              <div className="flex items-center gap-3">
                <h1 className="text-3xl md:text-4xl font-black italic tracking-tighter uppercase text-white">PIXNOVA.AI</h1>
                <div className="px-3 py-1 bg-indigo-500/20 rounded-full border border-indigo-500/30 text-[10px] font-black uppercase text-indigo-400 tracking-widest">
                  Creative Suite
                </div>
              </div>
              <span className="text-[11px] font-medium text-slate-400 uppercase tracking-[0.3em] mt-1 block">
                Text-to-Image, Omni Video, Motion & Visual Research
              </span>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2 bg-white/5 p-1.5 rounded-2xl border border-white/10">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => setActiveModule(item.id)}
                className={`px-4 py-2 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all ${
                  activeModule === item.id ? 'bg-indigo-600 text-white shadow-lg' : 'text-slate-400 hover:text-white'
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>
        </header>

        {error && (
          <div className="mb-6 p-4 rounded-2xl bg-rose-500/15 border border-rose-500/40 text-rose-200 text-sm flex items-center justify-between">
            <span>{error}</span>
            <button onClick={() => setError(null)} className="text-xs font-bold uppercase px-3 py-1 bg-rose-500/20 rounded-lg">
              Dismiss
            </button>
          </div>
        )}

        <AnimatePresence mode="wait">
          {activeModule === 'studio' && (
            <motion.div key="studio" initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              <div className="lg:col-span-1 bg-white/5 border border-white/10 rounded-[2rem] p-8 flex flex-col gap-6">
                <h3 className="text-lg font-black uppercase italic flex items-center gap-3">
                  <ImageIcon className="w-5 h-5 text-indigo-400" />
                  Creative Prompt
                </h3>
                <textarea
                  placeholder="Describe your scene with lighting, texture, and lens detail..."
                  className="w-full h-44 bg-white/5 border border-white/10 rounded-2xl p-4 text-white placeholder:text-slate-500 resize-none outline-none"
                  value={prompt}
                  onChange={(e) => setPrompt(e.target.value)}
                />
                <div className="flex gap-2">
                  {(['16:9', '1:1', '9:16'] as const).map((ar) => (
                    <button
                      key={ar}
                      onClick={() => setAspectRatio(ar)}
                      className={`flex-1 py-2 rounded-xl text-xs font-black ${
                        aspectRatio === ar ? 'bg-indigo-600 text-white' : 'bg-white/5 text-slate-400'
                      }`}
                    >
                      {ar}
                    </button>
                  ))}
                </div>
                <button
                  onClick={handleGenerateImage}
                  disabled={isGenerating || !prompt.trim()}
                  className="w-full py-4 bg-gradient-to-r from-indigo-600 to-violet-600 text-white rounded-2xl font-black uppercase text-xs tracking-widest disabled:opacity-50 flex items-center justify-center gap-3"
                >
                  <SparklesIcon className="w-5 h-5" />
                  {isGenerating ? 'Synthesizing...' : 'Generate Artwork'}
                </button>
              </div>

              <div className="lg:col-span-2 bg-white/[0.03] border border-white/10 rounded-[2.5rem] p-6 min-h-[440px] flex flex-col items-center justify-center">
                {isGenerating ? (
                  <div className="text-center space-y-4">
                    <MonitorIcon className="w-12 h-12 text-indigo-400 mx-auto animate-pulse" />
                    <div className="text-xs font-black uppercase tracking-[0.3em] text-indigo-400">Rendering High-Res Frame...</div>
                  </div>
                ) : generatedImageUrl ? (
                  <div className="w-full flex flex-col items-center gap-4">
                    <img src={generatedImageUrl} alt="Generated" className="max-h-[420px] rounded-2xl shadow-2xl object-contain" />
                    <div className="flex gap-3">
                      <a
                        href={generatedImageUrl}
                        download={`pixnova-${Date.now()}.png`}
                        className="px-6 py-2.5 bg-indigo-600 rounded-xl text-xs font-black uppercase flex items-center gap-2"
                      >
                        <DownloadIcon className="w-4 h-4" /> Download PNG
                      </a>
                      <button
                        onClick={() => setActiveModule('motion')}
                        className="px-6 py-2.5 bg-white/10 rounded-xl text-xs font-black uppercase"
                      >
                        Animate in Motion Lab
                      </button>
                    </div>
                  </div>
                ) : (
                  <div className="text-center text-slate-500">
                    <LayoutIcon className="w-14 h-14 mx-auto mb-3 opacity-30" />
                    <p className="text-sm font-bold uppercase tracking-widest">Studio Canvas Ready — Enter a prompt to render</p>
                  </div>
                )}
              </div>
            </motion.div>
          )}

          {activeModule === 'video' && (
            <motion.div key="video" initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} className="bg-white/5 border border-white/10 rounded-[2.5rem] p-8 space-y-6">
              <div className="flex flex-col md:flex-row gap-4">
                <input
                  value={prompt}
                  onChange={(e) => setPrompt(e.target.value)}
                  placeholder="Describe a 10-second cinematic video scene..."
                  className="flex-grow bg-black/40 border border-white/10 rounded-2xl px-6 py-4 text-white outline-none"
                />
                <button
                  onClick={handleGenerateVideo}
                  disabled={isGenerating || !prompt.trim()}
                  className="px-8 py-4 bg-indigo-600 rounded-2xl font-black uppercase text-xs tracking-widest disabled:opacity-50"
                >
                  {isGenerating ? 'Rendering Video...' : 'Generate 720p Video'}
                </button>
              </div>
              {generatedVideoUrl ? (
                <video src={generatedVideoUrl} controls className="w-full max-h-[460px] rounded-2xl bg-black" />
              ) : (
                <div className="h-64 flex flex-col items-center justify-center text-slate-500 border border-dashed border-white/10 rounded-2xl">
                  <VideoIcon className="w-12 h-12 mb-3 opacity-40" />
                  <p className="text-xs uppercase tracking-widest">Powered by Gemini Omni 1.2 Flash</p>
                </div>
              )}
            </motion.div>
          )}

          {activeModule === 'motion' && (
            <motion.div key="motion" initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="bg-white/5 border border-white/10 rounded-[2.5rem] p-8 space-y-6">
              <div className="flex flex-wrap items-center justify-between gap-4">
                <h3 className="text-lg font-black uppercase">Kinetic Motion Simulator</h3>
                <div className="flex gap-2">
                  {(['zoom', 'pan', 'float'] as const).map((m) => (
                    <button
                      key={m}
                      onClick={() => setMotionPreset(m)}
                      className={`px-4 py-2 rounded-xl text-xs font-black uppercase ${
                        motionPreset === m ? 'bg-indigo-600 text-white' : 'bg-white/5 text-slate-400'
                      }`}
                    >
                      {m}
                    </button>
                  ))}
                </div>
              </div>
              {generatedImageUrl ? (
                <div className="overflow-hidden rounded-2xl max-h-[440px] flex items-center justify-center bg-black">
                  <motion.img
                    src={generatedImageUrl}
                    alt="Motion Preview"
                    animate={
                      motionPreset === 'zoom'
                        ? { scale: [1, 1.12, 1] }
                        : motionPreset === 'pan'
                        ? { x: [-20, 20, -20], scale: 1.08 }
                        : { y: [-12, 12, -12] }
                    }
                    transition={{ repeat: Infinity, duration: 6, ease: 'easeInOut' }}
                    className="max-h-[440px] object-contain"
                  />
                </div>
              ) : (
                <div className="h-64 flex flex-col items-center justify-center text-slate-400">
                  <PlayIcon className="w-10 h-10 mb-3" />
                  <p className="text-sm mb-4">Generate an image in Image Studio first to preview live camera motion.</p>
                  <button onClick={() => setActiveModule('studio')} className="px-6 py-2.5 bg-indigo-600 rounded-xl text-xs font-black uppercase">
                    Go to Image Studio
                  </button>
                </div>
              )}
            </motion.div>
          )}

          {activeModule === 'search' && (
            <motion.div key="search" initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="bg-white/5 border border-white/10 rounded-[2.5rem] p-8 space-y-6">
              <div className="flex flex-col md:flex-row gap-4">
                <input
                  value={prompt}
                  onChange={(e) => setPrompt(e.target.value)}
                  placeholder="Enter theme or visual concept (e.g. 'Jaipur Monsoon Palace Cyberpunk')..."
                  className="flex-grow bg-black/40 border border-white/10 rounded-2xl px-6 py-4 text-white outline-none"
                />
                <button
                  onClick={handleVisualConceptSearch}
                  disabled={isGenerating || !prompt.trim()}
                  className="px-8 py-4 bg-indigo-600 rounded-2xl font-black uppercase text-xs tracking-widest disabled:opacity-50"
                >
                  {isGenerating ? 'Researching...' : 'Search Visual Direction'}
                </button>
              </div>
              {searchResult && (
                <div className="p-6 bg-black/40 border border-white/10 rounded-2xl whitespace-pre-wrap text-sm text-slate-200 leading-relaxed">
                  {searchResult}
                </div>
              )}
            </motion.div>
          )}

          {activeModule === 'gallery' && (
            <motion.div key="gallery" initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {gallery.length === 0 ? (
                <div className="col-span-full p-12 bg-white/5 border border-white/10 rounded-[2rem] text-center text-slate-400">
                  No creations yet. Generate images or videos to populate your feed.
                </div>
              ) : (
                gallery.map((item) => (
                  <div key={item.id} className="p-4 bg-white/5 border border-white/10 rounded-[2rem] space-y-3">
                    {item.type === 'video' ? (
                      <video src={item.url} controls className="w-full aspect-video rounded-xl bg-black" />
                    ) : (
                      <img src={item.url} alt={item.prompt} className="w-full aspect-square object-cover rounded-xl" />
                    )}
                    <div className="text-xs font-bold text-white line-clamp-2">{item.prompt}</div>
                    <div className="flex items-center justify-between text-[10px] text-indigo-400 uppercase font-black">
                      <span>{item.tag}</span>
                      <a href={item.url} download={`pixnova-${item.id}`} className="hover:underline">
                        Download
                      </a>
                    </div>
                  </div>
                ))
              )}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
};
