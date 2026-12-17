import React, { useCallback, useEffect, useState } from 'react';
import {
  ArchiveIcon,
  ArrowLeftIcon,
  ColumnsIcon,
  CommandIcon,
  Edit3Icon,
  EyeIcon,
  FileTextIcon,
  FolderIcon,
  FolderUpIcon,
  GitBranchIcon,
  RefreshCwIcon,
  RotateCcwIcon,
  SearchIcon,
  SendIcon,
  Share2Icon,
  UploadCloudIcon,
  WifiIcon,
} from 'lucide-react';

interface RustyFilesViewProps {
  onBack: () => void;
}

interface RustyItem {
  name: string;
  path: string;
  isDir: boolean;
  isArchive: boolean;
  size: number;
  modified: string;
  ext: string;
  gitStatus: string;
  permissions: string;
}

interface PaneState {
  id: string;
  title: string;
  path: string;
  items: RustyItem[];
  scanTimeMs: number;
  isVirtualArchive: boolean;
  archiveFormat?: string;
}

type RustyTab = 'explorer' | 'search' | 'rarchive' | 'rename' | 'ferry';

export const RustyFilesView: React.FC<RustyFilesViewProps> = ({ onBack }) => {
  const [activeTab, setActiveTab] = useState<RustyTab>('explorer');
  const [loading, setLoading] = useState(false);
  const [notice, setNotice] = useState<string | null>(null);
  const [dualPane, setDualPane] = useState(true);
  const [showPalette, setShowPalette] = useState(false);
  const [paletteQuery, setPaletteQuery] = useState('');

  // Left & Right Pane states
  const [leftPane, setLeftPane] = useState<PaneState>({
    id: 'left',
    title: 'Root Workspace',
    path: '',
    items: [],
    scanTimeMs: 0,
    isVirtualArchive: false,
  });
  const [rightPane, setRightPane] = useState<PaneState>({
    id: 'right',
    title: 'components',
    path: 'components',
    items: [],
    scanTimeMs: 0,
    isVirtualArchive: false,
  });
  const [selectedItem, setSelectedItem] = useState<RustyItem | null>(null);
  const [previewData, setPreviewData] = useState<any>(null);
  const [showQuickLook, setShowQuickLook] = useState(false);

  // Search Engine state
  const [searchQuery, setSearchQuery] = useState('RustyFiles');
  const [searchMode, setSearchMode] = useState<'fuzzy' | 'exact' | 'regex' | 'glob' | 'content'>('fuzzy');
  const [extFilter, setExtFilter] = useState('');
  const [searchData, setSearchData] = useState<any>(null);

  // Bulk Rename state
  const [renamePrefix, setRenamePrefix] = useState('');
  const [renameFind, setRenameFind] = useState('View');
  const [renameReplace, setRenameReplace] = useState('Studio');
  const [renameSuffix, setRenameSuffix] = useState('_{n}');
  const [renameRegex, setRenameRegex] = useState(false);
  const [renamePreviews, setRenamePreviews] = useState<Array<{ original: string; renamed: string; changed: boolean }>>([]);

  // rarchive, Undo stack, Ferry LAN & TUS state
  const [ferryData, setFerryData] = useState<any>(null);
  const [transferFile, setTransferFile] = useState('package.json');
  const [selectedPeerId, setSelectedPeerId] = useState('peer-blr-ws01');

  const formatBytes = (bytes: number) => {
    if (!bytes) return '0 B';
    if (bytes >= 1024 * 1024) return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
    if (bytes >= 1024) return `${(bytes / 1024).toFixed(1)} KB`;
    return `${bytes} B`;
  };

  const loadDirectory = useCallback(async (target: 'left' | 'right', dirPath: string) => {
    setLoading(true);
    try {
      const res = await fetch(`/api/rustyfiles/list?path=${encodeURIComponent(dirPath)}`);
      const data = await res.json();
      if (!res.ok) {
        setNotice(data.error || 'Failed to read directory.');
        return;
      }
      const nextPane: PaneState = {
        id: target,
        title: dirPath ? dirPath.split('/').pop() || dirPath : 'Workspace Root',
        path: data.path || '',
        items: data.items || [],
        scanTimeMs: data.scanTimeMs || 0,
        isVirtualArchive: Boolean(data.isVirtualArchive),
        archiveFormat: data.archiveFormat,
      };
      if (target === 'left') setLeftPane(nextPane);
      else setRightPane(nextPane);
    } catch (err) {
      console.error('RustyFiles list failed:', err);
    } finally {
      setLoading(false);
    }
  }, []);

  const openQuickLook = useCallback(async (itemPath: string) => {
    setLoading(true);
    try {
      const res = await fetch(`/api/rustyfiles/preview?path=${encodeURIComponent(itemPath)}`);
      const data = await res.json();
      setPreviewData(data);
      setShowQuickLook(true);
    } catch (err) {
      console.error('Quick Look error:', err);
    } finally {
      setLoading(false);
    }
  }, []);

  const loadFerryAndStack = useCallback(async () => {
    try {
      const res = await fetch('/api/rustyfiles/ferry');
      const data = await res.json();
      setFerryData(data);
    } catch (err) {
      console.error('Ferry fetch failed:', err);
    }
  }, []);

  const runSearch = useCallback(async () => {
    setLoading(true);
    try {
      const res = await fetch('/api/rustyfiles/search', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          query: searchQuery,
          mode: searchMode,
          extFilter,
          maxResults: 40,
        }),
      });
      const data = await res.json();
      setSearchData(data);
    } catch (err) {
      console.error('Search failed:', err);
    } finally {
      setLoading(false);
    }
  }, [searchQuery, searchMode, extFilter]);

  const computeBulkRename = useCallback(
    async (apply = false) => {
      const sampleNames =
        leftPane.items
          .filter((i) => !i.isDir)
          .slice(0, 8)
          .map((i) => i.name) || ['App.tsx', 'types.ts', 'server.ts'];
      const files = sampleNames.length > 0 ? sampleNames : ['App.tsx', 'types.ts', 'server.ts'];

      try {
        const res = await fetch('/api/rustyfiles/bulk-rename', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            files,
            find: renameFind,
            replace: renameReplace,
            prefix: renamePrefix,
            suffix: renameSuffix,
            useRegex: renameRegex,
            apply,
          }),
        });
        const data = await res.json();
        setRenamePreviews(data.previews || []);
        if (apply) {
          setFerryData((prev: any) => (prev ? { ...prev, undoStack: data.undoStack } : prev));
          setNotice('Staged bulk rename transaction into Undo Stack.');
        }
      } catch (err) {
        console.error('Bulk rename error:', err);
      }
    },
    [leftPane.items, renameFind, renameReplace, renamePrefix, renameSuffix, renameRegex]
  );

  useEffect(() => {
    loadDirectory('left', '');
    loadDirectory('right', 'components');
    loadFerryAndStack();
  }, [loadDirectory, loadFerryAndStack]);

  useEffect(() => {
    computeBulkRename(false);
  }, [computeBulkRename]);

  // Spacebar Quick Look + Ctrl/Cmd+K Command Palette
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      const tag = (e.target as HTMLElement)?.tagName?.toLowerCase();
      const isInput = tag === 'input' || tag === 'textarea' || tag === 'select';

      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setShowPalette((prev) => !prev);
      } else if (e.code === 'Space' && !isInput && selectedItem && activeTab === 'explorer') {
        e.preventDefault();
        openQuickLook(selectedItem.path);
      } else if (e.key === 'Escape') {
        setShowPalette(false);
        setShowQuickLook(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [selectedItem, activeTab, openQuickLook]);

  const handleIoTask = async (action: string, source = 'release-binaries.rar') => {
    setLoading(true);
    try {
      const res = await fetch('/api/rustyfiles/io-task', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ action, source }),
      });
      const data = await res.json();
      setFerryData((prev: any) => (prev ? { ...prev, undoStack: data.undoStack } : prev));
      setNotice(data.message);
    } catch (err) {
      console.error('IO task error:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleFerryAction = async (action: 'pair' | 'send', peerId: string) => {
    setLoading(true);
    try {
      const res = await fetch('/api/rustyfiles/ferry', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          action,
          peerId,
          fileName: transferFile,
          sizeBytes: 1248900,
        }),
      });
      const data = await res.json();
      setFerryData((prev: any) => (prev ? { ...prev, peers: data.peers, transfers: data.transfers } : prev));
      setNotice(action === 'pair' ? 'Updated Ferry LAN peer pairing state.' : `Dispatched encrypted TUS 1.0 stream for ${transferFile}.`);
    } catch (err) {
      console.error('Ferry error:', err);
    } finally {
      setLoading(false);
    }
  };

  const navigateUp = (pane: 'left' | 'right', currentPath: string) => {
    if (!currentPath) return;
    const parts = currentPath.split('/').filter(Boolean);
    parts.pop();
    loadDirectory(pane, parts.join('/'));
  };

  const renderPane = (pane: PaneState, side: 'left' | 'right') => (
    <section className="p-5 rounded-xl border border-border-primary bg-surface space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-border-primary pb-3">
        <div className="flex items-center gap-2 min-w-0">
          <button
            type="button"
            onClick={() => navigateUp(side, pane.path)}
            disabled={!pane.path}
            className="p-1.5 rounded border border-border-primary bg-bg-app text-secondary hover:text-primary disabled:opacity-40"
            title="Parent Directory"
          >
            <FolderUpIcon className="w-3.5 h-3.5" />
          </button>
          <div className="min-w-0">
            <div className="text-xs font-mono font-semibold text-primary truncate">
              /{pane.path || ''}
            </div>
            <div className="text-[11px] font-mono text-tertiary tabular-nums">
              {pane.items.length} items · {pane.scanTimeMs} ms non-blocking scan
              {pane.isVirtualArchive ? ` · rarchive (${pane.archiveFormat})` : ''}
            </div>
          </div>
        </div>
        <button
          type="button"
          onClick={() => loadDirectory(side, pane.path)}
          className="text-xs font-semibold text-accent hover:underline shrink-0"
        >
          Reload
        </button>
      </div>

      <div className="overflow-x-auto max-h-[460px] overflow-y-auto">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="border-b border-border-primary text-[11px] text-tertiary">
              <th className="py-2 pr-3 font-semibold">Name</th>
              <th className="py-2 pr-3 font-semibold">Git / Tag</th>
              <th className="py-2 pr-3 font-semibold text-right">Size</th>
              <th className="py-2 font-semibold text-right">Preview</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-border-primary text-xs">
            {pane.items.map((item) => {
              const isSelected = selectedItem?.path === item.path;
              return (
                <tr
                  key={item.path}
                  onClick={() => setSelectedItem(item)}
                  onDoubleClick={() => {
                    if (item.isDir || item.isArchive) {
                      loadDirectory(side, item.path);
                    } else {
                      openQuickLook(item.path);
                    }
                  }}
                  className={`cursor-pointer transition-colors ${
                    isSelected ? 'bg-accent/10' : 'hover:bg-hover-subtle'
                  }`}
                >
                  <td className="py-2.5 pr-3">
                    <div className="flex items-center gap-2">
                      {item.isDir ? (
                        <FolderIcon className="w-3.5 h-3.5 text-amber-600 dark:text-amber-400 shrink-0" />
                      ) : item.isArchive ? (
                        <ArchiveIcon className="w-3.5 h-3.5 text-indigo-600 dark:text-indigo-400 shrink-0" />
                      ) : (
                        <FileTextIcon className="w-3.5 h-3.5 text-secondary shrink-0" />
                      )}
                      <span className="font-mono text-primary truncate max-w-[200px]">{item.name}</span>
                    </div>
                  </td>
                  <td className="py-2.5 pr-3 font-mono text-[11px] text-tertiary">{item.gitStatus}</td>
                  <td className="py-2.5 pr-3 font-mono text-right tabular-nums text-secondary">
                    {item.isDir ? '—' : formatBytes(item.size)}
                  </td>
                  <td className="py-2.5 text-right space-x-2 whitespace-nowrap">
                    {(item.isDir || item.isArchive) && (
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          loadDirectory(side, item.path);
                        }}
                        className="text-xs font-semibold text-accent hover:underline"
                      >
                        Open
                      </button>
                    )}
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        setSelectedItem(item);
                        openQuickLook(item.path);
                      }}
                      className="text-xs font-semibold text-secondary hover:text-primary"
                      title="Quick Look (Space)"
                    >
                      Quick Look
                    </button>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </section>
  );

  const paletteCommands = [
    { label: 'Toggle Dual-Pane Split View', action: () => { setActiveTab('explorer'); setDualPane((d) => !d); } },
    { label: 'Open Indexed Multi-Mode Search Engine', action: () => setActiveTab('search') },
    { label: 'Browse rarchive RAR5/ZIP Archives as Folders', action: () => { setActiveTab('explorer'); loadDirectory('right', 'release-binaries.rar'); } },
    { label: 'Extract release-binaries.rar (Multithreaded rarchive)', action: () => { setActiveTab('rarchive'); handleIoTask('extract-rarchive', 'release-binaries.rar'); } },
    { label: 'Open Bulk Rename & Git Status Studio', action: () => setActiveTab('rename') },
    { label: 'Undo Last File System Transaction', action: () => handleIoTask('undo') },
    { label: 'Open Ferry Encrypted LAN & TUS 1.0 Transfer', action: () => setActiveTab('ferry') },
  ].filter((c) => !paletteQuery || c.label.toLowerCase().includes(paletteQuery.toLowerCase()));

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
              RustyFiles Async Explorer &amp; Search Engine
            </h1>
            <div className="flex items-center gap-2 text-xs text-tertiary">
              <span>Never-Wait Async I/O</span>
              <span aria-hidden="true">·</span>
              <span>rarchive Native Folder Mount</span>
              <span aria-hidden="true">·</span>
              <span>Quick Look (Space)</span>
              <span aria-hidden="true">·</span>
              <span>Ferry Encrypted LAN &amp; TUS 1.0</span>
            </div>
          </div>
        </div>

        <div className="flex items-center gap-2.5 shrink-0">
          <button
            type="button"
            onClick={() => setDualPane(!dualPane)}
            className={`inline-flex items-center gap-2 px-3.5 py-2 rounded-lg border text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
              dualPane
                ? 'border-accent bg-accent/10 text-accent'
                : 'border-border-primary bg-surface text-secondary hover:text-primary'
            }`}
          >
            <ColumnsIcon className="w-3.5 h-3.5" />
            <span>Dual Pane</span>
          </button>

          <button
            type="button"
            onClick={() => setShowPalette(true)}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-accent text-white text-xs font-semibold hover:opacity-90 transition-opacity whitespace-nowrap shrink-0"
          >
            <CommandIcon className="w-3.5 h-3.5" />
            <span>Command Palette (Ctrl+K)</span>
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
          { id: 'explorer', label: '01. Dual-Pane Explorer & Quick Look', icon: FolderIcon },
          { id: 'search', label: '02. Multi-Mode Indexed Search', icon: SearchIcon },
          { id: 'rarchive', label: '03. rarchive Engine & Undo Stack', icon: ArchiveIcon },
          { id: 'rename', label: '04. Bulk Rename & Git Status', icon: Edit3Icon },
          { id: 'ferry', label: '05. Ferry Encrypted LAN & TUS 1.0', icon: Share2Icon },
        ].map((tab) => {
          const Icon = tab.icon;
          const active = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as RustyTab)}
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
        {/* TAB 1: Dual Pane Explorer */}
        {activeTab === 'explorer' && (
          <div className="space-y-6">
            <div className={`grid grid-cols-1 ${dualPane ? 'lg:grid-cols-2' : ''} gap-6`}>
              {renderPane(leftPane, 'left')}
              {dualPane && renderPane(rightPane, 'right')}
            </div>

            {showQuickLook && previewData && (
              <section className="p-6 rounded-xl border border-border-primary bg-surface space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-3 border-b border-border-primary pb-3">
                  <div>
                    <h3 className="font-heritage text-base font-bold text-primary">
                      Quick Look Preview — {previewData.name}
                    </h3>
                    <div className="text-xs font-mono text-tertiary tabular-nums">
                      {previewData.path} · {formatBytes(previewData.size)} · {previewData.encoding} · {previewData.lineCount} lines
                      {previewData.sha256 ? ` · SHA256 ${previewData.sha256}` : ''}
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => setShowQuickLook(false)}
                    className="px-3 py-1.5 rounded-lg border border-border-primary text-xs font-semibold text-secondary hover:text-primary"
                  >
                    Close Preview (Esc)
                  </button>
                </div>
                <pre className="p-4 rounded-lg bg-slate-950 text-slate-100 font-mono text-xs overflow-x-auto max-h-96 leading-relaxed">
                  {previewData.content}
                </pre>
              </section>
            )}
          </div>
        )}

        {/* TAB 2: Multi-Mode Indexed Search */}
        {activeTab === 'search' && (
          <div className="space-y-6">
            <section className="p-6 rounded-xl border border-border-primary bg-surface space-y-4">
              <div>
                <h2 className="font-heritage text-lg font-bold text-primary">
                  Rusty-Files Multi-Threaded File &amp; Content Search Indexer
                </h2>
                <p className="text-xs text-secondary mt-1">
                  Search indexed workspace trees using Exact, Fuzzy, Regex, Glob patterns, or Full-Text Content scanning with depth-aware relevance ranking.
                </p>
              </div>

              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  runSearch();
                }}
                className="grid grid-cols-1 md:grid-cols-12 gap-3 pt-2"
              >
                <div className="md:col-span-5">
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Query (e.g. RustyFiles, *.tsx, /api/skydive)..."
                    className="w-full px-3.5 py-2.5 rounded-lg border border-border-primary bg-bg-app font-mono text-xs text-primary"
                  />
                </div>
                <div className="md:col-span-3">
                  <select
                    value={searchMode}
                    onChange={(e) => setSearchMode(e.target.value as any)}
                    className="w-full px-3 py-2.5 rounded-lg border border-border-primary bg-bg-app text-xs font-semibold text-primary"
                  >
                    <option value="fuzzy">Fuzzy Subsequence</option>
                    <option value="exact">Exact Match</option>
                    <option value="regex">Regular Expression</option>
                    <option value="glob">Glob Pattern (*.tsx)</option>
                    <option value="content">Full-Text Content Scan</option>
                  </select>
                </div>
                <div className="md:col-span-2">
                  <input
                    type="text"
                    value={extFilter}
                    onChange={(e) => setExtFilter(e.target.value)}
                    placeholder="Ext filter (ts, tsx)"
                    className="w-full px-3 py-2.5 rounded-lg border border-border-primary bg-bg-app font-mono text-xs text-primary"
                  />
                </div>
                <div className="md:col-span-2">
                  <button
                    type="submit"
                    disabled={loading}
                    className="w-full py-2.5 px-4 rounded-lg bg-accent text-white text-xs font-semibold hover:opacity-90"
                  >
                    Search Index
                  </button>
                </div>
              </form>

              {searchData && (
                <div className="space-y-3 border-t border-border-primary pt-4">
                  <div className="text-xs font-mono text-tertiary tabular-nums">
                    Indexed {searchData.indexedCount} files · Found {searchData.results?.length || 0} matches in {searchData.durationMs} ms ({searchData.mode} mode)
                  </div>
                  <div className="overflow-x-auto">
                    <table className="w-full text-left border-collapse">
                      <thead>
                        <tr className="border-b border-border-primary text-xs text-tertiary">
                          <th className="py-2 pr-4 font-semibold">Path</th>
                          <th className="py-2 pr-4 font-semibold">Ext</th>
                          <th className="py-2 pr-4 font-semibold text-right">Size</th>
                          <th className="py-2 pr-4 font-semibold text-right">Score</th>
                          <th className="py-2 font-semibold text-right">Action</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-border-primary text-xs">
                        {(searchData.results || []).map((r: any) => (
                          <tr key={r.relPath} className="hover:bg-hover-subtle">
                            <td className="py-2.5 pr-4">
                              <div className="font-mono text-primary">{r.relPath}</div>
                              {r.snippet && (
                                <div className="text-[11px] font-mono text-tertiary truncate max-w-xl mt-0.5">
                                  {r.snippet}
                                </div>
                              )}
                            </td>
                            <td className="py-2.5 pr-4 font-mono text-secondary">{r.ext}</td>
                            <td className="py-2.5 pr-4 font-mono text-right tabular-nums text-secondary">
                              {formatBytes(r.size)}
                            </td>
                            <td className="py-2.5 pr-4 font-mono text-right tabular-nums text-primary">{r.score}</td>
                            <td className="py-2.5 text-right">
                              <button
                                type="button"
                                onClick={() => {
                                  openQuickLook(r.relPath);
                                  setActiveTab('explorer');
                                }}
                                className="text-xs font-semibold text-accent hover:underline"
                              >
                                Quick Look
                              </button>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              )}
            </section>
          </div>
        )}

        {/* TAB 3: rarchive & Undo Stack */}
        {activeTab === 'rarchive' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            <section className="lg:col-span-6 p-6 rounded-xl border border-border-primary bg-surface space-y-4">
              <div>
                <h2 className="font-heritage text-lg font-bold text-primary">
                  rarchive Native Archive Engine (RAR5 / ZIP / TAR.ZST)
                </h2>
                <p className="text-xs text-secondary mt-1">
                  Zero-freeze multi-threaded archive extraction and transparent folder mounting inside the explorer.
                </p>
              </div>
              <div className="divide-y divide-border-primary">
                {(ferryData?.archives || []).map((arc: any) => (
                  <div key={arc.name} className="py-4 flex flex-wrap items-center justify-between gap-4">
                    <div>
                      <div className="text-sm font-mono font-semibold text-primary">{arc.name}</div>
                      <div className="text-xs font-mono text-tertiary tabular-nums">
                        {arc.format} · {arc.entriesCount} entries · {formatBytes(arc.compressedBytes)} compressed ({arc.ratio})
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => {
                          loadDirectory('right', arc.name);
                          setActiveTab('explorer');
                        }}
                        className="px-3 py-1.5 rounded-lg border border-border-primary text-xs font-semibold text-primary hover:bg-hover-subtle"
                      >
                        Mount as Folder
                      </button>
                      <button
                        type="button"
                        onClick={() => handleIoTask('extract-rarchive', arc.name)}
                        className="px-3 py-1.5 rounded-lg bg-accent text-white text-xs font-semibold hover:opacity-90"
                      >
                        Extract (10x Async)
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </section>

            <section className="lg:col-span-6 p-6 rounded-xl border border-border-primary bg-surface space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="font-heritage text-base font-bold text-primary">Non-Blocking I/O &amp; Undo Stack</h3>
                  <div className="text-xs text-tertiary">Atomic file operations reversible in one click</div>
                </div>
                <button
                  type="button"
                  onClick={() => handleIoTask('undo')}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-border-primary text-xs font-semibold text-primary hover:bg-hover-subtle"
                >
                  <RotateCcwIcon className="w-3.5 h-3.5" />
                  <span>Undo Latest</span>
                </button>
              </div>
              <div className="divide-y divide-border-primary">
                {(ferryData?.undoStack || []).map((tx: any) => (
                  <div key={tx.id} className="py-3 flex items-center justify-between gap-4">
                    <div>
                      <div className="text-xs font-mono font-semibold text-primary">{tx.op}</div>
                      <div className="text-xs text-secondary">{tx.detail}</div>
                      <div className="text-[11px] font-mono text-tertiary">{tx.timestamp}</div>
                    </div>
                    <span
                      className={`text-xs font-semibold ${
                        tx.reverted ? 'text-tertiary line-through' : 'text-emerald-700 dark:text-emerald-400'
                      }`}
                    >
                      {tx.reverted ? 'Reverted' : 'Committed'}
                    </span>
                  </div>
                ))}
              </div>
            </section>
          </div>
        )}

        {/* TAB 4: Bulk Rename */}
        {activeTab === 'rename' && (
          <div className="space-y-6">
            <section className="p-6 rounded-xl border border-border-primary bg-surface space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-4">
                <div>
                  <h2 className="font-heritage text-lg font-bold text-primary">
                    Bulk Rename Utility &amp; Pattern Transformer
                  </h2>
                  <p className="text-xs text-secondary mt-1">
                    Preview regex replacements, prefixes, and sequential numbering (`{'{n}'}`) across active explorer files before committing to the undo stack.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => computeBulkRename(true)}
                  className="px-4 py-2 rounded-lg bg-accent text-white text-xs font-semibold hover:opacity-90"
                >
                  Stage Rename Transaction
                </button>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-5 gap-3 pt-2">
                <div>
                  <label className="block text-xs font-semibold text-secondary mb-1">Prefix</label>
                  <input
                    type="text"
                    value={renamePrefix}
                    onChange={(e) => setRenamePrefix(e.target.value)}
                    placeholder="e.g. Bharat_"
                    className="w-full px-3 py-2 rounded-lg border border-border-primary bg-bg-app font-mono text-xs text-primary"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-secondary mb-1">Find</label>
                  <input
                    type="text"
                    value={renameFind}
                    onChange={(e) => setRenameFind(e.target.value)}
                    className="w-full px-3 py-2 rounded-lg border border-border-primary bg-bg-app font-mono text-xs text-primary"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-secondary mb-1">Replace With</label>
                  <input
                    type="text"
                    value={renameReplace}
                    onChange={(e) => setRenameReplace(e.target.value)}
                    className="w-full px-3 py-2 rounded-lg border border-border-primary bg-bg-app font-mono text-xs text-primary"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-secondary mb-1">Suffix (`{'{n}'}` index)</label>
                  <input
                    type="text"
                    value={renameSuffix}
                    onChange={(e) => setRenameSuffix(e.target.value)}
                    className="w-full px-3 py-2 rounded-lg border border-border-primary bg-bg-app font-mono text-xs text-primary"
                  />
                </div>
                <div className="flex items-end">
                  <button
                    type="button"
                    onClick={() => setRenameRegex(!renameRegex)}
                    className={`w-full py-2 px-3 rounded-lg border text-xs font-semibold ${
                      renameRegex
                        ? 'border-accent bg-accent/10 text-accent'
                        : 'border-border-primary bg-bg-app text-secondary'
                    }`}
                  >
                    Regex Mode: {renameRegex ? 'ON' : 'OFF'}
                  </button>
                </div>
              </div>

              <div className="overflow-x-auto border-t border-border-primary pt-4">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="border-b border-border-primary text-xs text-tertiary">
                      <th className="py-2 pr-4 font-semibold">Original Filename</th>
                      <th className="py-2 pr-4 font-semibold">Transformed Preview</th>
                      <th className="py-2 font-semibold text-right">Diff</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-border-primary text-xs font-mono">
                    {renamePreviews.map((row) => (
                      <tr key={row.original}>
                        <td className="py-2.5 pr-4 text-secondary">{row.original}</td>
                        <td className="py-2.5 pr-4 text-primary font-semibold">{row.renamed}</td>
                        <td className="py-2.5 text-right">
                          <span className={row.changed ? 'text-amber-600 dark:text-amber-400' : 'text-tertiary'}>
                            {row.changed ? 'Modified' : 'Unchanged'}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </section>
          </div>
        )}

        {/* TAB 5: Ferry Encrypted LAN & TUS 1.0 */}
        {activeTab === 'ferry' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            <section className="lg:col-span-6 p-6 rounded-xl border border-border-primary bg-surface space-y-4">
              <div>
                <h2 className="font-heritage text-lg font-bold text-primary">
                  Ferry Encrypted LAN Sharing (X25519 + ChaCha20-Poly1305)
                </h2>
                <p className="text-xs text-secondary mt-1">
                  Discover local workstations over mDNS and stream encrypted files directly peer-to-peer with resumable TUS 1.0 chunking.
                </p>
              </div>

              <div className="divide-y divide-border-primary">
                {(ferryData?.peers || []).map((peer: any) => (
                  <div key={peer.id} className="py-3.5 flex flex-wrap items-center justify-between gap-3">
                    <div>
                      <div className="text-xs font-semibold text-primary">{peer.name}</div>
                      <div className="text-xs font-mono text-tertiary">
                        {peer.ip} · {peer.os} · Code {peer.code}
                      </div>
                      <div className="text-[11px] font-mono text-secondary">{peer.cipher}</div>
                    </div>
                    <button
                      type="button"
                      onClick={() => handleFerryAction('pair', peer.id)}
                      className={`px-3.5 py-1.5 rounded-lg border text-xs font-semibold ${
                        peer.connected
                          ? 'border-emerald-600/40 bg-emerald-500/10 text-emerald-700 dark:text-emerald-400'
                          : 'border-border-primary bg-bg-app text-primary hover:bg-hover-subtle'
                      }`}
                    >
                      {peer.connected ? 'Paired & Ready' : 'Pair Peer'}
                    </button>
                  </div>
                ))}
              </div>
            </section>

            <section className="lg:col-span-6 p-6 rounded-xl border border-border-primary bg-surface space-y-4">
              <h3 className="font-heritage text-base font-bold text-primary">TUS 1.0 Resumable &amp; LAN Transfers</h3>
              <div className="flex flex-wrap gap-2">
                <input
                  type="text"
                  value={transferFile}
                  onChange={(e) => setTransferFile(e.target.value)}
                  className="flex-1 px-3 py-2 rounded-lg border border-border-primary bg-bg-app font-mono text-xs text-primary"
                  placeholder="Workspace file to send..."
                />
                <select
                  value={selectedPeerId}
                  onChange={(e) => setSelectedPeerId(e.target.value)}
                  className="px-3 py-2 rounded-lg border border-border-primary bg-bg-app text-xs text-primary"
                >
                  {(ferryData?.peers || []).map((p: any) => (
                    <option key={p.id} value={p.id}>
                      {p.name}
                    </option>
                  ))}
                </select>
                <button
                  type="button"
                  onClick={() => handleFerryAction('send', selectedPeerId)}
                  className="px-4 py-2 rounded-lg bg-accent text-white text-xs font-semibold hover:opacity-90"
                >
                  Send Encrypted
                </button>
              </div>

              <div className="divide-y divide-border-primary border-t border-border-primary pt-2">
                {(ferryData?.transfers || []).map((tr: any) => (
                  <div key={tr.id} className="py-3 flex items-center justify-between gap-4 text-xs">
                    <div>
                      <div className="font-mono font-semibold text-primary">{tr.fileName}</div>
                      <div className="font-mono text-tertiary tabular-nums">
                        Peer: {tr.peer} · {formatBytes(tr.sizeBytes)} · {tr.speedMbps} Mbps · {tr.protocol}
                      </div>
                    </div>
                    <span className="font-semibold text-emerald-700 dark:text-emerald-400">{tr.status}</span>
                  </div>
                ))}
              </div>
            </section>
          </div>
        )}
      </main>

      {/* Command Palette Modal (Ctrl+K) */}
      {showPalette && (
        <div
          className="fixed inset-0 z-50 bg-black/50 flex items-start justify-center pt-24 px-4"
          onClick={() => setShowPalette(false)}
        >
          <div
            className="w-full max-w-lg rounded-xl border border-border-primary bg-surface shadow-xl overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="p-3 border-b border-border-primary">
              <input
                type="text"
                autoFocus
                value={paletteQuery}
                onChange={(e) => setPaletteQuery(e.target.value)}
                placeholder="Type a RustyFiles command..."
                className="w-full px-3 py-2 rounded-lg bg-bg-app border border-border-primary text-xs text-primary focus:outline-none"
              />
            </div>
            <div className="divide-y divide-border-primary max-h-72 overflow-y-auto">
              {paletteCommands.map((cmd) => (
                <button
                  key={cmd.label}
                  type="button"
                  onClick={() => {
                    cmd.action();
                    setShowPalette(false);
                  }}
                  className="w-full px-4 py-3 text-left text-xs font-medium text-primary hover:bg-hover-subtle transition-colors"
                >
                  {cmd.label}
                </button>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
