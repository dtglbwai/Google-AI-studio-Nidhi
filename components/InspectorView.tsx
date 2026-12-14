import React, { useState, useCallback } from 'react';
import { InspectIcon, GlobeIcon, ShieldIcon, ActivityIcon } from './icons';
import { runInspectorAnalysis, lookupDnsRecords, inspectHttpTarget } from '../services/geminiService';
import type { Source, Conversation } from '../types';
import { ResultDisplay } from './ResultDisplay';
import { useTranslation } from '../hooks/useTranslation';

interface InspectorViewProps {
  openInBrowser: (url: string) => void;
}

interface LiveTelemetry {
  dns?: {
    domain: string;
    records: Record<string, unknown>;
  };
  http?: {
    finalUrl: string;
    status: number;
    latencyMs: number;
    securityHeaders: Record<string, boolean>;
    seo: {
      title?: string;
      h1Count?: number;
    };
  };
}

const ANALYSIS_TYPES = [
  { value: 'comprehensive', label: 'Comprehensive Live Audit' },
  { value: 'dns', label: 'DNS & Mail Records' },
  { value: 'tech', label: 'HTTP & Security Headers' },
  { value: 'whois', label: 'Domain Intelligence' },
  { value: 'subdomain', label: 'Attack Surface Review' },
  { value: 'ports', label: 'Service Exposure Guide' },
];

export const InspectorView: React.FC<InspectorViewProps> = ({ openInBrowser }) => {
  const { t } = useTranslation();
  const [target, setTarget] = useState('');
  const [analysisType, setAnalysisType] = useState('comprehensive');
  const [isLoading, setIsLoading] = useState(false);
  const [result, setResult] = useState<{ text: string; sources: Source[] } | null>(null);
  const [telemetry, setTelemetry] = useState<LiveTelemetry | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = useCallback(async (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = target.trim();
    if (!trimmed || isLoading) return;

    setIsLoading(true);
    setResult(null);
    setTelemetry(null);
    setError(null);

    const normalizedUrl = /^https?:\/\//i.test(trimmed) ? trimmed : `https://${trimmed}`;
    let domain = trimmed;
    try {
      domain = new URL(normalizedUrl).hostname;
    } catch {
      domain = trimmed.split('/')[0];
    }

    try {
      const [dnsRes, httpRes] = await Promise.allSettled([
        lookupDnsRecords(domain),
        inspectHttpTarget(normalizedUrl),
      ]);

      const nextTelemetry: LiveTelemetry = {};
      if (dnsRes.status === 'fulfilled') nextTelemetry.dns = dnsRes.value;
      if (httpRes.status === 'fulfilled') nextTelemetry.http = httpRes.value;
      setTelemetry(nextTelemetry);

      const telemetryContext = JSON.stringify(nextTelemetry).slice(0, 3500);
      const analysisResult = await runInspectorAnalysis(
        `${trimmed} (Live telemetry observed: ${telemetryContext})`,
        analysisType
      );
      setResult(analysisResult);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An unexpected error occurred.');
    } finally {
      setIsLoading(false);
    }
  }, [target, analysisType, isLoading]);

  const resultTurn: Conversation | null = result ? {
    userQuery: `Run '${analysisType}' inspection on ${target}`,
    aiResponse: result.text,
    sources: result.sources,
    files: []
  } : null;

  return (
    <div className="flex-grow flex flex-col">
      <header className="flex-shrink-0 bg-surface border-b border-border-primary p-4 md:p-6">
        <div className="max-w-7xl mx-auto">
          <div className="flex items-center space-x-3">
            <InspectIcon className="w-8 h-8 text-accent" />
            <div>
              <h1 className="text-2xl font-bold text-primary tracking-tight">{t('inspectorView.title')}</h1>
              <p className="text-secondary">Live DNS record resolution, HTTP security header probing, and AI intelligence synthesis.</p>
            </div>
          </div>
        </div>
      </header>
      <main className="flex-grow overflow-y-auto p-4 md:p-8">
        <div className="max-w-5xl mx-auto space-y-6">
          <div className="bg-surface rounded-2xl border border-border-primary shadow-sm p-6">
            <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-6 gap-4 items-end">
              <div className="md:col-span-3">
                <label htmlFor="target" className="block text-sm font-medium text-secondary mb-1">{t('inspectorView.targetLabel')}</label>
                <input
                  type="text"
                  id="target"
                  value={target}
                  onChange={(e) => setTarget(e.target.value)}
                  placeholder="example.com or https://example.com"
                  required
                  className="input-field"
                />
              </div>
              <div className="md:col-span-2">
                <label htmlFor="analysisType" className="block text-sm font-medium text-secondary mb-1">{t('inspectorView.analysisTypeLabel')}</label>
                <select id="analysisType" value={analysisType} onChange={(e) => setAnalysisType(e.target.value)} className="input-field">
                  {ANALYSIS_TYPES.map((type) => <option key={type.value} value={type.value}>{type.label}</option>)}
                </select>
              </div>
              <button type="submit" disabled={isLoading || !target} className="w-full bg-accent hover:bg-accent-hover text-white font-semibold py-2.5 px-4 rounded-lg transition-colors flex items-center justify-center disabled:bg-slate-400 disabled:cursor-not-allowed">
                {isLoading ? 'Inspecting...' : t('inspectorView.analyzeButton')}
              </button>
            </form>
          </div>

          {error && (
            <div className="bg-red-50 text-red-700 border border-red-200 rounded-lg p-4 text-sm" role="alert">
              <p className="font-bold">{t('inspectorView.analysisFailed')}</p>
              <p>{error}</p>
            </div>
          )}

          {telemetry && (telemetry.dns || telemetry.http) && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {telemetry.dns && (
                <div className="bg-surface border border-border-primary rounded-2xl p-6 shadow-sm space-y-3">
                  <div className="flex items-center gap-2 text-primary font-bold">
                    <GlobeIcon className="w-5 h-5 text-accent" />
                    Live DNS Records ({telemetry.dns.domain})
                  </div>
                  <div className="bg-app rounded-xl p-3 border border-border-primary text-xs font-mono max-h-56 overflow-auto space-y-1.5">
                    {Object.entries(telemetry.dns.records || {}).map(([rtype, val]) => (
                      <div key={rtype}>
                        <span className="font-bold text-accent">{rtype}:</span>{' '}
                        <span className="text-primary">{JSON.stringify(val)}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {telemetry.http && (
                <div className="bg-surface border border-border-primary rounded-2xl p-6 shadow-sm space-y-3">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2 text-primary font-bold">
                      <ShieldIcon className="w-5 h-5 text-accent" />
                      Live HTTP & Security Posture
                    </div>
                    <span className="text-xs font-bold px-2.5 py-1 rounded-full bg-emerald-100 text-emerald-700">
                      HTTP {telemetry.http.status} • {telemetry.http.latencyMs}ms
                    </span>
                  </div>
                  <p className="text-xs text-secondary truncate">Resolved URL: {telemetry.http.finalUrl}</p>
                  <div className="flex flex-wrap gap-2 pt-1">
                    {Object.entries(telemetry.http.securityHeaders || {}).map(([hdr, present]) => (
                      <span
                        key={hdr}
                        className={`text-[11px] font-bold px-2.5 py-1 rounded-lg border ${
                          present
                            ? 'bg-emerald-50 border-emerald-200 text-emerald-700'
                            : 'bg-rose-50 border-rose-200 text-rose-700'
                        }`}
                      >
                        {hdr}: {present ? 'PASS' : 'MISSING'}
                      </span>
                    ))}
                  </div>
                </div>
              )}
            </div>
          )}

          {isLoading && !telemetry && (
            <div className="text-center py-8">
              <ActivityIcon className="w-8 h-8 text-accent animate-spin mx-auto" />
              <p className="text-secondary text-sm mt-2">Running live DNS/HTTP probe and AI security synthesis...</p>
            </div>
          )}

          {resultTurn && !isLoading && (
            <div className="bg-surface border border-border-primary rounded-2xl shadow-sm p-6">
              <h2 className="text-xl font-bold text-primary mb-4">{t('inspectorView.reportTitle')}</h2>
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
