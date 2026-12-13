
import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  ArrowLeftIcon, VideoIcon, SparklesIcon, 
  UsersIcon, GlobeIcon, PlayIcon,
  MicIcon, LayersIcon, ZapIcon,
  PlusIcon, StarIcon, CheckCircleIcon,
  ExternalLinkIcon, MonitorIcon
} from './icons';

interface Avatar {
  id: string;
  name: string;
  type: 'Studio' | 'Instant' | 'Photo';
  preview: string;
}

const mockAvatars: Avatar[] = [
  { id: '1', name: 'James - Executive', type: 'Studio', preview: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=400&fit=crop' },
  { id: '2', name: 'Sophia - Casual', type: 'Instant', preview: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400&h=400&fit=crop' },
  { id: '3', name: 'Marcus - Tech', type: 'Studio', preview: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400&h=400&fit=crop' },
  { id: '4', name: 'Elena - Editorial', type: 'Photo', preview: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=400&h=400&fit=crop' },
];

export const HeyGenView: React.FC<{ onBack: () => void }> = ({ onBack }) => {
  const [activeTab, setActiveTab] = useState<'avatars' | 'translate' | 'streaming'>('avatars');
  const [selectedAvatar, setSelectedAvatar] = useState<Avatar | null>(null);

  return (
    <div className="min-h-screen bg-[#08080a] text-white pt-24 pb-12 px-6 relative overflow-hidden font-sans">
      {/* Background Ambience */}
      <div className="fixed inset-0 pointer-events-none -z-10">
        <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-purple-600/10 blur-[150px] rounded-full translate-x-1/3 -translate-y-1/3"></div>
        <div className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-blue-600/10 blur-[150px] rounded-full -translate-x-1/3 translate-y-1/3"></div>
      </div>

      <div className="max-w-7xl mx-auto relative z-10">
        {/* Header */}
        <header className="flex flex-col md:flex-row items-center justify-between mb-16 gap-8">
          <div className="flex items-center gap-6">
            <button 
              onClick={onBack}
              className="p-4 bg-white/5 rounded-2xl hover:bg-white/10 transition-all border border-white/10 group backdrop-blur-xl"
            >
              <ArrowLeftIcon className="w-6 h-6 group-hover:-translate-x-1 transition-transform" />
            </button>
            <div>
              <div className="flex items-center gap-4">
                 <h1 className="text-4xl font-black italic tracking-tighter uppercase text-white flex items-center gap-3">
                   HEYGEN AI
                   <VideoIcon className="w-8 h-8 text-purple-500" />
                 </h1>
                 <div className="px-3 py-1 bg-purple-500/20 rounded-full border border-purple-500/30 text-[10px] font-black uppercase text-purple-400 tracking-widest">Enterprise</div>
              </div>
              <span className="text-[11px] font-medium text-slate-500 uppercase tracking-[0.4em] mt-1 block">Professional AI Video Generation Platform</span>
            </div>
          </div>

          <div className="flex items-center gap-4">
             <button className="px-8 py-3 bg-purple-600 text-white rounded-2xl font-black uppercase text-[10px] tracking-widest hover:bg-purple-500 transition-all shadow-xl shadow-purple-900/40">
                Create Video
             </button>
          </div>
        </header>

        {/* Navigation Tabs */}
        <div className="flex gap-4 mb-16 p-2 bg-white/5 border border-white/10 rounded-[2.5rem] w-fit mx-auto backdrop-blur-xl">
           {[
             { id: 'avatars', label: 'AI Avatars', icon: UsersIcon },
             { id: 'translate', label: 'Video Translate', icon: GlobeIcon },
             { id: 'streaming', label: 'Streaming Avatar', icon: ZapIcon }
           ].map(tab => (
             <button
               key={tab.id}
               onClick={() => setActiveTab(tab.id as any)}
               className={`px-8 py-3 rounded-[2rem] text-xs font-black uppercase tracking-widest flex items-center gap-3 transition-all ${
                 activeTab === tab.id 
                 ? 'bg-white text-black shadow-lg' 
                 : 'text-slate-400 hover:text-white'
               }`}
             >
               <tab.icon className="w-4 h-4" />
               {tab.label}
             </button>
           ))}
        </div>

        <AnimatePresence mode="wait">
          {activeTab === 'avatars' && (
            <motion.div 
              key="avatars"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="space-y-12"
            >
               <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
                  {mockAvatars.map(avatar => (
                    <motion.div
                      key={avatar.id}
                      whileHover={{ y: -5 }}
                      className={`group relative aspect-[3/4] rounded-[2.5rem] overflow-hidden border-2 transition-all cursor-pointer ${
                        selectedAvatar?.id === avatar.id ? 'border-purple-500 shadow-2xl shadow-purple-500/20' : 'border-white/5'
                      }`}
                      onClick={() => setSelectedAvatar(avatar)}
                    >
                       <img src={avatar.preview} alt={avatar.name} className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700" />
                       <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent opacity-60 group-hover:opacity-100 transition-opacity"></div>
                       <div className="absolute bottom-8 left-8 right-8">
                          <div className="text-xs font-black uppercase text-white mb-1">{avatar.name}</div>
                          <div className="text-[9px] font-bold text-purple-400 uppercase tracking-widest">{avatar.type} Avatar</div>
                       </div>
                    </motion.div>
                  ))}
               </div>

               <div className="p-12 bg-white/5 border border-white/5 rounded-[3.5rem] flex flex-col md:flex-row items-center justify-between gap-12">
                  <div className="space-y-6 max-w-xl text-center md:text-left">
                     <h3 className="text-3xl font-black uppercase italic tracking-tighter leading-none">Instant Avatar Gen</h3>
                     <p className="text-sm text-slate-400 font-medium leading-relaxed italic">Upload a 2-minute video of yourself to create a pixel-perfect AI double with natural voice and movement.</p>
                     <div className="flex gap-4 justify-center md:justify-start">
                        {['4K Native', 'Expression Control', 'Multi-Language'].map(feat => (
                          <div key={feat} className="flex items-center gap-2 text-[9px] font-black uppercase tracking-widest text-slate-500">
                             <CheckCircleIcon className="w-4 h-4 text-emerald-500" />
                             {feat}
                          </div>
                        ))}
                     </div>
                  </div>
                  <button className="px-10 py-5 bg-white text-black rounded-3xl font-black uppercase text-xs tracking-[0.2em] hover:scale-105 active:scale-95 transition-all shadow-2xl shadow-white/10">Setup My Avatar</button>
               </div>
            </motion.div>
          )}

          {activeTab === 'translate' && (
            <motion.div 
              key="translate"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="max-w-4xl mx-auto"
            >
               <div className="bg-[#0c111d] border border-white/10 rounded-[4rem] p-12 md:p-20 text-center relative overflow-hidden">
                  <div className="absolute top-0 left-0 w-full h-2 bg-gradient-to-r from-purple-500 via-blue-500 to-purple-500"></div>
                  <div className="w-24 h-24 bg-purple-600/10 rounded-[2.5rem] flex items-center justify-center text-purple-500 mx-auto mb-10 border border-purple-500/20">
                     <GlobeIcon className="w-12 h-12" />
                  </div>
                  <h2 className="text-4xl font-black uppercase italic tracking-tighter mb-6">Video Translation v2.0</h2>
                  <p className="text-lg text-slate-400 font-medium italic mb-12 max-w-2xl mx-auto">Automatically translate your videos into 40+ languages with perfect lip-syncing and voice preservation.</p>
                  
                  <div className="p-8 bg-white/5 border border-dashed border-white/10 rounded-[3rem] mb-12 group hover:border-purple-500/50 transition-colors cursor-pointer">
                     <PlusIcon className="w-12 h-12 text-slate-600 mx-auto mb-4 group-hover:text-purple-500 transition-colors" />
                     <div className="text-xs font-black uppercase tracking-widest text-white mb-2">Drop video to translate</div>
                     <div className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">MP4, MOV up to 2GB</div>
                  </div>

                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                     {['Spanish', 'French', 'Japanese', 'Hindi'].map(lang => (
                       <div key={lang} className="p-4 bg-white/5 rounded-2xl border border-white/5 text-[10px] font-black uppercase tracking-widest text-slate-500">{lang}</div>
                     ))}
                  </div>
               </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Global Stats Footer */}
        <footer className="mt-32 pt-12 border-t border-white/5 flex flex-col md:flex-row items-center justify-between gap-8 opacity-40">
           <div className="flex items-center gap-4">
              <MonitorIcon className="w-6 h-6 text-purple-500" />
              <span className="text-[10px] font-black uppercase tracking-[0.5em]">Real-time rendering nodes ACTIVE</span>
           </div>
           <div className="flex gap-12">
              {['Security', 'API Docs', 'Enterprise'].map(link => (
                <a key={link} href="#" className="text-[10px] font-black uppercase tracking-widest hover:text-purple-500 transition-colors">{link}</a>
              ))}
           </div>
        </footer>
      </div>
    </div>
  );
};
