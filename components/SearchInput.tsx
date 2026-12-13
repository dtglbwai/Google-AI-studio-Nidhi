

import React, { useRef, useEffect, useCallback } from 'react';
import type { AttachedFile } from '../types';
// FIX: Added FileIcon to imports.
import { PaperclipIcon, ArrowUpIcon, XIcon, FileIcon } from './icons';
import { fileToBase64 } from '../utils/fileUtils';
import { useTranslation } from '../hooks/useTranslation';

interface PromptInputProps {
  prompt: string;
  onPromptChange: (value: string) => void;
  attachedFiles: AttachedFile[];
  onAttachedFilesChange: (files: AttachedFile[]) => void;
  isLoading: boolean;
  onSubmit: () => void;
}

export const PromptInput: React.FC<PromptInputProps> = ({
  prompt,
  onPromptChange,
  attachedFiles,
  onAttachedFilesChange,
  isLoading,
  onSubmit,
}) => {
  const { t } = useTranslation();
  const fileInputRef = useRef<HTMLInputElement>(null);
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  useEffect(() => {
    if (textareaRef.current) {
      textareaRef.current.style.height = 'auto';
      textareaRef.current.style.height = `${textareaRef.current.scrollHeight}px`;
    }
  }, [prompt]);

  const handleAddFiles = useCallback(async (newFiles: FileList | null) => {
    if (!newFiles) return;

    // FIX: Explicitly type the promise return to match AttachedFile and resolve type predicate error.
    const filePromises = Array.from(newFiles).map(async (file): Promise<AttachedFile | null> => {
        try {
            const { base64, previewUrl } = await fileToBase64(file);
            return {
                name: file.name,
                type: file.type,
                base64: base64,
                previewUrl: previewUrl,
            };
        } catch (error) {
            console.error("File processing error:", error);
            return null;
        }
    });
    
    const processedFiles = (await Promise.all(filePromises)).filter((f): f is AttachedFile => f !== null);
    onAttachedFilesChange([...attachedFiles, ...processedFiles]);

  }, [onAttachedFilesChange, attachedFiles]);

  const handleRemoveFile = (index: number) => {
    const fileToRemove = attachedFiles[index];
    if (fileToRemove?.previewUrl) {
        URL.revokeObjectURL(fileToRemove.previewUrl);
    }
    onAttachedFilesChange(attachedFiles.filter((_, i) => i !== index));
  };


  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (prompt.trim() || attachedFiles.length > 0) {
      onSubmit();
    }
  };
  
  const handleFileSelected = (e: React.ChangeEvent<HTMLInputElement>) => {
    handleAddFiles(e.target.files);
    e.target.value = '';
  };

  return (
    <div className="w-full max-w-4xl mx-auto px-4">
      <div className="relative">
        <div className="bg-surface border border-border-primary rounded-2xl p-2 shadow-sm transition-all focus-within:ring-2 focus-within:ring-accent">
          <form onSubmit={handleFormSubmit}>
            {attachedFiles.length > 0 && (
              <div className="p-2">
                <div className="flex flex-wrap gap-2">
                    {attachedFiles.map((file, index) => (
                        <div key={index} className="flex items-center bg-hover-subtle rounded-lg pl-2 pr-1 py-1 text-sm text-text-primary w-fit max-w-xs">
                        {file.previewUrl ? (
                            <img src={file.previewUrl} alt="preview" className="w-6 h-6 rounded-md mr-2 object-cover flex-shrink-0" />
                        ) : (
                            <FileIcon className="w-5 h-5 text-secondary mr-2 flex-shrink-0" />
                        )}
                        <span className="truncate">{file.name}</span>
                        <button onClick={() => handleRemoveFile(index)} className="ml-1.5 p-0.5 text-text-secondary hover:text-text-primary flex-shrink-0 rounded-full hover:bg-slate-300 dark:hover:bg-slate-600" aria-label={`Remove ${file.name}`}>
                            <XIcon className="w-3 h-3" />
                        </button>
                        </div>
                    ))}
                </div>
              </div>
            )}
            <div className="flex items-end p-2">
              <button type="button" onClick={() => fileInputRef.current?.click()} className="p-2 text-text-secondary hover:text-text-primary hover:bg-hover-subtle rounded-full mr-2 transition-colors flex-shrink-0" aria-label="Attach file">
                <PaperclipIcon className="w-5 h-5" />
              </button>
              <input type="file" ref={fileInputRef} onChange={handleFileSelected} className="hidden" multiple />

              <textarea
                ref={textareaRef}
                value={prompt}
                onChange={(e) => onPromptChange(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' && !e.shiftKey) {
                    e.preventDefault();
                    handleFormSubmit(e);
                  }
                }}
                placeholder={t('workspace.promptPlaceholder')}
                className="flex-grow bg-transparent text-text-primary placeholder-text-secondary focus:outline-none resize-none text-base overflow-y-hidden"
                rows={1}
                style={{ maxHeight: '250px' }}
                aria-label="Chat input"
              />
              
              <button
                type="submit"
                disabled={isLoading || (!prompt.trim() && attachedFiles.length === 0) }
                className="p-3 rounded-full bg-accent text-white disabled:bg-slate-300 disabled:cursor-not-allowed hover:bg-accent-hover transition-colors flex-shrink-0 ml-2"
                aria-label="Submit prompt"
              >
                {isLoading ? (
                  <div className="w-5 h-5 border-2 border-t-transparent border-white rounded-full animate-spin"></div>
                ) : (
                  <ArrowUpIcon className="w-5 h-5" />
                )}
              </button>
            </div>
          </form>
        </div>
      </div>
      <p className="text-center text-xs text-text-secondary pt-3 px-4">{t('workspace.footer')}</p>
    </div>
  );
};
