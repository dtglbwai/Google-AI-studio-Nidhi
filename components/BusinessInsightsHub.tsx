

import React, { useState, useCallback } from 'react';
import { AnalyticsIcon, PaperclipIcon, XIcon } from './icons';
import { useTranslation } from '../hooks/useTranslation';
import { fileToBase64 } from '../utils/fileUtils';
import type { AttachedFile, Source, Conversation } from '../types';
import { analyzeCustomerFeedback, analyzeBrandCompliance, analyzeCompetitors } from '../services/geminiService';
import { ResultDisplay } from './ResultDisplay';

type ActiveTab = 'feedback' | 'audit' | 'competition';

interface BusinessInsightsHubProps {
    openInBrowser: (url: string) => void;
}

const CustomerFeedbackTool: React.FC<{ openInBrowser: (url: string) => void }> = ({ openInBrowser }) => {
    const { t } = useTranslation();
    const [file, setFile] = useState<File | null>(null);
    const [instructions, setInstructions] = useState('');
    const [isLoading, setIsLoading] = useState(false);
    const [result, setResult] = useState<{ text: string; sources: Source[] } | null>(null);
    const [error, setError] = useState<string | null>(null);

    const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        setFile(e.target.files?.[0] || null);
    };

    const handleSubmit = useCallback(async () => {
        if (!file || isLoading) return;
        setIsLoading(true);
        setResult(null);
        setError(null);
        try {
            const fileContent = await file.text();
            const analysisResult = await analyzeCustomerFeedback(fileContent, instructions);
            setResult(analysisResult);
        } catch (err) {
            setError(err instanceof Error ? err.message : 'An unexpected error occurred.');
        } finally {
            setIsLoading(false);
        }
    }, [file, instructions, isLoading]);

    // FIX: Changed 'file: null' to 'files: []' to match Conversation type.
    const resultTurn: Conversation | null = result ? {
        userQuery: `Analyze customer feedback from ${file?.name}`,
        aiResponse: result.text,
        sources: result.sources,
        files: []
    } : null;

    return (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div>
                <h3 className="text-lg font-semibold text-primary mb-4">{t('businessInsights.feedback.title')}</h3>
                <div className="space-y-4">
                    <div>
                        <label className="block text-sm font-medium text-secondary mb-1">{t('businessInsights.feedback.uploadLabel')}</label>
                        <div className="mt-1 flex justify-center px-6 pt-5 pb-6 border-2 border-border-secondary border-dashed rounded-md">
                            <div className="space-y-1 text-center">
                                <PaperclipIcon className="mx-auto h-12 w-12 text-secondary" />
                                <div className="flex text-sm text-secondary">
                                    <label htmlFor="file-upload" className="relative cursor-pointer bg-surface rounded-md font-medium text-accent hover:text-accent-hover focus-within:outline-none focus-within:ring-2 focus-within:ring-offset-2 focus-within:ring-accent">
                                        <span>Upload a file</span>
                                        <input id="file-upload" name="file-upload" type="file" className="sr-only" onChange={handleFileChange} accept=".csv,.txt" />
                                    </label>
                                </div>
                                {file ? <p className="text-xs text-primary">{file.name}</p> : <p className="text-xs text-tertiary">CSV, TXT up to 10MB</p>}
                            </div>
                        </div>
                    </div>
                    <div>
                        <label htmlFor="instructions" className="block text-sm font-medium text-secondary mb-1">{t('businessInsights.feedback.instructionsLabel')}</label>
                        <textarea id="instructions" value={instructions} onChange={e => setInstructions(e.target.value)} placeholder={t('businessInsights.feedback.instructionsPlaceholder')} rows={3} className="input-field" />
                    </div>
                    <button onClick={handleSubmit} disabled={isLoading || !file} className="w-full bg-accent hover:bg-accent-hover text-white font-semibold py-2.5 px-4 rounded-lg transition-colors flex items-center justify-center disabled:bg-slate-400 disabled:cursor-not-allowed">
                        {isLoading ? (
                            <>
                                <div className="w-5 h-5 border-2 border-t-transparent border-white rounded-full animate-spin mr-2"></div>
                                {t('businessInsights.feedback.analyzing')}
                            </>
                        ) : t('businessInsights.feedback.button')}
                    </button>
                </div>
            </div>
            <div className="bg-app rounded-lg p-4 min-h-[300px]">
                {isLoading && <div className="flex justify-center items-center h-full"><div className="w-8 h-8 border-4 border-accent border-t-transparent rounded-full animate-spin"></div></div>}
                {error && <div className="text-red-600 p-4 bg-red-50 rounded-md">{error}</div>}
                {resultTurn && <ResultDisplay turn={resultTurn} isLoading={false} openInBrowser={openInBrowser} />}
            </div>
        </div>
    );
};

const BrandAuditTool: React.FC<{ openInBrowser: (url: string) => void }> = ({ openInBrowser }) => {
    const { t } = useTranslation();
    const [file, setFile] = useState<AttachedFile | null>(null);
    const [checklist, setChecklist] = useState('');
    const [isLoading, setIsLoading] = useState(false);
    const [result, setResult] = useState<{ text: string; sources: Source[] } | null>(null);
    const [error, setError] = useState<string | null>(null);

    const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
        const selectedFile = e.target.files?.[0];
        if (selectedFile) {
            const { base64, previewUrl } = await fileToBase64(selectedFile);
            setFile({ name: selectedFile.name, type: selectedFile.type, base64, previewUrl });
        }
    };

    const handleSubmit = useCallback(async () => {
        if (!file || !checklist || isLoading) return;
        setIsLoading(true);
        setResult(null);
        setError(null);
        try {
            const analysisResult = await analyzeBrandCompliance(file, checklist);
            setResult(analysisResult);
        } catch (err) {
            setError(err instanceof Error ? err.message : 'An unexpected error occurred.');
        } finally {
            setIsLoading(false);
        }
    }, [file, checklist, isLoading]);

    // FIX: Changed 'file: null' to 'files: [...]' to match Conversation type.
     const resultTurn: Conversation | null = result ? {
        userQuery: `Audit image ${file?.name} against provided checklist.`,
        aiResponse: result.text,
        sources: result.sources,
        files: file ? [file] : []
    } : null;

    return (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div>
                <h3 className="text-lg font-semibold text-primary mb-4">{t('businessInsights.audit.title')}</h3>
                <div className="space-y-4">
                    <div>
                         <label className="block text-sm font-medium text-secondary mb-1">{t('businessInsights.audit.uploadLabel')}</label>
                         {file?.previewUrl ? (
                            <div className="relative group">
                                <img src={file.previewUrl} alt="Preview" className="w-full h-auto rounded-lg border border-border-primary" />
                                <button onClick={() => setFile(null)} className="absolute top-2 right-2 p-1.5 bg-black/50 text-white rounded-full opacity-0 group-hover:opacity-100 transition-opacity"><XIcon className="w-4 h-4" /></button>
                            </div>
                         ) : (
                             <div className="mt-1 flex justify-center px-6 pt-5 pb-6 border-2 border-border-secondary border-dashed rounded-md">
                                <div className="space-y-1 text-center">
                                    <PaperclipIcon className="mx-auto h-12 w-12 text-secondary" />
                                    <div className="flex text-sm text-secondary">
                                        <label htmlFor="image-upload" className="relative cursor-pointer bg-surface rounded-md font-medium text-accent hover:text-accent-hover focus-within:outline-none focus-within:ring-2 focus-within:ring-offset-2 focus-within:ring-accent">
                                            <span>Upload an image</span>
                                            <input id="image-upload" name="image-upload" type="file" className="sr-only" onChange={handleFileChange} accept="image/*" />
                                        </label>
                                    </div>
                                    <p className="text-xs text-tertiary">PNG, JPG, GIF up to 10MB</p>
                                </div>
                            </div>
                         )}
                    </div>
                    <div>
                        <label htmlFor="checklist" className="block text-sm font-medium text-secondary mb-1">{t('businessInsights.audit.checklistLabel')}</label>
                        <textarea id="checklist" value={checklist} onChange={e => setChecklist(e.target.value)} placeholder={t('businessInsights.audit.checklistPlaceholder')} rows={5} className="input-field" />
                    </div>
                    <button onClick={handleSubmit} disabled={isLoading || !file || !checklist} className="w-full bg-accent hover:bg-accent-hover text-white font-semibold py-2.5 px-4 rounded-lg transition-colors flex items-center justify-center disabled:bg-slate-400 disabled:cursor-not-allowed">
                        {isLoading ? (
                            <>
                                <div className="w-5 h-5 border-2 border-t-transparent border-white rounded-full animate-spin mr-2"></div>
                                {t('businessInsights.audit.auditing')}
                            </>
                        ) : t('businessInsights.audit.button')}
                    </button>
                </div>
            </div>
            <div className="bg-app rounded-lg p-4 min-h-[300px]">
                 {isLoading && <div className="flex justify-center items-center h-full"><div className="w-8 h-8 border-4 border-accent border-t-transparent rounded-full animate-spin"></div></div>}
                {error && <div className="text-red-600 p-4 bg-red-50 rounded-md">{error}</div>}
                {resultTurn && <ResultDisplay turn={resultTurn} isLoading={false} openInBrowser={openInBrowser} />}
            </div>
        </div>
    );
};

const CompetitiveAnalysisTool: React.FC<{ openInBrowser: (url: string) => void }> = ({ openInBrowser }) => {
    const { t } = useTranslation();
    const [myUrl, setMyUrl] = useState('');
    const [competitorUrls, setCompetitorUrls] = useState('');
    const [isLoading, setIsLoading] = useState(false);
    const [result, setResult] = useState<{ text: string; sources: Source[] } | null>(null);
    const [error, setError] = useState<string | null>(null);

    const handleSubmit = useCallback(async () => {
        if (!myUrl || !competitorUrls || isLoading) return;
        setIsLoading(true);
        setResult(null);
        setError(null);
        try {
            const urls = competitorUrls.split('\n').filter(url => url.trim() !== '');
            const analysisResult = await analyzeCompetitors(myUrl, urls);
            setResult(analysisResult);
        } catch (err) {
            setError(err instanceof Error ? err.message : 'An unexpected error occurred.');
        } finally {
            setIsLoading(false);
        }
    }, [myUrl, competitorUrls, isLoading]);

    // FIX: Changed 'file: null' to 'files: []' to match Conversation type.
    const resultTurn: Conversation | null = result ? {
        userQuery: `Analyze my site ${myUrl} against competitors.`,
        aiResponse: result.text,
        sources: result.sources,
        files: []
    } : null;

    return (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div>
                <h3 className="text-lg font-semibold text-primary mb-4">{t('businessInsights.competition.title')}</h3>
                <div className="space-y-4">
                    <div>
                        <label htmlFor="myUrl" className="block text-sm font-medium text-secondary mb-1">{t('businessInsights.competition.yourUrlLabel')}</label>
                        <input type="url" id="myUrl" value={myUrl} onChange={e => setMyUrl(e.target.value)} placeholder={t('businessInsights.competition.yourUrlPlaceholder')} className="input-field" required />
                    </div>
                    <div>
                        <label htmlFor="competitorUrls" className="block text-sm font-medium text-secondary mb-1">{t('businessInsights.competition.competitorUrlLabel')}</label>
                        <textarea id="competitorUrls" value={competitorUrls} onChange={e => setCompetitorUrls(e.target.value)} placeholder={t('businessInsights.competition.competitorUrlPlaceholder')} rows={4} className="input-field" required />
                    </div>
                    <button onClick={handleSubmit} disabled={isLoading || !myUrl || !competitorUrls} className="w-full bg-accent hover:bg-accent-hover text-white font-semibold py-2.5 px-4 rounded-lg transition-colors flex items-center justify-center disabled:bg-slate-400 disabled:cursor-not-allowed">
                        {isLoading ? (
                            <>
                                <div className="w-5 h-5 border-2 border-t-transparent border-white rounded-full animate-spin mr-2"></div>
                                {t('businessInsights.competition.analyzing')}
                            </>
                        ) : t('businessInsights.competition.button')}
                    </button>
                </div>
            </div>
            <div className="bg-app rounded-lg p-4 min-h-[300px]">
                {isLoading && <div className="flex justify-center items-center h-full"><div className="w-8 h-8 border-4 border-accent border-t-transparent rounded-full animate-spin"></div></div>}
                {error && <div className="text-red-600 p-4 bg-red-50 rounded-md">{error}</div>}
                {resultTurn && <ResultDisplay turn={resultTurn} isLoading={false} openInBrowser={openInBrowser} />}
            </div>
        </div>
    );
};

export const BusinessInsightsHub: React.FC<BusinessInsightsHubProps> = ({ openInBrowser }) => {
    const [activeTab, setActiveTab] = useState<ActiveTab>('feedback');
    const { t } = useTranslation();

    const tabs = [
        { id: 'feedback', label: t('businessInsights.feedback.title') },
        { id: 'audit', label: t('businessInsights.audit.title') },
        { id: 'competition', label: t('businessInsights.competition.title') },
    ];

    return (
        <div className="flex-grow flex flex-col">
            <style>{`
                .input-field {
                    width: 100%;
                    background-color: var(--bg-app);
                    border: 1px solid var(--border-secondary);
                    color: var(--text-primary);
                    border-radius: 0.5rem;
                    padding: 0.75rem 1rem;
                    font-size: 0.875rem;
                    transition: border-color 0.2s, box-shadow 0.2s;
                }
                .input-field:focus {
                    outline: none;
                    border-color: var(--accent);
                    box-shadow: 0 0 0 2px var(--accent-light);
                }
            `}</style>
            <header className="flex-shrink-0 bg-surface border-b border-border-primary p-4 md:p-6">
                <div className="max-w-7xl mx-auto">
                    <div className="flex items-center space-x-3">
                        <AnalyticsIcon className="w-8 h-8 text-accent" />
                        <div>
                            <h1 className="text-2xl font-bold text-primary tracking-tight">{t('businessInsights.title')}</h1>
                            <p className="text-secondary">{t('businessInsights.subtitle')}</p>
                        </div>
                    </div>
                </div>
            </header>
            <main className="flex-grow overflow-y-auto p-4 md:p-8">
                <div className="max-w-7xl mx-auto">
                    <div className="border-b border-border-primary mb-6">
                        <nav className="-mb-px flex space-x-6" aria-label="Tabs">
                            {tabs.map(tab => (
                                <button
                                    key={tab.id}
                                    onClick={() => setActiveTab(tab.id as ActiveTab)}
                                    className={`whitespace-nowrap py-3 px-1 border-b-2 font-medium text-sm ${
                                        activeTab === tab.id
                                            ? 'border-accent text-accent'
                                            : 'border-transparent text-secondary hover:text-primary'
                                    }`}
                                    aria-current={activeTab === tab.id ? 'page' : undefined}
                                >
                                    {tab.label}
                                </button>
                            ))}
                        </nav>
                    </div>
                    <div className="bg-surface rounded-2xl border border-border-primary shadow-sm p-6">
                        {activeTab === 'feedback' && <CustomerFeedbackTool openInBrowser={openInBrowser} />}
                        {activeTab === 'audit' && <BrandAuditTool openInBrowser={openInBrowser} />}
                        {activeTab === 'competition' && <CompetitiveAnalysisTool openInBrowser={openInBrowser} />}
                    </div>
                </div>
            </main>
        </div>
    );
};
