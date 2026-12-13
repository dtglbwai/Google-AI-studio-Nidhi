
import React from 'react';
import { XIcon } from './icons';

interface BrowserViewProps {
  initialUrl: string;
  onClose: () => void;
}

export const BrowserView: React.FC<BrowserViewProps> = ({ initialUrl, onClose }) => {
  return (
    <div className="flex-grow flex flex-col h-full bg-surface">
      <header className="flex-shrink-0 flex items-center justify-between p-2 border-b border-border-primary bg-slate-50">
        <div className="bg-white border border-border-secondary rounded-md px-3 py-1.5 text-sm text-text-secondary truncate w-full mx-2">
          {initialUrl}
        </div>
        <button 
          onClick={onClose} 
          className="p-2 text-text-secondary hover:text-text-primary hover:bg-slate-200 rounded-full transition-colors flex-shrink-0"
          aria-label="Close browser view"
        >
          <XIcon className="w-5 h-5" />
        </button>
      </header>
      <iframe
        src={initialUrl}
        title="In-app Browser"
        className="w-full h-full border-0"
        sandbox="allow-scripts allow-same-origin allow-popups allow-forms"
      />
    </div>
  );
};
