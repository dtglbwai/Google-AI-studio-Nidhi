
import React from 'react';
import { 
    HomeIcon, ChatIcon, HistoryIcon, ChevronRightIcon, BuildIcon, DashboardIcon, DocsIcon, ExternalLinkIcon, KeyIcon, StatusIcon, SettingsIcon
} from './icons';
import type { AppUser } from '../types';

interface LeftSidebarProps {
    isOpen: boolean;
    currentUser: AppUser;
    activeView: 'dashboard' | 'chat' | 'productivityCoach';
    setActiveView: (view: 'dashboard' | 'chat' | 'productivityCoach') => void;
}

const NavItem: React.FC<{icon: React.ElementType, label: string, isActive?: boolean, hasArrow?: boolean, onClick?: () => void}> = ({ icon: Icon, label, isActive = false, hasArrow = false, onClick }) => (
    <button 
        onClick={onClick} 
        className={`flex items-center w-full text-left px-2.5 py-2 text-sm rounded-md transition-colors ${isActive ? 'bg-slate-100 text-text-primary font-semibold' : 'text-text-secondary hover:bg-slate-100 hover:text-text-primary'}`}
    >
        <Icon className={`w-5 h-5 mr-3 flex-shrink-0 ${isActive ? 'text-accent' : 'text-text-tertiary'}`} />
        <span className="flex-grow">{label}</span>
        {hasArrow && <ChevronRightIcon className="w-4 h-4 text-text-tertiary" />}
    </button>
);

const HistoryItem: React.FC<{label: string, time?: string}> = ({ label, time }) => (
    <a href="#" className="flex items-center px-2.5 py-1.5 text-sm text-text-secondary hover:bg-slate-100 rounded-md group">
        <ChatIcon className="w-5 h-5 mr-3 text-text-tertiary" />
        <span className="flex-grow truncate">{label}</span>
        {time && <HistoryIcon className="w-4 h-4 text-text-tertiary ml-2 opacity-0 group-hover:opacity-100 transition-opacity" />}
    </a>
);


export const LeftSidebar: React.FC<LeftSidebarProps> = ({ isOpen, currentUser, activeView, setActiveView }) => {
    return (
        <aside className={`bg-surface border-r border-border-primary flex-shrink-0
            transition-all duration-300 ease-in-out
            ${isOpen ? 'w-64' : 'w-0'} 
            overflow-hidden md:flex md:flex-col ${isOpen ? 'md:w-64' : 'md:w-0'}`
        }>
            <div className="flex flex-col h-full p-2">
                <nav className="space-y-1">
                    <NavItem icon={HomeIcon} label="Home" isActive={activeView === 'dashboard'} onClick={() => setActiveView('dashboard')} />
                    <NavItem icon={ChatIcon} label="Chat" isActive={activeView === 'chat'} onClick={() => setActiveView('chat')} />
                    <NavItem icon={BuildIcon} label="Productivity Coach" isActive={activeView === 'productivityCoach'} onClick={() => setActiveView('productivityCoach')} />
                </nav>

                <div className="mt-4 flex-grow overflow-y-auto space-y-4">
                     <div className="space-y-1">
                        <HistoryItem label="Build Error Troubleshooting An..." time="1h" />
                        <HistoryItem label="Website Cloning And Domain R..." time="2d" />
                        <HistoryItem label="AtaIOS project" time="5d" />
                        <a href="#" className="text-sm text-accent hover:underline px-2.5 py-1.5">View all history →</a>
                    </div>
                    
                    <div className="space-y-1">
                        <NavItem icon={BuildIcon} label="Build" hasArrow />
                        <NavItem icon={DashboardIcon} label="Dashboard" hasArrow />
                         <a href="#" className="flex items-center px-2.5 py-2 text-sm font-medium rounded-md text-text-secondary hover:bg-slate-100">
                            <DocsIcon className="w-5 h-5 mr-3" />
                            <span className="flex-grow">Documentation</span>
                            <ExternalLinkIcon className="w-4 h-4 text-text-tertiary" />
                        </a>
                    </div>
                </div>

                <div className="flex-shrink-0 border-t border-border-primary pt-2 space-y-1">
                    <NavItem icon={KeyIcon} label="Get API key" />
                    <NavItem icon={StatusIcon} label="View status" />
                    <NavItem icon={SettingsIcon} label="Settings" />
                    <div className="flex items-center space-x-2 px-2.5 py-2 mt-2">
                        <div className="w-7 h-7 rounded-full bg-accent-light flex items-center justify-center text-sm font-bold text-accent">
                            {currentUser.username.charAt(0).toUpperCase()}
                        </div>
                        <span className="text-sm text-text-secondary truncate">{currentUser.email}</span>
                    </div>
                </div>
            </div>
        </aside>
    );
};
