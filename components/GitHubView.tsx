import React, { useState, useEffect } from 'react';
import { GitHubIcon, GitCommitIcon, ChevronRightIcon } from './icons';

// Mock Data
const MOCK_REPOS = [
  { id: 1, name: 'bharatai-platform', description: 'The core platform for BharatAI AI tools.', language: 'TypeScript', stars: 128 },
  { id: 2, name: 'agentic-workflow-engine', description: 'A framework for building and running multi-agent AI systems.', language: 'Python', stars: 256 },
  { id: 3, name: 'design-system', description: 'UI components and design tokens for all company projects.', language: 'TypeScript', stars: 78 },
  { id: 4, name: 'docs', description: 'Public documentation for the BharatAI platform APIs.', language: 'Markdown', stars: 45 },
];

const MOCK_COMMITS: { [key: number]: any[] } = {
  1: [
    { sha: 'a1b2c3d', message: 'feat: Integrate GitHub view component', author: 'dtgibw', date: '2024-07-21' },
    { sha: 'e4f5g6h', message: 'fix: Correct icon alignment in header', author: 'dtgibw', date: '2024-07-20' },
    { sha: 'i7j8k9l', message: 'refactor: Optimize state management in App.tsx', author: 'dtgibw', date: '2024-07-20' },
    { sha: 'm0n1o2p', message: 'docs: Update README with setup instructions', author: 'dtgibw', date: '2024-07-19' },
  ],
  2: [
    { sha: 'q3r4s5t', message: 'feat: Add support for multi-agent collaboration', author: 'dtgibw', date: '2024-07-21' },
    { sha: 'u6v7w8x', message: 'test: Add unit tests for ReAct loop', author: 'dtgibw', date: '2024-07-18' },
  ],
  3: [
    { sha: 'y9z0a1b', message: 'style: Update primary button color', author: 'designer_x', date: '2024-07-17' },
  ],
  4: [],
};

export const GitHubView: React.FC = () => {
  const [isConnected, setIsConnected] = useState(false);
  const [selectedRepoId, setSelectedRepoId] = useState<number | null>(null);
  const [commits, setCommits] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    if (selectedRepoId !== null) {
      setIsLoading(true);
      setCommits([]);
      setTimeout(() => {
        setCommits(MOCK_COMMITS[selectedRepoId] || []);
        setIsLoading(false);
      }, 500); // Simulate network delay
    }
  }, [selectedRepoId]);

  if (!isConnected) {
    return (
      <div className="flex flex-col items-center justify-center h-full bg-app text-center p-4">
        <GitHubIcon className="w-24 h-24 text-tertiary mb-6" />
        <h2 className="text-2xl font-bold text-primary mb-2">Connect to GitHub</h2>
        <p className="text-secondary max-w-md mb-6">
          Connect your GitHub account to view your repositories, track recent activity, and seamlessly integrate your workflow.
        </p>
        <button
          onClick={() => setIsConnected(true)}
          className="bg-accent hover:bg-accent-hover text-white font-medium py-2 px-6 rounded-lg flex items-center space-x-2 transition-colors"
        >
          <GitHubIcon className="w-5 h-5" />
          <span>Connect to GitHub</span>
        </button>
      </div>
    );
  }
  
  const selectedRepo = MOCK_REPOS.find(r => r.id === selectedRepoId);

  return (
    <div className="flex h-full bg-app">
      {/* Repositories List */}
      <aside className="w-1/3 max-w-sm h-full flex-shrink-0 bg-surface border-r border-border-primary overflow-y-auto">
        <div className="p-4 border-b border-border-primary">
          <h2 className="text-lg font-semibold text-primary">Repositories</h2>
        </div>
        <ul>
          {MOCK_REPOS.map(repo => (
            <li key={repo.id}>
              <button
                onClick={() => setSelectedRepoId(repo.id)}
                className={`w-full text-left p-4 border-b border-border-primary hover:bg-accent-light transition-colors ${selectedRepoId === repo.id ? 'bg-accent-light' : ''}`}
              >
                <h3 className={`font-semibold ${selectedRepoId === repo.id ? 'text-accent' : 'text-primary'}`}>{repo.name}</h3>
                <p className="text-sm text-secondary truncate mt-1">{repo.description}</p>
                <div className="flex items-center text-xs text-tertiary mt-2">
                  <span>{repo.language}</span>
                  <span className="mx-2">•</span>
                  <span>{repo.stars} stars</span>
                </div>
              </button>
            </li>
          ))}
        </ul>
      </aside>

      {/* Commits View */}
      <main className="flex-1 overflow-y-auto p-6">
        {selectedRepo ? (
          <div>
            <div className="flex items-center justify-between mb-6">
                 <div>
                    <h1 className="text-2xl font-bold text-primary">{selectedRepo.name}</h1>
                    <p className="text-secondary">{selectedRepo.description}</p>
                 </div>
                 <a href="#" className="text-sm font-medium text-accent hover:underline flex items-center">
                    View on GitHub <ChevronRightIcon className="w-4 h-4 ml-1" />
                 </a>
            </div>
            
            <h2 className="text-lg font-semibold text-primary mb-4 border-b border-border-primary pb-2">Recent Commits</h2>
            {isLoading ? (
               <div className="flex justify-center items-center h-64">
                <div className="w-8 h-8 border-4 border-accent border-t-transparent rounded-full animate-spin"></div>
              </div>
            ) : commits.length > 0 ? (
              <ul className="space-y-4">
                {commits.map(commit => (
                  <li key={commit.sha} className="p-4 bg-surface border border-border-primary rounded-lg">
                    <p className="text-primary font-medium">{commit.message}</p>
                    <div className="flex items-center text-sm text-secondary mt-2">
                      <GitCommitIcon className="w-4 h-4 mr-2" />
                      <span className="font-mono text-xs">{commit.sha.substring(0, 7)}</span>
                      <span className="mx-2">•</span>
                      <span>{commit.author}</span>
                       <span className="mx-2">•</span>
                      <span>{commit.date}</span>
                    </div>
                  </li>
                ))}
              </ul>
            ) : (
              <div className="text-center py-16 text-secondary">
                <p>No commits found for this repository.</p>
              </div>
            )}
          </div>
        ) : (
          <div className="flex flex-col items-center justify-center h-full text-center text-secondary">
            <GitHubIcon className="w-16 h-16 mb-4" />
            <p className="text-lg">Select a repository to view its commit history.</p>
          </div>
        )}
      </main>
    </div>
  );
};