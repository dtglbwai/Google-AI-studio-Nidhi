

import React from 'react';
import type { Conversation } from '../types';
import { ResultDisplay } from './ResultDisplay';
// FIX: Added FileIcon to imports.
import { UserCircleIcon, SparklesIcon, FileIcon } from './icons';

interface ConversationTurnProps {
  turn: Conversation;
  isLoading?: boolean;
  openInBrowser: (url: string) => void;
}

const ConversationTurnComponent: React.FC<ConversationTurnProps> = ({ turn, isLoading = false, openInBrowser }) => {
  return (
    <div>
      {/* User's Turn */}
      <div className="px-4 md:px-0 py-5">
        <div className="flex items-start space-x-4 max-w-4xl mx-auto">
            <UserCircleIcon className="w-8 h-8 text-text-secondary flex-shrink-0 mt-0.5" />
            <div className="flex-grow">
              <p className="font-semibold text-text-primary">You</p>
              {turn.userQuery && <p className="text-text-primary mt-1 whitespace-pre-wrap">{turn.userQuery}</p>}
              {turn.files && turn.files.length > 0 && (
                <div className="mt-3 space-y-2">
                  {turn.files.map((file, index) => (
                    <div key={index} className="flex items-center text-sm text-text-secondary bg-hover-subtle border border-border-primary rounded-md px-3 py-2">
                      <FileIcon className="w-4 h-4 mr-2 flex-shrink-0" />
                      <span className="truncate">{file.name}</span>
                    </div>
                  ))}
                </div>
              )}
            </div>
        </div>
      </div>


      {/* AI's Turn */}
      <div className="bg-surface border-y border-border-primary">
        <div className="px-4 md:px-0 py-5">
            <div className="max-w-4xl mx-auto">
               <div className="flex items-start space-x-4">
                 <div className="w-8 h-8 rounded-full bg-accent-light flex items-center justify-center flex-shrink-0 mt-0.5">
                    <SparklesIcon className="w-5 h-5 text-accent" />
                 </div>
                 <div className="flex-grow">
                    <p className="font-semibold text-text-primary">AI</p>
                    <div className="mt-1">
                    {turn.error ? (
                        <div className="text-red-700 bg-red-50 border border-red-200 rounded-lg p-3 text-sm" role="alert">
                            <p className="font-semibold">Request Failed</p>
                            <p className="mt-1">{turn.error}</p>
                        </div>
                    ) : (
                        <ResultDisplay turn={turn} isLoading={isLoading} openInBrowser={openInBrowser} />
                    )}
                    </div>
                 </div>
               </div>
            </div>
        </div>
      </div>
    </div>
  );
};

export const ConversationTurn = React.memo(ConversationTurnComponent);
