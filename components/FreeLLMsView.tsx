import React, { useCallback, useEffect, useMemo, useState } from 'react';
import {
  ActivityIcon,
  ArrowLeftIcon,
  CodeIcon,
  CopyIcon,
  DownloadIcon,
  GlobeIcon,
  PlayIcon,
  RefreshCwIcon,
  RouteIcon,
  SearchIcon,
  SlidersIcon,
  TerminalIcon,
} from 'lucide-react';

interface FreeLLMsViewProps {
  onBack: () => void;
}

interface FreeLlmProvider {
  id: string;
  name: string;
  category: string;
  tierType: string;
  baseUrl: string;
  openAiCompatible: boolean;
  models: string[];
  limits: {
    rpm: string;
    tpm: string;
    rpd: string;
  };
  privacyPolicy: string;
  verification: string;
  cardRequired: boolean;
  latencyMs: number;
  uptimePct: number;
  status: string;
  lastProbed: string;
}

type FreeLlmTab = 'catalog' | 'router' | 'probes' | 'configs';

export const FreeLLMsView: React.FC<FreeLLMsViewProps> = ({ onBack }) => {
  const [activeTab, setActiveTab] = useState<FreeLlmTab>('catalog');
  const [loading, setLoading] = useState(false);
  const [providers, setProviders] = useState<FreeLlmProvider[]>([]);
  const [notice, setNotice] = useState<string | null>(null);

  // Tab 1: Catalog filters
  const [searchTerm, setSearchTerm] = useState('');
  const [filterMode, setFilterMode] = useState<'all' | 'permanent' | 'no-training' | 'fast'>('all');

  // Tab 2: Failover Router state
  const [routerPrompt, setRouterPrompt] = useState(
    'Design a rate-limit aware retry wrapper for OpenAI-compatible free LLM endpoints.'
  );
  const [simulate429, setSimulate429] = useState(true);
  const [routingChain, setRoutingChain] = useState<string[]>([
    'groq-cloud',
    'cerebras-ai',
    'openrouter-free',
    'google-ai-studio',
  ]);
  const [routeResult, setRouteResult] = useState<any>(null);

  // Tab 3: Health probes state
  const [probeResults, setProbeResults] = useState<any[]>([]);
  const [probedAt, setProbedAt] = useState<string | null>(null);

  // Tab 4: SDK & Coding Agent config state
  const [configTool, setConfigTool] = useState<'litellm' | 'cursor' | 'continue' | 'curl' | 'python' | 'typescript'>('litellm');
  const [configProviderId, setConfigProviderId] = useState('openrouter-free');
  const [configSnippet, setConfigSnippet] = useState('');

  const fetchProviders = useCallback(async () => {
    setLoading(true);
    try {
      const res = await fetch('/api/freellms/providers');
      const data = await res.json();
      setProviders(data.providers || []);
    } catch (err) {
      console.error('Failed to fetch free LLMs catalog:', err);
    } finally {
      setLoading(false);
    }
  }, []);

  const fetchConfigSnippet = useCallback(async (tool = configTool, pid = configProviderId) => {
    try {
      const res = await fetch('/api/freellms/config', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ tool, providerId: pid }),
      });
      const data = await res.json();
      setConfigSnippet(data.snippet || '');
    } catch (err) {
      console.error('Config generation failed:', err);
    }
  }, [configTool, configProviderId]);

  useEffect(() => {
    fetchProviders();
  }, [fetchProviders]);

  useEffect(() => {
    fetchConfigSnippet(configTool, configProviderId);
  }, [configTool, configProviderId, fetchConfigSnippet]);

  const filteredProviders = useMemo(() => {
    const q = searchTerm.trim().toLowerCase();
    return providers.filter((p) => {
      if (filterMode === 'permanent' && p.tierType !== 'Permanent Free') return false;
      if (filterMode === 'no-training' && p.privacyPolicy !== 'No Training on Prompts') return false;
      if (filterMode === 'fast' && p.category !== 'High-Speed Inference') return false;
      if (!q) return true;
      return (
        p.name.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q) ||
        p.models.some((m) => m.toLowerCase().includes(q)) ||
        p.baseUrl.toLowerCase().includes(q)
      );
    });
  }, [providers, searchTerm, filterMode]);

  const handleRunProbe = async () => {
    setLoading(true);
    try {
      const res = await fetch('/api/freellms/probe', { method: 'POST' });
      const data = await res.json();
      setProbeResults(data.results || []);
      setProviders(data.providers || []);
      setProbedAt(data.probedAt);
      setNotice(`Completed live endpoint reachability probe across ${data.results?.length || 0} providers.`);
    } catch (err) {
      console.error('Probe failed:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleRunRoute = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      const res = await fetch('/api/freellms/route', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          prompt: routerPrompt,
          chain: routingChain,
          simulateRateLimitOnPrimary: simulate429,
        }),
      });
      const data = await res.json();
      setRouteResult(data);
      setNotice(`Routed completion via ${data.routedProvider} (${data.routedModel}).`);
    } catch (err) {
      console.error('Route error:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleExportJson = () => {
    const blob = new Blob([JSON.stringify(providers, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'free-llm-api-resources.json';
    a.click();
    URL.revokeObjectURL(url);
    setNotice('Exported machine-readable catalog (free-llm-api-resources.json).');
  };

  const toggleChainProvider = (pid: string) => {
    setRoutingChain((prev) =>
      prev.includes(pid) ? (prev.length > 1 ? prev.filter((id) => id !== pid) : prev) : [...prev, pid]
    );
  };

  return (
    <div className="w-full min-h-screen bg-bg-app text-primary flex flex-col">
      {/* Top Bar */}
      <header className="sticky top-0 z-30 flex items-center justify-between gap-8 px-6 py-3.5 border-b border-border-primary bg-surface/95 backdrop-blur-md">
        <div className="flex items-center gap-3 shrink-0">
          <button
            onClick={onBack}
            className="p-2 rounded-lg border border-border-primary bg-surface text-secondary hover:text-primary hover:bg-hover-subtle transition-colors"
            title="Return to Dashboard"
          >
            <ArrowLeftIcon className="w-4 h-4" />
          </button>
          <div>
            <h1 className="font-heritage text-xl font-bold tracking-tight text-primary whitespace-nowrap">
              Free LLMs Hub &amp; Failover Router
            </h1>
            <div className="flex items-center gap-2 text-xs text-tertiary">
              <span>{providers.length} Zero-Cost Providers</span>
              <span aria-hidden="true">·</span>
              <span>OpenAI-Compatible Gateways</span>
              <span aria-hidden="true">·</span>
              <span>RPM / TPM / RPD Guardrails</span>
              <span aria-hidden="true">·</span>
              <span>KeyRouter Failover</span>
            </div>
          </div>
        </div>

        <div className="flex items-center gap-2.5 shrink-0">
          <button
            type="button"
            onClick={handleExportJson}
            className="inline-flex items-center gap-2 px-3.5 py-2 rounded-lg border border-border-primary bg-surface hover:bg-hover-subtle text-xs font-semibold text-secondary hover:text-primary transition-colors whitespace-nowrap shrink-0"
          >
            <DownloadIcon className="w-3.5 h-3.5" />
            <span>Export JSON</span>
          </button>
          <button
            type="button"
            onClick={() => {
              setActiveTab('probes');
              handleRunProbe();
            }}
            disabled={loading}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-accent text-white text-xs font-semibold hover:opacity-90 transition-opacity whitespace-nowrap shrink-0"
          >
            <RefreshCwIcon className={`w-3.5 h-3.5 ${loading ? 'animate-spin' : ''}`} />
            <span>Probe Endpoints</span>
          </button>
        </div>
      </header>

      {notice && (
        <div className="mx-6 mt-4 px-4 py-2.5 rounded-lg border border-border-primary bg-surface-muted flex items-center justify-between text-xs text-primary">
          <span>{notice}</span>
          <button onClick={() => setNotice(null)} className="text-tertiary hover:text-primary font-semibold">
            Dismiss
          </button>
        </div>
      )}

      {/* Segmented Navigation Tabs */}
      <div className="px-6 pt-5 pb-3 border-b border-border-primary flex items-center gap-2 overflow-x-auto">
        {[
          { id: 'catalog', label: '01. Provider & Rate-Limit Catalog', icon: GlobeIcon },
          { id: 'router', label: '02. Multi-Provider Failover Router', icon: RouteIcon },
          { id: 'probes', label: '03. Live Health & Latency Probes', icon: ActivityIcon },
          { id: 'configs', label: '04. Agent & SDK Config Generator', icon: CodeIcon },
        ].map((tab) => {
          const Icon = tab.icon;
          const active = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as FreeLlmTab)}
              className={`inline-flex items-center gap-2 px-4 py-2 rounded-lg text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
                active
                  ? 'bg-accent text-white'
                  : 'bg-surface border border-border-primary text-secondary hover:text-primary hover:bg-hover-subtle'
              }`}
            >
              <Icon className="w-3.5 h-3.5" />
              <span>{tab.label}</span>
            </button>
          );
        })}
      </div>

      {/* Main Content */}
      <main className="flex-1 px-6 py-6 max-w-[1440px] mx-auto w-full space-y-6">
        {/* TAB 1: Provider & Rate-Limit Catalog */}
        {activeTab === 'catalog' && (
          <section className="p-6 rounded-xl border border-border-primary bg-surface space-y-5">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div>
                <h2 className="font-heritage text-lg font-bold text-primary">
                  Verified Free LLM API Providers &amp; Quota Index
                </h2>
                <p className="text-xs text-secondary mt-1">
                  Structured catalog separating permanent free endpoints from trial credits, documenting exact RPM/TPM/RPD ceilings, verification requirements, and prompt privacy terms.
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                <input
                  type="text"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  placeholder="Filter provider or model..."
                  className="px-3.5 py-2 rounded-lg border border-border-primary bg-bg-app text-xs text-primary w-56"
                />
                <div className="flex items-center gap-1 p-1 rounded-lg border border-border-primary bg-bg-app">
                  {[
                    { id: 'all', label: 'All' },
                    { id: 'permanent', label: 'Permanent Free' },
                    { id: 'no-training', label: 'No Training' },
                    { id: 'fast', label: 'High-Speed' },
                  ].map((f) => (
                    <button
                      key={f.id}
                      type="button"
                      onClick={() => setFilterMode(f.id as any)}
                      className={`px-2.5 py-1 rounded text-xs font-medium transition-colors whitespace-nowrap ${
                        filterMode === f.id
                          ? 'bg-accent text-white font-semibold'
                          : 'text-secondary hover:text-primary'
                      }`}
                    >
                      {f.label}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <div className="overflow-x-auto border-t border-border-primary pt-3">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="border-b border-border-primary text-xs text-tertiary">
                    <th className="py-2.5 pr-4 font-semibold">Provider &amp; Base URL</th>
                    <th className="py-2.5 pr-4 font-semibold">Tier &amp; Verification</th>
                    <th className="py-2.5 pr-4 font-semibold">Featured Free Models</th>
                    <th className="py-2.5 pr-4 font-semibold">Rate Limits (RPM / RPD)</th>
                    <th className="py-2.5 pr-4 font-semibold">Data Policy</th>
                    <th className="py-2.5 font-semibold text-right">Config</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border-primary text-xs">
                  {filteredProviders.map((prov) => (
                    <tr key={prov.id} className="hover:bg-hover-subtle align-top">
                      <td className="py-3.5 pr-4">
                        <div className="font-semibold text-primary">{prov.name}</div>
                        <div className="text-[11px] font-mono text-tertiary mt-0.5 break-all">{prov.baseUrl}</div>
                      </td>
                      <td className="py-3.5 pr-4">
                        <div className="font-semibold text-primary">{prov.tierType}</div>
                        <div className="text-[11px] text-secondary mt-0.5">
                          {prov.category} · {prov.verification}
                        </div>
                      </td>
                      <td className="py-3.5 pr-4 font-mono text-[11px] text-secondary max-w-xs">
                        {prov.models.join(', ')}
                      </td>
                      <td className="py-3.5 pr-4 font-mono tabular-nums text-[11px]">
                        <div className="text-primary">{prov.limits.rpm} · {prov.limits.tpm}</div>
                        <div className="text-tertiary">{prov.limits.rpd}</div>
                      </td>
                      <td className="py-3.5 pr-4">
                        <span
                          className={
                            prov.privacyPolicy === 'No Training on Prompts'
                              ? 'text-emerald-700 dark:text-emerald-400 font-semibold'
                              : 'text-secondary'
                          }
                        >
                          {prov.privacyPolicy}
                        </span>
                      </td>
                      <td className="py-3.5 text-right whitespace-nowrap">
                        <button
                          type="button"
                          onClick={() => {
                            setConfigProviderId(prov.id);
                            setActiveTab('configs');
                          }}
                          className="text-xs font-semibold text-accent hover:underline"
                        >
                          Generate SDK
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>
        )}

        {/* TAB 2: Multi-Provider Failover Router */}
        {activeTab === 'router' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            <section className="lg:col-span-5 p-6 rounded-xl border border-border-primary bg-surface space-y-4">
              <div>
                <h2 className="font-heritage text-lg font-bold text-primary">
                  KeyRouter Automatic Failover Workflow
                </h2>
                <p className="text-xs text-secondary mt-1">
                  Configure a prioritized fallback chain across free tiers. When a primary provider hits a 429 RPM/TPM ceiling, requests fail over seamlessly to backup providers.
                </p>
              </div>

              <div className="space-y-2">
                <div className="text-xs font-semibold text-secondary">Active Failover Chain Order</div>
                <div className="flex flex-wrap gap-2">
                  {providers.slice(0, 6).map((p) => {
                    const idx = routingChain.indexOf(p.id);
                    const selected = idx !== -1;
                    return (
                      <button
                        key={p.id}
                        type="button"
                        onClick={() => toggleChainProvider(p.id)}
                        className={`px-3 py-1.5 rounded-lg border text-xs font-medium transition-colors ${
                          selected
                            ? 'border-accent bg-accent/10 text-accent font-semibold'
                            : 'border-border-primary bg-bg-app text-secondary hover:text-primary'
                        }`}
                      >
                        {selected ? `${idx + 1}. ${p.name}` : p.name}
                      </button>
                    );
                  })}
                </div>
              </div>

              <form onSubmit={handleRunRoute} className="space-y-3 pt-2">
                <div>
                  <label className="block text-xs font-semibold text-secondary mb-1.5">Completion Prompt</label>
                  <textarea
                    rows={3}
                    value={routerPrompt}
                    onChange={(e) => setRouterPrompt(e.target.value)}
                    className="w-full px-3 py-2 rounded-lg border border-border-primary bg-bg-app text-xs text-primary"
                  />
                </div>

                <label className="flex items-center gap-2 text-xs text-primary cursor-pointer">
                  <input
                    type="checkbox"
                    checked={simulate429}
                    onChange={(e) => setSimulate429(e.target.checked)}
                    className="rounded border-border-primary"
                  />
                  <span>Simulate HTTP 429 Rate Limit on Priority 1 Provider</span>
                </label>

                <button
                  type="submit"
                  disabled={loading}
                  className="w-full py-2.5 px-4 rounded-lg bg-accent text-white text-xs font-semibold hover:opacity-90"
                >
                  Execute Failover Route
                </button>
              </form>
            </section>

            <section className="lg:col-span-7 p-6 rounded-xl border border-border-primary bg-surface space-y-4">
              <div className="flex items-center justify-between border-b border-border-primary pb-3">
                <h3 className="font-heritage text-base font-bold text-primary">Routing Trace &amp; Output</h3>
                {routeResult && (
                  <span className="text-xs font-mono tabular-nums text-emerald-700 dark:text-emerald-400 font-semibold">
                    Resolved: {routeResult.routedProvider} · $0.0000
                  </span>
                )}
              </div>

              {routeResult ? (
                <div className="space-y-4">
                  <div className="divide-y divide-border-primary">
                    {(routeResult.trace || []).map((hop: any, idx: number) => (
                      <div key={idx} className="py-2.5 flex items-center justify-between gap-4 text-xs">
                        <div>
                          <div className="font-semibold text-primary">
                            Hop {idx + 1}: {hop.name} ({hop.model})
                          </div>
                          <div className="text-[11px] font-mono text-tertiary">{hop.note}</div>
                        </div>
                        <div className="text-right font-mono tabular-nums shrink-0">
                          <span
                            className={
                              hop.code === 200
                                ? 'text-emerald-700 dark:text-emerald-400 font-semibold'
                                : 'text-amber-600 dark:text-amber-400 font-semibold'
                            }
                          >
                            {hop.status}
                          </span>
                          <div className="text-[11px] text-tertiary">{hop.latencyMs} ms</div>
                        </div>
                      </div>
                    ))}
                  </div>
                  <pre className="p-4 rounded-lg bg-slate-950 text-slate-100 font-mono text-xs whitespace-pre-wrap leading-relaxed">
                    {routeResult.responseText}
                  </pre>
                </div>
              ) : (
                <div className="p-8 rounded-lg border border-border-primary bg-bg-app text-center text-xs text-tertiary">
                  Configure your provider priority chain and submit a prompt to view live failover hops.
                </div>
              )}
            </section>
          </div>
        )}

        {/* TAB 3: Live Health Probes */}
        {activeTab === 'probes' && (
          <section className="p-6 rounded-xl border border-border-primary bg-surface space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div>
                <h2 className="font-heritage text-lg font-bold text-primary">
                  Endpoint Availability &amp; Latency Monitor
                </h2>
                <p className="text-xs text-secondary mt-1">
                  Live DNS resolution and gateway latency telemetry modeled after automated Cloudflare Worker health checkers.
                </p>
              </div>
              <button
                type="button"
                onClick={handleRunProbe}
                disabled={loading}
                className="px-4 py-2 rounded-lg bg-accent text-white text-xs font-semibold hover:opacity-90"
              >
                Run Live Probe Sweep
              </button>
            </div>

            {probedAt && (
              <div className="text-xs font-mono text-tertiary">Last Sweep: {probedAt}</div>
            )}

            <div className="overflow-x-auto border-t border-border-primary pt-3">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="border-b border-border-primary text-xs text-tertiary">
                    <th className="py-2.5 pr-4 font-semibold">Provider</th>
                    <th className="py-2.5 pr-4 font-semibold text-right">Uptime (24h)</th>
                    <th className="py-2.5 pr-4 font-semibold text-right">Gateway Latency</th>
                    <th className="py-2.5 font-semibold text-right">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border-primary text-xs">
                  {(probeResults.length > 0 ? probeResults : providers).map((item: any) => (
                    <tr key={item.id} className="hover:bg-hover-subtle">
                      <td className="py-3 pr-4 font-semibold text-primary">{item.name}</td>
                      <td className="py-3 pr-4 font-mono text-right tabular-nums text-secondary">
                        {item.uptimePct}%
                      </td>
                      <td className="py-3 pr-4 font-mono text-right tabular-nums text-primary">
                        {item.latencyMs} ms
                      </td>
                      <td className="py-3 text-right font-semibold">
                        <span
                          className={
                            item.status === 'Operational'
                              ? 'text-emerald-700 dark:text-emerald-400'
                              : 'text-amber-600 dark:text-amber-400'
                          }
                        >
                          {item.status}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>
        )}

        {/* TAB 4: Agent & SDK Config Generator */}
        {activeTab === 'configs' && (
          <section className="p-6 rounded-xl border border-border-primary bg-surface space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div>
                <h2 className="font-heritage text-lg font-bold text-primary">
                  Coding Agent &amp; OpenAI-Compatible SDK Config Generator
                </h2>
                <p className="text-xs text-secondary mt-1">
                  Drop-in configurations for Cursor, Cline, Roo Code, Claude Code, Continue.dev, LiteLLM failover proxy, cURL, Python, and TypeScript.
                </p>
              </div>
              <button
                type="button"
                onClick={() => {
                  navigator.clipboard?.writeText(configSnippet);
                  setNotice('Copied configuration snippet to clipboard.');
                }}
                className="inline-flex items-center gap-2 px-3.5 py-2 rounded-lg border border-border-primary text-xs font-semibold text-primary hover:bg-hover-subtle"
              >
                <CopyIcon className="w-3.5 h-3.5" />
                <span>Copy Snippet</span>
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-2">
              <div>
                <label className="block text-xs font-semibold text-secondary mb-1.5">Target Integration / SDK</label>
                <select
                  value={configTool}
                  onChange={(e) => setConfigTool(e.target.value as any)}
                  className="w-full px-3 py-2 rounded-lg border border-border-primary bg-bg-app text-xs font-semibold text-primary"
                >
                  <option value="litellm">LiteLLM Multi-Key Failover Proxy (YAML)</option>
                  <option value="cursor">Cursor / Cline / Roo Code / Claude Code</option>
                  <option value="continue">Continue.dev (~/.continue/config.yaml)</option>
                  <option value="curl">cURL (OpenAI-Compatible REST)</option>
                  <option value="python">Python (openai SDK)</option>
                  <option value="typescript">TypeScript / Node.js (openai SDK)</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-semibold text-secondary mb-1.5">Primary Free Provider</label>
                <select
                  value={configProviderId}
                  onChange={(e) => setConfigProviderId(e.target.value)}
                  className="w-full px-3 py-2 rounded-lg border border-border-primary bg-bg-app text-xs text-primary"
                >
                  {providers.map((p) => (
                    <option key={p.id} value={p.id}>
                      {p.name} ({p.models[0]})
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <pre className="p-4 rounded-lg bg-slate-950 text-emerald-400 font-mono text-xs overflow-x-auto leading-relaxed min-h-[280px]">
              {configSnippet}
            </pre>
          </section>
        )}
      </main>
    </div>
  );
};
