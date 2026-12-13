import { useState, useCallback, useRef, useEffect } from 'react';
import { 
    generateContent, 
    generateImage, 
} from '../services/geminiService';
import type { Conversation, AttachedFile, ModelConfig } from '../types';

/**
 * Manages the entire conversation flow, including state and API interactions.
 */
export const useConversation = () => {
  const [conversationHistory, setConversationHistory] = useState<Conversation[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const conversationEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Auto-scroll to the latest message to keep it in view.
    conversationEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [conversationHistory]);


  const startNewTopic = useCallback(() => {
    setConversationHistory([]);
    setIsLoading(false);
  }, []);

  const submitPrompt = useCallback(async (
    prompt: string,
    attachedFiles: AttachedFile[],
    modelConfig: ModelConfig,
  ) => {
    if (isLoading) return;
    if (!prompt.trim() && attachedFiles.length === 0) return;

    setIsLoading(true);

    const newTurn: Conversation = {
      userQuery: prompt,
      aiResponse: '',
      sources: [],
      files: attachedFiles,
    };
    setConversationHistory(prev => [...prev, newTurn]);

    try {
        // FIX: Added '/chhavi' to the command parsing logic for image generation to match localized tool templates.
        if (prompt.toLowerCase().startsWith('/image') || prompt.toLowerCase().startsWith('/imagine') || prompt.toLowerCase().startsWith('/chhavi')) {
            const imagePrompt = prompt.substring(prompt.indexOf(' ')).trim();
            if(!imagePrompt) throw new Error("Please provide a prompt for the image.");
            const image = await generateImage(imagePrompt);
            setConversationHistory(prev => {
                const updated = [...prev];
                updated[updated.length - 1].generatedImage = image;
                return updated;
            });
        } else {
            const { text, sources } = await generateContent(prompt, attachedFiles, modelConfig);
            setConversationHistory(prev => {
                const updated = [...prev];
                updated[updated.length - 1].aiResponse = text;
                updated[updated.length - 1].sources = sources;
                return updated;
            });
        }
    } catch (e) {
      const errorMessage = e instanceof Error ? e.message : 'An unknown error occurred.';
       setConversationHistory(prev => {
          const updated = [...prev];
          updated[updated.length - 1].error = `Request failed: ${errorMessage}`;
          return updated;
      });
    } finally {
      setIsLoading(false);
    }
  }, [isLoading]);

  return {
    conversationHistory,
    isLoading,
    conversationEndRef,
    submitPrompt,
    startNewTopic,
  };
};
