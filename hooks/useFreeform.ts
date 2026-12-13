import { useState, useCallback } from 'react';
import { 
    generateContent, 
    generateImage, 
} from '../services/geminiService';
import type { Conversation, AttachedFile, ModelConfig } from '../types';

/**
 * Manages the state and API interaction for a single freeform prompt.
 */
export const useFreeform = () => {
  const [lastResult, setLastResult] = useState<Conversation | null>(null);
  const [isLoading, setIsLoading] = useState(false);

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
    // Immediately set the user part of the turn
    setLastResult(newTurn);

    try {
        // FIX: Added '/chhavi' to the command parsing logic for image generation to match localized tool templates.
        if (prompt.toLowerCase().startsWith('/image') || prompt.toLowerCase().startsWith('/imagine') || prompt.toLowerCase().startsWith('/chhavi')) {
            const imagePrompt = prompt.substring(prompt.indexOf(' ')).trim();
            if(!imagePrompt) throw new Error("Please provide a prompt for the image.");
            const image = await generateImage(imagePrompt);
            setLastResult(prev => prev ? { ...prev, generatedImage: image } : null);
        } else {
            const { text, sources } = await generateContent(prompt, attachedFiles, modelConfig);
            setLastResult(prev => prev ? { ...prev, aiResponse: text, sources } : null);
        }
    } catch (e) {
      const errorMessage = e instanceof Error ? e.message : 'An unknown error occurred.';
      setLastResult(prev => prev ? { ...prev, error: `Request failed: ${errorMessage}` } : null);
    } finally {
      setIsLoading(false);
    }
  }, [isLoading]);

  return {
    lastResult,
    isLoading,
    submitPrompt,
  };
};
