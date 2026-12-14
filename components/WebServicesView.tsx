import React, { useState } from 'react';
import { ServerIcon, GlobeIcon, WrenchScrewdriverIcon, SparklesIcon, CheckCircleIcon, RefreshCwIcon } from './icons';
import { lookupDnsRecords, inspectHttpTarget, generateContent } from '../services/geminiService';
import { GEMINI_MODEL_FLASH } from '../constants';

interface HostingPlan {
  id: string;
  title: string;
  monthlyUsd: number;
  icon: React.ElementType;
  features: string[];
}

const PLANS: HostingPlan[] = [
  {
    id: 'shared',
    title: 'Web Hosting',
    monthlyUsd: 2.99,
    icon: GlobeIcon,
    features: ['10 GB NVMe Storage', 'Unlimited Bandwidth', 'Free SSL Certificate', 'Control Panel'],
  },
  {
    id: 'wp',
    title: 'Managed WordPress',
    monthlyUsd: 4.99,
    icon: WrenchScrewdriverIcon,
    features: ['Edge Caching', '25 GB NVMe Storage', 'Staging Environment', 'Daily Automated Backups'],
  },
  {
    id: 'vps',
    title: 'Cloud VPS Compute',
    monthlyUsd: 19.99,
    icon: ServerIcon,
    features: ['2 Dedicated vCPUs', '4 GB ECC RAM', '100 GB NVMe Storage', 'Full Root SSH Access'],
  },
];

export const WebServicesView: React.FC = () => {
  const [domainInput, setDomainInput] = useState('');
  const [domainLoading, setDomainLoading] = useState(false);
  const [domainResult, setDomainResult] = useState<{
    domain: string;
    hasDns: boolean;
    records: Record<string, unknown>;
    httpStatus?: number;
    latencyMs?: number;
  } | null>(null);
  const [domainError, setDomainError] = useState<string | null>(null);

  const [selectedPlan, setSelectedPlan] = useState<HostingPlan>(PLANS[0]);
  const [billingMonths, setBillingMonths] = useState<1 | 12 | 36>(12);
  const [dedicatedIp, setDedicatedIp] = useState(false);
  const [quoteSaved, setQuoteSaved] = useState<string | null>(null);

  const [siteUrl, setSiteUrl] = useState('');
  const [siteAuditLoading, setSiteAuditLoading] = useState(false);
  const [siteAuditText, setSiteAuditText] = useState<string | null>(null);

  const checkDomain = async () => {
    const clean = domainInput.trim().replace(/^https?:\/\//i, '').split('/')[0];
    if (!clean) return;
    setDomainLoading(true);
    setDomainError(null);
    setDomainResult(null);

    try {
      const [dnsRes, httpRes] = await Promise.allSettled([
        lookupDnsRecords(clean),
        inspectHttpTarget(`https://${clean}`),
      ]);

      if (dnsRes.status === 'rejected') {
        throw new Error(dnsRes.reason?.message || 'DNS lookup failed');
      }
      const records = dnsRes.value.records || {};
      const hasDns = Boolean(
        (Array.isArray(records.A) && records.A.length) ||
        (Array.isArray(records.AAAA) && records.AAAA.length) ||
        (Array.isArray(records.NS) && records.NS.length) ||
        (Array.isArray(records.MX) && records.MX.length)
      );

      setDomainResult({
        domain: dnsRes.value.domain,
        hasDns,
        records,
        httpStatus: httpRes.status === 'fulfilled' ? httpRes.value.status : undefined,
        latencyMs: httpRes.status === 'fulfilled' ? httpRes.value.latencyMs : undefined,
      });
    } catch (err) {
      setDomainError(err instanceof Error ? err.message : 'Domain check failed');
    } finally {
      setDomainLoading(false);
    }
  };

  const runHealthOrSeoTool = async (mode: 'seo' | 'health') => {
    const target = siteUrl.trim() || (domainResult ? `https://${domainResult.domain}` : '');
    if (!target) {
      setSiteAuditText('Enter a website URL or domain above first.');
      return;
    }
    setSiteAuditLoading(true);
    setSiteAuditText(null);
    try {
      const httpData = await inspectHttpTarget(target);
      const aiRes = await generateContent(
        `Run a concise ${mode === 'seo' ? 'SEO & Meta' : 'Performance & Security Header'} health summary for ${httpData.finalUrl} using these live metrics: ${JSON.stringify(httpData)}.`,
        [],
        { model: GEMINI_MODEL_FLASH, temperature: 0.2, maxOutputTokens: 1200 }
      );
      setSiteAuditText(aiRes.text);
    } catch (err) {
      setSiteAuditText(`Check failed: ${err instanceof Error ? err.message : 'Unknown error'}`);
    } finally {
      setSiteAuditLoading(false);
    }
  };

  const discount = billingMonths === 36 ? 0.75 : billingMonths === 12 ? 0.85 : 1;
  const monthlyRate = selectedPlan.monthlyUsd * discount + (dedicatedIp ? 3.5 : 0);
  const totalUsd = (monthlyRate * billingMonths).toFixed(2);

  const savePlanConfiguration = () => {
    const ref = `BHC-${Date.now().toString().slice(-6)}`;
    try {
      const existing = JSON.parse(localStorage.getItem('webservices_quotes_v1') || '[]');
      existing.unshift({ ref, plan: selectedPlan.title, billingMonths, dedicatedIp, totalUsd, createdAt: new Date().toISOString() });
      localStorage.setItem('webservices_quotes_v1', JSON.stringify(existing.slice(0, 10)));
    } catch {
      // ignore
    }
    setQuoteSaved(`Configuration ${ref} saved (${selectedPlan.title}, ${billingMonths} mo — $${totalUsd} USD).`);
  };

  return (
    <div className="p-6 md:p-10 max-w-7xl mx-auto w-full space-y-12">
      <header className="text-center">
        <ServerIcon className="w-16 h-16 text-accent mx-auto mb-4" />
        <h1 className="text-4xl md:text-5xl font-bold text-primary tracking-tight">Web Hosting & Domain Services</h1>
        <p className="text-secondary mt-3 text-lg max-w-3xl mx-auto">
          Configure cloud compute plans, verify live domain DNS propagation, and run real website health checks.
        </p>
      </header>

      <section>
        <h2 className="text-2xl font-semibold text-primary mb-6 tracking-tight text-center">Hosting Solutions</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {PLANS.map((plan) => {
            const Icon = plan.icon;
            const isSelected = selectedPlan.id === plan.id;
            return (
              <div
                key={plan.id}
                className={`bg-surface rounded-2xl p-6 border transition-all duration-300 ${
                  isSelected ? 'border-accent ring-2 ring-accent/20 shadow-lg' : 'border-border-primary shadow-sm'
                }`}
              >
                <Icon className="w-10 h-10 text-accent mb-4" />
                <h3 className="text-xl font-bold text-primary">{plan.title}</h3>
                <p className="text-3xl font-bold text-primary my-2">
                  ${plan.monthlyUsd}<span className="text-base font-normal text-secondary">/mo</span>
                </p>
                <ul className="space-y-2 text-sm text-secondary mt-4">
                  {plan.features.map((f) => (
                    <li key={f} className="flex items-center"><span className="text-green-500 mr-2">✔</span> {f}</li>
                  ))}
                </ul>
                <button
                  onClick={() => {
                    setSelectedPlan(plan);
                    setQuoteSaved(null);
                  }}
                  className={`w-full mt-6 font-semibold py-2.5 rounded-lg transition-colors ${
                    isSelected ? 'bg-accent text-white' : 'bg-accent-light text-accent hover:bg-accent hover:text-white'
                  }`}
                >
                  {isSelected ? 'Selected in Configurator' : 'Configure Plan'}
                </button>
              </div>
            );
          })}
        </div>

        <div className="mt-8 bg-surface border border-border-primary rounded-2xl p-6 shadow-sm">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <h3 className="text-lg font-bold text-primary">Plan Cost Configurator — {selectedPlan.title}</h3>
              <p className="text-sm text-secondary">Select commitment term and add-ons for live pricing.</p>
            </div>
            <div className="flex flex-wrap items-center gap-3">
              {([1, 12, 36] as const).map((m) => (
                <button
                  key={m}
                  onClick={() => setBillingMonths(m)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-bold border ${
                    billingMonths === m ? 'bg-accent text-white border-accent' : 'bg-app text-secondary border-border-primary'
                  }`}
                >
                  {m} {m === 1 ? 'Month' : 'Months'}
                </button>
              ))}
              <label className="flex items-center gap-2 text-xs font-semibold text-primary ml-2 cursor-pointer">
                <input type="checkbox" checked={dedicatedIp} onChange={(e) => setDedicatedIp(e.target.checked)} />
                + Dedicated IPv4 ($3.50/mo)
              </label>
            </div>
          </div>

          <div className="mt-5 pt-5 border-t border-border-primary flex flex-wrap items-center justify-between gap-4">
            <div className="text-primary">
              <span className="text-sm text-secondary mr-2">Estimated Term Total:</span>
              <span className="text-2xl font-black text-accent">${totalUsd} USD</span>
              <span className="text-xs text-secondary ml-2">(${monthlyRate.toFixed(2)}/mo effective)</span>
            </div>
            <button
              onClick={savePlanConfiguration}
              className="px-6 py-2.5 bg-accent hover:bg-accent-hover text-white rounded-xl font-bold text-sm"
            >
              Lock Quote Configuration
            </button>
          </div>
          {quoteSaved && (
            <div className="mt-3 p-3 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-700 text-xs font-semibold flex items-center gap-2">
              <CheckCircleIcon className="w-4 h-4" />
              {quoteSaved}
            </div>
          )}
        </div>
      </section>

      <section>
        <h2 className="text-2xl font-semibold text-primary mb-4 tracking-tight text-center">Live Domain DNS & Availability Probe</h2>
        <div className="max-w-2xl mx-auto bg-surface p-4 rounded-xl border border-border-primary shadow-sm flex items-center space-x-2">
          <input
            type="text"
            value={domainInput}
            onChange={(e) => setDomainInput(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && checkDomain()}
            placeholder="example.com"
            className="flex-grow bg-transparent focus:outline-none p-2 text-primary"
          />
          <button
            onClick={checkDomain}
            disabled={domainLoading || !domainInput.trim()}
            className="bg-accent hover:bg-accent-hover disabled:opacity-50 text-white font-semibold py-2 px-6 rounded-lg transition-colors flex items-center gap-2"
          >
            {domainLoading && <RefreshCwIcon className="w-4 h-4 animate-spin" />}
            Check DNS
          </button>
        </div>

        {domainError && <p className="text-center text-xs text-rose-600 font-semibold mt-3">{domainError}</p>}

        {domainResult && (
          <div className="max-w-3xl mx-auto mt-4 bg-surface border border-border-primary rounded-2xl p-6 space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="font-bold text-primary text-lg">{domainResult.domain}</span>
              <span className={`px-3 py-1 rounded-full text-xs font-bold ${domainResult.hasDns ? 'bg-amber-100 text-amber-800' : 'bg-emerald-100 text-emerald-800'}`}>
                {domainResult.hasDns ? 'Active DNS Registered' : 'No Active DNS Records Detected'}
              </span>
            </div>
            {domainResult.httpStatus !== undefined && (
              <p className="text-xs text-secondary">HTTPS Probe: HTTP {domainResult.httpStatus} ({domainResult.latencyMs}ms)</p>
            )}
            <pre className="bg-app p-3 rounded-xl border border-border-primary text-xs font-mono overflow-auto max-h-48">
              {JSON.stringify(domainResult.records, null, 2)}
            </pre>
          </div>
        )}
      </section>

      <section className="max-w-4xl mx-auto">
        <h2 className="text-2xl font-semibold text-primary mb-4 tracking-tight text-center">Live Website Health & AI Tools</h2>
        <div className="flex flex-col sm:flex-row gap-3 mb-6">
          <input
            type="url"
            value={siteUrl}
            onChange={(e) => setSiteUrl(e.target.value)}
            placeholder="https://yourdomain.com"
            className="flex-grow bg-surface border border-border-primary rounded-xl px-4 py-2.5 text-sm text-primary"
          />
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <button
            onClick={() => runHealthOrSeoTool('seo')}
            disabled={siteAuditLoading}
            className="bg-surface rounded-2xl p-6 text-left border border-border-primary hover:shadow-lg hover:border-accent transition-all w-full flex items-start space-x-4"
          >
            <div className="bg-accent-light p-3 rounded-lg">
              <SparklesIcon className="w-6 h-6 text-accent" />
            </div>
            <div>
              <h3 className="font-semibold text-primary">AI SEO Analyzer</h3>
              <p className="text-sm text-secondary mt-1">Inspect live HTML meta tags and get AI SEO recommendations.</p>
            </div>
          </button>
          <button
            onClick={() => runHealthOrSeoTool('health')}
            disabled={siteAuditLoading}
            className="bg-surface rounded-2xl p-6 text-left border border-border-primary hover:shadow-lg hover:border-accent transition-all w-full flex items-start space-x-4"
          >
            <div className="bg-accent-light p-3 rounded-lg">
              <WrenchScrewdriverIcon className="w-6 h-6 text-accent" />
            </div>
            <div>
              <h3 className="font-semibold text-primary">Website Security & Health Check</h3>
              <p className="text-sm text-secondary mt-1">Audit live TLS, latency, and HTTP security headers.</p>
            </div>
          </button>
        </div>

        {(siteAuditLoading || siteAuditText) && (
          <div className="mt-6 bg-surface border border-border-primary rounded-2xl p-6">
            {siteAuditLoading ? (
              <p className="text-sm text-secondary">Running live HTTP inspection & AI analysis...</p>
            ) : (
              <pre className="whitespace-pre-wrap text-xs text-primary font-sans leading-relaxed">{siteAuditText}</pre>
            )}
          </div>
        )}
      </section>
    </div>
  );
};
