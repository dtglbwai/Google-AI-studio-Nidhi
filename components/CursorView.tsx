
import React from 'react';
import { CursorIcon, ExternalLinkIcon } from './icons';

export const CursorView: React.FC = () => {

  const openInBrowser = (url: string) => {
    window.open(url, '_blank', 'noopener,noreferrer');
  };
  
  return (
    <div className="flex flex-col items-center justify-center h-full bg-app text-center p-8">
      <div className="w-24 h-24 rounded-2xl bg-surface border border-border-secondary flex items-center justify-center mb-6 shadow-sm">
        <CursorIcon className="w-14 h-14 text-primary" />
      </div>
      <h1 className="text-3xl font-bold text-primary mb-2">Cursor: The AI-First Code Editor</h1>
      <p className="text-secondary text-lg max-w-2xl mb-8">
        Cursor is a powerful code editor, built as a fork of VSCode, designed from the ground up for pair-programming with AI. It helps you write, edit, and understand code faster than ever before.
      </p>
      <div className="flex items-center space-x-4">
        <button
          onClick={() => openInBrowser('https://cursor.com/')}
          className="bg-accent hover:bg-accent-hover text-white font-medium py-2.5 px-6 rounded-lg flex items-center space-x-2 transition-colors"
        >
          <ExternalLinkIcon className="w-5 h-5" />
          <span>Visit Cursor Website</span>
        </button>
         <a
          href="#"
          onClick={(e) => { e.preventDefault(); alert("Feature coming soon!"); }}
          className="bg-surface hover:bg-slate-50 text-primary font-medium py-2.5 px-6 rounded-lg flex items-center space-x-2 transition-colors border border-border-secondary shadow-sm"
        >
          <span>Connect Editor</span>
        </a>
      </div>
       <div className="mt-12 p-6 bg-surface rounded-lg border border-border-primary text-left max-w-2xl w-full">
            <h3 className="font-semibold text-primary mb-3">Key Features:</h3>
            <ul className="space-y-2 text-secondary text-sm">
                <li className="flex items-start">
                    <span className="text-accent mr-2">◆</span>
                    <span><strong className="text-primary">Context-Aware AI Chat:</strong> Chat with an AI that understands your entire codebase.</span>
                </li>
                 <li className="flex items-start">
                    <span className="text-accent mr-2">◆</span>
                    <span><strong className="text-primary">Inline AI Edits:</strong> Ask the AI to directly edit your code and review the changes.</span>
                </li>
                 <li className="flex items-start">
                    <span className="text-accent mr-2">◆</span>
                    <span><strong className="text-primary">Auto-Fix and Linting:</strong> Get automatic suggestions to fix bugs and style issues.</span>
                </li>
                 <li className="flex items-start">
                    <span className="text-accent mr-2">◆</span>
                    <span><strong className="text-primary">AI-Generated Docs:</strong> Instantly create documentation for any part of your code.</span>
                </li>
            </ul>
        </div>
    </div>
  );
};
