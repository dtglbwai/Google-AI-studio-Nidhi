import React, { memo, useState, useCallback, useEffect } from 'react';
import { PromptInput } from './SearchInput';
import { ConversationTurn } from './ConversationTurn';
import { useConversation } from '../hooks/useConversation';
import { useFreeform } from '../hooks/useFreeform';
import { useFileDrop } from '../hooks/useFileDrop';
import { SparklesIcon, CompassIcon, CodeIcon, DocsIcon } from './icons';
import type { AttachedFile, PromptType, ModelConfig, PromptTemplate, Agent } from '../types';
import { ResultDisplay } from './ResultDisplay';
import { fileToBase64 } from '../utils/fileUtils';

interface KaryakshetraProps {
    promptType: PromptType;
    setPromptType: (type: PromptType) => void;
    modelConfig: ModelConfig;
    activeTemplate: PromptTemplate | null;
    initialPrompt?: string;
    setInitialPrompt: (prompt: string) => void;
    openInBrowser: (url: string) => void;
    activeAgent: Agent | null;
}

const StarterPromptCard: React.FC<{icon: React.ElementType, title: string, subtitle: string, onClick: () => void}> = ({ icon: Icon, title, subtitle, onClick }) => (
    <button onClick={onClick} className="p-4 bg-surface rounded-2xl border border-border-primary hover:bg-accent-light hover:border-accent group text-left w-full transition-all shadow-sm">
        <div className="flex items-center space-x-3">
            <div className="p-2 bg-app rounded-lg group-hover:bg-white transition-colors">
                <Icon className="w-5 h-5 text-secondary group-hover:text-accent flex-shrink-0" />
            </div>
            <div>
                <p className="text-sm font-bold text-primary">{title}</p>
                <p className="text-[11px] text-secondary">{subtitle}</p>
            </div>
        </div>
    </button>
);

const WelcomeScreen: React.FC<{username: string, onPromptSelect: (prompt: string) => void}> = memo(({ username, onPromptSelect }) => (
    <div className="flex flex-col items-center justify-center h-full text-center px-4 max-w-2xl mx-auto py-12">
        <div className="w-20 h-20 rounded-3xl gradient-tricolour-vertical flex items-center justify-center mb-6 shadow-xl border-4 border-white">
            <SparklesIcon className="w-10 h-10 text-white drop-shadow-md"/>
        </div>
        <h1 className="text-3xl md:text-4xl font-black text-primary tracking-tight">Namaste, {username}</h1>
        <p className="text-lg text-secondary mt-3 font-medium">How can ATAL Cloud OS assist you today?</p>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-10 w-full">
            <StarterPromptCard icon={DocsIcon} title="Summarize a document" subtitle="Extract insights quickly" onClick={() => onPromptSelect('Please summarize the key points from the attached document.')} />
            <StarterPromptCard icon={CompassIcon} title="Explain complex topics" subtitle="Simplify any concept" onClick={() => onPromptSelect('Explain quantum computing in simple terms.')} />
            <StarterPromptCard icon={CodeIcon} title="Generate Python code" subtitle="Automate your workflows" onClick={() => onPromptSelect('Write a Python script to organize my downloads folder by file type.')} />
            <StarterPromptCard icon={DocsIcon} title="Professional draft" subtitle="Emails and proposals" onClick={() => onPromptSelect('Draft a professional email to my team about the new project timeline.')} />
        </div>
    </div>
));

const DragOverlay: React.FC = memo(() => (
    <div className="absolute inset-0 bg-accent/10 border-2 border-dashed border-accent rounded-lg z-50 flex items-center justify-center pointer-events-none backdrop-blur-[2px]">
        <div className="bg-white px-6 py-4 rounded-2xl shadow-xl border border-accent flex items-center gap-3">
            <div className="w-10 h-10 bg-accent-light rounded-full flex items-center justify-center"><DocsIcon className="w-6 h-6 text-accent" /></div>
            <p className="text-primary font-bold text-lg">Drop to attach files</p>
        </div>
    </div>
));

const VartaDrishti: React.FC<{modelConfig: ModelConfig; openInBrowser: (url: string) => void; initialPrompt: string; setInitialPrompt: (prompt: string) => void;}> = memo(({ modelConfig, openInBrowser, initialPrompt, setInitialPrompt }) => {
    const { conversationHistory, isLoading, conversationEndRef, submitPrompt } = useConversation();
    const [attachedFiles, setAttachedFiles] = useState<AttachedFile[]>([]);

    const onFilesDrop = useCallback(async (files: File[]) => {
        const filePromises = files.map(async (file): Promise<AttachedFile | null> => {
            try {
                const { base64, previewUrl } = await fileToBase64(file);
                return { name: file.name, type: file.type, base64, previewUrl };
            } catch (error) {
                console.error("Error processing file:", error);
                return null;
            }
        });
        const newFiles = (await Promise.all(filePromises)).filter((f): f is AttachedFile => f !== null);
        setAttachedFiles(prev => [...prev, ...newFiles]);
    }, []);

    const { isDragging, dropHandlers } = useFileDrop({ onFilesDrop });

    const handleSubmit = useCallback(() => {
        submitPrompt(initialPrompt, attachedFiles, modelConfig);
        setInitialPrompt('');
        attachedFiles.forEach(f => f.previewUrl && URL.revokeObjectURL(f.previewUrl));
        setAttachedFiles([]);
    }, [initialPrompt, attachedFiles, modelConfig, submitPrompt, setInitialPrompt]);

    return (
        <div className="flex-grow flex flex-col relative" {...dropHandlers}>
            {isDragging && <DragOverlay />}
            <div className="flex-grow overflow-y-auto custom-scrollbar">
                {conversationHistory.length === 0 && !isLoading ? (
                    <WelcomeScreen username="Sandeep" onPromptSelect={setInitialPrompt}/>
                ) : (
                    <div className="pb-10">
                        {conversationHistory.map((turn, index) => (
                            <ConversationTurn 
                                key={index} 
                                turn={turn} 
                                isLoading={isLoading && index === conversationHistory.length - 1}
                                openInBrowser={openInBrowser}
                            />
                        ))}
                    </div>
                )}
                <div ref={conversationEndRef} />
            </div>
            <div className="flex-shrink-0 w-full pb-4 pt-2 bg-app/80 backdrop-blur-sm z-10">
                <PromptInput 
                    prompt={initialPrompt}
                    onPromptChange={setInitialPrompt}
                    attachedFiles={attachedFiles}
                    onAttachedFilesChange={setAttachedFiles}
                    isLoading={isLoading} 
                    onSubmit={handleSubmit} 
                />
            </div>
        </div>
    );
});

const MuktDrishti: React.FC<{modelConfig: ModelConfig, initialPrompt: string, setInitialPrompt: (p: string) => void, openInBrowser: (url: string) => void}> = memo(({ modelConfig, initialPrompt, setInitialPrompt, openInBrowser }) => {
    const { lastResult, isLoading, submitPrompt } = useFreeform();
    const [attachedFiles, setAttachedFiles] = useState<AttachedFile[]>([]);
    
    const onFilesDrop = useCallback(async (files: File[]) => {
        const filePromises = files.map(async (file): Promise<AttachedFile | null> => {
            try {
                const { base64, previewUrl } = await fileToBase64(file);
                return { name: file.name, type: file.type, base64, previewUrl };
            } catch (error) {
                console.error("Error processing file:", error);
                return null;
            }
        });
        const newFiles = (await Promise.all(filePromises)).filter((f): f is AttachedFile => f !== null);
        setAttachedFiles(prev => [...prev, ...newFiles]);
    }, []);
    
    const { isDragging, dropHandlers } = useFileDrop({ onFilesDrop });

     const handleSubmit = useCallback(() => {
        submitPrompt(initialPrompt, attachedFiles, modelConfig);
        attachedFiles.forEach(f => f.previewUrl && URL.revokeObjectURL(f.previewUrl));
    }, [initialPrompt, attachedFiles, modelConfig, submitPrompt]);
    
    return (
         <div className="flex-grow flex flex-col relative" {...dropHandlers}>
            {isDragging && <DragOverlay />}
            <div className="flex-grow overflow-y-auto p-4 md:p-8">
                <div className="max-w-4xl mx-auto space-y-6">
                    {lastResult ? (
                        <div className="bg-surface rounded-3xl border border-border-primary shadow-xl overflow-hidden animate-in fade-in slide-in-from-bottom-4 duration-500">
                            <div className="p-6 md:p-10">
                                <ResultDisplay turn={lastResult} isLoading={isLoading} openInBrowser={openInBrowser} />
                            </div>
                        </div>
                    ) : (
                        <div className="flex flex-col items-center justify-center py-20 text-center">
                            <div className="w-16 h-16 bg-accent-light rounded-full flex items-center justify-center mb-4"><CodeIcon className="w-8 h-8 text-accent"/></div>
                            <h2 className="text-2xl font-bold text-primary">Freeform Mode</h2>
                            <p className="text-secondary mt-2 max-w-md">One-shot AI responses without conversation memory. Ideal for tools and quick tasks.</p>
                        </div>
                    )}
                </div>
            </div>
             <div className="flex-shrink-0 w-full pb-4 pt-2 bg-app/80 backdrop-blur-sm">
                <PromptInput 
                    prompt={initialPrompt}
                    onPromptChange={setInitialPrompt}
                    attachedFiles={attachedFiles}
                    onAttachedFilesChange={setAttachedFiles}
                    isLoading={isLoading} 
                    onSubmit={handleSubmit} 
                />
            </div>
        </div>
    );
});

export const Karyakshetra: React.FC<KaryakshetraProps> = ({ promptType, setPromptType, modelConfig, activeTemplate, initialPrompt = '', setInitialPrompt, openInBrowser }) => {
    return (
        <div className="flex-grow flex flex-col h-full bg-app">
            <div className="flex-shrink-0 bg-surface border-b border-border-primary p-2 flex items-center justify-center">
                 <div className="bg-app p-1 rounded-xl flex space-x-1 shadow-inner border border-border-primary">
                    <button 
                        onClick={() => setPromptType('varta')}
                        className={`px-5 py-1.5 text-xs font-black uppercase tracking-widest rounded-lg transition-all ${promptType === 'varta' ? 'bg-white text-accent shadow-sm border border-border-secondary' : 'text-secondary hover:text-primary'}`}
                    >
                        Chat
                    </button>
                    <button 
                         onClick={() => setPromptType('mukt')}
                        className={`px-5 py-1.5 text-xs font-black uppercase tracking-widest rounded-lg transition-all ${promptType === 'mukt' ? 'bg-white text-accent shadow-sm border border-border-secondary' : 'text-secondary hover:text-primary'}`}
                    >
                       Freeform
                    </button>
                </div>
            </div>
            {promptType === 'varta' ? (
                <VartaDrishti modelConfig={modelConfig} openInBrowser={openInBrowser} initialPrompt={initialPrompt} setInitialPrompt={setInitialPrompt} />
            ) : (
                <MuktDrishti modelConfig={modelConfig} openInBrowser={openInBrowser} initialPrompt={initialPrompt} setInitialPrompt={setInitialPrompt} />
            )}
        </div>
    );
};