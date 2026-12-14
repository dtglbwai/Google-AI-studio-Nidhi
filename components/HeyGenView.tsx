import React, { useState, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  ArrowLeftIcon, VideoIcon, SparklesIcon,
  UsersIcon, GlobeIcon, ZapIcon,
  CheckCircleIcon, PlayIcon, DownloadIcon, MicIcon
} from './icons';
import { generateContent, generateSpeech, generateVideo } from '../services/geminiService';
import { GEMINI_MODEL_FLASH } from '../constants';

interface Avatar {
  id: string;
  name: string;
  type: 'Studio' | 'Instant' | 'Editorial';
  voiceName: 'Charon' | 'Kore' | 'Puck' | 'Zephyr';
  style: string;
  preview: string;
}

const AVATARS: Avatar[] = [
  { id: '1', name: 'Arjun — Executive', type: 'Studio', voiceName: 'Charon', style: 'Confident corporate executive keynote speaker', preview: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=400&fit=crop' },
  { id: '2', name: 'Ananya — Product', type: 'Instant', voiceName: 'Kore', style: 'Warm, articulate SaaS product presenter', preview: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400&h=400&fit=crop' },
  { id: '3', name: 'Kabir — Tech', type: 'Studio', voiceName: 'Puck', style: 'Energetic engineering host', preview: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400&h=400&fit=crop' },
  { id: '4', name: 'Meera — Editorial', type: 'Editorial', voiceName: 'Zephyr', style: 'Calm documentary narrator', preview: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=400&h=400&fit=crop' },
];

export const HeyGenView: React.FC<{ onBack: () => void }> = ({ onBack }) => {
  const [activeTab, setActiveTab] = useState<'avatars' | 'translate' | 'streaming'>('avatars');
  const [selectedAvatar, setSelectedAvatar] = useState<Avatar>(AVATARS[0]);
  const [scriptTopic, setScriptTopic] = useState('Introducing Bharatcloudai Enterprise Platform for global engineering teams.');
  const [generatedScript, setGeneratedScript] = useState('');
  const [audioUrl, setAudioUrl] = useState<string | null>(null);
  const [videoUrl, setVideoUrl] = useState<string | null>(null);
  const [targetLang, setTargetLang] = useState('Hindi');
  const [sourceScript, setSourceScript] = useState('Welcome to our quarterly product showcase. Today we unveil zero-latency enterprise intelligence.');
  const [translatedText, setTranslatedText] = useState('');
  const [isWorking, setIsWorking] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  const handleGenerateAvatarPackage = async () => {
    if (!scriptTopic.trim() || isWorking) return;
    setIsWorking(true);
    setError(null);
    try {
      const scriptRes = await generateContent(
        `Write a concise 45-word spoken presenter script for avatar "${selectedAvatar.name}" (${selectedAvatar.style}) about: ${scriptTopic}. Return ONLY the spoken lines.`,
        [],
        { model: GEMINI_MODEL_FLASH, temperature: 0.6, maxOutputTokens: 300 }
      );
      const finalScript = scriptRes.text?.trim() || scriptTopic;
      setGeneratedScript(finalScript);

      const ttsRes = await generateSpeech({
        text: finalScript,
        voiceName: selectedAvatar.voiceName,
        style: selectedAvatar.style,
      });
      const url = `data:${ttsRes.mimeType || 'audio/wav'};base64,${ttsRes.audioBase64}`;
      setAudioUrl(url);
    } catch (err: any) {
      setError(err?.message || 'Failed to generate presenter script & voiceover.');
    } finally {
      setIsWorking(false);
    }
  };

  const handleRenderVideo = async () => {
    if (!scriptTopic.trim() || isWorking) return;
    setIsWorking(true);
    setError(null);
    try {
      const url = await generateVideo(
        `Studio presenter ${selectedAvatar.name} delivering a crisp corporate technology briefing in a modern glass studio: ${scriptTopic}`,
        '16:9'
      );
      setVideoUrl(url);
    } catch (err: any) {
      setError(err?.message || 'Video rendering failed.');
    } finally {
      setIsWorking(false);
    }
  };

  const handleTranslateAndDub = async () => {
    if (!sourceScript.trim() || isWorking) return;
    setIsWorking(true);
    setError(null);
    try {
      const trRes = await generateContent(
        `Translate this presenter script naturally into ${targetLang} preserving tone and pacing. Return ONLY the translated script:\n\n${sourceScript}`,
        [],
        { model: GEMINI_MODEL_FLASH, temperature: 0.3, maxOutputTokens: 400 }
      );
      const translated = trRes.text?.trim() || '';
      setTranslatedText(translated);

      if (translated) {
        const ttsRes = await generateSpeech({
          text: translated,
          voiceName: selectedAvatar.voiceName,
          style: `Natural ${targetLang} broadcast dubbing`,
        });
        setAudioUrl(`data:${ttsRes.mimeType || 'audio/wav'};base64,${ttsRes.audioBase64}`);
      }
    } catch (err: any) {
      setError(err?.message || 'Translation & dubbing failed.');
    } finally {
      setIsWorking(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#08080a] text-white pt-10 pb-12 px-6 relative overflow-hidden font-sans">
      <audio ref={audioRef} className="hidden" />
      <div className="max-w-7xl mx-auto relative z-10">
        <header className="flex flex-col md:flex-row items-center justify-between mb-10 gap-6">
          <div className="flex items-center gap-6">
            <button onClick={onBack} className="p-4 bg-white/5 rounded-2xl hover:bg-white/10 border border-white/10">
              <ArrowLeftIcon className="w-6 h-6" />
            </button>
            <div>
              <div className="flex items-center gap-4">
                <h1 className="text-3xl md:text-4xl font-black italic tracking-tighter uppercase text-white flex items-center gap-3">
                  HEYGEN AI
                  <VideoIcon className="w-8 h-8 text-purple-500" />
                </h1>
                <div className="px-3 py-1 bg-purple-500/20 rounded-full border border-purple-500/30 text-[10px] font-black uppercase text-purple-300 tracking-widest">
                  Presenter Studio
                </div>
              </div>
              <span className="text-[11px] font-medium text-slate-400 uppercase tracking-[0.3em] mt-1 block">
                AI Avatar Scripting, Multi-Language Voice Dubbing & Video Studio
              </span>
            </div>
          </div>

          <button
            onClick={handleGenerateAvatarPackage}
            disabled={isWorking}
            className="px-6 py-3 bg-purple-600 hover:bg-purple-500 disabled:opacity-50 text-white rounded-2xl font-black uppercase text-[10px] tracking-widest shadow-xl"
          >
            {isWorking ? 'Synthesizing...' : 'Generate Script + Voiceover'}
          </button>
        </header>

        <div className="flex gap-3 mb-10 p-2 bg-white/5 border border-white/10 rounded-[2rem] w-fit mx-auto">
          {[
            { id: 'avatars', label: 'AI Avatars', icon: UsersIcon },
            { id: 'translate', label: 'Translate & Dub', icon: GlobeIcon },
            { id: 'streaming', label: 'Video Renderer', icon: ZapIcon },
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as any)}
              className={`px-7 py-2.5 rounded-[1.5rem] text-xs font-black uppercase tracking-widest flex items-center gap-2 transition-all ${
                activeTab === tab.id ? 'bg-white text-black shadow' : 'text-slate-400 hover:text-white'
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
          {activeTab === 'avatars' && (
            <motion.div key="avatars" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="space-y-8">
              <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                {AVATARS.map((avatar) => (
                  <div
                    key={avatar.id}
                    onClick={() => setSelectedAvatar(avatar)}
                    className={`group relative aspect-[3/4] rounded-[2rem] overflow-hidden border-2 transition-all cursor-pointer ${
                      selectedAvatar.id === avatar.id ? 'border-purple-500 shadow-2xl' : 'border-white/10'
                    }`}
                  >
                    <img src={avatar.preview} alt={avatar.name} className="w-full h-full object-cover" />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent" />
                    <div className="absolute bottom-5 left-5 right-5">
                      <div className="text-xs font-black uppercase text-white">{avatar.name}</div>
                      <div className="text-[10px] font-bold text-purple-300 uppercase">Voice: {avatar.voiceName}</div>
                    </div>
                  </div>
                ))}
              </div>

              <div className="p-8 bg-white/5 border border-white/10 rounded-[2.5rem] space-y-5">
                <div className="flex flex-col md:flex-row gap-4 items-stretch md:items-center">
                  <input
                    value={scriptTopic}
                    onChange={(e) => setScriptTopic(e.target.value)}
                    placeholder="Enter presentation topic for your selected avatar..."
                    className="flex-grow bg-black/40 border border-white/10 rounded-2xl px-5 py-4 text-sm text-white outline-none"
                  />
                  <button
                    onClick={handleGenerateAvatarPackage}
                    disabled={isWorking}
                    className="px-8 py-4 bg-purple-600 hover:bg-purple-500 rounded-2xl text-xs font-black uppercase tracking-widest disabled:opacity-50"
                  >
                    {isWorking ? 'Synthesizing...' : 'Generate Script & Audio'}
                  </button>
                </div>

                {generatedScript && (
                  <div className="p-5 bg-black/40 border border-white/10 rounded-2xl space-y-4">
                    <div className="text-[10px] font-black uppercase tracking-widest text-purple-400">
                      Presenter Teleprompter ({selectedAvatar.name})
                    </div>
                    <p className="text-sm text-slate-200 leading-relaxed">{generatedScript}</p>
                    {audioUrl && (
                      <div className="flex flex-wrap items-center gap-4 pt-2">
                        <audio src={audioUrl} controls className="h-10" />
                        <a
                          href={audioUrl}
                          download={`heygen-${selectedAvatar.id}.wav`}
                          className="px-4 py-2 bg-white/10 rounded-xl text-xs font-bold flex items-center gap-2"
                        >
                          <DownloadIcon className="w-4 h-4" /> Download WAV
                        </a>
                      </div>
                    )}
                  </div>
                )}
              </div>
            </motion.div>
          )}

          {activeTab === 'translate' && (
            <motion.div key="translate" initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="max-w-4xl mx-auto bg-white/5 border border-white/10 rounded-[2.5rem] p-8 space-y-6">
              <div className="flex items-center gap-3">
                <GlobeIcon className="w-6 h-6 text-purple-400" />
                <h2 className="text-xl font-black uppercase">Script Localization & Voice Dubbing</h2>
              </div>
              <textarea
                value={sourceScript}
                onChange={(e) => setSourceScript(e.target.value)}
                rows={4}
                className="w-full bg-black/40 border border-white/10 rounded-2xl p-4 text-sm text-white outline-none"
                placeholder="Enter source script to translate and dub..."
              />
              <div className="flex flex-wrap gap-3 items-center justify-between">
                <div className="flex flex-wrap gap-2">
                  {['Hindi', 'Tamil', 'Spanish', 'French', 'Japanese', 'German'].map((lang) => (
                    <button
                      key={lang}
                      onClick={() => setTargetLang(lang)}
                      className={`px-4 py-2 rounded-xl text-xs font-black uppercase ${
                        targetLang === lang ? 'bg-purple-600 text-white' : 'bg-white/5 text-slate-400'
                      }`}
                    >
                      {lang}
                    </button>
                  ))}
                </div>
                <button
                  onClick={handleTranslateAndDub}
                  disabled={isWorking}
                  className="px-8 py-3 bg-purple-600 hover:bg-purple-500 rounded-xl text-xs font-black uppercase tracking-widest disabled:opacity-50 flex items-center gap-2"
                >
                  <MicIcon className="w-4 h-4" />
                  {isWorking ? 'Translating & Dubbing...' : `Dub in ${targetLang}`}
                </button>
              </div>
              {translatedText && (
                <div className="p-5 bg-black/40 border border-white/10 rounded-2xl space-y-4">
                  <div className="text-[10px] font-black uppercase text-purple-400">{targetLang} Dubbed Script</div>
                  <p className="text-sm text-slate-200">{translatedText}</p>
                  {audioUrl && <audio src={audioUrl} controls className="w-full" />}
                </div>
              )}
            </motion.div>
          )}

          {activeTab === 'streaming' && (
            <motion.div key="streaming" initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="max-w-4xl mx-auto bg-white/5 border border-white/10 rounded-[2.5rem] p-8 space-y-6">
              <div className="flex items-center justify-between">
                <h2 className="text-xl font-black uppercase">Direct 720p AI Video Synthesis</h2>
                <span className="text-[10px] font-black uppercase text-emerald-400 flex items-center gap-1.5">
                  <CheckCircleIcon className="w-4 h-4" /> Gemini Omni 1.2 Flash
                </span>
              </div>
              <textarea
                value={scriptTopic}
                onChange={(e) => setScriptTopic(e.target.value)}
                rows={3}
                className="w-full bg-black/40 border border-white/10 rounded-2xl p-4 text-sm text-white outline-none"
                placeholder="Describe the presenter scene and message..."
              />
              <button
                onClick={handleRenderVideo}
                disabled={isWorking}
                className="px-8 py-3.5 bg-purple-600 hover:bg-purple-500 rounded-2xl text-xs font-black uppercase tracking-widest disabled:opacity-50 flex items-center gap-2"
              >
                <PlayIcon className="w-4 h-4" />
                {isWorking ? 'Rendering 720p Video...' : 'Render Presenter Video'}
              </button>
              {videoUrl && <video src={videoUrl} controls className="w-full rounded-2xl bg-black max-h-[420px]" />}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
};
