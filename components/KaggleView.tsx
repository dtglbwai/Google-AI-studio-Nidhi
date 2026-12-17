import React, { useState, useEffect } from 'react';
import {
  ArrowLeftIcon,
  PlayIcon,
  RefreshCwIcon,
  DownloadIcon,
  CopyIcon,
  CheckCircleIcon,
  TrophyIcon,
  CodeIcon,
  DatabaseIcon,
  CpuIcon,
  TerminalIcon,
  UploadIcon,
  SearchIcon,
  ZapIcon,
  LayersIcon
} from 'lucide-react';

interface KaggleViewProps {
  onBack: () => void;
}

export const KaggleView: React.FC<KaggleViewProps> = ({ onBack }) => {
  const [activeTab, setActiveTab] = useState<'competitions' | 'notebooks' | 'datasets' | 'models' | 'cli'>('competitions');

  // Competitions state
  const [competitions, setCompetitions] = useState<any[]>([]);
  const [selectedCompId, setSelectedCompId] = useState('titanic');
  const [leaderboard, setLeaderboard] = useState<any[]>([]);
  const [loadingBoard, setLoadingBoard] = useState(false);
  const [submissionModel, setSubmissionModel] = useState('LightGBM + CatBoost 5-Fold Ensemble');
  const [submitting, setSubmitting] = useState(false);
  const [submissionResult, setSubmissionResult] = useState<any>(null);

  // Notebook state
  const [accelerator, setAccelerator] = useState('GPU T4 x2');
  const [notebookCode, setNotebookCode] = useState(
`import pandas as pd
import numpy as np
from sklearn.model_selection import StratifiedKFold
from sklearn.metrics import accuracy_score
import lightgbm as lgb

print("[Kaggle Kernel] Loading Titanic training dataset...")
train_df = pd.read_csv("/kaggle/input/titanic/train.csv")
print(f"Dataset shape: {train_df.shape}")

# Preprocessing & Feature Engineering
train_df['Age'].fillna(train_df['Age'].median(), inplace=True)
train_df['Embarked'].fillna('S', inplace=True)
train_df['Sex'] = train_df['Sex'].map({'male': 0, 'female': 1})
train_df['FamilySize'] = train_df['SibSp'] + train_df['Parch'] + 1

features = ['Pclass', 'Sex', 'Age', 'Fare', 'FamilySize']
X = train_df[features]
y = train_df['Survived']

# 5-Fold Cross Validation
skf = StratifiedKFold(n_splits=5, shuffle=True, random_state=42)
scores = []

for fold, (train_idx, val_idx) in enumerate(skf.split(X, y)):
    X_train, y_train = X.iloc[train_idx], y.iloc[train_idx]
    X_val, y_val = X.iloc[val_idx], y.iloc[val_idx]
    
    model = lgb.LGBMClassifier(n_estimators=100, learning_rate=0.05, random_state=42)
    model.fit(X_train, y_train)
    preds = model.predict(X_val)
    acc = accuracy_score(y_val, preds)
    scores.append(acc)
    print(f"Fold {fold+1} Validation Accuracy: {acc:.4f}")

print(f"Mean OOF Accuracy: {np.mean(scores):.4f} +/- {np.std(scores):.4f}")
print("Generating submission file -> /kaggle/working/submission.csv")`
  );
  const [executionOutput, setExecutionOutput] = useState<any>(null);
  const [executing, setExecuting] = useState(false);

  // Datasets state
  const [datasets, setDatasets] = useState<any[]>([]);
  const [selectedDatasetId, setSelectedDatasetId] = useState('indian-stock-market');

  // Models state
  const [models, setModels] = useState<any[]>([]);
  const [selectedModelId, setSelectedModelId] = useState('gemma-2-9b-it');

  // Profile & CLI state
  const [profile, setProfile] = useState<any>(null);
  const [copiedKey, setCopiedKey] = useState(false);

  // Initial data loading
  useEffect(() => {
    fetch('/api/kaggle/competitions')
      .then(r => r.json())
      .then(d => setCompetitions(d.competitions || []));

    fetch('/api/kaggle/datasets')
      .then(r => r.json())
      .then(d => setDatasets(d.datasets || []));

    fetch('/api/kaggle/models')
      .then(r => r.json())
      .then(d => setModels(d.models || []));

    fetch('/api/kaggle/profile')
      .then(r => r.json())
      .then(d => setProfile(d));
  }, []);

  // Fetch leaderboard when competition changes
  useEffect(() => {
    if (!selectedCompId) return;
    setLoadingBoard(true);
    fetch(`/api/kaggle/competitions/${selectedCompId}/leaderboard`)
      .then(r => r.json())
      .then(d => {
        setLeaderboard(d.leaderboard || []);
        setLoadingBoard(false);
      })
      .catch(() => setLoadingBoard(false));
  }, [selectedCompId]);

  // Execute Notebook
  const handleExecuteNotebook = async () => {
    try {
      setExecuting(true);
      const res = await fetch('/api/kaggle/execute-notebook', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ code: notebookCode, accelerator })
      });
      const data = await res.json();
      setExecutionOutput(data);
    } catch (e) {
      console.error('Notebook execution error:', e);
    } finally {
      setExecuting(false);
    }
  };

  // Submit to Competition
  const handleSubmitPredictions = async () => {
    try {
      setSubmitting(true);
      const res = await fetch(`/api/kaggle/competitions/${selectedCompId}/submit`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ fileName: 'submission.csv', modelName: submissionModel })
      });
      const data = await res.json();
      setSubmissionResult(data);
      // Refresh leaderboard to show top rank
      fetch(`/api/kaggle/competitions/${selectedCompId}/leaderboard`)
        .then(r => r.json())
        .then(d => setLeaderboard(d.leaderboard || []));
    } catch (e) {
      console.error('Submission error:', e);
    } finally {
      setSubmitting(false);
    }
  };

  const handleCopy = (text: string) => {
    navigator.clipboard.writeText(text);
    setCopiedKey(true);
    setTimeout(() => setCopiedKey(false), 2000);
  };

  const selectedComp = competitions.find(c => c.id === selectedCompId) || competitions[0];
  const selectedDataset = datasets.find(d => d.id === selectedDatasetId) || datasets[0];
  const selectedModel = models.find(m => m.id === selectedModelId) || models[0];

  return (
    <div className="min-h-screen bg-bg-app text-primary flex flex-col font-sans">
      {/* Top Header */}
      <header className="bg-surface border-b border-border-primary px-6 py-4 flex items-center justify-between sticky top-0 z-30 shadow-sm">
        <div className="flex items-center gap-4">
          <button
            onClick={onBack}
            className="p-2 rounded-lg bg-bg-app border border-border-primary text-secondary hover:text-primary transition-colors"
            title="Return to Dashboard"
          >
            <ArrowLeftIcon className="w-5 h-5" />
          </button>
          <div>
            <div className="flex items-center gap-2">
              <span className="px-2 py-0.5 text-xs font-semibold bg-sky-500/10 text-sky-600 dark:text-sky-400 rounded-full border border-sky-500/20">
                GOOGLE KAGGLE
              </span>
              <h1 className="text-xl font-bold tracking-tight text-primary">Kaggle Data Science & ML Platform</h1>
            </div>
            <p className="text-xs text-secondary mt-0.5">
              Competitions, Cloud GPU Notebooks, Open Datasets, Gemma & Llama Model Registry, and CLI Workflows
            </p>
          </div>
        </div>

        {profile && (
          <div className="hidden sm:flex items-center gap-3 bg-bg-app border border-border-primary px-3 py-1.5 rounded-xl">
            <TrophyIcon className="w-4 h-4 text-amber-500" />
            <div className="text-xs">
              <span className="font-bold text-primary">{profile.tier}</span>
              <span className="text-secondary ml-1.5 font-mono">Rank #{profile.globalRank}</span>
            </div>
          </div>
        )}
      </header>

      {/* Main Content Layout */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-6 py-8 space-y-6">
        {/* Navigation Tabs */}
        <div className="flex items-center border-b border-border-primary gap-6 overflow-x-auto pb-1">
          <button
            onClick={() => setActiveTab('competitions')}
            className={`pb-3 text-sm font-semibold border-b-2 whitespace-nowrap transition-colors flex items-center gap-2 ${
              activeTab === 'competitions'
                ? 'border-sky-600 text-sky-600 dark:text-sky-400'
                : 'border-transparent text-secondary hover:text-primary'
            }`}
          >
            <TrophyIcon className="w-4 h-4" />
            Competitions & Leaderboards
          </button>
          <button
            onClick={() => setActiveTab('notebooks')}
            className={`pb-3 text-sm font-semibold border-b-2 whitespace-nowrap transition-colors flex items-center gap-2 ${
              activeTab === 'notebooks'
                ? 'border-sky-600 text-sky-600 dark:text-sky-400'
                : 'border-transparent text-secondary hover:text-primary'
            }`}
          >
            <CodeIcon className="w-4 h-4" />
            Cloud Notebooks (Kernels)
          </button>
          <button
            onClick={() => setActiveTab('datasets')}
            className={`pb-3 text-sm font-semibold border-b-2 whitespace-nowrap transition-colors flex items-center gap-2 ${
              activeTab === 'datasets'
                ? 'border-sky-600 text-sky-600 dark:text-sky-400'
                : 'border-transparent text-secondary hover:text-primary'
            }`}
          >
            <DatabaseIcon className="w-4 h-4" />
            Datasets & Schema Profiler
          </button>
          <button
            onClick={() => setActiveTab('models')}
            className={`pb-3 text-sm font-semibold border-b-2 whitespace-nowrap transition-colors flex items-center gap-2 ${
              activeTab === 'models'
                ? 'border-sky-600 text-sky-600 dark:text-sky-400'
                : 'border-transparent text-secondary hover:text-primary'
            }`}
          >
            <ZapIcon className="w-4 h-4" />
            Kaggle Model Hub
          </button>
          <button
            onClick={() => setActiveTab('cli')}
            className={`pb-3 text-sm font-semibold border-b-2 whitespace-nowrap transition-colors flex items-center gap-2 ${
              activeTab === 'cli'
                ? 'border-sky-600 text-sky-600 dark:text-sky-400'
                : 'border-transparent text-secondary hover:text-primary'
            }`}
          >
            <TerminalIcon className="w-4 h-4" />
            CLI, API & Grandmaster Tier
          </button>
        </div>

        {/* =========================================================================
            TAB 1: COMPETITIONS & LEADERBOARDS
        ========================================================================= */}
        {activeTab === 'competitions' && (
          <div className="space-y-6">
            {/* Competition Selector Cards */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {competitions.map((comp) => (
                <div
                  key={comp.id}
                  onClick={() => setSelectedCompId(comp.id)}
                  className={`cursor-pointer p-4 rounded-xl border transition-all text-left ${
                    selectedCompId === comp.id
                      ? 'bg-surface border-sky-500 shadow-sm ring-1 ring-sky-500'
                      : 'bg-surface border-border-primary hover:border-sky-500/50'
                  }`}
                >
                  <div className="flex items-center justify-between text-xs text-secondary mb-1">
                    <span className="font-semibold uppercase">{comp.category}</span>
                    <span className="font-bold text-emerald-600 dark:text-emerald-400">{comp.prize}</span>
                  </div>
                  <h4 className="text-sm font-bold text-primary line-clamp-1">{comp.title}</h4>
                  <div className="text-xs text-secondary mt-2 flex items-center justify-between font-mono">
                    <span>{comp.teamsCount.toLocaleString()} teams</span>
                    <span>Metric: {comp.metric}</span>
                  </div>
                </div>
              ))}
            </div>

            {selectedComp && (
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                {/* Left 2 Cols: Leaderboard */}
                <div className="lg:col-span-2 space-y-4">
                  <div className="bg-surface border border-border-primary rounded-2xl p-6 shadow-sm">
                    <div className="flex items-center justify-between mb-4">
                      <div>
                        <h3 className="text-base font-bold text-primary">{selectedComp.title}</h3>
                        <p className="text-xs text-secondary mt-0.5">{selectedComp.description}</p>
                      </div>
                      <span className="text-xs font-mono text-secondary shrink-0">
                        Evaluated via {selectedComp.metric}
                      </span>
                    </div>

                    <div className="overflow-x-auto">
                      <table className="w-full text-left border-collapse text-xs">
                        <thead>
                          <tr className="border-b border-border-primary text-secondary uppercase font-semibold">
                            <th className="py-2.5 px-3"># Rank</th>
                            <th className="py-2.5 px-3">Team Name</th>
                            <th className="py-2.5 px-3">Public Score</th>
                            <th className="py-2.5 px-3">Private Score</th>
                            <th className="py-2.5 px-3">Entries</th>
                            <th className="py-2.5 px-3">Tier Medal</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-border-primary font-mono">
                          {leaderboard.map((row) => (
                            <tr key={row.rank} className="hover:bg-bg-app/50 transition-colors">
                              <td className="py-3 px-3 font-bold text-primary">#{row.rank}</td>
                              <td className="py-3 px-3 font-sans font-semibold text-primary">
                                <div>{row.team}</div>
                                <div className="text-[11px] text-secondary font-normal">{row.members.join(', ')}</div>
                              </td>
                              <td className="py-3 px-3 font-bold text-sky-600 dark:text-sky-400">{row.publicScore}</td>
                              <td className="py-3 px-3">{row.privateScore}</td>
                              <td className="py-3 px-3 text-secondary">{row.entries}</td>
                              <td className="py-3 px-3">
                                {row.medal !== 'None' ? (
                                  <span className={`inline-flex items-center px-2 py-0.5 rounded-full text-[10px] font-bold ${
                                    row.medal === 'Gold' ? 'bg-amber-500/10 text-amber-600' :
                                    row.medal === 'Silver' ? 'bg-slate-400/10 text-slate-500' :
                                    'bg-orange-500/10 text-orange-600'
                                  }`}>
                                    {row.medal} Medal
                                  </span>
                                ) : (
                                  <span className="text-secondary">—</span>
                                )}
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </div>
                </div>

                {/* Right Col: Instant Submission Engine */}
                <div>
                  <div className="bg-surface border border-border-primary rounded-2xl p-6 shadow-sm space-y-4">
                    <div className="flex items-center justify-between">
                      <h3 className="text-base font-bold text-primary">Submit Predictions</h3>
                      <span className="text-xs text-secondary font-mono">Daily: 4/5 left</span>
                    </div>
                    <p className="text-xs text-secondary">
                      Upload your test predictions CSV to evaluate against the private test ground-truth split.
                    </p>

                    <div className="space-y-3">
                      <div>
                        <label className="block text-xs font-semibold text-secondary uppercase mb-1">Model / Pipeline</label>
                        <input
                          type="text"
                          value={submissionModel}
                          onChange={(e) => setSubmissionModel(e.target.value)}
                          className="w-full bg-bg-app border border-border-primary rounded-xl px-3 py-2 text-xs text-primary focus:outline-none focus:border-sky-500"
                        />
                      </div>

                      <div className="p-4 border-2 border-dashed border-border-primary rounded-xl text-center bg-bg-app/50">
                        <UploadIcon className="w-6 h-6 text-secondary mx-auto mb-1" />
                        <div className="text-xs font-medium text-primary">submission.csv</div>
                        <div className="text-[11px] text-secondary">Formatted with target columns & PassengerId / Id index</div>
                      </div>

                      <button
                        onClick={handleSubmitPredictions}
                        disabled={submitting}
                        className="w-full py-2.5 bg-sky-600 hover:bg-sky-700 disabled:opacity-50 text-white font-medium rounded-xl transition-colors flex items-center justify-center gap-2 text-xs shadow-sm"
                      >
                        {submitting ? <RefreshCwIcon className="w-3.5 h-3.5 animate-spin" /> : <PlayIcon className="w-3.5 h-3.5" />}
                        Score Submission
                      </button>
                    </div>

                    {submissionResult && (
                      <div className="bg-bg-app p-4 rounded-xl border border-border-primary space-y-2 font-mono text-xs">
                        <div className="flex items-center justify-between">
                          <span className="text-emerald-600 dark:text-emerald-400 font-bold">✓ {submissionResult.status}</span>
                          <span className="text-secondary">{submissionResult.metric}: {submissionResult.publicScore}</span>
                        </div>
                        <div className="text-primary font-sans text-xs">
                          {submissionResult.feedback}
                        </div>
                        <div className="pt-2 border-t border-border-primary flex items-center justify-between">
                          <span className="text-secondary">Assigned Rank:</span>
                          <span className="font-bold text-sky-600 dark:text-sky-400">#{submissionResult.rank} ({submissionResult.medal} Medal)</span>
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            )}
          </div>
        )}

        {/* =========================================================================
            TAB 2: INTERACTIVE CLOUD NOTEBOOKS (KERNELS)
        ========================================================================= */}
        {activeTab === 'notebooks' && (
          <div className="bg-surface border border-border-primary rounded-2xl p-6 shadow-sm space-y-6">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
              <div>
                <h3 className="text-base font-bold text-primary flex items-center gap-2">
                  <CodeIcon className="w-4 h-4 text-sky-500" />
                  Kaggle Notebooks (JupyterLab Cloud Runner)
                </h3>
                <p className="text-xs text-secondary mt-0.5">
                  Interactive multi-core environment with GPU/TPU accelerators, scikit-learn, PyTorch, LightGBM, and Kaggle Input datasets.
                </p>
              </div>

              <div className="flex items-center gap-3">
                <div className="flex items-center gap-2">
                  <span className="text-xs text-secondary font-semibold uppercase">Accelerator:</span>
                  <select
                    value={accelerator}
                    onChange={(e) => setAccelerator(e.target.value)}
                    className="bg-bg-app border border-border-primary rounded-xl px-3 py-1.5 text-xs text-primary font-medium focus:outline-none focus:border-sky-500"
                  >
                    <option value="CPU">Standard CPU (4 Cores, 16GB RAM)</option>
                    <option value="GPU T4 x2">GPU T4 x2 (30h/week Quota)</option>
                    <option value="GPU P100">GPU P100 (16GB VRAM)</option>
                    <option value="TPU v3-8">TPU v3-8 (8 Cores, 128GB RAM)</option>
                  </select>
                </div>

                <button
                  onClick={handleExecuteNotebook}
                  disabled={executing}
                  className="px-4 py-2 bg-sky-600 hover:bg-sky-700 disabled:opacity-50 text-white font-medium rounded-xl transition-colors flex items-center gap-1.5 text-xs shadow-sm"
                >
                  {executing ? <RefreshCwIcon className="w-3.5 h-3.5 animate-spin" /> : <PlayIcon className="w-3.5 h-3.5" />}
                  Run All Cells
                </button>
              </div>
            </div>

            {/* Code Editor Container */}
            <div className="space-y-3">
              <div className="flex items-center justify-between text-xs text-secondary">
                <span className="font-mono">In [1]: /kaggle/working/titanic_ensemble.py</span>
                <span>Python 3.10 | CUDA 12.2</span>
              </div>
              <textarea
                value={notebookCode}
                onChange={(e) => setNotebookCode(e.target.value)}
                rows={14}
                className="w-full bg-neutral-900 text-neutral-100 font-mono text-xs p-4 rounded-xl border border-neutral-700 focus:outline-none focus:border-sky-500 leading-relaxed"
                spellCheck={false}
              />
            </div>

            {/* Execution Telemetry & Stdout */}
            {executionOutput && (
              <div className="space-y-3">
                <div className="flex items-center justify-between text-xs font-mono text-secondary bg-bg-app px-4 py-2.5 rounded-xl border border-border-primary">
                  <div className="flex items-center gap-3">
                    <span className="text-emerald-600 dark:text-emerald-400 font-bold">STATUS: {executionOutput.kernelStatus}</span>
                    <span>Runtime: {executionOutput.executionTimeSec}s</span>
                  </div>
                  <div>
                    <span>RAM: {executionOutput.ramUsedGb}GB</span>
                    {executionOutput.vramUsedGb > 0 && <span className="ml-3">VRAM: {executionOutput.vramUsedGb}GB</span>}
                  </div>
                </div>

                <div className="bg-neutral-900 border border-neutral-700 rounded-xl p-4 font-mono text-xs text-emerald-400 whitespace-pre-wrap leading-relaxed max-h-72 overflow-y-auto">
                  {executionOutput.stdout}
                </div>
              </div>
            )}
          </div>
        )}

        {/* =========================================================================
            TAB 3: DATASETS & COLUMNAR PROFILER
        ========================================================================= */}
        {activeTab === 'datasets' && (
          <div className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {datasets.map((ds) => (
                <div
                  key={ds.id}
                  onClick={() => setSelectedDatasetId(ds.id)}
                  className={`cursor-pointer p-4 rounded-xl border transition-all text-left ${
                    selectedDatasetId === ds.id
                      ? 'bg-surface border-sky-500 shadow-sm ring-1 ring-sky-500'
                      : 'bg-surface border-border-primary hover:border-sky-500/50'
                  }`}
                >
                  <div className="flex items-center justify-between text-xs text-secondary mb-1">
                    <span>{ds.size}</span>
                    <span className="font-bold text-amber-600">★ {ds.upvotes}</span>
                  </div>
                  <h4 className="text-sm font-bold text-primary line-clamp-1">{ds.title}</h4>
                  <div className="text-xs text-secondary mt-2 flex items-center justify-between font-mono">
                    <span>{ds.filesCount} file(s)</span>
                    <span>Usability: {ds.usability}/10</span>
                  </div>
                </div>
              ))}
            </div>

            {selectedDataset && (
              <div className="bg-surface border border-border-primary rounded-2xl p-6 shadow-sm space-y-6">
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                  <div>
                    <h3 className="text-base font-bold text-primary">{selectedDataset.title}</h3>
                    <div className="text-xs text-secondary mt-1 flex items-center gap-2">
                      <span>Created by {selectedDataset.creator}</span>
                      <span>·</span>
                      <span>{selectedDataset.size}</span>
                      <span>·</span>
                      <span className="font-semibold text-emerald-600">Usability: {selectedDataset.usability}</span>
                    </div>
                  </div>

                  <button
                    onClick={() => handleCopy(`import pandas as pd\ndf = pd.read_csv('/kaggle/input/${selectedDataset.id}/data.csv')`)}
                    className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-bg-app border border-border-primary text-xs font-semibold text-primary hover:bg-hover-subtle transition-colors self-start md:self-auto"
                  >
                    <CopyIcon className="w-3.5 h-3.5" />
                    Copy Python Import
                  </button>
                </div>

                {/* Column Profiler Table */}
                <div>
                  <h4 className="text-xs font-semibold text-secondary uppercase mb-3">Column Profile & Schema</h4>
                  <div className="overflow-x-auto">
                    <table className="w-full text-left border-collapse text-xs">
                      <thead>
                        <tr className="border-b border-border-primary text-secondary uppercase font-semibold">
                          <th className="py-2.5 px-3">Column Name</th>
                          <th className="py-2.5 px-3">Type</th>
                          <th className="py-2.5 px-3">Null Count</th>
                          <th className="py-2.5 px-3">Unique Values</th>
                          <th className="py-2.5 px-3">Summary Statistics</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-border-primary font-mono">
                        {selectedDataset.columns.map((col: any, idx: number) => (
                          <tr key={idx} className="hover:bg-bg-app/50 transition-colors">
                            <td className="py-2.5 px-3 font-bold text-primary">{col.name}</td>
                            <td className="py-2.5 px-3 text-sky-600 dark:text-sky-400">{col.type}</td>
                            <td className="py-2.5 px-3 text-secondary">{col.nullCount}</td>
                            <td className="py-2.5 px-3">{col.uniqueCount}</td>
                            <td className="py-2.5 px-3 font-sans text-secondary">{col.stats}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>

                {/* Sample Data Rows */}
                {selectedDataset.sampleRows && (
                  <div>
                    <h4 className="text-xs font-semibold text-secondary uppercase mb-3">Sample Rows (head)</h4>
                    <div className="overflow-x-auto bg-bg-app rounded-xl border border-border-primary p-3">
                      <table className="w-full text-left border-collapse text-xs font-mono">
                        <thead>
                          <tr className="border-b border-border-primary text-secondary uppercase">
                            {Object.keys(selectedDataset.sampleRows[0]).map((k) => (
                              <th key={k} className="py-2 px-3">{k}</th>
                            ))}
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-border-primary">
                          {selectedDataset.sampleRows.map((row: any, rIdx: number) => (
                            <tr key={rIdx} className="hover:bg-surface/50 transition-colors">
                              {Object.values(row).map((val: any, cIdx: number) => (
                                <td key={cIdx} className="py-2 px-3 truncate max-w-xs">{String(val)}</td>
                              ))}
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </div>
                )}
              </div>
            )}
          </div>
        )}

        {/* =========================================================================
            TAB 4: KAGGLE MODEL HUB
        ========================================================================= */}
        {activeTab === 'models' && (
          <div className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {models.map((m) => (
                <div
                  key={m.id}
                  onClick={() => setSelectedModelId(m.id)}
                  className={`cursor-pointer p-4 rounded-xl border transition-all text-left ${
                    selectedModelId === m.id
                      ? 'bg-surface border-sky-500 shadow-sm ring-1 ring-sky-500'
                      : 'bg-surface border-border-primary hover:border-sky-500/50'
                  }`}
                >
                  <div className="flex items-center justify-between text-xs text-secondary mb-1">
                    <span>{m.organization}</span>
                    <span className="font-semibold text-sky-600 dark:text-sky-400">{m.parameters}</span>
                  </div>
                  <h4 className="text-sm font-bold text-primary line-clamp-1">{m.name}</h4>
                  <div className="text-xs text-secondary mt-2 flex items-center justify-between font-mono">
                    <span>{m.task}</span>
                    <span>{m.license}</span>
                  </div>
                </div>
              ))}
            </div>

            {selectedModel && (
              <div className="bg-surface border border-border-primary rounded-2xl p-6 shadow-sm space-y-6">
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                  <div>
                    <h3 className="text-base font-bold text-primary">{selectedModel.name}</h3>
                    <p className="text-xs text-secondary mt-1">{selectedModel.description}</p>
                  </div>
                  <button
                    onClick={() => handleCopy(selectedModel.codeSnippet)}
                    className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-bg-app border border-border-primary text-xs font-semibold text-primary hover:bg-hover-subtle transition-colors self-start md:self-auto"
                  >
                    <CopyIcon className="w-3.5 h-3.5" />
                    Copy Inference Code
                  </button>
                </div>

                <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                  <div className="bg-bg-app p-4 rounded-xl border border-border-primary">
                    <div className="text-xs text-secondary font-semibold uppercase">Parameters</div>
                    <div className="text-lg font-bold text-primary font-mono mt-1">{selectedModel.parameters}</div>
                  </div>
                  <div className="bg-bg-app p-4 rounded-xl border border-border-primary">
                    <div className="text-xs text-secondary font-semibold uppercase">Context Length</div>
                    <div className="text-lg font-bold text-primary font-mono mt-1">{selectedModel.contextLength}</div>
                  </div>
                  <div className="bg-bg-app p-4 rounded-xl border border-border-primary">
                    <div className="text-xs text-secondary font-semibold uppercase">License</div>
                    <div className="text-xs font-bold text-primary mt-1">{selectedModel.license}</div>
                  </div>
                  <div className="bg-bg-app p-4 rounded-xl border border-border-primary">
                    <div className="text-xs text-secondary font-semibold uppercase">Weights Formats</div>
                    <div className="text-xs font-mono text-secondary mt-1">{selectedModel.weightsFormats.join(', ')}</div>
                  </div>
                </div>

                <div>
                  <h4 className="text-xs font-semibold text-secondary uppercase mb-2">Python / Transformers Snippet</h4>
                  <pre className="bg-neutral-900 border border-neutral-700 rounded-xl p-4 font-mono text-xs text-neutral-100 overflow-x-auto leading-relaxed">
                    {selectedModel.codeSnippet}
                  </pre>
                </div>
              </div>
            )}
          </div>
        )}

        {/* =========================================================================
            TAB 5: KAGGLE CLI & GRANDMASTER PROFILE
        ========================================================================= */}
        {activeTab === 'cli' && profile && (
          <div className="space-y-6">
            {/* Grandmaster Profile Card */}
            <div className="bg-surface border border-border-primary rounded-2xl p-6 shadow-sm space-y-6">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="flex items-center gap-4">
                  <div className="w-16 h-16 rounded-full bg-gradient-to-tr from-amber-500 to-sky-500 p-0.5">
                    <img
                      src={profile.avatar}
                      alt={profile.name}
                      className="w-full h-full rounded-full object-cover"
                    />
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-primary">{profile.name}</h3>
                    <div className="text-xs text-secondary">@{profile.username} · {profile.country}</div>
                    <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-bold bg-amber-500/10 text-amber-600 dark:text-amber-400 border border-amber-500/20 mt-1">
                      <TrophyIcon className="w-3.5 h-3.5" />
                      {profile.tier} (Global Rank #{profile.globalRank})
                    </div>
                  </div>
                </div>
              </div>

              {/* Medals Cabinet */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                <div className="bg-bg-app p-4 rounded-xl border border-border-primary">
                  <div className="text-xs text-secondary font-semibold uppercase">Competitions</div>
                  <div className="flex items-center gap-2 mt-2 font-mono text-xs">
                    <span className="text-amber-600 font-bold">🥇 {profile.medals.competitions.gold}</span>
                    <span className="text-slate-400 font-bold">🥈 {profile.medals.competitions.silver}</span>
                    <span className="text-orange-600 font-bold">🥉 {profile.medals.competitions.bronze}</span>
                  </div>
                </div>

                <div className="bg-bg-app p-4 rounded-xl border border-border-primary">
                  <div className="text-xs text-secondary font-semibold uppercase">Notebooks</div>
                  <div className="flex items-center gap-2 mt-2 font-mono text-xs">
                    <span className="text-amber-600 font-bold">🥇 {profile.medals.notebooks.gold}</span>
                    <span className="text-slate-400 font-bold">🥈 {profile.medals.notebooks.silver}</span>
                    <span className="text-orange-600 font-bold">🥉 {profile.medals.notebooks.bronze}</span>
                  </div>
                </div>

                <div className="bg-bg-app p-4 rounded-xl border border-border-primary">
                  <div className="text-xs text-secondary font-semibold uppercase">Datasets</div>
                  <div className="flex items-center gap-2 mt-2 font-mono text-xs">
                    <span className="text-amber-600 font-bold">🥇 {profile.medals.datasets.gold}</span>
                    <span className="text-slate-400 font-bold">🥈 {profile.medals.datasets.silver}</span>
                    <span className="text-orange-600 font-bold">🥉 {profile.medals.datasets.bronze}</span>
                  </div>
                </div>

                <div className="bg-bg-app p-4 rounded-xl border border-border-primary">
                  <div className="text-xs text-secondary font-semibold uppercase">Discussions</div>
                  <div className="flex items-center gap-2 mt-2 font-mono text-xs">
                    <span className="text-amber-600 font-bold">🥇 {profile.medals.discussions.gold}</span>
                    <span className="text-slate-400 font-bold">🥈 {profile.medals.discussions.silver}</span>
                    <span className="text-orange-600 font-bold">🥉 {profile.medals.discussions.bronze}</span>
                  </div>
                </div>
              </div>
            </div>

            {/* CLI & API Token Setup */}
            <div className="bg-surface border border-border-primary rounded-2xl p-6 shadow-sm space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="text-base font-bold text-primary">Kaggle CLI & Official API</h3>
                  <p className="text-xs text-secondary mt-0.5">Automate competitions download, datasets upload, and notebook submissions via terminal.</p>
                </div>
                <button
                  onClick={() => handleCopy(`{"username":"${profile.cliConfig.username}","key":"${profile.cliConfig.key}"}`)}
                  className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-bg-app border border-border-primary text-xs font-semibold text-primary hover:bg-hover-subtle transition-colors"
                >
                  <DownloadIcon className="w-3.5 h-3.5" />
                  {copiedKey ? 'Copied kaggle.json!' : 'Download kaggle.json'}
                </button>
              </div>

              <div className="space-y-3 font-mono text-xs">
                <div className="bg-bg-app p-4 rounded-xl border border-border-primary space-y-2">
                  <div className="text-secondary font-sans font-semibold text-xs">1. Install and Authenticate:</div>
                  <div className="text-primary bg-surface p-2.5 rounded border border-border-primary">
                    pip install kaggle<br />
                    mkdir -p ~/.kaggle<br />
                    echo '{`{"username":"${profile.cliConfig.username}","key":"${profile.cliConfig.key}"}`}' &gt; ~/.kaggle/kaggle.json<br />
                    chmod 600 ~/.kaggle/kaggle.json
                  </div>
                </div>

                <div className="bg-bg-app p-4 rounded-xl border border-border-primary space-y-2">
                  <div className="text-secondary font-sans font-semibold text-xs">2. Common CLI Commands:</div>
                  <div className="text-primary bg-surface p-2.5 rounded border border-border-primary space-y-1">
                    <div># Download competition dataset:</div>
                    <div className="text-sky-600 dark:text-sky-400">kaggle competitions download -c titanic</div>
                    <div className="mt-2"># Submit predictions directly:</div>
                    <div className="text-sky-600 dark:text-sky-400">kaggle competitions submit -c titanic -f submission.csv -m "Ensemble v2"</div>
                    <div className="mt-2"># Push notebook kernel:</div>
                    <div className="text-sky-600 dark:text-sky-400">kaggle kernels push -p ./my-notebook-dir</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </main>
    </div>
  );
};
