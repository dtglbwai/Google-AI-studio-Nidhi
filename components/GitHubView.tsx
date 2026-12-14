import React, { useState, useEffect } from 'react';
import { GitHubIcon, GitCommitIcon, ExternalLinkIcon, RefreshCwIcon, SearchIcon } from './icons';
import { proxyApiRequest } from '../services/geminiService';

interface GitRepo {
  id: number;
  name: string;
  full_name: string;
  description: string | null;
  language: string | null;
  stargazers_count: number;
  html_url: string;
}

interface GitCommitItem {
  sha: string;
  message: string;
  author: string;
  date: string;
  html_url?: string;
}

export const GitHubView: React.FC = () => {
  const [owner, setOwner] = useState('octocat');
  const [repos, setRepos] = useState<GitRepo[]>([]);
  const [selectedRepo, setSelectedRepo] = useState<GitRepo | null>(null);
  const [commits, setCommits] = useState<GitCommitItem[]>([]);
  const [loadingRepos, setLoadingRepos] = useState(false);
  const [loadingCommits, setLoadingCommits] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const fetchUserRepos = async (targetOwner: string) => {
    const clean = targetOwner.trim();
    if (!clean) return;
    setLoadingRepos(true);
    setError(null);
    setSelectedRepo(null);
    setCommits([]);

    try {
      const res = await proxyApiRequest({
        url: `https://api.github.com/users/${encodeURIComponent(clean)}/repos?sort=updated&per_page=15`,
        method: 'GET',
      });
      if (res.status >= 400 || !Array.isArray(res.body)) {
        throw new Error(`GitHub API returned HTTP ${res.status} for user "${clean}"`);
      }
      setRepos(res.body as GitRepo[]);
      if (res.body.length > 0) {
        selectRepo(res.body[0] as GitRepo);
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to fetch GitHub repositories');
    } finally {
      setLoadingRepos(false);
    }
  };

  const selectRepo = async (repo: GitRepo) => {
    setSelectedRepo(repo);
    setLoadingCommits(true);
    setCommits([]);
    try {
      const res = await proxyApiRequest({
        url: `https://api.github.com/repos/${repo.full_name}/commits?per_page=10`,
        method: 'GET',
      });
      if (res.status < 400 && Array.isArray(res.body)) {
        const mapped: GitCommitItem[] = res.body.map((c: any) => ({
          sha: c.sha || '',
          message: c.commit?.message?.split('\n')[0] || 'No commit message',
          author: c.commit?.author?.name || c.author?.login || 'Unknown',
          date: c.commit?.author?.date ? new Date(c.commit.author.date).toLocaleDateString() : '',
          html_url: c.html_url,
        }));
        setCommits(mapped);
      }
    } catch {
      setCommits([]);
    } finally {
      setLoadingCommits(false);
    }
  };

  useEffect(() => {
    fetchUserRepos('octocat');
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <div className="flex flex-col h-full bg-app">
      <header className="bg-surface border-b border-border-primary p-4 md:p-6">
        <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <GitHubIcon className="w-8 h-8 text-primary" />
            <div>
              <h1 className="text-xl font-bold text-primary">GitHub Live Repository Explorer</h1>
              <p className="text-xs text-secondary">Browse any public GitHub user or organization repositories and commit logs live.</p>
            </div>
          </div>

          <form
            onSubmit={(e) => {
              e.preventDefault();
              fetchUserRepos(owner);
            }}
            className="flex items-center gap-2 w-full sm:w-auto"
          >
            <div className="relative flex-grow">
              <SearchIcon className="w-4 h-4 text-secondary absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={owner}
                onChange={(e) => setOwner(e.target.value)}
                placeholder="GitHub username or org (e.g. vercel)"
                className="bg-app border border-border-secondary rounded-xl pl-9 pr-4 py-2 text-sm text-primary w-full sm:w-64"
              />
            </div>
            <button
              type="submit"
              disabled={loadingRepos}
              className="px-4 py-2 bg-accent hover:bg-accent-hover text-white rounded-xl text-sm font-semibold flex items-center gap-1.5"
            >
              {loadingRepos && <RefreshCwIcon className="w-4 h-4 animate-spin" />}
              Load
            </button>
          </form>
        </div>
      </header>

      {error && (
        <div className="m-4 p-4 rounded-xl bg-rose-50 border border-rose-200 text-rose-700 text-sm font-semibold">
          {error}
        </div>
      )}

      <div className="flex flex-grow overflow-hidden">
        <aside className="w-full md:w-1/3 max-w-sm h-full flex-shrink-0 bg-surface border-r border-border-primary overflow-y-auto">
          <div className="p-4 border-b border-border-primary flex items-center justify-between">
            <h2 className="text-sm font-bold uppercase tracking-wider text-secondary">Repositories ({repos.length})</h2>
          </div>
          {loadingRepos ? (
            <div className="p-8 text-center text-sm text-secondary">Loading repositories...</div>
          ) : (
            <ul>
              {repos.map((repo) => (
                <li key={repo.id}>
                  <button
                    onClick={() => selectRepo(repo)}
                    className={`w-full text-left p-4 border-b border-border-primary hover:bg-accent-light transition-colors ${
                      selectedRepo?.id === repo.id ? 'bg-accent-light' : ''
                    }`}
                  >
                    <h3 className={`font-semibold ${selectedRepo?.id === repo.id ? 'text-accent' : 'text-primary'}`}>{repo.name}</h3>
                    <p className="text-xs text-secondary line-clamp-2 mt-1">{repo.description || 'No description provided.'}</p>
                    <div className="flex items-center text-xs text-tertiary mt-2 gap-3">
                      <span>{repo.language || 'Text'}</span>
                      <span>★ {repo.stargazers_count}</span>
                    </div>
                  </button>
                </li>
              ))}
            </ul>
          )}
        </aside>

        <main className="flex-1 overflow-y-auto p-6">
          {selectedRepo ? (
            <div>
              <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
                <div>
                  <h2 className="text-2xl font-bold text-primary">{selectedRepo.full_name}</h2>
                  <p className="text-secondary text-sm mt-1">{selectedRepo.description || 'Public GitHub repository'}</p>
                </div>
                <a
                  href={selectedRepo.html_url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-4 py-2 bg-surface border border-border-secondary rounded-xl text-sm font-semibold text-accent hover:bg-accent hover:text-white transition-colors flex items-center gap-2"
                >
                  Open on GitHub <ExternalLinkIcon className="w-4 h-4" />
                </a>
              </div>

              <h3 className="text-base font-semibold text-primary mb-4 border-b border-border-primary pb-2">Latest Live Commits</h3>
              {loadingCommits ? (
                <div className="flex justify-center items-center h-48">
                  <div className="w-8 h-8 border-4 border-accent border-t-transparent rounded-full animate-spin"></div>
                </div>
              ) : commits.length > 0 ? (
                <ul className="space-y-3">
                  {commits.map((commit) => (
                    <li key={commit.sha} className="p-4 bg-surface border border-border-primary rounded-xl flex items-start justify-between gap-4">
                      <div>
                        <p className="text-primary font-medium text-sm">{commit.message}</p>
                        <div className="flex items-center text-xs text-secondary mt-2 gap-2">
                          <GitCommitIcon className="w-4 h-4" />
                          <span className="font-mono">{commit.sha.substring(0, 7)}</span>
                          <span>•</span>
                          <span>{commit.author}</span>
                          <span>•</span>
                          <span>{commit.date}</span>
                        </div>
                      </div>
                      {commit.html_url && (
                        <a href={commit.html_url} target="_blank" rel="noopener noreferrer" className="text-accent hover:underline text-xs shrink-0">
                          Diff
                        </a>
                      )}
                    </li>
                  ))}
                </ul>
              ) : (
                <div className="text-center py-12 text-secondary text-sm">No commits returned for this repository.</div>
              )}
            </div>
          ) : (
            <div className="flex flex-col items-center justify-center h-full text-center text-secondary">
              <GitHubIcon className="w-16 h-16 mb-4 opacity-40" />
              <p className="text-lg">Search a GitHub username above to explore live repositories.</p>
            </div>
          )}
        </main>
      </div>
    </div>
  );
};
