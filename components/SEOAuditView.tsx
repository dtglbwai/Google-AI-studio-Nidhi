import React, { useState, useCallback } from 'react';
import { AnalyticsIcon, CheckCircleIcon, AlertCircleIcon } from './icons';
import { generateContent, inspectHttpTarget } from '../services/geminiService';
import { GEMINI_MODEL_FLASH } from '../constants';
import type { Source, Conversation } from '../types';
import { ResultDisplay } from './ResultDisplay';

interface SEOAuditViewProps {
  openInBrowser: (url: string) => void;
}

interface ScrapedSeo {
  finalUrl: string;
  status: number;
  latencyMs: number;
  seo: {
    title?: string;
    description?: string;
    h1Count?: number;
    canonical?: string;
    viewport?: string;
  };
  securityHeaders: Record<string, boolean>;
}

export const SEOAuditView: React.FC<SEOAuditViewProps> = ({ openInBrowser }) => {
  const [url, setUrl] = useState('');
  const [keyword, setKeyword] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [scraped, setScraped] = useState<ScrapedSeo | null>(null);
  const [result, setResult] = useState<{ text: string; sources: Source[] } | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = useCallback(async (e: React.FormEvent) => {
    e.preventDefault();
    if (!url || !keyword || isLoading) return;

    setIsLoading(true);
    setResult(null);
    setScraped(null);
    setError(null);

    try {
      const liveData: ScrapedSeo = await inspectHttpTarget(url);
      setScraped(liveData);

      const prompt = `Perform an actionable On-Page SEO Audit for "${liveData.finalUrl}" targeting the keyword "${keyword}".
Here are the LIVE extracted HTML & HTTP metrics:
- HTTP Status: ${liveData.status} (${liveData.latencyMs}ms TTFB)
- <title>: "${liveData.seo.title || 'MISSING'}"
- <meta name="description">: "${liveData.seo.description || 'MISSING'}"
- <h1> Count: ${liveData.seo.h1Count ?? 0}
- Canonical Link: "${liveData.seo.canonical || 'MISSING'}"
- Viewport Meta: "${liveData.seo.viewport || 'MISSING'}"

Provide:
1. Assessment of keyword placement in Title & Description.
2. Specific rewritten <title> (under 60 chars) and <meta name="description"> (under 155 chars) optimized for "${keyword}".
3. Technical & structural action items based strictly on the observed tags.`;

      const analysisResult = await generateContent(prompt, [], {
        model: GEMINI_MODEL_FLASH,
        temperature: 0.25,
        maxOutputTokens: 2048,
      });
      setResult(analysisResult);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An unexpected error occurred.');
    } finally {
      setIsLoading(false);
    }
  }, [url, keyword, isLoading]);

  const computeScore = (data: ScrapedSeo): number => {
    let score = 20;
    if (data.status >= 200 && data.status < 300) score += 15;
    if (data.finalUrl.startsWith('https://')) score += 15;
    if (data.seo.title) score += 15;
    if (data.seo.description) score += 15;
    if ((data.seo.h1Count || 0) > 0) score += 10;
    if (data.seo.canonical) score += 5;
    if (data.seo.viewport) score += 5;
    return Math.min(100, score);
  };

  const resultTurn: Conversation | null = result ? {
    userQuery: `Live SEO audit of ${url} for "${keyword}"`,
    aiResponse: result.text,
    sources: result.sources,
    files: []
  } : null;

  return (
    <div className="flex-grow flex flex-col">
      <header className="flex-shrink-0 bg-surface border-b border-border-primary p-4 md:p-6">
        <div className="max-w-7xl mx-auto">
          <div className="flex items-center space-x-3">
            <AnalyticsIcon className="w-8 h-8 text-accent" />
            <div>
              <h1 className="text-2xl font-bold text-primary tracking-tight">SEO Page Audit</h1>
              <p className="text-secondary">Fetches live page HTML metadata, response speed, and AI keyword optimization recommendations.</p>
            </div>
          </div>
        </div>
      </header>
      <main className="flex-grow overflow-y-auto p-4 md:p-8">
        <div className="max-w-5xl mx-auto space-y-6">
          <div className="bg-surface rounded-2xl border border-border-primary shadow-sm p-6">
            <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-5 gap-4 items-end">
              <div className="md:col-span-2">
                <label htmlFor="url" className="block text-sm font-medium text-secondary mb-1">URL</label>
                <input type="url" id="url" value={url} onChange={(e) => setUrl(e.target.value)} placeholder="https://example.com" required className="input-field" />
              </div>
              <div className="md:col-span-2">
                <label htmlFor="keyword" className="block text-sm font-medium text-secondary mb-1">Target Keyword</label>
                <input type="text" id="keyword" value={keyword} onChange={(e) => setKeyword(e.target.value)} placeholder="e.g., AI productivity" required className="input-field" />
              </div>
              <button type="submit" disabled={isLoading || !url || !keyword} className="w-full bg-accent hover:bg-accent-hover text-white font-semibold py-2.5 px-4 rounded-lg transition-colors flex items-center justify-center disabled:bg-slate-400">
                {isLoading ? 'Auditing...' : 'Audit Live Page'}
              </button>
            </form>
          </div>

          {error && (
            <div className="bg-red-50 text-red-700 border border-red-200 rounded-lg p-4 text-sm" role="alert">
              <p className="font-bold">Audit Failed</p>
              <p>{error}</p>
            </div>
          )}

          {scraped && (
            <div className="bg-surface border border-border-primary rounded-2xl p-6 shadow-sm space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-4">
                <div>
                  <h2 className="text-lg font-bold text-primary">Live Extracted Signals</h2>
                  <p className="text-xs text-secondary">{scraped.finalUrl} • HTTP {scraped.status} • {scraped.latencyMs}ms</p>
                </div>
                <div className="px-4 py-2 rounded-xl bg-accent/10 border border-accent/20 text-accent font-black text-lg">
                  Technical Score: {computeScore(scraped)}/100
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
                <div className="p-3 bg-app rounded-xl border border-border-primary">
                  <span className="font-bold text-secondary uppercase">Title Tag:</span>
                  <p className="text-primary font-semibold mt-1">{scraped.seo.title || 'Missing <title>'}</p>
                </div>
                <div className="p-3 bg-app rounded-xl border border-border-primary">
                  <span className="font-bold text-secondary uppercase">Meta Description:</span>
                  <p className="text-primary font-semibold mt-1">{scraped.seo.description || 'Missing meta description'}</p>
                </div>
              </div>

              <div className="flex flex-wrap gap-3 text-xs">
                {[
                  { label: 'HTTPS Enabled', ok: scraped.finalUrl.startsWith('https://') },
                  { label: `H1 Tags (${scraped.seo.h1Count ?? 0})`, ok: (scraped.seo.h1Count ?? 0) > 0 },
                  { label: 'Canonical Tag', ok: Boolean(scraped.seo.canonical) },
                  { label: 'Mobile Viewport', ok: Boolean(scraped.seo.viewport) },
                ].map((chk) => (
                  <span key={chk.label} className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg font-semibold ${chk.ok ? 'bg-emerald-50 text-emerald-700' : 'bg-amber-50 text-amber-700'}`}>
                    {chk.ok ? <CheckCircleIcon className="w-3.5 h-3.5" /> : <AlertCircleIcon className="w-3.5 h-3.5" />}
                    {chk.label}
                  </span>
                ))}
              </div>
            </div>
          )}

          {resultTurn && !isLoading && (
            <div className="bg-surface border border-border-primary rounded-2xl shadow-sm p-6">
              <h2 className="text-xl font-bold text-primary mb-4">AI Optimization Recommendations</h2>
              <ResultDisplay turn={resultTurn} isLoading={false} openInBrowser={openInBrowser} />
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
          }
        `}</style>
      </main>
    </div>
  );
};
