import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  ArrowLeftIcon, SparklesIcon, ImageIcon,
  PaletteIcon, PaintBrushIcon, CropIcon,
  LayersIcon, ZapIcon, DownloadIcon,
  ActivityIcon, StarIcon, SettingsIcon
} from './icons';
import { generateImage, generateContent } from '../services/geminiService';
import { GEMINI_MODEL_FLASH } from '../constants';

interface ArtGeneration {
  id: string;
  prompt: string;
  url: string;
  aspectRatio: string;
  styleName: string;
  timestamp: number;
}

const STYLE_VARIANTS = [
  { name: 'Pixzens Photoreal', modifier: 'photorealistic, ultra detailed, 8k studio lighting, sharp focus' },
  { name: 'Swadeshi Heritage', modifier: 'traditional Indian miniature & Madhubani royal art fusion, rich saffron gold and indigo pigments' },
  { name: 'Cyber Chroma', modifier: 'cyberpunk neon reflections, volumetric mist, cinematic wide shot' },
  { name: 'Pencil & Ink', modifier: 'masterwork fine-line charcoal and ink architectural illustration on textured cotton paper' },
];

const ASPECT_OPTIONS: Array<'1:1' | '16:9' | '9:16' | '4:3' | '3:4'> = ['1:1', '16:9', '9:16', '4:3', '3:4'];

export const PixzensView: React.FC<{ onBack: () => void }> = ({ onBack }) => {
  const [activeTab, setActiveTab] = useState<'create' | 'gallery' | 'remix'>('create');
  const [prompt, setPrompt] = useState('');
  const [negativePrompt, setNegativePrompt] = useState('');
  const [showNegative, setShowNegative] = useState(false);
  const [aspectRatio, setAspectRatio] = useState<'1:1' | '16:9' | '9:16' | '4:3' | '3:4'>('1:1');
  const [quality, setQuality] = useState<'1K' | '2K'>('1K');
  const [selectedStyle, setSelectedStyle] = useState(STYLE_VARIANTS[0]);
  const [isGenerating, setIsGenerating] = useState(false);
  const [isEnhancing, setIsEnhancing] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [generations, setGenerations] = useState<ArtGeneration[]>(() => {
    try {
      const saved = localStorage.getItem('pixzens_gallery_v1');
      if (saved) return JSON.parse(saved);
    } catch {
      // ignore storage errors
    }
    return [];
  });

  // Remix canvas controls
  const [remixImageUrl, setRemixImageUrl] = useState<string | null>(null);
  const [brightness, setBrightness] = useState(100);
  const [contrast, setContrast] = useState(100);
  const [saturate, setSaturate] = useState(110);
  const [hueRotate, setHueRotate] = useState(0);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const uploadInputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    try {
      localStorage.setItem('pixzens_gallery_v1', JSON.stringify(generations.slice(0, 12)));
    } catch {
      // ignore quota limits
    }
  }, [generations]);

  useEffect(() => {
    if (activeTab !== 'remix' || !remixImageUrl || !canvasRef.current) return;
    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.onload = () => {
      canvas.width = img.width;
      canvas.height = img.height;
      ctx.filter = `brightness(${brightness}%) contrast(${contrast}%) saturate(${saturate}%) hue-rotate(${hueRotate}deg)`;
      ctx.drawImage(img, 0, 0);
    };
    img.src = remixImageUrl;
  }, [activeTab, remixImageUrl, brightness, contrast, saturate, hueRotate]);

  const handleEnhancePrompt = async () => {
    if (!prompt.trim() || isEnhancing) return;
    setIsEnhancing(true);
    setError(null);
    try {
      const res = await generateContent(
        `Expand this short image idea into a rich, vivid single-paragraph art direction prompt for an AI image generator. Return ONLY the enhanced prompt:\n\n${prompt}`,
        [],
        { model: GEMINI_MODEL_FLASH, temperature: 0.7, maxOutputTokens: 300 }
      );
      if (res.text?.trim()) setPrompt(res.text.trim());
    } catch (err: any) {
      setError(err?.message || 'Could not enhance prompt.');
    } finally {
      setIsEnhancing(false);
    }
  };

  const handleGenerate = async () => {
    if (!prompt.trim() || isGenerating) return;
    setIsGenerating(true);
    setError(null);

    try {
      const fullPrompt = `${prompt.trim()}, ${selectedStyle.modifier}${
        negativePrompt.trim() ? `. Avoid: ${negativePrompt.trim()}` : ''
      }`;
      const base64 = await generateImage(fullPrompt, quality, aspectRatio);
      const dataUrl = `data:image/png;base64,${base64}`;

      const newGen: ArtGeneration = {
        id: `pix-${Date.now()}`,
        prompt: prompt.trim(),
        url: dataUrl,
        aspectRatio,
        styleName: selectedStyle.name,
        timestamp: Date.now(),
      };
      setGenerations((prev) => [newGen, ...prev]);
      setRemixImageUrl(dataUrl);
      setActiveTab('gallery');
    } catch (err: any) {
      setError(err?.message || 'Image generation failed.');
    } finally {
      setIsGenerating(false);
    }
  };

  const handleDownloadImage = (url: string, name: string) => {
    const a = document.createElement('a');
    a.href = url;
    a.download = `${name}.png`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
  };

  const handleUploadForRemix = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        setRemixImageUrl(reader.result);
        setActiveTab('remix');
      }
    };
    reader.readAsDataURL(file);
  };

  const handleExportRemix = () => {
    if (!canvasRef.current) return;
    handleDownloadImage(canvasRef.current.toDataURL('image/png'), `pixzens-remix-${Date.now()}`);
  };

  return (
    <div className="min-h-screen bg-[#050505] text-white pt-10 pb-12 px-6 relative overflow-hidden font-sans">
      <input
        ref={uploadInputRef}
        type="file"
        accept="image/*"
        onChange={handleUploadForRemix}
        className="hidden"
      />
      <div className="fixed inset-0 pointer-events-none -z-10">
        <div className="absolute top-0 left-0 w-[900px] h-[900px] bg-orange-500/5 blur-[180px] rounded-full -translate-x-1/2 -translate-y-1/2"></div>
        <div className="absolute bottom-0 right-0 w-[700px] h-[700px] bg-rose-500/5 blur-[150px] rounded-full translate-x-1/4 translate-y-1/4"></div>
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
                <h1 className="text-3xl md:text-4xl font-black italic tracking-tighter uppercase text-white flex items-center gap-3">
                  PIXZENS
                  <PaletteIcon className="w-8 h-8 text-orange-500" />
                </h1>
                <div className="px-3 py-1 bg-orange-500/20 rounded-full border border-orange-500/30 text-[10px] font-black uppercase text-orange-400 tracking-widest">
                  Gemini Image Studio
                </div>
              </div>
              <span className="text-[11px] font-medium text-slate-400 uppercase tracking-[0.4em] mt-1 block">
                Hyper-Realistic AI Art, Gallery & Live Canvas Remix
              </span>
            </div>
          </div>

          <div className="flex items-center gap-4">
            <div className="text-right">
              <div className="text-[9px] font-black text-orange-400 uppercase tracking-widest flex items-center gap-2 justify-end">
                <ActivityIcon className="w-3 h-3 animate-pulse" />
                Image Pipeline Ready
              </div>
              <div className="text-[10px] font-bold text-slate-400 mt-1 uppercase">
                Saved Works: {generations.length}
              </div>
            </div>
          </div>
        </header>

        <div className="flex gap-3 mb-10 p-2 bg-white/5 border border-white/10 rounded-[2rem] w-fit mx-auto backdrop-blur-xl">
          {[
            { id: 'create', label: 'Art Studio', icon: PaintBrushIcon },
            { id: 'gallery', label: `Gallery (${generations.length})`, icon: ImageIcon },
            { id: 'remix', label: 'Canvas Remix', icon: ActivityIcon },
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as any)}
              className={`px-8 py-3 rounded-[1.5rem] text-[10px] font-black uppercase tracking-widest flex items-center gap-2.5 transition-all ${
                activeTab === tab.id ? 'bg-white text-black shadow-xl' : 'text-slate-400 hover:text-white'
              }`}
            >
              <tab.icon className="w-4 h-4" />
              {tab.label}
            </button>
          ))}
        </div>

        {error && (
          <div className="mb-6 p-4 rounded-2xl bg-rose-500/15 border border-rose-500/40 text-rose-200 text-sm flex items-center justify-between">
            <span>{error}</span>
            <button onClick={() => setError(null)} className="text-xs font-bold uppercase px-3 py-1 bg-rose-500/20 rounded-lg">
              Dismiss
            </button>
          </div>
        )}

        <AnimatePresence mode="wait">
          {activeTab === 'create' && (
            <motion.div
              key="create"
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -16 }}
              className="grid grid-cols-1 lg:grid-cols-12 gap-8"
            >
              <div className="lg:col-span-8 flex flex-col gap-6">
                <div className="bg-[#0c0c0c] border border-white/10 rounded-[2.5rem] p-8 flex flex-col">
                  <div className="flex items-center justify-between mb-4">
                    <div className="text-[10px] font-black text-slate-400 uppercase tracking-widest flex items-center gap-2">
                      <SparklesIcon className="w-4 h-4 text-orange-500" />
                      Prompt Architecture
                    </div>
                    <button
                      onClick={handleEnhancePrompt}
                      disabled={isEnhancing || !prompt.trim()}
                      className="px-4 py-2 rounded-xl bg-white/5 hover:bg-white/10 text-[10px] font-black uppercase tracking-widest text-orange-400 disabled:opacity-40"
                    >
                      {isEnhancing ? 'Enhancing...' : 'AI Enhance Prompt'}
                    </button>
                  </div>

                  <textarea
                    className="w-full bg-transparent border-none focus:ring-0 text-2xl font-black italic text-white placeholder:text-slate-700 resize-none min-h-[160px] outline-none"
                    placeholder="A sunlit Rajasthani courtyard observatory overlooking cosmic nebulae..."
                    value={prompt}
                    onChange={(e) => setPrompt(e.target.value)}
                  />

                  {showNegative && (
                    <input
                      type="text"
                      value={negativePrompt}
                      onChange={(e) => setNegativePrompt(e.target.value)}
                      placeholder="Negative prompt: blurry, watermark, low-res, distorted hands..."
                      className="mt-4 bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-xs text-white outline-none"
                    />
                  )}

                  <div className="mt-6 pt-6 border-t border-white/5 flex flex-wrap items-center justify-between gap-4">
                    <div className="flex gap-3">
                      <button
                        onClick={() => uploadInputRef.current?.click()}
                        className="px-5 py-3 bg-white/5 border border-white/10 rounded-2xl text-[10px] font-black uppercase tracking-widest text-slate-300 hover:text-white"
                      >
                        Upload for Remix
                      </button>
                      <button
                        onClick={() => setShowNegative((s) => !s)}
                        className={`px-5 py-3 border rounded-2xl text-[10px] font-black uppercase tracking-widest transition-all ${
                          showNegative ? 'bg-orange-500/20 border-orange-500/40 text-orange-300' : 'bg-white/5 border-white/10 text-slate-300'
                        }`}
                      >
                        Negative Prompt
                      </button>
                    </div>

                    <button
                      onClick={handleGenerate}
                      disabled={isGenerating || !prompt.trim()}
                      className="px-10 py-4 bg-orange-600 text-white rounded-2xl font-black uppercase text-xs tracking-[0.2em] hover:bg-orange-500 transition-all flex items-center gap-3 disabled:opacity-50"
                    >
                      {isGenerating ? (
                        <>
                          Manifesting... <ActivityIcon className="w-5 h-5 animate-spin" />
                        </>
                      ) : (
                        <>
                          Generate Art <ZapIcon className="w-5 h-5 fill-current" />
                        </>
                      )}
                    </button>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="p-6 bg-white/5 border border-white/10 rounded-[2rem]">
                    <div className="flex items-center gap-2 text-[10px] font-black text-slate-400 uppercase tracking-widest mb-3">
                      <CropIcon className="w-4 h-4 text-orange-400" /> Aspect Ratio
                    </div>
                    <div className="flex flex-wrap gap-2">
                      {ASPECT_OPTIONS.map((ar) => (
                        <button
                          key={ar}
                          onClick={() => setAspectRatio(ar)}
                          className={`px-4 py-2 rounded-xl text-xs font-black transition-all ${
                            aspectRatio === ar ? 'bg-orange-600 text-white' : 'bg-white/5 text-slate-400 hover:text-white'
                          }`}
                        >
                          {ar}
                        </button>
                      ))}
                    </div>
                  </div>
                  <div className="p-6 bg-white/5 border border-white/10 rounded-[2rem]">
                    <div className="flex items-center gap-2 text-[10px] font-black text-slate-400 uppercase tracking-widest mb-3">
                      <LayersIcon className="w-4 h-4 text-orange-400" /> Output Resolution
                    </div>
                    <div className="flex gap-3">
                      {(['1K', '2K'] as const).map((q) => (
                        <button
                          key={q}
                          onClick={() => setQuality(q)}
                          className={`flex-1 py-2 rounded-xl text-xs font-black transition-all ${
                            quality === q ? 'bg-orange-600 text-white' : 'bg-white/5 text-slate-400 hover:text-white'
                          }`}
                        >
                          {q === '1K' ? '1K Fast' : '2K Pro'}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              <div className="lg:col-span-4 space-y-6">
                <div className="bg-white/5 border border-white/10 rounded-[2.5rem] p-8">
                  <h3 className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-6">Style Variants</h3>
                  <div className="space-y-3">
                    {STYLE_VARIANTS.map((style) => (
                      <button
                        key={style.name}
                        onClick={() => setSelectedStyle(style)}
                        className={`w-full p-4 rounded-2xl border text-left transition-all ${
                          selectedStyle.name === style.name
                            ? 'bg-orange-500/15 border-orange-500/50'
                            : 'bg-white/5 border-white/5 hover:border-white/20'
                        }`}
                      >
                        <div className="text-xs font-black uppercase text-white mb-1">{style.name}</div>
                        <div className="text-[10px] text-slate-400 line-clamp-2">{style.modifier}</div>
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          )}

          {activeTab === 'gallery' && (
            <motion.div key="gallery" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
              {generations.length === 0 ? (
                <div className="p-16 bg-white/5 border border-white/10 rounded-[2.5rem] text-center">
                  <StarIcon className="w-12 h-12 text-orange-400 mx-auto mb-4" />
                  <h3 className="text-xl font-black uppercase mb-2">Your Studio Gallery is Empty</h3>
                  <p className="text-sm text-slate-400 mb-6">
                    Generate your first AI artwork in the Art Studio tab and it will appear here for download or remixing.
                  </p>
                  <button
                    onClick={() => setActiveTab('create')}
                    className="px-8 py-3 bg-orange-600 rounded-2xl text-xs font-black uppercase tracking-widest"
                  >
                    Open Art Studio
                  </button>
                </div>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {generations.map((gen) => (
                    <div key={gen.id} className="group relative rounded-[2rem] overflow-hidden border border-white/10 bg-[#0c0c0c] flex flex-col">
                      <img src={gen.url} alt={gen.prompt} className="w-full aspect-square object-cover" />
                      <div className="p-5 flex flex-col gap-3">
                        <div className="flex items-center justify-between text-[10px] font-black uppercase text-orange-400">
                          <span>{gen.styleName}</span>
                          <span>{gen.aspectRatio}</span>
                        </div>
                        <p className="text-xs text-slate-300 line-clamp-2">"{gen.prompt}"</p>
                        <div className="flex gap-2 mt-2">
                          <button
                            onClick={() => handleDownloadImage(gen.url, gen.id)}
                            className="flex-1 py-2.5 bg-white/10 hover:bg-orange-600 rounded-xl text-[10px] font-black uppercase tracking-widest flex items-center justify-center gap-2 transition-colors"
                          >
                            <DownloadIcon className="w-3.5 h-3.5" /> Save PNG
                          </button>
                          <button
                            onClick={() => {
                              setRemixImageUrl(gen.url);
                              setActiveTab('remix');
                            }}
                            className="flex-1 py-2.5 bg-white/10 hover:bg-indigo-600 rounded-xl text-[10px] font-black uppercase tracking-widest flex items-center justify-center gap-2 transition-colors"
                          >
                            <SettingsIcon className="w-3.5 h-3.5" /> Remix
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </motion.div>
          )}

          {activeTab === 'remix' && (
            <motion.div key="remix" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="grid grid-cols-1 lg:grid-cols-12 gap-8">
              <div className="lg:col-span-8 bg-[#0c0c0c] border border-white/10 rounded-[2.5rem] p-6 flex flex-col items-center justify-center min-h-[420px]">
                {remixImageUrl ? (
                  <canvas ref={canvasRef} className="max-w-full max-h-[500px] rounded-2xl shadow-2xl" />
                ) : (
                  <div className="text-center space-y-4">
                    <ImageIcon className="w-14 h-14 text-slate-600 mx-auto" />
                    <p className="text-sm text-slate-400">Generate an image or upload one from your device to color-grade and export.</p>
                    <button
                      onClick={() => uploadInputRef.current?.click()}
                      className="px-6 py-3 bg-orange-600 rounded-xl text-xs font-black uppercase tracking-widest"
                    >
                      Upload Image
                    </button>
                  </div>
                )}
              </div>
              <div className="lg:col-span-4 bg-white/5 border border-white/10 rounded-[2.5rem] p-8 space-y-6">
                <h3 className="text-xs font-black uppercase tracking-widest text-orange-400">Live Color Grading</h3>
                {[
                  { label: `Brightness (${brightness}%)`, val: brightness, set: setBrightness, min: 40, max: 180 },
                  { label: `Contrast (${contrast}%)`, val: contrast, set: setContrast, min: 40, max: 200 },
                  { label: `Saturation (${saturate}%)`, val: saturate, set: setSaturate, min: 0, max: 220 },
                  { label: `Hue Shift (${hueRotate}°)`, val: hueRotate, set: setHueRotate, min: 0, max: 360 },
                ].map((ctrl) => (
                  <div key={ctrl.label}>
                    <label className="block text-[10px] font-black uppercase text-slate-400 mb-2">{ctrl.label}</label>
                    <input
                      type="range"
                      min={ctrl.min}
                      max={ctrl.max}
                      value={ctrl.val}
                      onChange={(e) => ctrl.set(Number(e.target.value))}
                      className="w-full accent-orange-500"
                    />
                  </div>
                ))}
                <div className="flex gap-3 pt-4">
                  <button
                    onClick={() => {
                      setBrightness(100);
                      setContrast(100);
                      setSaturate(110);
                      setHueRotate(0);
                    }}
                    className="flex-1 py-3 bg-white/5 border border-white/10 rounded-xl text-[10px] font-black uppercase"
                  >
                    Reset
                  </button>
                  <button
                    onClick={handleExportRemix}
                    disabled={!remixImageUrl}
                    className="flex-1 py-3 bg-orange-600 rounded-xl text-[10px] font-black uppercase disabled:opacity-40"
                  >
                    Export PNG
                  </button>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
};
