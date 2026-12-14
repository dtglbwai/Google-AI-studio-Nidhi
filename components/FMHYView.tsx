
import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  ArrowLeftIcon, SearchIcon, ShieldIcon, 
  SmartphoneIcon, BookOpenIcon, CodeIcon,
  GamepadIcon, VideoIcon, MonitorIcon,
  ActivityIcon, GlobeIcon, ChevronRightIcon,
  ExternalLinkIcon, StarIcon
} from './icons';

const InfoIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
  <svg {...props} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="12" cy="12" r="10" />
    <line x1="12" y1="16" x2="12" y2="12" />
    <line x1="12" y1="8" x2="12.01" y2="8" />
  </svg>
);

interface Resource {
  title: string;
  description: string;
  url: string;
  tags: string[];
}

interface Category {
  id: string;
  name: string;
  icon: React.ElementType;
  description: string;
  resources: Resource[];
}

const fmhyCategories: Category[] = [
  {
    id: 'adblock',
    name: 'Adblock & Privacy',
    icon: ShieldIcon,
    description: 'Tools to block ads, trackers, and enhance online privacy.',
    resources: [
      { title: 'uBlock Origin', description: 'The best general-purpose ad blocker.', url: 'https://ublockorigin.com', tags: ['Extension', 'Recommended'] },
      { title: 'Privacy Badger', description: 'Blocks invisible trackers automatically.', url: 'https://privacybadger.org', tags: ['Extension'] },
      { title: 'Bitwarden', description: 'Open-source password manager.', url: 'https://bitwarden.com', tags: ['Security'] },
    ]
  },
  {
    id: 'android',
    name: 'Android',
    icon: SmartphoneIcon,
    description: 'Apps, stores, and tools for the Android ecosystem.',
    resources: [
      { title: 'F-Droid', description: 'Repository for FOSS Android apps.', url: 'https://f-droid.org', tags: ['App Store'] },
      { title: 'NewPipe', description: 'Privacy-friendly YouTube client for Android.', url: 'https://newpipe.net', tags: ['App', 'Video'] },
      { title: 'Termux', description: 'Terminal emulator and Linux environment for Android.', url: 'https://termux.dev', tags: ['App', 'Terminal'] },
    ]
  },
  {
    id: 'books',
    name: 'Books & Learning',
    icon: BookOpenIcon,
    description: 'Open digital libraries and academic reading portals.',
    resources: [
      { title: 'Project Gutenberg', description: 'Free public domain ebooks and classics.', url: 'https://www.gutenberg.org', tags: ['Library'] },
      { title: 'OpenStax', description: 'Peer-reviewed open textbooks for students.', url: 'https://openstax.org', tags: ['Library', 'Recommended'] },
      { title: 'arXiv', description: 'Open-access archive for scientific papers.', url: 'https://arxiv.org', tags: ['Research'] },
    ]
  },
  {
    id: 'dev',
    name: 'Dev Tools',
    icon: CodeIcon,
    description: 'Resources for developers, programmers, and designers.',
    resources: [
      { title: 'Devdocs.io', description: 'Combined API documentation browser.', url: 'https://devdocs.io', tags: ['Documentation'] },
      { title: 'Coolors', description: 'The super-fast color palettes generator.', url: 'https://coolors.co', tags: ['Design'] },
      { title: 'Carbon', description: 'Generate beautiful images of your code.', url: 'https://carbon.now.sh', tags: ['Tool'] },
    ]
  },
  {
    id: 'games',
    name: 'Games',
    icon: GamepadIcon,
    description: 'Open-source games, emulators, and indie gaming resources.',
    resources: [
      { title: 'Itch.io Free Games', description: 'Thousands of free indie web and desktop games.', url: 'https://itch.io/games/free', tags: ['Indie'] },
      { title: 'RetroArch', description: 'Cross-platform frontend for emulators and engines.', url: 'https://www.retroarch.com', tags: ['Emulator'] },
      { title: 'RPCS3', description: 'Open-source PS3 emulator for PC.', url: 'https://rpcs3.net', tags: ['Emulator'] },
    ]
  },
  {
    id: 'video',
    name: 'Movies & TV',
    icon: VideoIcon,
    description: 'Open media centers and public-domain film archives.',
    resources: [
      { title: 'Internet Archive Cinema', description: 'Classic feature films and documentaries.', url: 'https://archive.org/details/movies', tags: ['Streaming'] },
      { title: 'Stremio', description: 'Modern media center app with official addons.', url: 'https://www.stremio.com', tags: ['App', 'Recommended'] },
      { title: 'VLC Media Player', description: 'Universal open-source multimedia player.', url: 'https://www.videolan.org', tags: ['Player'] },
    ]
  },
  {
    id: 'software',
    name: 'Software',
    icon: MonitorIcon,
    description: 'Universal free and open-source software for desktop.',
    resources: [
      { title: 'Ninite', description: 'Install and update multiple trusted apps at once.', url: 'https://ninite.com', tags: ['Windows'] },
      { title: 'Winget', description: 'Official Windows Package Manager repository.', url: 'https://winget.run', tags: ['CLI'] },
      { title: 'Chocolatey', description: 'The package manager for Windows.', url: 'https://chocolatey.org', tags: ['Dev'] },
    ]
  },
  {
    id: 'tools',
    name: 'Tools',
    icon: ActivityIcon,
    description: 'General purpose utilities and online tools.',
    resources: [
      { title: 'TinyWow', description: 'All-in-one PDF and media converter.', url: 'https://tinywow.com', tags: ['Web', 'PDF'] },
      { title: 'VirusTotal', description: 'Scan files and URLs for malware.', url: 'https://www.virustotal.com', tags: ['Security'] },
      { title: 'AlternativeTo', description: 'Find better open-source alternatives to apps you use.', url: 'https://alternativeto.net', tags: ['Utility'] },
    ]
  }
];

export const FMHYView: React.FC<{ onBack: () => void }> = ({ onBack }) => {
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState('');

  const filteredResources = searchQuery.trim() 
    ? fmhyCategories.flatMap(c => c.resources).filter(r => 
        r.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        r.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
        r.tags.some(t => t.toLowerCase().includes(searchQuery.toLowerCase()))
      )
    : [];

  const currentCategory = fmhyCategories.find(c => c.id === selectedCategory);

  return (
    <div className="min-h-screen bg-[#0d0f11] text-slate-200 font-sans flex flex-col h-screen overflow-hidden">
      {/* Header */}
      <header className="px-6 py-4 border-b border-white/5 flex items-center justify-between bg-[#14171a] sticky top-0 z-20">
        <div className="flex items-center gap-4">
          <button 
            onClick={onBack}
            className="p-2 hover:bg-white/5 rounded-lg transition-colors border border-white/5"
          >
            <ArrowLeftIcon className="w-5 h-5 text-slate-400" />
          </button>
          <div className="flex items-center gap-3">
             <div className="w-10 h-10 bg-rose-600 rounded-xl flex items-center justify-center shadow-lg shadow-rose-600/20">
                <GlobeIcon className="w-6 h-6 text-white" />
             </div>
             <div>
                <h1 className="text-lg font-black tracking-tighter uppercase leading-none italic">FMHY HUB</h1>
                <p className="text-[10px] font-black text-rose-500 uppercase tracking-widest mt-1">FreeMediaHeckYeah</p>
             </div>
          </div>
        </div>
        <div className="flex-grow max-w-xl mx-8 relative">
           <SearchIcon className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
           <input 
             value={searchQuery}
             onChange={(e) => setSearchQuery(e.target.value)}
             placeholder="Search the massive resource hub..."
             className="w-full bg-[#0d0f11] border border-white/5 rounded-xl pl-11 pr-4 py-3 placeholder:text-slate-600 text-sm font-medium focus:outline-none focus:border-rose-500/50 transition-all"
           />
        </div>
        <div className="flex items-center gap-2">
           <button onClick={() => setSearchQuery('Recommended')} title="Show Recommended" className="p-2.5 bg-white/5 border border-white/5 rounded-xl hover:bg-white/10 transition-all group">
              <StarIcon className="w-4 h-4 text-amber-400 group-hover:scale-110 transition-transform" />
           </button>
           <button onClick={() => setSelectedCategory(null)} title="Directory Home" className="p-2.5 bg-white/5 border border-white/5 rounded-xl hover:bg-white/10 transition-all">
              <InfoIcon className="w-4 h-4 text-slate-400" />
           </button>
        </div>
      </header>

      <div className="flex-grow flex overflow-hidden">
        {/* Sidebar Nav */}
        <nav className="w-72 border-r border-white/5 bg-[#14171a] p-4 flex flex-col gap-1 overflow-y-auto hidden lg:flex">
           <div className="px-3 mb-4 mt-2">
              <span className="text-[10px] font-black text-slate-500 uppercase tracking-widest">Categories</span>
           </div>
           {fmhyCategories.map((cat) => (
             <button
               key={cat.id}
               onClick={() => { setSelectedCategory(cat.id); setSearchQuery(''); }}
               className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all ${
                 selectedCategory === cat.id && !searchQuery
                 ? 'bg-rose-600/10 text-rose-500 border border-rose-500/20 shadow-sm shadow-rose-900/10' 
                 : 'text-slate-400 hover:bg-white/5 hover:text-white border border-transparent'
               }`}
             >
                <cat.icon className="w-4 h-4" />
                <span className="text-xs font-black uppercase tracking-tight">{cat.name}</span>
             </button>
           ))}
           <div className="mt-8 px-3 mb-4">
              <span className="text-[10px] font-black text-slate-500 uppercase tracking-widest">Community</span>
           </div>
           <a href="https://fmhy.net" target="_blank" rel="noopener noreferrer" className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-slate-400 hover:bg-white/5 hover:text-white transition-all border border-transparent">
              <GlobeIcon className="w-4 h-4" />
              <span className="text-xs font-black uppercase tracking-tight">FMHY Directory</span>
           </a>
           <a href="https://www.reddit.com/r/FREEMEDIAHECKYEAH/" target="_blank" rel="noopener noreferrer" className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-slate-400 hover:bg-white/5 hover:text-white transition-all border border-transparent">
              <GlobeIcon className="w-4 h-4" />
              <span className="text-xs font-black uppercase tracking-tight">Reddit Wiki</span>
           </a>
        </nav>

        {/* Content Area */}
        <main className="flex-grow overflow-y-auto bg-[#0d0f11] p-8">
           <AnimatePresence mode="wait">
             {searchQuery ? (
               <motion.div
                 key="search-results"
                 initial={{ opacity: 0, y: 10 }}
                 animate={{ opacity: 1, y: 0 }}
                 exit={{ opacity: 0, y: -10 }}
                 className="max-w-4xl mx-auto space-y-8"
               >
                  <div className="flex items-center justify-between border-b border-white/5 pb-6">
                     <div>
                        <h2 className="text-2xl font-black uppercase italic tracking-tighter">Search Results</h2>
                        <p className="text-xs font-bold text-slate-500 uppercase tracking-widest mt-1">Showing matches for "{searchQuery}"</p>
                     </div>
                     <span className="text-[10px] font-black bg-rose-500/10 text-rose-500 px-3 py-1 rounded-full uppercase">
                        {filteredResources.length} Matches
                     </span>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                     {filteredResources.map((res, i) => (
                       <ResourceCard key={i} resource={res} />
                     ))}
                     {filteredResources.length === 0 && (
                       <div className="col-span-full py-20 flex flex-col items-center justify-center text-slate-600">
                          <SearchIcon className="w-12 h-12 mb-4 opacity-20" />
                          <p className="font-bold uppercase tracking-widest">No resources found</p>
                       </div>
                     )}
                  </div>
               </motion.div>
             ) : selectedCategory ? (
               <motion.div
                 key={selectedCategory}
                 initial={{ opacity: 0, y: 10 }}
                 animate={{ opacity: 1, y: 0 }}
                 exit={{ opacity: 0, y: -10 }}
                 className="max-w-4xl mx-auto space-y-12"
               >
                  <div className="relative p-10 bg-gradient-to-br from-[#1a1c1e] to-[#14171a] rounded-[2.5rem] border border-white/5 overflow-hidden group">
                     <div className="absolute top-0 right-0 p-10 opacity-5 group-hover:scale-110 transition-transform">
                        {currentCategory && <currentCategory.icon className="w-48 h-48" />}
                     </div>
                     <div className="relative z-10 space-y-4">
                        <div className="p-4 bg-rose-600/10 rounded-2xl w-fit border border-rose-500/20">
                           {currentCategory && <currentCategory.icon className="w-8 h-8 text-rose-500" />}
                        </div>
                        <h2 className="text-4xl font-black uppercase italic tracking-tighter">{currentCategory?.name}</h2>
                        <p className="text-slate-400 font-medium max-w-xl">{currentCategory?.description}</p>
                     </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                     {currentCategory?.resources.map((res, i) => (
                       <ResourceCard key={i} resource={res} />
                     ))}
                  </div>
               </motion.div>
             ) : (
               <motion.div
                 key="home"
                 initial={{ opacity: 0, y: 10 }}
                 animate={{ opacity: 1, y: 0 }}
                 exit={{ opacity: 0, y: -10 }}
                 className="max-w-6xl mx-auto space-y-16"
               >
                  <div className="text-center space-y-4 pt-12">
                     <h2 className="text-4xl lg:text-7xl font-black uppercase italic tracking-tighter leading-[0.9]">
                        UNIVERSAL <span className="text-rose-600">MEDIA</span> <br />
                        HECK YEAH <span className="text-white/20 italic">HUB.</span>
                     </h2>
                     <p className="text-lg text-slate-500 font-medium max-w-2xl mx-auto tracking-tight">
                        The web's most legendary collection of free resources, software, and tools. Organized, verified, and forever independent.
                     </p>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                     {fmhyCategories.map((cat, i) => (
                       <motion.button
                         key={cat.id}
                         whileHover={{ y: -5 }}
                         onClick={() => setSelectedCategory(cat.id)}
                         className="p-8 bg-[#14171a] border border-white/5 rounded-[2rem] hover:border-rose-500/30 text-left space-y-6 group transition-all"
                       >
                          <div className="p-3 bg-white/5 rounded-xl w-fit group-hover:bg-rose-500/10 transition-colors">
                             <cat.icon className="w-6 h-6 text-slate-400 group-hover:text-rose-500" />
                          </div>
                          <div>
                             <h3 className="text-lg font-black uppercase italic tracking-tighter mb-2">{cat.name}</h3>
                             <p className="text-xs text-slate-500 font-bold leading-relaxed">{cat.description}</p>
                          </div>
                          <div className="flex items-center gap-2 text-[10px] font-black uppercase tracking-widest text-slate-600 group-hover:text-rose-500 transition-colors">
                             {cat.resources.length} Links <ChevronRightIcon className="w-3 h-3" />
                          </div>
                       </motion.button>
                     ))}
                  </div>
               </motion.div>
             )}
           </AnimatePresence>
        </main>
      </div>

      {/* Footer Status */}
      <footer className="px-6 py-3 border-t border-white/5 bg-[#14171a] flex items-center justify-between mt-auto">
         <div className="flex items-center gap-6">
            <div className="flex items-center gap-2">
               <div className="w-1.5 h-1.5 rounded-full bg-emerald-500"></div>
               <span className="text-[10px] font-black uppercase tracking-widest text-emerald-500">Wiki Live</span>
            </div>
            <div className="w-px h-3 bg-white/10"></div>
            <span className="text-[10px] font-bold text-slate-600 uppercase tracking-widest italic">100k+ Total Resources Indexed</span>
         </div>
         <span className="text-[10px] font-black uppercase tracking-[0.4em] text-white/10 italic">CRAFTED FOR FREEDOM</span>
      </footer>
    </div>
  );
};

const ResourceCard: React.FC<{ resource: Resource }> = ({ resource }) => (
  <div className="p-6 bg-[#14171a] border border-white/5 rounded-[1.5rem] hover:bg-[#1a1c1e] transition-all group">
     <div className="flex items-start justify-between mb-4">
        <h4 className="text-lg font-black uppercase italic tracking-tighter group-hover:text-rose-500 transition-colors">{resource.title}</h4>
        <a href={resource.url} target="_blank" rel="noopener noreferrer" className="p-2 hover:bg-white/5 rounded-lg transition-colors border border-transparent hover:border-white/5" title={`Visit ${resource.title}`}>
           <ExternalLinkIcon className="w-4 h-4 text-slate-500 group-hover:text-rose-400" />
        </a>
     </div>
     <p className="text-xs font-bold text-slate-500 leading-relaxed mb-6 italic">{resource.description}</p>
     <div className="flex flex-wrap gap-2">
        {resource.tags.map((tag, i) => (
          <span key={i} className="px-3 py-1 bg-white/5 rounded-full text-[9px] font-black uppercase tracking-widest text-slate-400 group-hover:text-slate-300">
             {tag}
          </span>
        ))}
     </div>
  </div>
);
