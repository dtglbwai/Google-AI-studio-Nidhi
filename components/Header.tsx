import React from 'react';
import {
  ArrowLeftIcon,
  LayoutSidebarRightIcon,
  MoonIcon,
  SunIcon,
} from './icons';
import type { AppUser, ActiveView } from '../types';
import type { Language } from '../hooks/useTranslation';

const BRAND_LOGO_URL = '/assets/aistudio/file_00000000d9b88211873374e6a7ad32f5_32f47ea0.png';

interface ShirshakProps {
  currentUser: AppUser;
  activeView: ActiveView;
  setActiveView: (view: ActiveView) => void;
  onToggleRightSidebar: () => void;
  openInBrowser: (url: string) => void;
  theme: 'light' | 'dark';
  onThemeChange: () => void;
  onBookDemo: () => void;
  language: Language;
  changeLanguage: (lang: Language) => void;
  onBack: () => void;
  canGoBack: boolean;
}

const NavLink: React.FC<{
  label: string;
  isActive?: boolean;
  onClick?: () => void;
}> = ({ label, isActive = false, onClick }) => (
  <button
    onClick={onClick}
    className={`relative whitespace-nowrap shrink-0 px-1 py-4 text-xs font-semibold tracking-tight transition-colors ${
      isActive ? 'text-primary' : 'text-secondary hover:text-primary'
    }`}
  >
    <span>{label}</span>
    <span
      className={`absolute inset-x-0 bottom-0 h-[2px] rounded-full transition-opacity ${
        isActive ? 'bg-accent opacity-100' : 'opacity-0'
      }`}
    />
  </button>
);

export const Shirshak: React.FC<ShirshakProps> = React.memo(
  ({
    currentUser,
    activeView,
    setActiveView,
    onToggleRightSidebar,
    theme,
    onThemeChange,
    onBookDemo,
    onBack,
    canGoBack,
  }) => {
    return (
      <header className="flex-shrink-0 bg-surface/95 backdrop-blur-md border-b border-border-primary sticky top-0 z-50">
        <div className="flex items-center justify-between gap-8 h-14 px-5 lg:px-6 max-w-[1600px] mx-auto">
          {/* Zone 1: Brand Emblem */}
          <div className="flex items-center gap-3 shrink-0">
            {canGoBack && (
              <button
                onClick={onBack}
                className="p-1.5 rounded-lg border border-border-primary bg-surface text-secondary hover:text-primary hover:bg-hover-subtle transition-colors"
                title="Go Back"
              >
                <ArrowLeftIcon className="w-4 h-4" />
              </button>
            )}
            <button
              onClick={() => setActiveView('mukhyaPatal')}
              className="flex items-center gap-2 whitespace-nowrap shrink-0 group"
              title="ATAL Cloud OS Home"
            >
              {activeView !== 'mukhyaPatal' && (
                <span className="inline-flex items-center justify-center rounded-md bg-white px-1.5 py-0.5 border border-amber-700/20 shadow-sm">
                  <img
                    src={BRAND_LOGO_URL}
                    alt="ATAL Cloud OS"
                    referrerPolicy="no-referrer"
                    className="h-5 w-auto object-contain"
                  />
                </span>
              )}
              <span className="font-heritage text-lg font-bold tracking-tight text-primary">
                ATAL Cloud OS
              </span>
            </button>
          </div>

          {/* Zone 2: Clean Single-Line Indigenous Navigation */}
          <nav className="hidden md:flex items-center gap-6">
            <NavLink
              label="Karyashala"
              isActive={activeView === 'mukhyaPatal'}
              onClick={() => setActiveView('mukhyaPatal')}
            />
            <NavLink
              label="Varta"
              isActive={activeView === 'varta'}
              onClick={() => setActiveView('varta')}
            />
            <NavLink
              label="Samvad Setu"
              isActive={activeView === 'samvadSetu'}
              onClick={() => setActiveView('samvadSetu')}
            />
            <NavLink
              label="Yantra Agents"
              isActive={activeView === 'agentStudio'}
              onClick={() => setActiveView('agentStudio')}
            />
            <NavLink
              label="Shilpa Dev"
              isActive={activeView === 'devTools'}
              onClick={() => setActiveView('devTools')}
            />
            <NavLink
              label="bcloudai mai"
              isActive={activeView === 'bcloudaiMai'}
              onClick={() => setActiveView('bcloudaiMai')}
            />
            <NavLink
              label="BLA Defense"
              isActive={activeView === 'blaDefense'}
              onClick={() => setActiveView('blaDefense')}
            />
            <NavLink
              label="BhaiDroid"
              isActive={activeView === 'bhaidroid'}
              onClick={() => setActiveView('bhaidroid')}
            />
            <NavLink
              label="BhaSFCS"
              isActive={activeView === 'bhasfcs'}
              onClick={() => setActiveView('bhasfcs')}
            />
            <NavLink
              label="xtool"
              isActive={activeView === 'xtool'}
              onClick={() => setActiveView('xtool')}
            />
            <NavLink
              label="Skydive"
              isActive={activeView === 'skydive'}
              onClick={() => setActiveView('skydive')}
            />
            <NavLink
              label="RustyFiles"
              isActive={activeView === 'rustyFiles'}
              onClick={() => setActiveView('rustyFiles')}
            />
            <NavLink
              label="Free LLMs"
              isActive={activeView === 'freeLlms'}
              onClick={() => setActiveView('freeLlms')}
            />
            <NavLink
              label="BAIhubnet"
              isActive={activeView === 'baihubnet'}
              onClick={() => setActiveView('baihubnet')}
            />
            <NavLink
              label="Luminaries"
              isActive={activeView === 'bharatLuminaries'}
              onClick={() => setActiveView('bharatLuminaries')}
            />
            <NavLink
              label="Kaggle"
              isActive={activeView === 'kaggleHub'}
              onClick={() => setActiveView('kaggleHub')}
            />
            <NavLink
              label="Blinkproof"
              isActive={activeView === 'blinkproof'}
              onClick={() => setActiveView('blinkproof')}
            />
            <NavLink
              label="Context Harness"
              isActive={activeView === 'contextHarness'}
              onClick={() => setActiveView('contextHarness')}
            />
          </nav>

          {/* Zone 3: Primary Action & Quiet Controls */}
          <div className="flex items-center gap-2 shrink-0">
            <button
              onClick={onThemeChange}
              className="p-2 rounded-lg border border-border-primary bg-surface text-secondary hover:text-primary hover:bg-hover-subtle transition-colors"
              title="Toggle Light / Dark Theme"
            >
              {theme === 'light' ? (
                <MoonIcon className="w-4 h-4" />
              ) : (
                <SunIcon className="w-4 h-4" />
              )}
            </button>

            <button
              onClick={onToggleRightSidebar}
              className="p-2 rounded-lg border border-border-primary bg-surface text-secondary hover:text-primary hover:bg-hover-subtle transition-colors"
              title="Toggle Model Configuration"
            >
              <LayoutSidebarRightIcon className="w-4 h-4" />
            </button>

            <button
              onClick={onBookDemo}
              className="hidden sm:inline-flex items-center whitespace-nowrap shrink-0 px-4 py-1.5 text-xs font-semibold rounded-lg heritage-cta"
            >
              Book Demo
            </button>

            <div
              className="w-8 h-8 rounded-lg border border-border-primary bg-surface-muted text-primary flex items-center justify-center text-xs font-mono font-semibold shrink-0"
              title={currentUser.username}
            >
              {currentUser.username.charAt(0).toUpperCase()}
            </div>
          </div>
        </div>
      </header>
    );
  }
);
