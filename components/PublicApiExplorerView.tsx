import React, { useState, useMemo } from 'react';
import { ExternalLinkIcon, ApiIcon, PlayIcon, XIcon, RefreshCwIcon } from './icons';
import { usePublicApis } from '../hooks/usePublicApis';
import { proxyApiRequest } from '../services/geminiService';

export const PublicApiExplorerView: React.FC = () => {
  const { apis, categories, isLoading, error } = usePublicApis();
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');

  // Live API Runner state
  const [testerOpen, setTesterOpen] = useState(false);
  const [reqUrl, setReqUrl] = useState('https://api.github.com/zen');
  const [reqMethod, setReqMethod] = useState<'GET' | 'POST' | 'PUT' | 'DELETE'>('GET');
  const [reqBody, setReqBody] = useState('');
  const [isSending, setIsSending] = useState(false);
  const [proxyResult, setProxyResult] = useState<{
    status: number;
    statusText: string;
    latencyMs: number;
    body: unknown;
  } | null>(null);
  const [proxyError, setProxyError] = useState<string | null>(null);

  const filteredApis = useMemo(() => {
    if (!apis) return [];
    return apis.filter((api) => {
      const matchesCategory = selectedCategory === 'All' || api.Category === selectedCategory;
      const matchesSearch =
        api.API.toLowerCase().includes(searchTerm.toLowerCase()) ||
        api.Description.toLowerCase().includes(searchTerm.toLowerCase());
      return matchesCategory && matchesSearch;
    });
  }, [apis, searchTerm, selectedCategory]);

  const openTesterWith = (url: string) => {
    setReqUrl(url);
    setReqMethod('GET');
    setProxyResult(null);
    setProxyError(null);
    setTesterOpen(true);
  };

  const sendLiveRequest = async () => {
    if (!reqUrl.trim()) return;
    setIsSending(true);
    setProxyError(null);
    setProxyResult(null);
    try {
      let parsedBody: unknown = undefined;
      if (reqMethod !== 'GET' && reqBody.trim()) {
        try {
          parsedBody = JSON.parse(reqBody);
        } catch {
          parsedBody = reqBody;
        }
      }
      const res = await proxyApiRequest({
        url: reqUrl.trim(),
        method: reqMethod,
        body: parsedBody,
      });
      setProxyResult(res);
    } catch (err) {
      setProxyError(err instanceof Error ? err.message : 'Request failed');
    } finally {
      setIsSending(false);
    }
  };

  return (
    <div className="flex-grow flex flex-col h-full bg-app">
      <header className="flex-shrink-0 bg-surface border-b border-border-primary p-4 md:p-6">
        <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center space-x-3">
            <ApiIcon className="w-8 h-8 text-accent" />
            <div>
              <h1 className="text-2xl font-bold text-primary tracking-tight">Public API Explorer & Live Tester</h1>
              <p className="text-secondary text-sm">Discover public APIs and test live HTTP endpoints through the built-in server proxy.</p>
            </div>
          </div>
          <button
            onClick={() => setTesterOpen((v) => !v)}
            className="px-4 py-2 bg-accent hover:bg-accent-hover text-white rounded-xl text-xs font-bold uppercase tracking-wider flex items-center gap-2"
          >
            <PlayIcon className="w-4 h-4" />
            {testerOpen ? 'Hide HTTP Client' : 'Open Live HTTP Client'}
          </button>
        </div>
      </header>

      <main className="flex-grow overflow-y-auto p-4 md:p-8">
        <div className="max-w-7xl mx-auto space-y-6">
          {testerOpen && (
            <div className="bg-surface border border-accent/30 rounded-2xl p-6 shadow-md space-y-4">
              <div className="flex items-center justify-between">
                <h2 className="font-bold text-primary">Live API Request Console</h2>
                <button onClick={() => setTesterOpen(false)} className="p-1.5 rounded-lg hover:bg-app">
                  <XIcon className="w-4 h-4 text-secondary" />
                </button>
              </div>
              <div className="flex flex-col md:flex-row gap-3">
                <select
                  value={reqMethod}
                  onChange={(e) => setReqMethod(e.target.value as 'GET' | 'POST' | 'PUT' | 'DELETE')}
                  className="bg-app border border-border-secondary rounded-xl px-3 py-2 text-sm font-bold text-primary"
                >
                  <option>GET</option>
                  <option>POST</option>
                  <option>PUT</option>
                  <option>DELETE</option>
                </select>
                <input
                  type="url"
                  value={reqUrl}
                  onChange={(e) => setReqUrl(e.target.value)}
                  placeholder="https://api.publicapis.org/entries or https://api.github.com/users/octocat"
                  className="flex-grow bg-app border border-border-secondary rounded-xl px-4 py-2 text-sm text-primary"
                />
                <button
                  onClick={sendLiveRequest}
                  disabled={isSending}
                  className="px-6 py-2 bg-accent hover:bg-accent-hover text-white rounded-xl font-bold text-sm flex items-center justify-center gap-2 disabled:opacity-50"
                >
                  {isSending ? <RefreshCwIcon className="w-4 h-4 animate-spin" /> : <PlayIcon className="w-4 h-4" />}
                  {isSending ? 'Sending...' : 'Send'}
                </button>
              </div>

              {reqMethod !== 'GET' && (
                <textarea
                  rows={3}
                  value={reqBody}
                  onChange={(e) => setReqBody(e.target.value)}
                  placeholder='{"key": "value"}'
                  className="w-full bg-app border border-border-secondary rounded-xl p-3 font-mono text-xs text-primary"
                />
              )}

              {proxyError && (
                <div className="p-3 bg-rose-50 border border-rose-200 text-rose-700 rounded-xl text-xs font-semibold">
                  {proxyError}
                </div>
              )}

              {proxyResult && (
                <div className="space-y-2">
                  <div className="flex items-center gap-3 text-xs font-bold">
                    <span className={`px-2.5 py-1 rounded-lg ${proxyResult.status < 400 ? 'bg-emerald-100 text-emerald-700' : 'bg-rose-100 text-rose-700'}`}>
                      HTTP {proxyResult.status} {proxyResult.statusText}
                    </span>
                    <span className="text-secondary">{proxyResult.latencyMs}ms</span>
                  </div>
                  <pre className="bg-slate-950 text-emerald-300 p-4 rounded-xl text-xs font-mono max-h-64 overflow-auto">
                    {typeof proxyResult.body === 'string'
                      ? proxyResult.body
                      : JSON.stringify(proxyResult.body, null, 2)}
                  </pre>
                </div>
              )}
            </div>
          )}

          <div className="flex flex-col md:flex-row gap-4 sticky top-0 bg-app py-2 z-10">
            <input
              type="text"
              placeholder="Search APIs by name or description..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full md:flex-grow bg-surface border border-border-secondary rounded-lg px-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-accent"
              aria-label="Search APIs"
            />
            <select
              value={selectedCategory}
              onChange={(e) => setSelectedCategory(e.target.value)}
              className="w-full md:w-72 bg-surface border border-border-secondary rounded-lg px-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-accent"
              aria-label="Filter by category"
            >
              {categories.map((cat) => <option key={cat} value={cat}>{cat}</option>)}
            </select>
          </div>

          {isLoading && (
            <div className="text-center py-16">
              <div className="w-8 h-8 border-4 border-accent border-t-transparent rounded-full animate-spin mx-auto"></div>
              <p className="text-secondary mt-4">Loading APIs...</p>
            </div>
          )}

          {error && (
            <div className="mt-6 bg-red-50 text-red-700 border border-red-200 rounded-lg p-4 text-sm" role="alert">
              <p className="font-bold">Failed to load APIs</p>
              <p>{error}</p>
            </div>
          )}

          {!isLoading && !error && (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {filteredApis.length > 0 ? filteredApis.map((api, index) => (
                <div key={`${api.API}-${index}`} className="bg-surface rounded-2xl border border-border-primary shadow-sm p-5 flex flex-col justify-between hover:shadow-lg transition-all">
                  <div>
                    <h3 className="font-bold text-primary">{api.API}</h3>
                    <p className="text-sm text-secondary mt-1 line-clamp-3 h-[60px]">{api.Description}</p>
                    <p className="text-xs text-accent font-medium mt-3 bg-accent-light px-2 py-1 rounded-full inline-block">{api.Category}</p>
                  </div>
                  <div className="mt-4 space-y-3">
                    <div className="flex items-center justify-between text-xs text-secondary border-t border-border-primary pt-3">
                      <span>Auth: <strong className="text-primary">{api.Auth || 'None'}</strong></span>
                      <span>HTTPS: <strong className={api.HTTPS ? 'text-green-600' : 'text-red-600'}>{api.HTTPS ? 'Yes' : 'No'}</strong></span>
                    </div>
                    <div className="flex items-center justify-between gap-2">
                      <button
                        onClick={() => openTesterWith(api.Link)}
                        className="flex-1 py-1.5 px-3 bg-accent/10 hover:bg-accent text-accent hover:text-white rounded-lg text-xs font-bold transition-colors"
                      >
                        Test Endpoint
                      </button>
                      <a href={api.Link} target="_blank" rel="noopener noreferrer" className="py-1.5 px-3 bg-app rounded-lg text-xs text-primary hover:underline font-semibold flex items-center gap-1">
                        Docs <ExternalLinkIcon className="w-3.5 h-3.5" />
                      </a>
                    </div>
                  </div>
                </div>
              )) : (
                <div className="md:col-span-2 lg:col-span-3 xl:col-span-4 text-center py-16 text-secondary">
                  <p className="text-lg font-semibold">No APIs found.</p>
                </div>
              )}
            </div>
          )}
        </div>
      </main>
    </div>
  );
};
