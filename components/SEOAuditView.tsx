

import React, { useState, useCallback } from 'react';
import { AnalyticsIcon } from './icons';
import { analyzeSeo } from '../services/geminiService';
import type { Source, Conversation } from '../types';
import { ResultDisplay } from './ResultDisplay';

interface SEOAuditViewProps {
    openInBrowser: (url: string) => void;
}

export const SEOAuditView: React.FC<SEOAuditViewProps> = ({ openInBrowser }) => {
    const [url, setUrl] = useState('');
    const [keyword, setKeyword] = useState('');
    const [isLoading, setIsLoading] = useState(false);
    const [result, setResult] = useState<{ text: string; sources: Source[] } | null>(null);
    const [error, setError] = useState<string | null>(null);

    const handleSubmit = useCallback(async (e: React.FormEvent) => {
        e.preventDefault();
        if (!url || !keyword || isLoading) return;

        setIsLoading(true);
        setResult(null);
        setError(null);

        try {
            const analysisResult = await analyzeSeo(url, keyword);
            setResult(analysisResult);
        } catch (err) {
            setError(err instanceof Error ? err.message : 'An unexpected error occurred.');
        } finally {
            setIsLoading(false);
        }
    }, [url, keyword, isLoading]);
    
    // FIX: Changed 'file: null' to 'files: []' to match Conversation type.
    const resultTurn: Conversation | null = result ? {
        userQuery: `Analyze ${url} for keyword "${keyword}"`,
        aiResponse: result.text,
        sources: result.sources,
        files: []
    } : null;

    return (
        <div className="flex-grow flex flex-col">
            <header className="flex-shrink-0 bg-surface border-b border-border-primary p-4 md:p-6">
                <div className="max-w-7xl mx-auto">
                    <div className="flex items-center space-x-3">
                        <AnalyticsIcon className="w-8 h-8 text-accent"/>
                        <div>
                            <h1 className="text-2xl font-bold text-primary tracking-tight">SEO Page Audit</h1>
                            <p className="text-secondary">Analyze any webpage's on-page SEO using Google Search-grounded analysis.</p>
                        </div>
                    </div>
                </div>
            </header>
            <main className="flex-grow overflow-y-auto p-4 md:p-8">
                <div className="max-w-4xl mx-auto">
                    <div className="bg-surface rounded-2xl border border-border-primary shadow-sm p-6">
                        <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-5 gap-4 items-end">
                            <div className="md:col-span-2">
                                <label htmlFor="url" className="block text-sm font-medium text-secondary mb-1">URL</label>
                                <input type="url" id="url" value={url} onChange={e => setUrl(e.target.value)} placeholder="https://example.com" required className="input-field"/>
                            </div>
                            <div className="md:col-span-2">
                                <label htmlFor="keyword" className="block text-sm font-medium text-secondary mb-1">Keyword</label>
                                <input type="text" id="keyword" value={keyword} onChange={e => setKeyword(e.target.value)} placeholder="e.g., AI productivity" required className="input-field"/>
                            </div>
                            <button type="submit" disabled={isLoading || !url || !keyword} className="w-full bg-accent hover:bg-accent-hover text-white font-semibold py-2.5 px-4 rounded-lg transition-colors flex items-center justify-center disabled:bg-slate-400 disabled:cursor-not-allowed">
                                {isLoading ? (
                                    <>
                                        <div className="w-5 h-5 border-2 border-t-transparent border-white rounded-full animate-spin mr-2"></div>
                                        Analyzing...
                                    </>
                                ) : 'Analyze Page'}
                            </button>
                        </form>
                    </div>

                    {isLoading && (
                        <div className="mt-6 text-center">
                            <div className="inline-flex items-center space-x-1.5">
                                <div className="w-2 h-2 bg-accent rounded-full animate-pulse" style={{ animationDelay: '0s' }}></div>
                                <div className="w-2 h-2 bg-accent rounded-full animate-pulse" style={{ animationDelay: '0.2s' }}></div>
                                <div className="w-2 h-2 bg-accent rounded-full animate-pulse" style={{ animationDelay: '0.4s' }}></div>
                            </div>
                            <p className="text-secondary text-sm mt-2">Performing live analysis... this may take a moment.</p>
                        </div>
                    )}

                    {error && (
                        <div className="mt-6 bg-red-50 text-red-700 border border-red-200 rounded-lg p-4 text-sm" role="alert">
                            <p className="font-bold">Analysis Failed</p>
                            <p>{error}</p>
                        </div>
                    )}
                    
                    {resultTurn && !isLoading && (
                        <div className="mt-8 bg-surface border border-border-primary rounded-xl shadow-sm">
                            <div className="p-6">
                                <h2 className="text-xl font-bold text-primary mb-4">SEO Analysis Report</h2>
                                <ResultDisplay turn={resultTurn} isLoading={false} openInBrowser={openInBrowser} />
                            </div>
                        </div>
                    )}
                </div>
                 <style>{`
                    .input-field {
                        width: 100%;
                        background-color: var(--bg-app);
                        border: 1px solid var(--border-secondary);
                        color: var(--text-primary);
                        border-radius: 0.5rem;
                        padding: 0.625rem 0.75rem;
                        font-size: 0.875rem;
                        transition: border-color 0.2s, box-shadow 0.2s;
                    }
                    .input-field:focus {
                        outline: none;
                        border-color: var(--accent);
                        box-shadow: 0 0 0 2px var(--accent-light);
                    }
                `}</style>
            </main>
        </div>
    );
};
