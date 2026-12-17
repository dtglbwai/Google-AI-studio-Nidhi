import React, { useEffect, useMemo, useState } from 'react';
import {
  ArrowLeftIcon,
  ArrowRightIcon,
  BookOpenIcon,
  CheckIcon,
  CopyIcon,
  DatabaseIcon,
  FileCodeIcon,
  FileTextIcon,
  FolderIcon,
  GitCompareIcon,
  PlayIcon,
  PlusIcon,
  RefreshCwIcon,
  RotateCcwIcon,
  SaveIcon,
  TerminalIcon,
  Trash2Icon,
} from 'lucide-react';

interface ContextHarnessViewProps {
  onBack: () => void;
}

type HarnessFolder = 'root' | 'prompts' | 'tools' | 'data' | 'output';

interface HarnessFile {
  path: string;
  folder: HarnessFolder;
  language: string;
  description: string;
  content: string;
  updatedAt: string;
  sizeBytes: number;
  lineCount: number;
}

interface HarnessRunResult {
  question: string;
  modelUsed: string;
  selectedPrompts: string[];
  trustedDataRead: string[];
  executedTools: Array<{
    tool: string;
    command: string;
    stdout: string;
    durationMs: number;
  }>;
  trace: Array<{
    step: number;
    action: string;
    target: string;
    detail: string;
  }>;
  outputPath: string;
  responseMarkdown: string;
}

interface PipeResult {
  inputPath: string;
  commandLine: string;
  stages: Array<{
    stage: string;
    command: string;
    linesIn: number;
    linesOut: number;
    preview: string;
  }>;
  finalOutput: string;
  outputSavedPath?: string;
}

interface ComparisonPayload {
  workflows: Array<{
    id: string;
    title: string;
    question: string;
    oldWayCode: string;
    harnessFiles: string[];
    linesSaved: string;
  }>;
  pillars: Array<{
    id: string;
    year: string;
    title: string;
    author: string;
    coreMaxim: string;
    whyItReplacesAgents: string;
    checklist: string[];
  }>;
}

const STARTER_QUESTIONS = [
  'Audit vendor invoices for duplicates and unapproved spend above policy limits.',
  'Which customer accounts carry high churn risk before upcoming renewals?',
  'Review production API endpoints against our corporate security policy.',
  'Run a full cross-folder executive audit across invoices, churn ARR, and API compliance.',
];

const PIPE_STAGE_CATALOG = [
  { id: 'grep', label: 'grep -i', summary: 'Filter lines matching a case-insensitive pattern' },
  { id: 'sort-dedupe', label: 'sort -u', summary: 'Sort rows and eliminate exact duplicate lines' },
  { id: 'csv-anomalies', label: 'tools/csv-audit.sh', summary: 'Check policy spend breaches and duplicate IDs' },
  { id: 'csv-sum', label: 'awk ledger sum', summary: 'Sum numeric CSV amounts grouped by status' },
  { id: 'json-summary', label: 'jq stream', summary: 'Flatten JSON records into one-line log entries' },
  { id: 'redact-pii', label: 'tools/redact-pii.sh', summary: 'Mask emails, phone numbers, and API keys' },
  { id: 'wc-stats', label: 'wc -l -w -c', summary: 'Prepend exact line, word, and byte counts' },
];

const FOLDER_GROUPS: Array<{ key: HarnessFolder; label: string; subtitle: string }> = [
  { key: 'root', label: 'Harness Manifests', subtitle: 'CLAUDE.md · AGENTS.md' },
  { key: 'prompts', label: 'prompts/', subtitle: 'Instructions & checklists' },
  { key: 'tools', label: 'tools/', subtitle: 'Deterministic scripts' },
  { key: 'data', label: 'data/', subtitle: 'Trusted source files' },
  { key: 'output', label: 'output/', subtitle: 'Generated deliverables' },
];

export const ContextHarnessView: React.FC<ContextHarnessViewProps> = ({ onBack }) => {
  const [activeTab, setActiveTab] = useState<'harness' | 'pipe' | 'compare' | 'principles'>('harness');

  // Workspace file tree state
  const [files, setFiles] = useState<HarnessFile[]>([]);
  const [counts, setCounts] = useState<Record<HarnessFolder, number>>({
    root: 0,
    prompts: 0,
    tools: 0,
    data: 0,
    output: 0,
  });
  const [selectedPath, setSelectedPath] = useState<string>('CLAUDE.md');
  const [editorDraft, setEditorDraft] = useState<string>('');
  const [isDirty, setIsDirty] = useState(false);
  const [savingFile, setSavingFile] = useState(false);
  const [fileFeedback, setFileFeedback] = useState<string | null>(null);

  // Create new file form
  const [showNewFileForm, setShowNewFileForm] = useState(false);
  const [newFileFolder, setNewFileFolder] = useState<'prompts' | 'tools' | 'data'>('prompts');
  const [newFileName, setNewFileName] = useState('');

  // Harness execution state
  const [question, setQuestion] = useState(STARTER_QUESTIONS[0]);
  const [runningHarness, setRunningHarness] = useState(false);
  const [runResult, setRunResult] = useState<HarnessRunResult | null>(null);
  const [runError, setRunError] = useState<string | null>(null);

  // Unix Pipe Composer state
  const [pipeInputPath, setPipeInputPath] = useState('data/vendor-invoices.csv');
  const [pipeStages, setPipeStages] = useState<string[]>(['csv-anomalies', 'redact-pii', 'wc-stats']);
  const [pipeFilterPattern, setPipeFilterPattern] = useState('pending');
  const [pipeOutputFile, setPipeOutputFile] = useState('');
  const [runningPipe, setRunningPipe] = useState(false);
  const [pipeResult, setPipeResult] = useState<PipeResult | null>(null);

  // Comparison & First Principles state
  const [comparison, setComparison] = useState<ComparisonPayload | null>(null);
  const [selectedWorkflowId, setSelectedWorkflowId] = useState('invoice-audit');
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const selectedFile = useMemo(
    () => files.find((f) => f.path === selectedPath) || null,
    [files, selectedPath]
  );

  const loadFiles = async (keepSelection = true) => {
    try {
      const res = await fetch('/api/harness/files');
      const data = await res.json();
      const loaded: HarnessFile[] = data.files || [];
      setFiles(loaded);
      if (data.counts) setCounts(data.counts);
      const targetPath =
        keepSelection && loaded.some((f) => f.path === selectedPath)
          ? selectedPath
          : loaded[0]?.path || 'CLAUDE.md';
      setSelectedPath(targetPath);
      const targetFile = loaded.find((f) => f.path === targetPath);
      if (targetFile) {
        setEditorDraft(targetFile.content);
        setIsDirty(false);
      }
    } catch (err) {
      console.error('Failed to load harness files:', err);
    }
  };

  useEffect(() => {
    loadFiles(false);
    fetch('/api/harness/comparison')
      .then((r) => r.json())
      .then((d) => setComparison(d))
      .catch((e) => console.error('Failed to load comparison data:', e));
  }, []);

  const handleSelectFile = (file: HarnessFile) => {
    setSelectedPath(file.path);
    setEditorDraft(file.content);
    setIsDirty(false);
    setFileFeedback(null);
  };

  const handleSaveFile = async () => {
    if (!selectedPath) return;
    try {
      setSavingFile(true);
      setFileFeedback(null);
      const res = await fetch('/api/harness/files', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ path: selectedPath, content: editorDraft }),
      });
      const data = await res.json();
      if (!res.ok) {
        setFileFeedback(data.error || 'Could not save file.');
        return;
      }
      setFiles(data.files || []);
      if (data.counts) setCounts(data.counts);
      setIsDirty(false);
      setFileFeedback(`Saved ${selectedPath}`);
    } catch (err) {
      setFileFeedback('Network error while saving file.');
    } finally {
      setSavingFile(false);
    }
  };

  const handleCreateFile = async (e: React.FormEvent) => {
    e.preventDefault();
    const cleanName = newFileName.trim().replace(/^\/+/, '');
    if (!cleanName) return;
    const fullPath = `${newFileFolder}/${cleanName}`;
    const starterContent =
      newFileFolder === 'prompts'
        ? `# ${cleanName.replace(/\.md$/, '')} Instructions\n\n1. Inspect trusted files in \`data/\`.\n2. Execute deterministic scripts in \`tools/\`.\n3. Write verified findings to \`output/\`.`
        : newFileFolder === 'tools'
        ? `#!/usr/bin/env bash\nset -euo pipefail\n# Plain deterministic software filter\ncat "\${1:-data/vendor-invoices.csv}" | wc -l`
        : `# Trusted Dataset: ${cleanName}\nkey,value\nsample,100`;

    try {
      const res = await fetch('/api/harness/files', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ path: fullPath, content: starterContent }),
      });
      const data = await res.json();
      if (res.ok) {
        setFiles(data.files || []);
        if (data.counts) setCounts(data.counts);
        setSelectedPath(fullPath);
        setEditorDraft(starterContent);
        setIsDirty(false);
        setNewFileName('');
        setShowNewFileForm(false);
        setFileFeedback(`Created ${fullPath}`);
      }
    } catch (err) {
      console.error('Create file error:', err);
    }
  };

  const handleDeleteFile = async (filePath: string) => {
    try {
      const res = await fetch('/api/harness/files', {
        method: 'DELETE',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ path: filePath }),
      });
      const data = await res.json();
      if (res.ok) {
        const remaining: HarnessFile[] = data.files || [];
        setFiles(remaining);
        if (data.counts) setCounts(data.counts);
        const fallback = remaining[0];
        if (fallback) {
          setSelectedPath(fallback.path);
          setEditorDraft(fallback.content);
          setIsDirty(false);
        }
      }
    } catch (err) {
      console.error('Delete file error:', err);
    }
  };

  const handleResetWorkspace = async () => {
    try {
      const res = await fetch('/api/harness/reset', { method: 'POST' });
      const data = await res.json();
      if (res.ok) {
        const loaded: HarnessFile[] = data.files || [];
        setFiles(loaded);
        if (data.counts) setCounts(data.counts);
        setSelectedPath('CLAUDE.md');
        const claude = loaded.find((f) => f.path === 'CLAUDE.md');
        if (claude) setEditorDraft(claude.content);
        setIsDirty(false);
        setRunResult(null);
        setPipeResult(null);
        setFileFeedback('Workspace reset to defaults');
      }
    } catch (err) {
      console.error('Reset error:', err);
    }
  };

  const handleRunHarness = async (overrideQuestion?: string) => {
    const qToRun = (overrideQuestion ?? question).trim();
    if (!qToRun) return;
    try {
      setRunningHarness(true);
      setRunError(null);
      if (isDirty) {
        await handleSaveFile();
      }
      const res = await fetch('/api/harness/run', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ question: qToRun }),
      });
      const data = await res.json();
      if (!res.ok) {
        setRunError(data.error || 'Harness run failed.');
        return;
      }
      setRunResult(data);
      if (data.files) {
        setFiles(data.files);
      }
      if (data.counts) {
        setCounts(data.counts);
      }
    } catch (err) {
      setRunError('Failed to execute Context Harness.');
    } finally {
      setRunningHarness(false);
    }
  };

  const handleRunPipe = async () => {
    try {
      setRunningPipe(true);
      const res = await fetch('/api/harness/pipe', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          inputPath: pipeInputPath,
          stages: pipeStages,
          filterPattern: pipeFilterPattern,
          writeOutputPath: pipeOutputFile,
        }),
      });
      const data = await res.json();
      if (res.ok) {
        setPipeResult(data);
        if (data.files) setFiles(data.files);
        if (data.counts) setCounts(data.counts);
      }
    } catch (err) {
      console.error('Pipe execution error:', err);
    } finally {
      setRunningPipe(false);
    }
  };

  const togglePipeStage = (stageId: string) => {
    setPipeStages((prev) =>
      prev.includes(stageId) ? prev.filter((s) => s !== stageId) : [...prev, stageId]
    );
  };

  const handleCopy = (id: string, text: string) => {
    navigator.clipboard.writeText(text);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 1800);
  };

  const dataFiles = useMemo(() => files.filter((f) => f.folder === 'data' || f.folder === 'output'), [files]);
  const selectedWorkflow = useMemo(
    () => comparison?.workflows.find((w) => w.id === selectedWorkflowId) || comparison?.workflows[0] || null,
    [comparison, selectedWorkflowId]
  );

  return (
    <div className="min-h-screen bg-bg-app text-primary flex flex-col font-sans">
      {/* Header */}
      <header className="bg-surface border-b border-border-primary px-6 py-4 flex items-center justify-between sticky top-0 z-30">
        <div className="flex items-center gap-4">
          <button
            onClick={onBack}
            className="p-2 rounded-lg bg-bg-app border border-border-primary text-secondary hover:text-primary transition-colors"
            title="Return to Dashboard"
          >
            <ArrowLeftIcon className="w-5 h-5" />
          </button>
          <div>
            <div className="flex items-center gap-2.5 flex-wrap">
              <h1 className="text-xl font-bold tracking-tight text-primary">Context Harness Studio</h1>
              <span className="text-xs font-mono text-tertiary">·</span>
              <span className="text-xs font-medium text-secondary">
                Folder-First Context (Prompts, Tools, Trusted Data)
              </span>
            </div>
            <p className="text-xs text-secondary mt-0.5">
              One model + inspectable folders replaces hardcoded per-workflow AI agent code.
            </p>
          </div>
        </div>

        <div className="hidden md:flex items-center gap-4 text-xs text-secondary tabular-nums">
          <span>{counts.prompts} prompts</span>
          <span className="text-tertiary">·</span>
          <span>{counts.tools} tools</span>
          <span className="text-tertiary">·</span>
          <span>{counts.data} trusted data</span>
          <span className="text-tertiary">·</span>
          <span className="font-semibold text-primary">{counts.output} output</span>
        </div>
      </header>

      <main className="flex-1 max-w-7xl w-full mx-auto px-6 py-6 space-y-6">
        {/* Tabs */}
        <div className="flex items-center border-b border-border-primary gap-6 overflow-x-auto pb-0.5">
          <button
            onClick={() => setActiveTab('harness')}
            className={`pb-3 text-sm font-semibold border-b-2 whitespace-nowrap transition-colors flex items-center gap-2 ${
              activeTab === 'harness'
                ? 'border-amber-600 text-amber-700 dark:text-amber-400'
                : 'border-transparent text-secondary hover:text-primary'
            }`}
          >
            <FolderIcon className="w-4 h-4" />
            01. Context Folders & Harness
          </button>
          <button
            onClick={() => setActiveTab('pipe')}
            className={`pb-3 text-sm font-semibold border-b-2 whitespace-nowrap transition-colors flex items-center gap-2 ${
              activeTab === 'pipe'
                ? 'border-amber-600 text-amber-700 dark:text-amber-400'
                : 'border-transparent text-secondary hover:text-primary'
            }`}
          >
            <TerminalIcon className="w-4 h-4" />
            02. Unix Pipe Composer
          </button>
          <button
            onClick={() => setActiveTab('compare')}
            className={`pb-3 text-sm font-semibold border-b-2 whitespace-nowrap transition-colors flex items-center gap-2 ${
              activeTab === 'compare'
                ? 'border-amber-600 text-amber-700 dark:text-amber-400'
                : 'border-transparent text-secondary hover:text-primary'
            }`}
          >
            <GitCompareIcon className="w-4 h-4" />
            03. Old Way vs. Folder Harness
          </button>
          <button
            onClick={() => setActiveTab('principles')}
            className={`pb-3 text-sm font-semibold border-b-2 whitespace-nowrap transition-colors flex items-center gap-2 ${
              activeTab === 'principles'
                ? 'border-amber-600 text-amber-700 dark:text-amber-400'
                : 'border-transparent text-secondary hover:text-primary'
            }`}
          >
            <BookOpenIcon className="w-4 h-4" />
            04. Ten-Year First Principles
          </button>
        </div>

        {/* =========================================================================
            TAB 1: CONTEXT FOLDERS & HARNESS RUNNER
        ========================================================================= */}
        {activeTab === 'harness' && (
          <div className="space-y-6">
            {/* Single-Model Prompt Runner Bar */}
            <section className="bg-surface border border-border-primary rounded-xl p-5 space-y-4">
              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
                <div>
                  <h2 className="text-base font-bold text-primary">Ask One General Model Across Your Folders</h2>
                  <p className="text-xs text-secondary mt-0.5">
                    The harness reads CLAUDE.md, loads only matching prompts/, executes deterministic scripts in tools/ against data/, and writes the answer into output/.
                  </p>
                </div>
                <button
                  onClick={handleResetWorkspace}
                  className="self-start sm:self-auto px-3 py-1.5 rounded-lg border border-border-primary bg-bg-app text-xs font-medium text-secondary hover:text-primary flex items-center gap-1.5 transition-colors"
                >
                  <RotateCcwIcon className="w-3.5 h-3.5" />
                  Reset Folders
                </button>
              </div>

              <div className="flex flex-col sm:flex-row gap-3">
                <input
                  type="text"
                  value={question}
                  onChange={(e) => setQuestion(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter') handleRunHarness();
                  }}
                  placeholder="Ask a question across prompts/, tools/, and data/..."
                  className="flex-1 bg-bg-app border border-border-primary rounded-lg px-4 py-2.5 text-sm text-primary focus:outline-none focus:border-amber-600"
                />
                <button
                  onClick={() => handleRunHarness()}
                  disabled={runningHarness || !question.trim()}
                  className="px-5 py-2.5 rounded-lg bg-amber-600 hover:bg-amber-700 disabled:opacity-50 text-white text-sm font-semibold flex items-center justify-center gap-2 transition-colors shrink-0"
                >
                  {runningHarness ? (
                    <RefreshCwIcon className="w-4 h-4 animate-spin" />
                  ) : (
                    <PlayIcon className="w-4 h-4" />
                  )}
                  Run Harness
                </button>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2.5">
                {STARTER_QUESTIONS.map((qText, idx) => (
                  <button
                    key={idx}
                    onClick={() => {
                      setQuestion(qText);
                      handleRunHarness(qText);
                    }}
                    className="text-left p-3 rounded-lg bg-bg-app border border-border-primary hover:border-amber-600/50 text-xs text-secondary hover:text-primary transition-colors"
                  >
                    <div className="font-semibold text-primary mb-1">Preset 0{idx + 1}</div>
                    <div className="line-clamp-2">{qText}</div>
                  </button>
                ))}
              </div>

              {runError && (
                <div className="text-xs text-rose-600 dark:text-rose-400 bg-rose-500/10 border border-rose-500/20 rounded-lg px-3 py-2">
                  {runError}
                </div>
              )}
            </section>

            {/* Folder Tree + Editor + Execution Trace */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
              {/* Left Column: Folder Explorer */}
              <aside className="lg:col-span-4 bg-surface border border-border-primary rounded-xl p-4 space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold uppercase tracking-wider text-secondary">Workspace Files</span>
                  <button
                    onClick={() => setShowNewFileForm((v) => !v)}
                    className="text-xs font-semibold text-amber-700 dark:text-amber-400 hover:underline flex items-center gap-1"
                  >
                    <PlusIcon className="w-3.5 h-3.5" />
                    New File
                  </button>
                </div>

                {showNewFileForm && (
                  <form
                    onSubmit={handleCreateFile}
                    className="p-3 rounded-lg bg-bg-app border border-border-primary space-y-2.5"
                  >
                    <div className="flex gap-2">
                      <select
                        value={newFileFolder}
                        onChange={(e) => setNewFileFolder(e.target.value as 'prompts' | 'tools' | 'data')}
                        className="bg-surface border border-border-primary rounded-md px-2 py-1.5 text-xs text-primary"
                      >
                        <option value="prompts">prompts/</option>
                        <option value="tools">tools/</option>
                        <option value="data">data/</option>
                      </select>
                      <input
                        type="text"
                        value={newFileName}
                        onChange={(e) => setNewFileName(e.target.value)}
                        placeholder="filename.md"
                        className="flex-1 bg-surface border border-border-primary rounded-md px-2.5 py-1.5 text-xs text-primary focus:outline-none focus:border-amber-600"
                      />
                    </div>
                    <div className="flex justify-end gap-2">
                      <button
                        type="button"
                        onClick={() => setShowNewFileForm(false)}
                        className="px-2.5 py-1 text-xs text-secondary hover:text-primary"
                      >
                        Cancel
                      </button>
                      <button
                        type="submit"
                        className="px-3 py-1 rounded-md bg-amber-600 text-white text-xs font-semibold"
                      >
                        Create
                      </button>
                    </div>
                  </form>
                )}

                <div className="space-y-4 max-h-[540px] overflow-y-auto pr-1">
                  {FOLDER_GROUPS.map((group) => {
                    const groupFiles = files.filter((f) => f.folder === group.key);
                    return (
                      <div key={group.key} className="space-y-1">
                        <div className="flex items-center justify-between px-1 text-[11px] font-semibold text-tertiary">
                          <span>{group.label}</span>
                          <span className="tabular-nums">{groupFiles.length}</span>
                        </div>
                        {groupFiles.map((file) => {
                          const isSelected = file.path === selectedPath;
                          const shortName =
                            file.folder === 'root' ? file.path : file.path.replace(`${file.folder}/`, '');
                          return (
                            <button
                              key={file.path}
                              onClick={() => handleSelectFile(file)}
                              className={`w-full text-left px-2.5 py-2 rounded-lg text-xs transition-colors flex items-center justify-between gap-2 ${
                                isSelected
                                  ? 'bg-amber-500/12 text-primary font-semibold border border-amber-500/30'
                                  : 'text-secondary hover:text-primary hover:bg-bg-app border border-transparent'
                              }`}
                            >
                              <span className="flex items-center gap-2 min-w-0">
                                {file.folder === 'tools' ? (
                                  <FileCodeIcon className="w-3.5 h-3.5 shrink-0 text-sky-600 dark:text-sky-400" />
                                ) : file.folder === 'data' ? (
                                  <DatabaseIcon className="w-3.5 h-3.5 shrink-0 text-emerald-600 dark:text-emerald-400" />
                                ) : (
                                  <FileTextIcon className="w-3.5 h-3.5 shrink-0 text-amber-600 dark:text-amber-400" />
                                )}
                                <span className="truncate font-mono">{shortName}</span>
                              </span>
                              <span className="text-[11px] text-tertiary tabular-nums shrink-0">
                                {file.lineCount}L
                              </span>
                            </button>
                          );
                        })}
                      </div>
                    );
                  })}
                </div>
              </aside>

              {/* Right Column: Live File Editor + Harness Run Trace */}
              <div className="lg:col-span-8 space-y-6">
                {/* File Inspector & Live Editor */}
                <section className="bg-surface border border-border-primary rounded-xl overflow-hidden">
                  <div className="px-4 py-3 border-b border-border-primary flex flex-wrap items-center justify-between gap-3 bg-bg-app/50">
                    <div className="min-w-0">
                      <div className="text-sm font-mono font-bold text-primary truncate">
                        {selectedFile?.path || selectedPath}
                      </div>
                      <div className="text-xs text-secondary truncate">
                        {selectedFile?.description || 'Edit file contents — harness reads live edits on next run.'}
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      {fileFeedback && (
                        <span className="text-xs text-emerald-600 dark:text-emerald-400 font-medium">
                          {fileFeedback}
                        </span>
                      )}
                      {selectedFile && selectedFile.folder !== 'root' && (
                        <button
                          onClick={() => handleDeleteFile(selectedFile.path)}
                          className="p-1.5 rounded-md border border-border-primary text-secondary hover:text-rose-600 transition-colors"
                          title="Delete File"
                        >
                          <Trash2Icon className="w-4 h-4" />
                        </button>
                      )}
                      <button
                        onClick={handleSaveFile}
                        disabled={!isDirty || savingFile}
                        className="px-3 py-1.5 rounded-md bg-amber-600 hover:bg-amber-700 disabled:opacity-40 text-white text-xs font-semibold flex items-center gap-1.5 transition-colors"
                      >
                        <SaveIcon className="w-3.5 h-3.5" />
                        {isDirty ? 'Save Edits' : 'Saved'}
                      </button>
                    </div>
                  </div>
                  <textarea
                    value={editorDraft}
                    onChange={(e) => {
                      setEditorDraft(e.target.value);
                      setIsDirty(true);
                      setFileFeedback(null);
                    }}
                    rows={12}
                    spellCheck={false}
                    className="w-full p-4 bg-bg-app text-primary font-mono text-xs leading-relaxed focus:outline-none resize-y"
                  />
                </section>

                {/* Harness Execution Trace & Output Deliverable */}
                {runResult && (
                  <section className="bg-surface border border-border-primary rounded-xl p-5 space-y-5">
                    <div className="flex flex-wrap items-center justify-between gap-2 border-b border-border-primary pb-3">
                      <div>
                        <h3 className="text-sm font-bold text-primary">Execution Trace & Output Artifact</h3>
                        <p className="text-xs text-secondary mt-0.5">
                          {runResult.modelUsed} · {runResult.selectedPrompts.length} prompts ·{' '}
                          {runResult.executedTools.length} deterministic tools · Output written to{' '}
                          <button
                            onClick={() => {
                              const outFile = files.find((f) => f.path === runResult.outputPath);
                              if (outFile) handleSelectFile(outFile);
                            }}
                            className="font-mono font-semibold text-amber-700 dark:text-amber-400 hover:underline"
                          >
                            {runResult.outputPath}
                          </button>
                        </p>
                      </div>
                      <button
                        onClick={() => handleCopy('harness-md', runResult.responseMarkdown)}
                        className="px-3 py-1.5 rounded-lg border border-border-primary bg-bg-app text-xs font-medium text-secondary hover:text-primary flex items-center gap-1.5"
                      >
                        {copiedId === 'harness-md' ? (
                          <CheckIcon className="w-3.5 h-3.5 text-emerald-600" />
                        ) : (
                          <CopyIcon className="w-3.5 h-3.5" />
                        )}
                        Copy Output
                      </button>
                    </div>

                    {/* Step-by-step Trace */}
                    <div className="space-y-2">
                      <div className="text-xs font-semibold uppercase tracking-wider text-secondary">
                        File & Tool Read/Exec Sequence
                      </div>
                      <div className="divide-y divide-border-primary border border-border-primary rounded-lg bg-bg-app">
                        {runResult.trace.map((t) => (
                          <div key={t.step} className="px-3.5 py-2.5 flex flex-col sm:flex-row sm:items-center gap-1 sm:gap-4 text-xs">
                            <span className="font-mono text-tertiary tabular-nums shrink-0">
                              0{t.step} · {t.action}
                            </span>
                            <span className="font-mono font-semibold text-primary shrink-0">{t.target}</span>
                            <span className="text-secondary">{t.detail}</span>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Deterministic Tool Stdout */}
                    {runResult.executedTools.length > 0 && (
                      <div className="space-y-2">
                        <div className="text-xs font-semibold uppercase tracking-wider text-secondary">
                          Plain Software Tool Output (stdout)
                        </div>
                        <div className="space-y-3">
                          {runResult.executedTools.map((tool, i) => (
                            <div key={i} className="border border-border-primary rounded-lg overflow-hidden bg-bg-app">
                              <div className="px-3 py-1.5 border-b border-border-primary flex items-center justify-between text-[11px] font-mono text-secondary">
                                <span>$ {tool.command}</span>
                                <span className="tabular-nums">{tool.durationMs}ms</span>
                              </div>
                              <pre className="p-3 text-xs font-mono text-primary overflow-x-auto whitespace-pre-wrap">
                                {tool.stdout}
                              </pre>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}

                    {/* Final Written Output Markdown */}
                    <div className="space-y-2">
                      <div className="text-xs font-semibold uppercase tracking-wider text-secondary">
                        Written Artifact ({runResult.outputPath})
                      </div>
                      <pre className="p-4 rounded-lg bg-bg-app border border-border-primary text-xs font-mono text-primary overflow-x-auto whitespace-pre-wrap leading-relaxed">
                        {runResult.responseMarkdown}
                      </pre>
                    </div>
                  </section>
                )}
              </div>
            </div>
          </div>
        )}

        {/* =========================================================================
            TAB 2: UNIX PIPE COMPOSER
        ========================================================================= */}
        {activeTab === 'pipe' && (
          <div className="space-y-6">
            <section className="bg-surface border border-border-primary rounded-xl p-5 space-y-5">
              <div>
                <h2 className="text-base font-bold text-primary">Compose Small Deterministic Tools with Stdin/Stdout Pipes</h2>
                <p className="text-xs text-secondary mt-0.5">
                  Unix philosophy in practice: read a trusted file, pass text streams through single-purpose filters, and verify every intermediate line count without LLM guesswork.
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="space-y-1.5">
                  <label className="text-xs font-semibold text-secondary">1. Source File (stdin)</label>
                  <select
                    value={pipeInputPath}
                    onChange={(e) => setPipeInputPath(e.target.value)}
                    className="w-full bg-bg-app border border-border-primary rounded-lg px-3 py-2 text-xs font-mono text-primary"
                  >
                    {dataFiles.map((f) => (
                      <option key={f.path} value={f.path}>
                        {f.path}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs font-semibold text-secondary">grep Pattern (if enabled)</label>
                  <input
                    type="text"
                    value={pipeFilterPattern}
                    onChange={(e) => setPipeFilterPattern(e.target.value)}
                    placeholder="e.g. pending"
                    className="w-full bg-bg-app border border-border-primary rounded-lg px-3 py-2 text-xs font-mono text-primary focus:outline-none focus:border-amber-600"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs font-semibold text-secondary">Optional Save to output/</label>
                  <input
                    type="text"
                    value={pipeOutputFile}
                    onChange={(e) => setPipeOutputFile(e.target.value)}
                    placeholder="e.g. pipe-audit.txt"
                    className="w-full bg-bg-app border border-border-primary rounded-lg px-3 py-2 text-xs font-mono text-primary focus:outline-none focus:border-amber-600"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <div className="text-xs font-semibold text-secondary">2. Toggle Composable Pipeline Filters</div>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2.5">
                  {PIPE_STAGE_CATALOG.map((st) => {
                    const active = pipeStages.includes(st.id);
                    const orderIdx = pipeStages.indexOf(st.id);
                    return (
                      <button
                        key={st.id}
                        onClick={() => togglePipeStage(st.id)}
                        className={`text-left p-3 rounded-lg border transition-colors ${
                          active
                            ? 'bg-amber-500/12 border-amber-500/40 text-primary'
                            : 'bg-bg-app border-border-primary text-secondary hover:text-primary'
                        }`}
                      >
                        <div className="flex items-center justify-between text-xs font-mono font-bold">
                          <span>{st.label}</span>
                          <span className="text-[11px] tabular-nums text-amber-700 dark:text-amber-400">
                            {active ? `Stage ${orderIdx + 1}` : 'Off'}
                          </span>
                        </div>
                        <div className="text-[11px] text-secondary mt-1">{st.summary}</div>
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="flex items-center justify-between pt-2">
                <div className="text-xs font-mono text-secondary truncate">
                  Active stages: {pipeStages.length > 0 ? pipeStages.join(' | ') : '(pass-through cat)'}
                </div>
                <button
                  onClick={handleRunPipe}
                  disabled={runningPipe}
                  className="px-5 py-2 rounded-lg bg-amber-600 hover:bg-amber-700 disabled:opacity-50 text-white text-xs font-semibold flex items-center gap-2 shrink-0"
                >
                  {runningPipe ? (
                    <RefreshCwIcon className="w-3.5 h-3.5 animate-spin" />
                  ) : (
                    <PlayIcon className="w-3.5 h-3.5" />
                  )}
                  Execute Unix Pipe
                </button>
              </div>
            </section>

            {pipeResult && (
              <section className="bg-surface border border-border-primary rounded-xl p-5 space-y-5">
                <div className="p-3 rounded-lg bg-bg-app border border-border-primary font-mono text-xs text-primary overflow-x-auto">
                  $ {pipeResult.commandLine}
                </div>

                {pipeResult.outputSavedPath && (
                  <div className="text-xs text-emerald-600 dark:text-emerald-400 font-medium">
                    Saved final stdout stream to <span className="font-mono">{pipeResult.outputSavedPath}</span>
                  </div>
                )}

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {pipeResult.stages.map((st, idx) => (
                    <div key={idx} className="border border-border-primary rounded-lg bg-bg-app overflow-hidden">
                      <div className="px-3.5 py-2 border-b border-border-primary flex items-center justify-between text-xs font-mono">
                        <span className="font-bold text-primary">
                          [{idx + 1}] {st.command}
                        </span>
                        <span className="text-secondary tabular-nums">
                          {st.linesIn}L <ArrowRightIcon className="w-3 h-3 inline mx-0.5" /> {st.linesOut}L
                        </span>
                      </div>
                      <pre className="p-3 text-[11px] font-mono text-secondary overflow-x-auto max-h-48 whitespace-pre-wrap">
                        {st.preview}
                      </pre>
                    </div>
                  ))}
                </div>

                <div className="space-y-2">
                  <div className="text-xs font-semibold uppercase tracking-wider text-secondary">
                    Final Pipeline Output (stdout)
                  </div>
                  <pre className="p-4 rounded-lg bg-bg-app border border-border-primary text-xs font-mono text-primary overflow-x-auto whitespace-pre-wrap">
                    {pipeResult.finalOutput}
                  </pre>
                </div>
              </section>
            )}
          </div>
        )}

        {/* =========================================================================
            TAB 3: OLD WAY VS. FOLDER HARNESS
        ========================================================================= */}
        {activeTab === 'compare' && comparison && (
          <div className="space-y-6">
            <div className="flex flex-wrap gap-2">
              {comparison.workflows.map((wf) => (
                <button
                  key={wf.id}
                  onClick={() => setSelectedWorkflowId(wf.id)}
                  className={`px-4 py-2 rounded-lg text-xs font-semibold border transition-colors ${
                    selectedWorkflow?.id === wf.id
                      ? 'bg-amber-600 text-white border-amber-600'
                      : 'bg-surface border-border-primary text-secondary hover:text-primary'
                  }`}
                >
                  {wf.title}
                </button>
              ))}
            </div>

            {selectedWorkflow && (
              <div className="space-y-4">
                <div className="bg-surface border border-border-primary rounded-xl p-4 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
                  <div>
                    <div className="text-xs text-secondary">Workflow Question</div>
                    <div className="text-sm font-bold text-primary mt-0.5">"{selectedWorkflow.question}"</div>
                  </div>
                  <div className="text-xs font-mono font-semibold text-emerald-600 dark:text-emerald-400">
                    {selectedWorkflow.linesSaved}
                  </div>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                  {/* Old Way */}
                  <div className="bg-surface border border-border-primary rounded-xl overflow-hidden flex flex-col">
                    <div className="px-4 py-3 border-b border-border-primary bg-bg-app/50 flex items-center justify-between">
                      <div>
                        <div className="text-sm font-bold text-primary">Old Way: Bespoke Agent Code</div>
                        <div className="text-xs text-secondary">
                          Hardwire prompts, tools & data into separate agent classes for every workflow
                        </div>
                      </div>
                    </div>
                    <pre className="p-4 text-xs font-mono text-secondary overflow-x-auto whitespace-pre-wrap leading-relaxed flex-1">
                      {selectedWorkflow.oldWayCode}
                    </pre>
                  </div>

                  {/* Folder Harness */}
                  <div className="bg-surface border border-border-primary rounded-xl overflow-hidden flex flex-col">
                    <div className="px-4 py-3 border-b border-border-primary bg-bg-app/50 flex items-center justify-between">
                      <div>
                        <div className="text-sm font-bold text-primary">Folder Harness: One AI + Folders</div>
                        <div className="text-xs text-secondary">
                          Claude Code / Codex / ATAL Harness reads files dynamically as needed
                        </div>
                      </div>
                      <button
                        onClick={() => {
                          setQuestion(selectedWorkflow.question);
                          setActiveTab('harness');
                          handleRunHarness(selectedWorkflow.question);
                        }}
                        className="px-3 py-1.5 rounded-lg bg-amber-600 hover:bg-amber-700 text-white text-xs font-semibold shrink-0"
                      >
                        Run Live
                      </button>
                    </div>
                    <div className="p-4 space-y-2.5 flex-1">
                      {selectedWorkflow.harnessFiles.map((hf, idx) => (
                        <div
                          key={idx}
                          className="p-3 rounded-lg bg-bg-app border border-border-primary flex items-center gap-3 text-xs font-mono text-primary"
                        >
                          <span className="text-tertiary tabular-nums">0{idx + 1}</span>
                          <span>{hf}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
        )}

        {/* =========================================================================
            TAB 4: TEN-YEAR FIRST PRINCIPLES
        ========================================================================= */}
        {activeTab === 'principles' && comparison && (
          <div className="space-y-6">
            <section className="bg-surface border border-border-primary rounded-xl p-5">
              <h2 className="text-base font-bold text-primary">What to Study for the Next Ten Years</h2>
              <p className="text-xs text-secondary mt-1 max-w-3xl">
                Agent frameworks churn every six months. The architectures that endure treat the model as one component inside an inspectable human-software workspace built on three timeless foundations.
              </p>
            </section>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              {comparison.pillars.map((pillar) => (
                <article
                  key={pillar.id}
                  className="bg-surface border border-border-primary rounded-xl p-5 flex flex-col justify-between space-y-4"
                >
                  <div className="space-y-3">
                    <div className="flex items-center justify-between text-xs text-tertiary font-mono">
                      <span>{pillar.year}</span>
                      <span>{pillar.author}</span>
                    </div>
                    <h3 className="text-base font-bold text-primary">{pillar.title}</h3>
                    <blockquote className="p-3 rounded-lg bg-bg-app border border-border-primary text-xs italic text-primary leading-relaxed">
                      "{pillar.coreMaxim}"
                    </blockquote>
                    <p className="text-xs text-secondary leading-relaxed">{pillar.whyItReplacesAgents}</p>
                  </div>

                  <div className="pt-3 border-t border-border-primary space-y-2">
                    <div className="text-[11px] font-semibold uppercase tracking-wider text-tertiary">
                      Practical Harness Checklist
                    </div>
                    <ul className="space-y-1.5">
                      {pillar.checklist.map((item, i) => (
                        <li key={i} className="text-xs text-secondary flex items-start gap-2">
                          <span className="font-mono text-amber-600 dark:text-amber-400">·</span>
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </article>
              ))}
            </div>
          </div>
        )}
      </main>
    </div>
  );
};
