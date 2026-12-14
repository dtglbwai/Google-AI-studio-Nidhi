import React, { useState } from 'react';
import {
  HomeIcon, ChatIcon, HistoryIcon, ChevronRightIcon, BuildIcon, DashboardIcon, DocsIcon, KeyIcon, StatusIcon, SettingsIcon
} from './icons';
import type { AppUser } from '../types';

interface LeftSidebarProps {
  isOpen: boolean;
  currentUser: AppUser;
  activeView: 'dashboard' | 'chat' | 'productivityCoach';
  setActiveView: (view: 'dashboard' | 'chat' | 'productivityCoach') => void;
}

const NavItem: React.FC<{ icon: React.ElementType; label: string; isActive?: boolean; hasArrow?: boolean; onClick?: () => void }> = ({
  icon: Icon,
  label,
  isActive = false,
  hasArrow = false,
  onClick,
}) => (
  <button
    type="button"
    onClick={onClick}
    className={`flex items-center w-full text-left px-2.5 py-2 text-sm rounded-md transition-colors ${
      isActive ? 'bg-slate-100 text-text-primary font-semibold' : 'text-text-secondary hover:bg-slate-100 hover:text-text-primary'
    }`}
  >
    <Icon className={`w-5 h-5 mr-3 flex-shrink-0 ${isActive ? 'text-accent' : 'text-text-tertiary'}`} />
    <span className="flex-grow">{label}</span>
    {hasArrow && <ChevronRightIcon className="w-4 h-4 text-text-tertiary" />}
  </button>
);

const HistoryItem: React.FC<{ label: string; time?: string; onClick: () => void }> = ({ label, time, onClick }) => (
  <button
    type="button"
    onClick={onClick}
    className="w-full flex items-center px-2.5 py-1.5 text-sm text-text-secondary hover:bg-slate-100 rounded-md group text-left"
  >
    <ChatIcon className="w-5 h-5 mr-3 text-text-tertiary shrink-0" />
    <span className="flex-grow truncate">{label}</span>
    {time && <HistoryIcon className="w-4 h-4 text-text-tertiary ml-2 opacity-0 group-hover:opacity-100 transition-opacity shrink-0" />}
  </button>
);

export const LeftSidebar: React.FC<LeftSidebarProps> = ({ isOpen, currentUser, activeView, setActiveView }) => {
  const [infoToast, setInfoToast] = useState<string | null>(null);

  const notify = (msg: string) => {
    setInfoToast(msg);
    setTimeout(() => setInfoToast(null), 2600);
  };

  return (
    <aside
      className={`bg-surface border-r border-border-primary flex-shrink-0 transition-all duration-300 ease-in-out ${
        isOpen ? 'w-64' : 'w-0'
      } overflow-hidden md:flex md:flex-col ${isOpen ? 'md:w-64' : 'md:w-0'}`}
    >
      <div className="flex flex-col h-full p-2">
        <nav className="space-y-1">
          <NavItem icon={HomeIcon} label="Home" isActive={activeView === 'dashboard'} onClick={() => setActiveView('dashboard')} />
          <NavItem icon={ChatIcon} label="Chat" isActive={activeView === 'chat'} onClick={() => setActiveView('chat')} />
          <NavItem icon={BuildIcon} label="Productivity Coach" isActive={activeView === 'productivityCoach'} onClick={() => setActiveView('productivityCoach')} />
        </nav>

        <div className="mt-4 flex-grow overflow-y-auto space-y-4">
          <div className="space-y-1">
            <HistoryItem label="Build Error Troubleshooting" time="1h" onClick={() => setActiveView('chat')} />
            <HistoryItem label="Website Architecture Review" time="2d" onClick={() => setActiveView('chat')} />
            <HistoryItem label="Bharatcloudai Roadmap" time="5d" onClick={() => setActiveView('productivityCoach')} />
            <button
              type="button"
              onClick={() => setActiveView('chat')}
              className="text-sm text-accent hover:underline px-2.5 py-1.5 text-left w-full"
            >
              View all history →
            </button>
          </div>

          <div className="space-y-1">
            <NavItem icon={BuildIcon} label="Build" hasArrow onClick={() => setActiveView('productivityCoach')} />
            <NavItem icon={DashboardIcon} label="Dashboard" hasArrow onClick={() => setActiveView('dashboard')} />
            <button
              type="button"
              onClick={() => notify('All modules are documented inside each tool workspace.')}
              className="w-full flex items-center px-2.5 py-2 text-sm font-medium rounded-md text-text-secondary hover:bg-slate-100 text-left"
            >
              <DocsIcon className="w-5 h-5 mr-3" />
              <span className="flex-grow">Documentation</span>
            </button>
          </div>
        </div>

        {infoToast && (
          <div className="mx-1 mb-2 px-3 py-2 rounded-lg bg-slate-900 text-white text-xs font-medium">
            {infoToast}
          </div>
        )}

        <div className="flex-shrink-0 border-t border-border-primary pt-2 space-y-1">
          <NavItem icon={KeyIcon} label="Managed API Gateway" onClick={() => notify('Gemini & backend routes are managed server-side automatically.')} />
          <NavItem icon={StatusIcon} label="Check Server Health" onClick={() => fetch('/api/health').then(r => r.json()).then(d => notify(`API Status: ${d.status || 'ok'}`)).catch(() => notify('Health check failed'))} />
          <NavItem icon={SettingsIcon} label="Workspace Settings" onClick={() => setActiveView('dashboard')} />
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
