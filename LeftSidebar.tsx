

import React from 'react';
import { 
    HomeIcon, ChatIcon, HistoryIcon, ChevronRightIcon, BuildIcon, DashboardIcon, DocsIcon, ExternalLinkIcon, KeyIcon, StatusIcon, SettingsIcon
} from './components/icons';
import type { AppUser, ActiveView } from './types';

interface LeftSidebarProps {
    isOpen: boolean;
    currentUser: AppUser;
    activeView: ActiveView;
    setActiveView: (view: ActiveView) => void;
}

const NavItem: React.FC<{icon: React.ElementType, label: string, isActive?: boolean, hasArrow?: boolean, onClick?: () => void}> = ({ icon: Icon, label, isActive = false, hasArrow = false, onClick }) => (
    <button 
        onClick={onClick} 
        className={`flex items-center w-full px-4 py-3 text-xs font-black uppercase tracking-widest rounded-2xl transition-all duration-300 group ${
            isActive 
            ? 'shiny-gradient-navy text-white shadow-xl scale-[1.02] embossed-3d' 
            : 'text-slate-500 hover:bg-white hover:text-primary hover:shadow-lg hover:translate-x-1 border border-transparent hover:border-white/80'
        }`}
    >
        <div className={`mr-3 p-1.5 rounded-lg icon-jewel-badge ${isActive ? 'bg-white/15' : 'bg-white icon-box-3d'}`}>
            <Icon className={`w-5 h-5 icon-crisp-glow ${isActive ? 'text-white' : 'text-indigo-500 group-hover:text-accent'}`} />
        </div>
        <span className="flex-grow text-left">{label}</span>
        {hasArrow && <ChevronRightIcon className={`w-4 h-4 ${isActive ? 'text-white/50' : 'text-slate-300'}`} />}
    </button>
);

const HistoryItem: React.FC<{label: string, time?: string}> = ({ label, time }) => (
    <a href="#" className="flex items-center px-4 py-2.5 text-[10px] font-bold text-slate-500 hover:bg-white hover:shadow-md rounded-xl group transition-all border border-transparent hover:border-white/50">
        <ChatIcon className="w-4 h-4 mr-3 text-slate-300 group-hover:text-accent transition-colors" />
        <span className="flex-grow truncate tracking-tight">{label}</span>
        {time && <span className="text-[9px] text-slate-300 uppercase ml-2">{time}</span>}
    </a>
);

export const LeftSidebar: React.FC<LeftSidebarProps> = ({ isOpen, currentUser, activeView, setActiveView }) => {
    return (
        <aside className={`bg-app border-r border-black/5 flex-shrink-0
            transition-all duration-550 ease-[cubic-bezier(0.34,1.56,0.64,1)]
            ${isOpen ? 'w-72' : 'w-0'} 
            overflow-hidden md:flex md:flex-col relative z-50`
        }>
            <div className="flex flex-col h-full p-4 space-y-8">
                {/* Brand Area */}
                <div className="px-2 py-4">
                    <div className="flex items-center gap-3 group">
                        <div className="w-10 h-10 shiny-gradient-saffron rounded-2xl flex items-center justify-center shadow-lg embossed-3d icon-box-3d hover:rotate-3 transition-transform">
                            <DiyaLogoIcon className="w-6 h-6 text-white drop-shadow-md" />
                        </div>
                        <div className={`transition-opacity duration-300 ${isOpen ? 'opacity-100' : 'opacity-0'}`}>
                            <h2 className="text-sm font-black tracking-tighter text-primary whitespace-nowrap">BHARAT CLOUD</h2>
                            <p className="text-[10px] font-bold text-accent uppercase tracking-widest leading-none">OS v1.0</p>
                        </div>
                    </div>
                </div>

                <nav className="space-y-2">
                    <NavItem icon={HomeIcon} label="Dashboard" isActive={activeView === 'mukhyaPatal' || activeView === 'dashboard'} onClick={() => setActiveView('mukhyaPatal')} />
                    <NavItem icon={ChatIcon} label="Varta AI" isActive={activeView === 'varta'} onClick={() => setActiveView('varta')} />
                    <NavItem icon={BuildIcon} label="Pro Coach" isActive={activeView === 'karyakshamataGuru'} onClick={() => setActiveView('karyakshamataGuru')} />
                </nav>

                <div className="flex-grow overflow-y-auto space-y-6 custom-scrollbar">
                     <div className="space-y-1">
                        <h4 className="px-4 text-[9px] font-black uppercase tracking-[0.2em] text-slate-300 mb-2">Recent Threads</h4>
                        <HistoryItem label="AI Market Entry Strategy" time="1h" />
                        <HistoryItem label="Cloud Infrastructure Log" time="2d" />
                        <HistoryItem label="B2B API Integration" time="5d" />
                    </div>
                    
                    <div className="space-y-2">
                        <h4 className="px-4 text-[9px] font-black uppercase tracking-[0.2em] text-slate-300 mb-2">Systems</h4>
                        <NavItem icon={StatusIcon} label="Cloud Status" hasArrow />
                        <NavItem icon={KeyIcon} label="API Vault" hasArrow />
                    </div>
                </div>

                <div className="flex-shrink-0 pt-4 space-y-4">
                    <div className="glossy-glass embossed-3d p-4 rounded-[1.5rem] border-white backdrop-blur-xl">
                        <div className="flex items-center gap-3">
                            <div className="w-10 h-10 rounded-2xl bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center text-sm font-black text-white shadow-lg embossed-3d">
                                {currentUser.username.charAt(0).toUpperCase()}
                            </div>
                            <div className="flex-grow truncate">
                                <p className="text-[10px] font-black text-primary truncate tracking-tight">{currentUser.username}</p>
                                <p className="text-[9px] font-bold text-slate-400 truncate tracking-tight uppercase">{currentUser.role || 'Enterprise User'}</p>
                            </div>
                            <button onClick={() => setActiveView('settings')} className="p-2 text-slate-400 hover:text-accent transition-colors">
                                <SettingsIcon className="w-5 h-5" />
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </aside>
    );
};
