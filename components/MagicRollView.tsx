import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  ArrowLeftIcon, VideoIcon, SparklesIcon,
  LayersIcon, ActivityIcon, PlayIcon,
  ChevronRightIcon, PlusIcon,
  CheckCircleIcon, SearchIcon, DownloadIcon, XIcon, RefreshCwIcon
} from './icons';
import { generateContent } from '../services/geminiService';
import { GEMINI_MODEL_FLASH } from '../constants';

interface VideoClip {
  id: string;
  title: string;
  hook: string;
  script: string;
  bRollCue: string;
  captions: string[];
  thumbnail: string;
  duration: string;
  virality: number;
  confidence: number;
  status: 'ready' | 'draft';
  sourceUrl?: string;
}

const STORAGE_KEY = 'magicroll_clips_v1';

const THUMBNAILS = [
  'https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&q=80&w=400',
  'https://images.unsplash.com/photo-1461749280684-dccba630e2f6?auto=format&fit=crop&q=80&w=400',
  'https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&q=80&w=400',
];

const DEFAULT_CLIPS: VideoClip[] = [
  {
    id: 'clip-1',
    title: 'The 3-Second Hook Formula',
    hook: 'Stop scrolling if you edit videos manually—here is the 10x shortcut.',
    script: '[0:00-0:04] Open with tight close-up + kinetic yellow caption.\n[0:04-0:18] Show timeline split cutting dead air automatically.\n[0:18-0:45] Reveal side-by-side retention graph uplift (+42%).\n[0:45-0:58] CTA: Save this workflow for your next batch.',
    bRollCue: 'Screen recording of rapid timeline cuts + analytics graph overlay',
    captions: [
      'Stop scrolling if you edit manually.',
      'This AI trim workflow saves 4 hours per video.',
      'Watch how retention jumps 42% in the first 15 seconds.',
      'Save this setup for your next shoot.'
    ],
    thumbnail: THUMBNAILS[0],
    duration: '0:58',
    virality: 92,
    confidence: 5,
    status: 'ready',
  },
  {
    id: 'clip-2',
    title: 'Zero-Cost Studio Audio',
    hook: 'Why crisp audio beats a $3,000 camera every single time.',
    script: '[0:00-0:05] Start with noisy audio, then snap fingers to clean studio voice.\n[0:05-0:28] Break down 3 acoustic tricks + AI de-reverb pass.\n[0:28-0:45] Quick before/after A-B comparison.',
    bRollCue: 'Waveform noise reduction visualizer + condenser mic close-up',
    captions: [
      'Bad audio kills good content.',
      'Here is how to get studio vocal clarity anywhere.',
      'Compare raw mic vs AI voice isolation.'
    ],
    thumbnail: THUMBNAILS[1],
    duration: '0:45',
    virality: 88,
    confidence: 4,
    status: 'ready',
  },
  {
    id: 'clip-3',
    title: 'Creator Batching System',
    hook: 'How top channels film 30 Shorts in one Sunday afternoon.',
    script: '[0:00-0:08] Rapid montage of tripod, script cards, and studio lights.\n[0:08-0:45] 3-step batching framework: Research, Hook Sprint, Auto-Caption.\n[0:45-1:12] Summary checklist overlay.',
    bRollCue: 'Time-lapse of studio setup + checklist motion graphics',
    captions: [
      '30 Shorts in 1 afternoon.',
      'Step 1: Batch your hooks first.',
      'Step 2: Record A-roll continuously.',
      'Step 3: Let AI slice & caption.'
    ],
    thumbnail: THUMBNAILS[2],
    duration: '1:12',
    virality: 79,
    confidence: 4,
    status: 'draft',
  },
];

const VIRAL_TEMPLATES = [
  { name: 'Contrarian Tech Hook', prompt: 'Why 90% of developers waste hours on boilerplate (3-part breakdown)', style: 'Fast cuts, bold 2-word captions' },
  { name: 'Before / After Transformation', prompt: 'Turning a slow legacy dashboard into a sub-100ms web app', style: 'Split-screen UI demo + metric callouts' },
  { name: 'Founder Story Lesson', prompt: 'The single distribution shift that doubled our organic traffic in 30 days', style: 'Talking head + B-roll chart overlays' },
];

export const MagicRollView: React.FC<{ onBack: () => void }> = ({ onBack }) => {
  const [url, setUrl] = useState('');
  const [isProcessing, setIsProcessing] = useState(false);
  const [progressStage, setProgressStage] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [filter, setFilter] = useState<'all' | 'draft'>('all');
  const [clips, setClips] = useState<VideoClip[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) return JSON.parse(saved);
    } catch {
      // ignore parse errors
    }
    return DEFAULT_CLIPS;
  });

  const [enabledTools, setEnabledTools] = useState<Record<string, boolean>>({
    'Auto Framing': true,
    'Sub Generative': true,
    'B-Roll Agent': true,
    'Noise Clean': true,
  });

  const [editingClip, setEditingClip] = useState<VideoClip | null>(null);
  const [showTemplates, setShowTemplates] = useState(false);
  const [toast, setToast] = useState<string | null>(null);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(clips));
    } catch {
      // ignore storage errors
    }
  }, [clips]);

  const showToast = (msg: string) => {
    setToast(msg);
    setTimeout(() => setToast(null), 2600);
  };

  const toggleTool = (title: string) => {
    setEnabledTools((prev) => ({ ...prev, [title]: !prev[title] }));
  };

  const handleMagicRoll = async () => {
    if (!url.trim()) {
      setError('Enter a video URL, topic, or transcript excerpt to generate viral Shorts.');
      return;
    }
    setError(null);
    setIsProcessing(true);
    setProgressStage('Analyzing narrative hooks & pacing...');

    try {
      const activeFeatures = Object.entries(enabledTools)
        .filter(([, on]) => on)
        .map(([k]) => k)
        .join(', ');

      const prompt = `Analyze this video source or topic and extract 3 high-retention vertical short-form video scripts (TikTok/Reels/YouTube Shorts).
Source / Topic: "${url.trim()}"
Enabled AI Processing Modules: ${activeFeatures || 'Standard Cut'}

Respond ONLY with a valid JSON array (no markdown fences) of 3 objects, each having:
- "title": short 3-6 word clip title
- "hook": punchy opening line (first 3 seconds)
- "script": timecoded beat-by-beat production script
- "bRollCue": visual B-roll & framing cue
- "captions": array of 4 short kinetic caption lines
- "duration": string like "0:42"
- "virality": integer 72 to 98
- "confidence": integer 3 to 5`;

      setProgressStage('Synthesizing viral cuts, captions & B-roll cues...');
      const res = await generateContent(prompt, [], {
        model: GEMINI_MODEL_FLASH,
        temperature: 0.7,
        maxOutputTokens: 2500,
        systemInstruction: 'Return strictly valid JSON array with no surrounding markdown or commentary.'
      });

      const raw = res.text.trim().replace(/^```json\s*/i, '').replace(/^```\s*/i, '').replace(/```$/i, '').trim();
      const parsed = JSON.parse(raw);
      if (!Array.isArray(parsed) || parsed.length === 0) {
        throw new Error('Model did not return clip array');
      }

      const newClips: VideoClip[] = parsed.slice(0, 3).map((item, idx) => ({
        id: `clip-${Date.now()}-${idx}`,
        title: String(item.title || `Viral Cut #${idx + 1}`),
        hook: String(item.hook || ''),
        script: String(item.script || ''),
        bRollCue: String(item.bRollCue || 'Dynamic presenter framing + kinetic captions'),
        captions: Array.isArray(item.captions) ? item.captions.map(String) : ['Hook line', 'Key insight', 'Takeaway'],
        thumbnail: THUMBNAILS[idx % THUMBNAILS.length],
        duration: String(item.duration || '0:45'),
        virality: Math.min(99, Math.max(60, Number(item.virality) || 86)),
        confidence: Math.min(5, Math.max(1, Number(item.confidence) || 4)),
        status: 'ready',
        sourceUrl: url.trim(),
      }));

      setClips((prev) => [...newClips, ...prev]);
      setUrl('');
      showToast(`Extracted ${newClips.length} viral Shorts scripts`);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to extract clips');
    } finally {
      setIsProcessing(false);
      setProgressStage('');
    }
  };

  const downloadSrt = (clip: VideoClip) => {
    const lines = clip.captions.length ? clip.captions : [clip.hook];
    const srt = lines
      .map((line, i) => {
        const startSec = i * 5;
        const endSec = startSec + 4;
        const fmt = (s: number) => `00:00:${String(s).padStart(2, '0')},000`;
        return `${i + 1}\n${fmt(startSec)} --> ${fmt(endSec)}\n${line}\n`;
      })
      .join('\n');

    const blob = new Blob([srt], { type: 'text/plain;charset=utf-8' });
    const link = document.createElement('a');
    link.href = URL.createObjectURL(blob);
    link.download = `${clip.title.toLowerCase().replace(/[^a-z0-9]+/g, '-')}.srt`;
    link.click();
    URL.revokeObjectURL(link.href);
    showToast('Downloaded .SRT subtitle track');
  };

  const saveEditedClip = () => {
    if (!editingClip) return;
    setClips((prev) => {
      const exists = prev.some((c) => c.id === editingClip.id);
      return exists ? prev.map((c) => (c.id === editingClip.id ? editingClip : c)) : [editingClip, ...prev];
    });
    setEditingClip(null);
    showToast('Clip script saved');
  };

  const createBlankDraft = () => {
    const blank: VideoClip = {
      id: `clip-${Date.now()}`,
      title: 'Untitled Short Draft',
      hook: 'Open with a surprising counter-intuitive fact in 2 seconds.',
      script: '[0:00-0:03] Hook\n[0:03-0:25] Main breakdown\n[0:25-0:40] Proof & CTA',
      bRollCue: 'Screen recording + tight talking-head crop',
      captions: ['Opening hook', 'Core breakdown', 'Actionable takeaway'],
      thumbnail: THUMBNAILS[clips.length % THUMBNAILS.length],
      duration: '0:40',
      virality: 82,
      confidence: 4,
      status: 'draft',
    };
    setEditingClip(blank);
  };

  const displayedClips = filter === 'draft' ? clips.filter((c) => c.status === 'draft') : clips;

  return (
    <div className="min-h-screen bg-[#070708] text-white font-sans selection:bg-indigo-500/30">
      <div className="fixed top-[-10%] left-[-10%] w-[50%] h-[50%] bg-indigo-600/10 blur-[120px] rounded-full pointer-events-none"></div>
      <div className="fixed bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-purple-600/10 blur-[120px] rounded-full pointer-events-none"></div>

      {toast && (
        <div className="fixed bottom-6 right-6 z-50 px-5 py-3 bg-emerald-600 text-white text-xs font-black uppercase tracking-widest rounded-2xl shadow-2xl flex items-center gap-2">
          <CheckCircleIcon className="w-4 h-4" />
          {toast}
        </div>
      )}

      <header className="sticky top-0 z-40 px-6 py-4 border-b border-white/5 backdrop-blur-xl bg-black/40">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-6">
            <button
              onClick={onBack}
              className="p-2.5 hover:bg-white/5 rounded-xl transition-all border border-white/5 hover:border-white/20 group"
            >
              <ArrowLeftIcon className="w-5 h-5 text-white/50 group-hover:text-white transition-colors" />
            </button>
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-gradient-to-tr from-indigo-600 to-purple-500 rounded-xl flex items-center justify-center shadow-lg shadow-indigo-600/20">
                <SparklesIcon className="w-6 h-6 text-white" />
              </div>
              <div>
                <h1 className="text-lg font-black tracking-tighter leading-none uppercase italic">MAGICROLL.AI</h1>
                <p className="text-[10px] font-black text-indigo-400 uppercase tracking-[0.3em] mt-1 leading-none">Content Multiplier</p>
              </div>
            </div>
          </div>

          <div className="flex items-center gap-4">
            <div className="hidden md:flex px-4 py-2 bg-white/5 border border-white/10 rounded-xl items-center gap-2">
              <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></div>
              <span className="text-[10px] font-black uppercase text-white/60 tracking-widest">Gemini Clip Engine Live</span>
            </div>
            <button
              onClick={() => setShowTemplates((v) => !v)}
              className="px-5 py-2.5 bg-indigo-600 text-white rounded-xl text-[10px] font-black uppercase tracking-widest hover:bg-indigo-500 transition-all shadow-xl shadow-indigo-600/20"
            >
              {showTemplates ? 'Close Templates' : 'Viral Templates'}
            </button>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-6 py-12 lg:py-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
          <div className="lg:col-span-12 space-y-10 text-center max-w-4xl mx-auto">
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="space-y-5">
              <div className="inline-flex items-center gap-3 px-4 py-2 bg-white/5 border border-white/10 rounded-full">
                <ActivityIcon className="w-4 h-4 text-indigo-400" />
                <span className="text-[10px] uppercase font-black tracking-widest text-white/60">AI Viral Shorts Architect</span>
              </div>
              <h2 className="text-5xl lg:text-7xl font-black tracking-tighter leading-[0.9] uppercase italic">
                TURN LONG <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 to-purple-400">VIDEOS</span> <br />
                INTO VIRAL <span className="text-white/30">SHORTS.</span>
              </h2>
              <p className="text-base text-white/50 font-medium leading-relaxed max-w-2xl mx-auto">
                Paste a video link, topic, or transcript to generate hook-scored short scripts, kinetic `.SRT` captions, and B-roll cues ready for production.
              </p>
            </motion.div>

            <div className="relative group max-w-2xl mx-auto">
              <div className="absolute -inset-1 bg-gradient-to-r from-indigo-600 to-purple-600 rounded-[2.5rem] blur opacity-25 group-hover:opacity-40 transition duration-1000"></div>
              <div className="relative bg-[#0a0a0c] border border-white/10 rounded-[2.5rem] p-3 flex flex-col md:flex-row items-center gap-3">
                <div className="flex-grow flex items-center px-6 gap-4 w-full">
                  <VideoIcon className="w-5 h-5 text-indigo-400 shrink-0" />
                  <input
                    value={url}
                    onChange={(e) => setUrl(e.target.value)}
                    onKeyDown={(e) => e.key === 'Enter' && !isProcessing && handleMagicRoll()}
                    placeholder="Paste YouTube URL or describe your video topic..."
                    className="w-full bg-transparent border-none outline-none text-sm font-bold text-white placeholder:text-white/25 py-4"
                  />
                </div>
                <button
                  onClick={handleMagicRoll}
                  disabled={isProcessing}
                  className="w-full md:w-auto px-9 py-5 bg-white text-black rounded-2xl font-black uppercase text-[12px] tracking-widest hover:scale-[1.02] disabled:opacity-50 transition-all shrink-0 shadow-2xl flex items-center justify-center gap-3"
                >
                  {isProcessing ? <RefreshCwIcon className="w-4 h-4 animate-spin" /> : <SparklesIcon className="w-4 h-4" />}
                  {isProcessing ? 'Extracting...' : 'Generate Shorts'}
                </button>
              </div>

              {error && (
                <div className="mt-4 px-5 py-3 rounded-2xl bg-rose-500/10 border border-rose-500/30 text-rose-300 text-xs font-semibold">
                  {error}
                </div>
              )}

              {isProcessing && (
                <div className="mt-6 space-y-3 px-6">
                  <div className="flex justify-between items-center text-[11px] font-black uppercase text-indigo-400 tracking-widest">
                    <span>{progressStage || 'PROCESSING'}</span>
                    <span className="animate-pulse">LIVE AI</span>
                  </div>
                  <div className="h-2 bg-white/5 rounded-full overflow-hidden border border-white/5">
                    <div className="h-full w-2/3 bg-gradient-to-r from-indigo-500 to-purple-500 animate-pulse rounded-full" />
                  </div>
                </div>
              )}
            </div>

            {showTemplates && (
              <div className="max-w-4xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-4 text-left">
                {VIRAL_TEMPLATES.map((tpl) => (
                  <button
                    key={tpl.name}
                    onClick={() => {
                      setUrl(tpl.prompt);
                      setShowTemplates(false);
                    }}
                    className="p-5 bg-white/5 hover:bg-indigo-500/15 border border-white/10 hover:border-indigo-400/50 rounded-2xl transition-all text-left"
                  >
                    <p className="text-xs font-black uppercase text-indigo-300 tracking-wider">{tpl.name}</p>
                    <p className="text-xs text-white/70 mt-2">{tpl.prompt}</p>
                    <p className="text-[10px] text-white/40 uppercase tracking-widest mt-3">{tpl.style}</p>
                  </button>
                ))}
              </div>
            )}
          </div>

          <div className="lg:col-span-8 space-y-8">
            <div className="flex items-center justify-between px-2">
              <h3 className="text-xs font-black uppercase tracking-[0.3em] text-white/40">
                GENERATED CLIPS ({displayedClips.length})
              </h3>
              <div className="flex gap-2">
                <button
                  onClick={() => setFilter('all')}
                  className={`px-4 py-2 rounded-xl text-[10px] font-black uppercase tracking-widest border transition-all ${
                    filter === 'all' ? 'bg-white/10 text-white border-white/20' : 'text-white/40 border-transparent hover:bg-white/5'
                  }`}
                >
                  All clips ({clips.length})
                </button>
                <button
                  onClick={() => setFilter('draft')}
                  className={`px-4 py-2 rounded-xl text-[10px] font-black uppercase tracking-widest border transition-all ${
                    filter === 'draft' ? 'bg-white/10 text-white border-white/20' : 'text-white/40 border-transparent hover:bg-white/5'
                  }`}
                >
                  Drafts ({clips.filter((c) => c.status === 'draft').length})
                </button>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {displayedClips.map((clip) => (
                <motion.div
                  key={clip.id}
                  whileHover={{ y: -6 }}
                  className="group relative bg-white/5 border border-white/10 rounded-3xl overflow-hidden shadow-2xl flex flex-col"
                >
                  <div className="aspect-[9/14] relative cursor-pointer" onClick={() => setEditingClip(clip)}>
                    <img src={clip.thumbnail} className="w-full h-full object-cover opacity-50 group-hover:scale-105 transition-transform duration-700" alt={clip.title} />
                    <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent"></div>

                    <div className="absolute top-4 left-4 right-4 flex items-center justify-between">
                      <div className="flex items-center gap-2 px-3 py-1.5 bg-black/70 backdrop-blur-md rounded-full border border-white/10">
                        <div className={`w-1.5 h-1.5 rounded-full ${clip.status === 'ready' ? 'bg-emerald-500' : 'bg-amber-400'}`}></div>
                        <span className="text-[9px] font-black uppercase text-white/80">{clip.duration}</span>
                      </div>
                      <span className="px-2.5 py-1 rounded-full bg-black/70 border border-white/10 text-[9px] font-black uppercase text-white/60">
                        {clip.status}
                      </span>
                    </div>

                    <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                      <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center shadow-2xl">
                        <PlayIcon className="w-5 h-5 text-black fill-current ml-0.5" />
                      </div>
                    </div>

                    <div className="absolute bottom-4 left-5 right-5 space-y-2">
                      <p className="text-xs font-black text-white line-clamp-1">{clip.title}</p>
                      <p className="text-[11px] text-white/70 line-clamp-2 leading-snug">"{clip.hook}"</p>
                      <div className="flex items-end justify-between pt-2">
                        <div>
                          <div className="text-[9px] font-black uppercase text-white/40">Clip IQ</div>
                          <div className="text-2xl font-black italic text-white tracking-tighter">{clip.virality}%</div>
                        </div>
                        <div className="flex gap-0.5">
                          {[1, 2, 3, 4, 5].map((i) => (
                            <div key={i} className={`w-1 h-3 rounded-full ${i <= clip.confidence ? 'bg-indigo-500' : 'bg-white/15'}`}></div>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="p-4 flex gap-2">
                    <button
                      onClick={() => setEditingClip(clip)}
                      className="flex-grow py-2.5 bg-white text-black rounded-xl font-black uppercase text-[10px] tracking-widest hover:bg-indigo-100 transition-all"
                    >
                      Edit Script
                    </button>
                    <button
                      onClick={() => downloadSrt(clip)}
                      title="Download .SRT Captions"
                      className="p-2.5 bg-white/5 hover:bg-white/15 rounded-xl transition-colors border border-white/10"
                    >
                      <DownloadIcon className="w-4 h-4 text-white" />
                    </button>
                  </div>
                </motion.div>
              ))}

              <button
                onClick={createBlankDraft}
                className="min-h-[300px] border-2 border-dashed border-white/10 rounded-3xl flex flex-col items-center justify-center gap-4 hover:border-indigo-500/40 hover:bg-indigo-500/5 transition-all group"
              >
                <div className="w-14 h-14 bg-white/5 rounded-2xl flex items-center justify-center group-hover:scale-110 transition-transform">
                  <PlusIcon className="w-6 h-6 text-white/40 group-hover:text-indigo-400" />
                </div>
                <span className="text-[10px] font-black uppercase tracking-widest text-white/40 group-hover:text-white/70">New Clip Draft</span>
              </button>
            </div>
          </div>

          <div className="lg:col-span-4 space-y-8">
            <div className="bg-[#0c0c0e] border border-white/10 rounded-[2.5rem] p-8 space-y-8">
              <div>
                <h3 className="text-xs font-black uppercase tracking-[0.2em] text-white/40 mb-6">AI PIPELINE MODULES</h3>
                <div className="space-y-3">
                  {[
                    { title: 'Auto Framing', icon: SearchIcon, desc: 'Tracks speaker center frame', color: 'text-amber-400' },
                    { title: 'Sub Generative', icon: MessageSquareIcon, desc: 'Synced kinetic .SRT captions', color: 'text-indigo-400' },
                    { title: 'B-Roll Agent', icon: LayersIcon, desc: 'Generates visual cue beats', color: 'text-rose-400' },
                    { title: 'Noise Clean', icon: ActivityIcon, desc: 'Vocal clarity pass cues', color: 'text-emerald-400' },
                  ].map((tool) => {
                    const active = !!enabledTools[tool.title];
                    return (
                      <button
                        key={tool.title}
                        onClick={() => toggleTool(tool.title)}
                        className={`w-full text-left p-4 rounded-2xl border transition-all flex items-center justify-between gap-4 ${
                          active ? 'bg-white/10 border-indigo-500/40' : 'bg-white/[0.02] border-white/5 opacity-60'
                        }`}
                      >
                        <div className="flex items-center gap-4">
                          <div className={`p-3 bg-white/5 rounded-xl ${tool.color}`}>
                            <tool.icon className="w-5 h-5" />
                          </div>
                          <div>
                            <h4 className="text-xs font-black uppercase italic tracking-tight">{tool.title}</h4>
                            <p className="text-[10px] font-bold text-white/50 mt-0.5">{tool.desc}</p>
                          </div>
                        </div>
                        <span className={`text-[9px] font-black uppercase px-2.5 py-1 rounded-full ${active ? 'bg-emerald-500/20 text-emerald-300' : 'bg-white/5 text-white/40'}`}>
                          {active ? 'ON' : 'OFF'}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="pt-6 border-t border-white/10">
                <div className="bg-gradient-to-br from-indigo-600/20 to-purple-600/20 p-6 rounded-3xl border border-white/10">
                  <h4 className="text-base font-black uppercase italic tracking-tighter mb-2">Viral Hook Presets</h4>
                  <p className="text-[11px] font-medium text-white/60 leading-relaxed mb-4">
                    Load proven high-retention opening structures directly into the generator.
                  </p>
                  <button
                    onClick={() => setShowTemplates(true)}
                    className="flex items-center gap-2 text-[10px] font-black uppercase tracking-[0.2em] text-indigo-300 hover:text-white transition-all"
                  >
                    Load Templates <ChevronRightIcon className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>

      <AnimatePresence>
        {editingClip && (
          <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.96 }}
              className="w-full max-w-2xl bg-[#111115] border border-white/15 rounded-3xl p-6 sm:p-8 space-y-5 max-h-[90vh] overflow-y-auto"
            >
              <div className="flex items-center justify-between">
                <h3 className="text-lg font-black uppercase tracking-tight">Clip Script & Caption Studio</h3>
                <button onClick={() => setEditingClip(null)} className="p-2 rounded-xl hover:bg-white/10">
                  <XIcon className="w-5 h-5 text-white/60" />
                </button>
              </div>

              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-[10px] font-black uppercase tracking-widest text-white/50 mb-1">Clip Title</label>
                  <input
                    value={editingClip.title}
                    onChange={(e) => setEditingClip({ ...editingClip, title: e.target.value })}
                    className="w-full bg-black/50 border border-white/10 rounded-xl px-3.5 py-2.5 text-sm font-bold text-white"
                  />
                </div>
                <div>
                  <label className="block text-[10px] font-black uppercase tracking-widest text-white/50 mb-1">Status</label>
                  <select
                    value={editingClip.status}
                    onChange={(e) => setEditingClip({ ...editingClip, status: e.target.value as 'ready' | 'draft' })}
                    className="w-full bg-black/50 border border-white/10 rounded-xl px-3.5 py-2.5 text-sm font-bold text-white"
                  >
                    <option value="ready">Ready to Publish</option>
                    <option value="draft">Draft</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-[10px] font-black uppercase tracking-widest text-white/50 mb-1">3-Second Viral Hook</label>
                <input
                  value={editingClip.hook}
                  onChange={(e) => setEditingClip({ ...editingClip, hook: e.target.value })}
                  className="w-full bg-black/50 border border-white/10 rounded-xl px-3.5 py-2.5 text-sm text-white"
                />
              </div>

              <div>
                <label className="block text-[10px] font-black uppercase tracking-widest text-white/50 mb-1">Timecoded Script</label>
                <textarea
                  rows={5}
                  value={editingClip.script}
                  onChange={(e) => setEditingClip({ ...editingClip, script: e.target.value })}
                  className="w-full bg-black/50 border border-white/10 rounded-xl p-3.5 text-sm text-white font-mono"
                />
              </div>

              <div>
                <label className="block text-[10px] font-black uppercase tracking-widest text-white/50 mb-1">B-Roll & Visual Direction</label>
                <input
                  value={editingClip.bRollCue}
                  onChange={(e) => setEditingClip({ ...editingClip, bRollCue: e.target.value })}
                  className="w-full bg-black/50 border border-white/10 rounded-xl px-3.5 py-2.5 text-sm text-white"
                />
              </div>

              <div>
                <label className="block text-[10px] font-black uppercase tracking-widest text-white/50 mb-1">Kinetic Captions (one per line)</label>
                <textarea
                  rows={4}
                  value={editingClip.captions.join('\n')}
                  onChange={(e) => setEditingClip({ ...editingClip, captions: e.target.value.split('\n').filter(Boolean) })}
                  className="w-full bg-black/50 border border-white/10 rounded-xl p-3.5 text-sm text-white"
                />
              </div>

              <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
                <button
                  onClick={() => downloadSrt(editingClip)}
                  className="px-4 py-2.5 bg-white/10 hover:bg-white/20 rounded-xl text-xs font-black uppercase tracking-wider flex items-center gap-2"
                >
                  <DownloadIcon className="w-4 h-4" /> Export .SRT
                </button>
                <div className="flex gap-3">
                  <button
                    onClick={() => {
                      setClips((prev) => prev.filter((c) => c.id !== editingClip.id));
                      setEditingClip(null);
                      showToast('Clip removed');
                    }}
                    className="px-4 py-2.5 bg-rose-500/20 hover:bg-rose-500/30 text-rose-300 rounded-xl text-xs font-black uppercase tracking-wider"
                  >
                    Delete
                  </button>
                  <button
                    onClick={saveEditedClip}
                    className="px-6 py-2.5 bg-indigo-600 hover:bg-indigo-500 text-white rounded-xl text-xs font-black uppercase tracking-wider"
                  >
                    Save Script
                  </button>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
};

const MessageSquareIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
  <svg {...props} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
  </svg>
);
