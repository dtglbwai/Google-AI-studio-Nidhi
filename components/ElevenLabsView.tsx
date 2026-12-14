import React, { useState, useRef, useEffect } from 'react';
import { motion } from 'motion/react';
import {
  ArrowLeftIcon, MicIcon, Volume2Icon,
  PlayIcon, DownloadIcon, ActivityIcon,
  ZapIcon, PlusIcon, SettingsIcon, SparklesIcon, CheckCircleIcon
} from './icons';
import { generateSpeech, generateContent } from '../services/geminiService';
import { GEMINI_MODEL_FLASH } from '../constants';

interface VoicePreset {
  id: string;
  name: string;
  prebuiltVoice: 'Puck' | 'Charon' | 'Kore' | 'Fenrir' | 'Zephyr';
  labels: string[];
  style: string;
  sampleLine: string;
}

const DEFAULT_VOICES: VoicePreset[] = [
  {
    id: 'kore',
    name: 'Kore — Studio Narrator',
    prebuiltVoice: 'Kore',
    labels: ['Broadcast', 'Warm', 'Balanced'],
    style: 'Clear, expressive professional studio narrator',
    sampleLine: 'Welcome to Bharatcloudai Audio Studio. High-fidelity speech synthesis is ready.',
  },
  {
    id: 'charon',
    name: 'Charon — Deep Documentary',
    prebuiltVoice: 'Charon',
    labels: ['News', 'Deep', 'Authoritative'],
    style: 'Deep, authoritative documentary narrator with measured pacing',
    sampleLine: 'Across the digital frontier, intelligent voice technology brings stories to life.',
  },
  {
    id: 'puck',
    name: 'Puck — Energetic Host',
    prebuiltVoice: 'Puck',
    labels: ['Podcast', 'Bright', 'Dynamic'],
    style: 'Upbeat, enthusiastic technology podcast host',
    sampleLine: 'Hey everyone! Let us dive into today’s breakthrough AI workflow.',
  },
  {
    id: 'zephyr',
    name: 'Zephyr — Calm Storyteller',
    prebuiltVoice: 'Zephyr',
    labels: ['Calm', 'Audiobook', 'Smooth'],
    style: 'Calm, soothing audiobook narrator with gentle warmth',
    sampleLine: 'Take a slow breath and listen as the narrative unfolds step by step.',
  },
  {
    id: 'fenrir',
    name: 'Fenrir — Trailer & Promo',
    prebuiltVoice: 'Fenrir',
    labels: ['Cinematic', 'Bold', 'Crisp'],
    style: 'Bold, dramatic cinematic trailer announcer',
    sampleLine: 'One platform. Infinite capability. Experience next-generation cloud intelligence.',
  },
];

export const ElevenLabsView: React.FC<{ onBack: () => void }> = ({ onBack }) => {
  const [voices, setVoices] = useState<VoicePreset[]>(DEFAULT_VOICES);
  const [selectedVoice, setSelectedVoice] = useState<VoicePreset>(DEFAULT_VOICES[0]);
  const [mode, setMode] = useState<'single' | 'dialogue'>('single');
  const [text, setText] = useState(
    'Namaste! Welcome to Bharatcloudai Neural Voice Lab. Type any script here to synthesize crystal-clear studio audio.'
  );
  const [secondText, setSecondText] = useState(
    'Indeed! With multi-speaker screenplay direction, you can even include natural dialogue and vocal expression.'
  );
  const [secondVoice, setSecondVoice] = useState<VoicePreset>(DEFAULT_VOICES[2]);
  const [customStyle, setCustomStyle] = useState('');
  const [isGenerating, setIsGenerating] = useState(false);
  const [isWritingScript, setIsWritingScript] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [audioDataUrl, setAudioDataUrl] = useState<string | null>(null);
  const [modelUsed, setModelUsed] = useState<string | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [showVoiceDesigner, setShowVoiceDesigner] = useState(false);
  const [newPersonaName, setNewPersonaName] = useState('');
  const [newPersonaStyle, setNewPersonaStyle] = useState('');
  const [newPersonaBase, setNewPersonaBase] = useState<VoicePreset['prebuiltVoice']>('Kore');
  const [activeInfoTab, setActiveInfoTab] = useState<'none' | 'library' | 'guidelines'>('none');

  const audioRef = useRef<HTMLAudioElement | null>(null);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;
    const onEnded = () => setIsPlaying(false);
    const onPause = () => setIsPlaying(false);
    const onPlay = () => setIsPlaying(true);
    audio.addEventListener('ended', onEnded);
    audio.addEventListener('pause', onPause);
    audio.addEventListener('play', onPlay);
    return () => {
      audio.removeEventListener('ended', onEnded);
      audio.removeEventListener('pause', onPause);
      audio.removeEventListener('play', onPlay);
    };
  }, [audioDataUrl]);

  const handleGenerate = async (overrideText?: string, overrideVoice?: VoicePreset) => {
    const targetText = (overrideText ?? text).trim();
    const targetVoice = overrideVoice ?? selectedVoice;
    if (!targetText || isGenerating) return;

    setIsGenerating(true);
    setError(null);
    try {
      const res = await generateSpeech({
        text: targetText,
        voiceName: targetVoice.prebuiltVoice,
        style: customStyle.trim() || targetVoice.style,
        mode: overrideText ? 'single' : mode,
        secondVoiceName: secondVoice.prebuiltVoice,
        secondText: mode === 'dialogue' ? secondText : '',
        secondStyle: secondVoice.style,
      });

      const url = `data:${res.mimeType || 'audio/wav'};base64,${res.audioBase64}`;
      setAudioDataUrl(url);
      setModelUsed(res.modelUsed);

      setTimeout(() => {
        if (audioRef.current) {
          audioRef.current.src = url;
          audioRef.current.play().catch(() => {
            // Autoplay might be blocked; user can press Play button
          });
        }
      }, 50);
    } catch (err: any) {
      setError(err?.message || 'Speech synthesis failed.');
    } finally {
      setIsGenerating(false);
    }
  };

  const handleTogglePlay = () => {
    if (!audioRef.current || !audioDataUrl) return;
    if (isPlaying) {
      audioRef.current.pause();
    } else {
      audioRef.current.play().catch((err) => {
        setError(err?.message || 'Unable to play audio in browser.');
      });
    }
  };

  const handleDownload = () => {
    if (!audioDataUrl) return;
    const a = document.createElement('a');
    a.href = audioDataUrl;
    a.download = `bharatcloudai-speech-${selectedVoice.id}-${Date.now()}.wav`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
  };

  const handleAiPolishScript = async () => {
    if (!text.trim() || isWritingScript) return;
    setIsWritingScript(true);
    setError(null);
    try {
      const res = await generateContent(
        `Rewrite and polish this voiceover script so it sounds natural, vivid, and ready for spoken studio narration (keep under 80 words, return ONLY the script text):\n\n${text}`,
        [],
        { model: GEMINI_MODEL_FLASH, temperature: 0.7, maxOutputTokens: 400 }
      );
      if (res.text?.trim()) {
        setText(res.text.trim());
      }
    } catch (err: any) {
      setError(err?.message || 'Failed to polish script.');
    } finally {
      setIsWritingScript(false);
    }
  };

  const handleAddCustomPersona = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newPersonaName.trim() || !newPersonaStyle.trim()) return;
    const created: VoicePreset = {
      id: `custom-${Date.now()}`,
      name: newPersonaName.trim(),
      prebuiltVoice: newPersonaBase,
      labels: ['Custom', newPersonaBase, 'Voice Design'],
      style: newPersonaStyle.trim(),
      sampleLine: `Hello, this is ${newPersonaName.trim()} speaking with custom voice direction.`,
    };
    setVoices((prev) => [created, ...prev]);
    setSelectedVoice(created);
    setNewPersonaName('');
    setNewPersonaStyle('');
    setShowVoiceDesigner(false);
  };

  const charCount = text.length + (mode === 'dialogue' ? secondText.length : 0);

  return (
    <div className="min-h-screen bg-[#050505] text-white pt-10 pb-12 px-6 relative overflow-hidden font-sans">
      <audio ref={audioRef} className="hidden" />
      <div className="fixed inset-0 pointer-events-none -z-10 bg-[radial-gradient(circle_at_50%_50%,rgba(255,255,255,0.02)_1px,transparent_1px)] bg-[length:40px_40px]">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-[600px] bg-emerald-500/5 blur-[200px] rounded-full opacity-50"></div>
      </div>

      <div className="max-w-7xl mx-auto relative z-10 h-full flex flex-col">
        <header className="flex flex-col md:flex-row items-center justify-between mb-10 gap-6">
          <div className="flex items-center gap-6">
            <button
              onClick={onBack}
              className="p-4 bg-white/5 rounded-2xl hover:bg-white/10 transition-all border border-white/10 group backdrop-blur-xl"
            >
              <ArrowLeftIcon className="w-6 h-6 group-hover:-translate-x-1 transition-transform" />
            </button>
            <div>
              <div className="flex items-center gap-4">
                <h1 className="text-3xl md:text-4xl font-black italic tracking-tighter uppercase text-white flex items-center gap-3">
                  NEURAL VOICE STUDIO
                  <MicIcon className="w-8 h-8 text-emerald-500" />
                </h1>
                <div className="px-3 py-1 bg-emerald-500/20 rounded-full border border-emerald-500/30 text-[10px] font-black uppercase text-emerald-400 tracking-widest">
                  Gemini 3.8 TTS
                </div>
              </div>
              <span className="text-[11px] font-medium text-slate-400 uppercase tracking-[0.3em] mt-1 block">
                Real-Time Speech Synthesis, Voice Design & Dual-Speaker Studio
              </span>
            </div>
          </div>

          <div className="flex items-center gap-4">
            <div className="flex bg-white/5 border border-white/10 rounded-2xl p-1">
              <button
                onClick={() => setMode('single')}
                className={`px-4 py-2 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all ${
                  mode === 'single' ? 'bg-emerald-600 text-white' : 'text-slate-400 hover:text-white'
                }`}
              >
                Single Speaker
              </button>
              <button
                onClick={() => setMode('dialogue')}
                className={`px-4 py-2 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all ${
                  mode === 'dialogue' ? 'bg-emerald-600 text-white' : 'text-slate-400 hover:text-white'
                }`}
              >
                Dual Dialogue
              </button>
            </div>
            <div className="hidden sm:flex flex-col items-end">
              <div className="text-[9px] font-black text-emerald-400 uppercase tracking-widest">
                {charCount} / 5,000 Chars
              </div>
              <div className="w-32 h-1 bg-white/10 rounded-full mt-2 overflow-hidden">
                <div
                  className="h-full bg-emerald-500 transition-all"
                  style={{ width: `${Math.min(100, (charCount / 5000) * 100)}%` }}
                />
              </div>
            </div>
          </div>
        </header>

        {error && (
          <div className="mb-6 p-4 rounded-2xl bg-rose-500/15 border border-rose-500/40 text-rose-200 text-sm flex items-center justify-between gap-4">
            <span>{error}</span>
            <button onClick={() => setError(null)} className="text-xs font-bold uppercase px-3 py-1 bg-rose-500/20 rounded-lg">
              Dismiss
            </button>
          </div>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 flex-grow">
          {/* Main Area - Script Editor */}
          <div className="lg:col-span-8 flex flex-col">
            <div className="bg-[#0c0c0c] border border-white/10 rounded-[2.5rem] p-8 flex-grow relative overflow-hidden backdrop-blur-xl flex flex-col min-h-[380px]">
              <div className="flex items-center justify-between gap-4 mb-4 pb-4 border-b border-white/5">
                <div className="flex items-center gap-3">
                  <span className="text-[10px] font-black uppercase tracking-widest text-emerald-400">
                    Speaker 1: {selectedVoice.name}
                  </span>
                </div>
                <button
                  onClick={handleAiPolishScript}
                  disabled={isWritingScript || !text.trim()}
                  className="px-4 py-2 bg-white/5 hover:bg-white/10 border border-white/10 rounded-xl text-[10px] font-black uppercase tracking-widest text-emerald-400 flex items-center gap-2 disabled:opacity-50"
                >
                  <SparklesIcon className="w-3.5 h-3.5" />
                  {isWritingScript ? 'Polishing...' : 'AI Polish Script'}
                </button>
              </div>

              <textarea
                className="w-full flex-grow bg-transparent border-none focus:ring-0 text-xl font-bold text-white placeholder:text-slate-700 resize-none min-h-[150px] outline-none"
                placeholder="Enter your text here to generate high-fidelity speech..."
                value={text}
                onChange={(e) => setText(e.target.value)}
              />

              {mode === 'dialogue' && (
                <div className="mt-4 pt-4 border-t border-white/10">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-[10px] font-black uppercase tracking-widest text-indigo-400">
                      Speaker 2 ({secondVoice.name})
                    </span>
                    <select
                      value={secondVoice.id}
                      onChange={(e) => {
                        const found = voices.find((v) => v.id === e.target.value);
                        if (found) setSecondVoice(found);
                      }}
                      className="bg-white/5 border border-white/10 rounded-lg px-3 py-1 text-xs text-white"
                    >
                      {voices.map((v) => (
                        <option key={v.id} value={v.id} className="bg-slate-900">
                          {v.name}
                        </option>
                      ))}
                    </select>
                  </div>
                  <textarea
                    className="w-full bg-white/5 border border-white/10 rounded-2xl p-4 text-base font-medium text-white placeholder:text-slate-600 resize-none h-24 outline-none"
                    placeholder="Enter Speaker 2 dialogue line (supports |mhm|, |yeah|, <laugh>, <breath>)..."
                    value={secondText}
                    onChange={(e) => setSecondText(e.target.value)}
                  />
                </div>
              )}

              <div className="mt-4 pt-4 border-t border-white/5 flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4">
                <input
                  type="text"
                  value={customStyle}
                  onChange={(e) => setCustomStyle(e.target.value)}
                  placeholder={`Direction override (default: "${selectedVoice.style}")`}
                  className="flex-grow bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-xs text-white placeholder:text-slate-500 outline-none focus:border-emerald-500/40"
                />

                <button
                  onClick={() => handleGenerate()}
                  disabled={isGenerating || !text.trim()}
                  className={`px-8 py-4 bg-emerald-600 text-white rounded-2xl font-black uppercase text-xs tracking-[0.18em] hover:bg-emerald-500 transition-all flex items-center justify-center gap-3 shadow-xl shadow-emerald-900/30 disabled:opacity-50`}
                >
                  {isGenerating ? (
                    <>
                      Synthesizing...
                      <ActivityIcon className="w-4 h-4 animate-spin" />
                    </>
                  ) : (
                    <>
                      Generate Speech
                      <ZapIcon className="w-4 h-4" />
                    </>
                  )}
                </button>
              </div>
            </div>

            {/* Real WAV Audio Player Output */}
            <div className="mt-6 p-6 bg-white/5 border border-white/10 rounded-[2rem] backdrop-blur-xl flex flex-col sm:flex-row items-center gap-6">
              <button
                onClick={handleTogglePlay}
                disabled={!audioDataUrl}
                className="w-16 h-16 bg-emerald-600 disabled:bg-slate-800 disabled:text-slate-600 rounded-2xl flex items-center justify-center text-white shadow-xl hover:scale-105 active:scale-95 transition-all flex-shrink-0"
                title={isPlaying ? 'Pause' : 'Play'}
              >
                <PlayIcon className={`w-8 h-8 fill-current ${isPlaying ? 'animate-pulse' : ''}`} />
              </button>
              <div className="flex-grow w-full">
                <div className="flex items-center justify-between text-[10px] font-black text-slate-400 uppercase tracking-widest mb-3">
                  <span>
                    {audioDataUrl
                      ? isPlaying
                        ? 'Playing Master WAV Output'
                        : 'Master WAV Ready'
                      : 'Press Generate Speech to synthesize audio'}
                  </span>
                  {modelUsed && <span className="text-emerald-400">{modelUsed}</span>}
                </div>
                <div className="flex items-end gap-1 h-10">
                  {[2, 4, 6, 3, 5, 8, 6, 4, 7, 9, 5, 3, 6, 8, 7, 5, 4, 6, 8, 5, 3, 4, 6, 4].map((h, i) => (
                    <motion.div
                      key={i}
                      animate={isPlaying ? { height: [`${h * 8}%`, `${((h + i) % 9 + 1) * 10}%`, `${h * 8}%`] } : { height: `${h * 8}%` }}
                      transition={{ repeat: Infinity, duration: 0.6 + (i % 4) * 0.15 }}
                      className={`flex-grow rounded-full transition-colors ${
                        audioDataUrl ? 'bg-emerald-500/70' : 'bg-white/10'
                      }`}
                    />
                  ))}
                </div>
              </div>
              <button
                onClick={handleDownload}
                disabled={!audioDataUrl}
                className="p-4 bg-white/5 rounded-2xl border border-white/10 hover:text-emerald-400 disabled:opacity-30 transition-all flex items-center gap-2 text-xs font-bold uppercase"
                title="Download WAV"
              >
                <DownloadIcon className="w-5 h-5" />
                <span className="hidden md:inline">WAV</span>
              </button>
            </div>
          </div>

          {/* Sidebar - Voice Selection & Voice Design */}
          <div className="lg:col-span-4 space-y-6">
            <div className="bg-white/5 border border-white/10 rounded-[2.5rem] p-8 backdrop-blur-xl h-full flex flex-col">
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-[10px] font-black text-slate-400 uppercase tracking-[0.3em]">Voice Matrix</h3>
                <button
                  onClick={() => setShowVoiceDesigner((s) => !s)}
                  className="p-2 bg-white/5 rounded-xl hover:bg-emerald-600/20 text-slate-300 hover:text-emerald-400 transition-colors"
                  title="Design New Voice Persona"
                >
                  <PlusIcon className="w-4 h-4" />
                </button>
              </div>

              {showVoiceDesigner && (
                <form onSubmit={handleAddCustomPersona} className="mb-6 p-4 rounded-2xl bg-white/5 border border-emerald-500/30 space-y-3">
                  <div className="text-[10px] font-black uppercase tracking-widest text-emerald-400">
                    New Voice Design Persona
                  </div>
                  <input
                    type="text"
                    required
                    placeholder="Persona name (e.g. Aarav News)"
                    value={newPersonaName}
                    onChange={(e) => setNewPersonaName(e.target.value)}
                    className="w-full bg-black/40 border border-white/10 rounded-xl px-3 py-2 text-xs text-white"
                  />
                  <input
                    type="text"
                    required
                    placeholder="Style prompt (e.g. Crisp Hindi-accented tech host)"
                    value={newPersonaStyle}
                    onChange={(e) => setNewPersonaStyle(e.target.value)}
                    className="w-full bg-black/40 border border-white/10 rounded-xl px-3 py-2 text-xs text-white"
                  />
                  <select
                    value={newPersonaBase}
                    onChange={(e) => setNewPersonaBase(e.target.value as VoicePreset['prebuiltVoice'])}
                    className="w-full bg-black/40 border border-white/10 rounded-xl px-3 py-2 text-xs text-white"
                  >
                    {['Kore', 'Puck', 'Charon', 'Fenrir', 'Zephyr'].map((v) => (
                      <option key={v} value={v} className="bg-slate-900">
                        Base Timbre: {v}
                      </option>
                    ))}
                  </select>
                  <button
                    type="submit"
                    className="w-full py-2 bg-emerald-600 text-white rounded-xl text-[10px] font-black uppercase tracking-widest"
                  >
                    Add Persona
                  </button>
                </form>
              )}

              <div className="space-y-3 flex-grow overflow-y-auto max-h-[340px] pr-1">
                {voices.map((voice) => (
                  <div
                    key={voice.id}
                    onClick={() => setSelectedVoice(voice)}
                    className={`p-4 rounded-2xl border cursor-pointer transition-all flex items-center justify-between group ${
                      selectedVoice.id === voice.id
                        ? 'bg-emerald-500/15 border-emerald-500/50'
                        : 'bg-white/5 border-white/5 hover:border-white/20'
                    }`}
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <div className="w-10 h-10 rounded-xl bg-white/5 flex items-center justify-center text-emerald-400 flex-shrink-0">
                        <Volume2Icon className="w-5 h-5" />
                      </div>
                      <div className="min-w-0">
                        <div className="text-sm font-black text-white truncate">{voice.name}</div>
                        <div className="flex flex-wrap gap-2 mt-1">
                          {voice.labels.map((l) => (
                            <span key={l} className="text-[9px] font-bold text-slate-400 uppercase tracking-tight">
                              {l}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        setSelectedVoice(voice);
                        handleGenerate(voice.sampleLine, voice);
                      }}
                      title="Synthesize sample"
                      className="p-2 rounded-xl bg-white/5 hover:bg-emerald-600 text-slate-300 hover:text-white transition-colors"
                    >
                      <PlayIcon className="w-3.5 h-3.5" />
                    </button>
                  </div>
                ))}
              </div>

              <div className="mt-6 p-6 bg-gradient-to-br from-indigo-900/40 to-blue-900/40 border border-white/10 rounded-[2rem]">
                <h4 className="text-base font-black text-white italic mb-1">Custom Voice Design</h4>
                <p className="text-[11px] text-slate-300 mb-4">
                  Describe timbre, emotion, and cadence to create custom vocal personas powered by Gemini 3.8 TTS.
                </p>
                <button
                  onClick={() => setShowVoiceDesigner(true)}
                  className="w-full py-3 bg-white text-black rounded-xl font-black uppercase text-[10px] tracking-widest hover:scale-[1.02] transition-all"
                >
                  Open Voice Designer
                </button>
              </div>
            </div>
          </div>
        </div>

        <footer className="mt-12 pt-6 border-t border-white/10 flex flex-col md:flex-row items-center justify-between gap-4 text-slate-400">
          <div className="flex items-center gap-3">
            <CheckCircleIcon className="w-4 h-4 text-emerald-500" />
            <span className="text-[10px] font-black uppercase tracking-[0.3em]">
              24kHz 16-bit WAV Synthesis Active
            </span>
          </div>
          <div className="flex gap-6">
            <button
              onClick={() => setActiveInfoTab((t) => (t === 'library' ? 'none' : 'library'))}
              className="text-[10px] font-black uppercase tracking-widest hover:text-emerald-400 transition-colors"
            >
              Voice Specs
            </button>
            <button
              onClick={() => setActiveInfoTab((t) => (t === 'guidelines' ? 'none' : 'guidelines'))}
              className="text-[10px] font-black uppercase tracking-widest hover:text-emerald-400 transition-colors"
            >
              Director Tags
            </button>
          </div>
        </footer>

        {activeInfoTab !== 'none' && (
          <div className="mt-4 p-5 rounded-2xl bg-white/5 border border-white/10 text-xs text-slate-300">
            {activeInfoTab === 'library'
              ? 'Available Neural Timbres: Kore (Balanced), Charon (Deep), Puck (Energetic), Zephyr (Calm), Fenrir (Bold). Supports custom style metadata and dual-speaker audio.'
              : 'Director Tags supported in Dual Dialogue mode: |mhm|, |yeah|, <breath>, <laugh>, <gasp> for natural conversational pacing.'}
          </div>
        )}
      </div>
    </div>
  );
};
