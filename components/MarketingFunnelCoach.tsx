
import React, { useState, useCallback } from 'react';
import { PromptInput } from './SearchInput';
import { ConversationTurn } from './ConversationTurn';
import { useConversation } from '../hooks/useConversation';
import type { AttachedFile, ModelConfig } from '../types';
import { 
    MARKETING_FUNNEL_INFOGRAPHIC_IMAGE, 
    PRODUCTIVITY_COACH_MODEL_NAME,
    MARKETING_FUNNEL_COACH_SYSTEM_INSTRUCTION 
} from '../constants';
import { MegaphoneIcon } from './icons';
import { useTranslation } from '../hooks/useTranslation';

export const MarketingFunnelCoach: React.FC<{ openInBrowser: (url: string) => void }> = ({ openInBrowser }) => {
  const { t } = useTranslation();
  const {
    conversationHistory,
    isLoading,
    conversationEndRef,
    submitPrompt,
  } = useConversation();

  const [prompt, setPrompt] = useState('');
  const [attachedFiles, setAttachedFiles] = useState<AttachedFile[]>([]);

  const coachModelConfig: ModelConfig = {
    model: PRODUCTIVITY_COACH_MODEL_NAME,
    temperature: 0.7,
    topP: 0.9,
    topK: 40,
    maxOutputTokens: 1024,
    systemInstruction: MARKETING_FUNNEL_COACH_SYSTEM_INSTRUCTION,
  };

  const handleSubmit = useCallback(() => {
    if (!prompt.trim() && attachedFiles.length === 0) return;
    submitPrompt(prompt, attachedFiles, coachModelConfig);
    setPrompt('');
    attachedFiles.forEach(f => {
        if (f.previewUrl) {
            URL.revokeObjectURL(f.previewUrl);
        }
    });
    setAttachedFiles([]);
  }, [prompt, attachedFiles, coachModelConfig, submitPrompt]);

  return (
    <div className="flex-grow flex flex-col relative h-full bg-surface">
      <div className="flex-shrink-0 bg-surface border-b border-border-primary p-4 text-center">
        <h2 className="text-xl font-semibold text-text-primary mb-2 flex items-center justify-center gap-2">
            <MegaphoneIcon className="w-6 h-6 text-accent" />
            Your Marketing Funnel Coach
        </h2>
        <p className="text-text-secondary text-sm">Ask me about the AIDA model to build your sales funnel!</p>
      </div>
      
      <div className="flex-grow overflow-y-auto pt-4 md:pt-8 bg-app">
        <div className="max-w-4xl mx-auto px-4">
          <div className="bg-surface rounded-lg border border-border-primary p-4 mb-8 flex flex-col items-center shadow-sm">
            <h3 className="text-lg font-medium text-text-primary mb-4">The AIDA Marketing Funnel</h3>
            <img 
              src={MARKETING_FUNNEL_INFOGRAPHIC_IMAGE} 
              alt="The AIDA Marketing Funnel Infographic" 
              className="max-w-full h-auto max-h-[70vh] object-contain rounded-lg border border-border-primary" 
            />
            <p className="text-sm text-text-secondary mt-4">Refer to this infographic for our coaching session.</p>
          </div>
        </div>

        {conversationHistory.length === 0 && !isLoading ? (
          <div className="flex flex-col items-center justify-center px-4 text-center">
            <div className="text-lg text-text-secondary mt-2">Ready to convert leads into customers?</div>
            <div className="text-text-tertiary text-sm mt-1">Ask me to explain a stage, or how to apply it to your business!</div>
          </div>
        ) : (
          <div className="bg-surface">
            {conversationHistory.map((turn, index) => (
              <ConversationTurn
                key={index}
                turn={turn}
                isLoading={isLoading && index === conversationHistory.length - 1}
                openInBrowser={openInBrowser}
              />
            ))}
            <div ref={conversationEndRef} />
          </div>
        )}
      </div>

      <div className="flex-shrink-0 w-full pb-4 pt-2 bg-surface border-t border-border-primary">
        <PromptInput
          prompt={prompt}
          onPromptChange={setPrompt}
          attachedFiles={attachedFiles}
          onAttachedFilesChange={setAttachedFiles}
          isLoading={isLoading}
          onSubmit={handleSubmit}
        />
      </div>
    </div>
  );
};
