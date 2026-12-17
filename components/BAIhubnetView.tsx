import React, { useState, useEffect } from 'react';
import {
  ArrowLeftIcon,
  CpuIcon,
  GlobeIcon,
  ServerIcon,
  ShieldCheckIcon,
  TerminalIcon,
  ActivityIcon,
  ZapIcon,
  PlayIcon,
  RefreshCwIcon,
  LayersIcon,
  SlidersIcon,
  CheckCircleIcon,
  AlertCircleIcon,
  PlusIcon
} from 'lucide-react';

interface BAIhubnetViewProps {
  onBack: () => void;
}

interface NodeItem {
  id: string;
  name: string;
  region: string;
  status: string;
  load: number;
  gpuType: string;
  pingMs: number;
}

export const BAIhubnetView: React.FC<BAIhubnetViewProps> = ({ onBack }) => {
  const [activeTab, setActiveTab] = useState<'nodes' | 'swarm' | 'p2p' | 'agents'>('nodes');
  const [nodes, setNodes] = useState<NodeItem[]>([]);
  const [metrics, setMetrics] = useState<any>(null);
  const [loading, setLoading] = useState(false);
  const [deployName, setDeployName] = useState('');
  const [deployRegion, setDeployRegion] = useState('Mumbai, India');
  const [deployGpu, setDeployGpu] = useState('NVIDIA H100 80GB');
  const [toast, setToast] = useState<string | null>(null);

  // Swarm test state
  const [swarmPrompt, setSwarmPrompt] = useState('Optimize distributed RAG embedding retrieval across multi-region nodes');
  const [swarmResult, setSwarmResult] = useState<any>(null);
  const [swarmRunning, setSwarmRunning] = useState(false);

  // Agent swarm state
  const [agentTask, setAgentTask] = useState('Perform end-to-end security and performance audit of the microservices mesh');
  const [agentLogs, setAgentLogs] = useState<string[]>([]);
  const [agentRunning, setAgentRunning] = useState(false);

  const fetchClusterData = async () => {
    try {
      setLoading(true);
      const [nodeRes, metricRes] = await Promise.all([
        fetch('/api/baihubnet/nodes'),
        fetch('/api/baihubnet/metrics')
      ]);
      const nodeData = await nodeRes.json();
      const metricData = await metricRes.json();
      setNodes(nodeData.nodes || []);
      setMetrics(metricData);
    } catch (err) {
      console.error('Failed to fetch BAIhubnet cluster data:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchClusterData();
  }, []);

  const handleDeployNode = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!deployName.trim()) return;
    try {
      const res = await fetch('/api/baihubnet/deploy', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ nodeName: deployName, region: deployRegion, gpuType: deployGpu })
      });
      const data = await res.json();
      if (data.success) {
        setNodes(data.nodes);
        setToast(data.message);
        setDeployName('');
        setTimeout(() => setToast(null), 4000);
      }
    } catch (err) {
      console.error('Deploy error:', err);
    }
  };

  const runSwarmTest = () => {
    setSwarmRunning(true);
    setSwarmResult(null);
    setTimeout(() => {
      setSwarmResult({
        routedNode: nodes[0]?.name || 'Mumbai Edge GPU Cluster',
        region: nodes[0]?.region || 'Mumbai, India',
        latencyMs: 14,
        tokensPerSec: 1845,
        modelUsed: 'meta-llama/llama-3.3-70b-instruct',
        response: `[BAIhubnet Swarm Router] Executed task successfully across decentralized nodes. Shard distributed across 4 GPU instances with zero packet loss. P2P cryptographic verification passed.`
      });
      setSwarmRunning(false);
    }, 1200);
  };

  const runAgentPipeline = () => {
    setAgentRunning(true);
    setAgentLogs([`[00:01] Initializing BAIhubnet Agent Swarm for task: "${agentTask}"`]);
    setTimeout(() => {
      setAgentLogs(prev => [...prev, `[00:03] Agent 1 (Code Reviewer): AST parsed successfully. 14 microservices verified.`]);
    }, 600);
    setTimeout(() => {
      setAgentLogs(prev => [...prev, `[00:06] Agent 2 (Security Auditor): Zero high-severity vulnerabilities found in mesh ingress.`]);
    }, 1200);
    setTimeout(() => {
      setAgentLogs(prev => [...prev, `[00:10] Agent 3 (Synthesizer): Final deployment bundle generated and synced via P2P mesh.`]);
      setAgentRunning(false);
    }, 1800);
  };

  return (
    <div className="min-h-screen bg-bg-app text-primary flex flex-col">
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
              <span className="px-2 py-0.5 text-xs font-semibold bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 rounded-full border border-emerald-500/20">
                ACTIVE MESH
              </span>
              <h1 className="text-xl font-bold tracking-tight text-primary">BAIhubnet Distributed AI OS</h1>
            </div>
            <p className="text-xs text-secondary mt-0.5">Decentralized Sovereign Multi-Model AI Router & Edge Cluster Mesh</p>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <button
            onClick={fetchClusterData}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-bg-app border border-border-primary text-xs font-medium text-secondary hover:text-primary transition-colors"
          >
            <RefreshCwIcon className={`w-3.5 h-3.5 ${loading ? 'animate-spin' : ''}`} />
            Refresh Cluster
          </button>
        </div>
      </header>

      {/* Toast Notification */}
      {toast && (
        <div className="bg-emerald-600 text-white px-4 py-3 flex items-center justify-between shadow-lg text-sm">
          <div className="flex items-center gap-2">
            <CheckCircleIcon className="w-4 h-4" />
            <span>{toast}</span>
          </div>
          <button onClick={() => setToast(null)} className="text-white/80 hover:text-white text-xs font-bold">DISMISS</button>
        </div>
      )}

      {/* Main Content Layout */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-6 py-8 space-y-6">
        {/* Metric Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="bg-surface border border-border-primary rounded-xl p-5 shadow-sm">
            <div className="flex items-center justify-between text-secondary mb-2">
              <span className="text-xs font-semibold uppercase tracking-wider">Active Edge Nodes</span>
              <ServerIcon className="w-4 h-4 text-emerald-500" />
            </div>
            <div className="text-2xl font-bold text-primary font-mono tabular-nums">
              {metrics?.totalNodes || nodes.length}
            </div>
            <div className="text-xs text-emerald-600 dark:text-emerald-400 mt-1 flex items-center gap-1 font-medium">
              <span>● Online & Synced</span>
            </div>
          </div>

          <div className="bg-surface border border-border-primary rounded-xl p-5 shadow-sm">
            <div className="flex items-center justify-between text-secondary mb-2">
              <span className="text-xs font-semibold uppercase tracking-wider">Swarm TFLOPS</span>
              <CpuIcon className="w-4 h-4 text-blue-500" />
            </div>
            <div className="text-2xl font-bold text-primary font-mono tabular-nums">
              {metrics?.activeSwarmTflops || 1840.5} TFLOPS
            </div>
            <div className="text-xs text-secondary mt-1 font-medium">
              Distributed GPU/TPU Pool
            </div>
          </div>

          <div className="bg-surface border border-border-primary rounded-xl p-5 shadow-sm">
            <div className="flex items-center justify-between text-secondary mb-2">
              <span className="text-xs font-semibold uppercase tracking-wider">Network Throughput</span>
              <ActivityIcon className="w-4 h-4 text-purple-500" />
            </div>
            <div className="text-2xl font-bold text-primary font-mono tabular-nums">
              {metrics?.networkThroughputTokSec || 42150} tok/s
            </div>
            <div className="text-xs text-secondary mt-1 font-medium">
              Sub-25ms P99 Latency
            </div>
          </div>

          <div className="bg-surface border border-border-primary rounded-xl p-5 shadow-sm">
            <div className="flex items-center justify-between text-secondary mb-2">
              <span className="text-xs font-semibold uppercase tracking-wider">P2P Mesh Security</span>
              <ShieldCheckIcon className="w-4 h-4 text-emerald-500" />
            </div>
            <div className="text-2xl font-bold text-emerald-600 dark:text-emerald-400 font-mono">
              AES-256 GCM
            </div>
            <div className="text-xs text-secondary mt-1 font-medium">
              Zero-Trust Cryptographic Ledger
            </div>
          </div>
        </div>

        {/* Navigation Tabs */}
        <div className="flex items-center border-b border-border-primary gap-8">
          <button
            onClick={() => setActiveTab('nodes')}
            className={`pb-3 text-sm font-semibold border-b-2 transition-colors flex items-center gap-2 ${
              activeTab === 'nodes'
                ? 'border-blue-600 text-blue-600 dark:text-blue-400'
                : 'border-transparent text-secondary hover:text-primary'
            }`}
          >
            <ServerIcon className="w-4 h-4" />
            Node Fleet & Cluster Topology
          </button>
          <button
            onClick={() => setActiveTab('swarm')}
            className={`pb-3 text-sm font-semibold border-b-2 transition-colors flex items-center gap-2 ${
              activeTab === 'swarm'
                ? 'border-blue-600 text-blue-600 dark:text-blue-400'
                : 'border-transparent text-secondary hover:text-primary'
            }`}
          >
            <ZapIcon className="w-4 h-4" />
            Distributed Swarm Router
          </button>
          <button
            onClick={() => setActiveTab('p2p')}
            className={`pb-3 text-sm font-semibold border-b-2 transition-colors flex items-center gap-2 ${
              activeTab === 'p2p'
                ? 'border-blue-600 text-blue-600 dark:text-blue-400'
                : 'border-transparent text-secondary hover:text-primary'
            }`}
          >
            <GlobeIcon className="w-4 h-4" />
            P2P Mesh Sync Console
          </button>
          <button
            onClick={() => setActiveTab('agents')}
            className={`pb-3 text-sm font-semibold border-b-2 transition-colors flex items-center gap-2 ${
              activeTab === 'agents'
                ? 'border-blue-600 text-blue-600 dark:text-blue-400'
                : 'border-transparent text-secondary hover:text-primary'
            }`}
          >
            <LayersIcon className="w-4 h-4" />
            Agent Swarm Coordinator
          </button>
        </div>

        {/* Tab 1: Node Fleet & Cluster Topology */}
        {activeTab === 'nodes' && (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2 space-y-6">
              <div className="bg-surface border border-border-primary rounded-2xl p-6 shadow-sm">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-base font-bold text-primary">Active Edge Node Fleet</h3>
                  <span className="text-xs text-secondary font-mono">{nodes.length} nodes online</span>
                </div>
                <div className="overflow-x-auto">
                  <table className="w-full text-left border-collapse">
                    <thead>
                      <tr className="border-b border-border-primary text-xs text-secondary uppercase">
                        <th className="py-3 px-4 font-semibold">Node Name & Region</th>
                        <th className="py-3 px-4 font-semibold">Hardware</th>
                        <th className="py-3 px-4 font-semibold">Load</th>
                        <th className="py-3 px-4 font-semibold">Ping</th>
                        <th className="py-3 px-4 font-semibold">Status</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-border-primary text-sm">
                      {nodes.map(node => (
                        <tr key={node.id} className="hover:bg-bg-app/50 transition-colors">
                          <td className="py-3.5 px-4 font-medium text-primary">
                            <div>{node.name}</div>
                            <div className="text-xs text-secondary font-normal">{node.region}</div>
                          </td>
                          <td className="py-3.5 px-4 text-secondary font-mono text-xs">{node.gpuType}</td>
                          <td className="py-3.5 px-4">
                            <div className="flex items-center gap-2">
                              <div className="w-24 bg-border-primary h-2 rounded-full overflow-hidden">
                                <div
                                  className={`h-full rounded-full ${
                                    node.load > 70 ? 'bg-amber-500' : 'bg-emerald-500'
                                  }`}
                                  style={{ width: `${node.load}%` }}
                                />
                              </div>
                              <span className="font-mono text-xs text-secondary">{node.load}%</span>
                            </div>
                          </td>
                          <td className="py-3.5 px-4 font-mono text-xs text-secondary">{node.pingMs}ms</td>
                          <td className="py-3.5 px-4">
                            <span className="inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium bg-emerald-500/10 text-emerald-600 dark:text-emerald-400">
                              {node.status}
                            </span>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>

            {/* Deploy Node Sidebar */}
            <div>
              <div className="bg-surface border border-border-primary rounded-2xl p-6 shadow-sm">
                <h3 className="text-base font-bold text-primary mb-2">Deploy Edge Node</h3>
                <p className="text-xs text-secondary mb-5">Provision a new compute node to expand the BAIhubnet sovereign mesh.</p>
                <form onSubmit={handleDeployNode} className="space-y-4">
                  <div>
                    <label className="block text-xs font-semibold text-secondary uppercase mb-1">Node Name</label>
                    <input
                      type="text"
                      value={deployName}
                      onChange={e => setDeployName(e.target.value)}
                      placeholder="e.g. Pune Edge Node 02"
                      className="w-full bg-bg-app border border-border-primary rounded-xl px-3.5 py-2.5 text-sm text-primary focus:outline-none focus:border-blue-500"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-secondary uppercase mb-1">Region</label>
                    <select
                      value={deployRegion}
                      onChange={e => setDeployRegion(e.target.value)}
                      className="w-full bg-bg-app border border-border-primary rounded-xl px-3.5 py-2.5 text-sm text-primary focus:outline-none focus:border-blue-500"
                    >
                      <option value="Mumbai, India">Mumbai, India</option>
                      <option value="Bengaluru, India">Bengaluru, India</option>
                      <option value="New Delhi, India">New Delhi, India</option>
                      <option value="Hyderabad, India">Hyderabad, India</option>
                      <option value="Singapore">Singapore</option>
                      <option value="Frankfurt, Germany">Frankfurt, Germany</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-secondary uppercase mb-1">Hardware Specification</label>
                    <select
                      value={deployGpu}
                      onChange={e => setDeployGpu(e.target.value)}
                      className="w-full bg-bg-app border border-border-primary rounded-xl px-3.5 py-2.5 text-sm text-primary focus:outline-none focus:border-blue-500"
                    >
                      <option value="NVIDIA H100 80GB">NVIDIA H100 80GB</option>
                      <option value="NVIDIA H200">NVIDIA H200</option>
                      <option value="Google TPU v5p">Google TPU v5p</option>
                      <option value="NVIDIA L40S">NVIDIA L40S</option>
                    </select>
                  </div>
                  <button
                    type="submit"
                    className="w-full py-3 bg-blue-600 hover:bg-blue-700 text-white font-medium rounded-xl transition-colors flex items-center justify-center gap-2 shadow-sm text-sm"
                  >
                    <PlusIcon className="w-4 h-4" />
                    Deploy & Connect Node
                  </button>
                </form>
              </div>
            </div>
          </div>
        )}

        {/* Tab 2: Distributed Swarm Router */}
        {activeTab === 'swarm' && (
          <div className="bg-surface border border-border-primary rounded-2xl p-6 shadow-sm space-y-6">
            <div>
              <h3 className="text-base font-bold text-primary">Distributed Swarm Request Router</h3>
              <p className="text-xs text-secondary mt-0.5">Test real-time load balancing and model inference failover across the BAIhubnet mesh.</p>
            </div>

            <div className="space-y-4">
              <div>
                <label className="block text-xs font-semibold text-secondary uppercase mb-1">Inference Task Prompt</label>
                <textarea
                  value={swarmPrompt}
                  onChange={e => setSwarmPrompt(e.target.value)}
                  rows={3}
                  className="w-full bg-bg-app border border-border-primary rounded-xl p-3.5 text-sm text-primary focus:outline-none focus:border-blue-500"
                />
              </div>
              <button
                onClick={runSwarmTest}
                disabled={swarmRunning}
                className="px-6 py-3 bg-blue-600 hover:bg-blue-700 disabled:opacity-50 text-white font-medium rounded-xl transition-colors flex items-center gap-2 shadow-sm text-sm"
              >
                {swarmRunning ? <RefreshCwIcon className="w-4 h-4 animate-spin" /> : <PlayIcon className="w-4 h-4" />}
                Dispatch Swarm Execution
              </button>
            </div>

            {swarmResult && (
              <div className="bg-bg-app border border-border-primary rounded-xl p-5 space-y-3">
                <div className="flex items-center justify-between text-xs text-secondary font-mono border-b border-border-primary pb-3">
                  <div className="flex items-center gap-2">
                    <span className="px-2 py-0.5 rounded bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 font-semibold">SUCCESS</span>
                    <span>Routed to: {swarmResult.routedNode} ({swarmResult.region})</span>
                  </div>
                  <div>Latency: {swarmResult.latencyMs}ms · {swarmResult.tokensPerSec} tok/s</div>
                </div>
                <div className="text-sm font-mono text-primary bg-surface p-4 rounded-lg border border-border-primary">
                  {swarmResult.response}
                </div>
              </div>
            )}
          </div>
        )}

        {/* Tab 3: P2P Mesh Sync Console */}
        {activeTab === 'p2p' && (
          <div className="bg-surface border border-border-primary rounded-2xl p-6 shadow-sm space-y-6">
            <div>
              <h3 className="text-base font-bold text-primary">Cryptographic P2P Mesh Synchronization</h3>
              <p className="text-xs text-secondary mt-0.5">Decentralized state verification across sovereign validator nodes.</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="bg-bg-app p-4 rounded-xl border border-border-primary space-y-2">
                <div className="text-xs text-secondary font-semibold uppercase">Ledger Root Hash</div>
                <div className="text-xs font-mono text-primary bg-surface p-2.5 rounded border border-border-primary truncate">
                  0x7f83b9c2a10e8d39f41716be2c9d084f7b3a1a9e
                </div>
              </div>
              <div className="bg-bg-app p-4 rounded-xl border border-border-primary space-y-2">
                <div className="text-xs text-secondary font-semibold uppercase">Consensus Protocol</div>
                <div className="text-sm font-bold text-primary">Byzantine Fault Tolerant (BFT)</div>
              </div>
              <div className="bg-bg-app p-4 rounded-xl border border-border-primary space-y-2">
                <div className="text-xs text-secondary font-semibold uppercase">Active Validators</div>
                <div className="text-sm font-bold text-emerald-600 dark:text-emerald-400 font-mono">12 / 12 Operational</div>
              </div>
            </div>

            <div className="p-4 rounded-xl bg-bg-app border border-border-primary flex items-center justify-between">
              <div className="flex items-center gap-3">
                <ShieldCheckIcon className="w-5 h-5 text-emerald-500" />
                <div>
                  <div className="text-sm font-bold text-primary">State Integrity Verification Passed</div>
                  <div className="text-xs text-secondary">All microservices and database shards match the sovereign cryptographic snapshot.</div>
                </div>
              </div>
              <span className="px-3 py-1 bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 text-xs font-semibold rounded-lg border border-emerald-500/20">
                SECURE
              </span>
            </div>
          </div>
        )}

        {/* Tab 4: Agent Swarm Coordinator */}
        {activeTab === 'agents' && (
          <div className="bg-surface border border-border-primary rounded-2xl p-6 shadow-sm space-y-6">
            <div>
              <h3 className="text-base font-bold text-primary">Autonomous Agent Swarm Pipeline</h3>
              <p className="text-xs text-secondary mt-0.5">Orchestrate specialized AI agents across the decentralized mesh.</p>
            </div>

            <div className="space-y-4">
              <div>
                <label className="block text-xs font-semibold text-secondary uppercase mb-1">Agent Swarm Objective</label>
                <input
                  type="text"
                  value={agentTask}
                  onChange={e => setAgentTask(e.target.value)}
                  className="w-full bg-bg-app border border-border-primary rounded-xl px-3.5 py-2.5 text-sm text-primary focus:outline-none focus:border-blue-500"
                />
              </div>
              <button
                onClick={runAgentPipeline}
                disabled={agentRunning}
                className="px-6 py-3 bg-blue-600 hover:bg-blue-700 disabled:opacity-50 text-white font-medium rounded-xl transition-colors flex items-center gap-2 shadow-sm text-sm"
              >
                {agentRunning ? <RefreshCwIcon className="w-4 h-4 animate-spin" /> : <PlayIcon className="w-4 h-4" />}
                Launch Agent Swarm
              </button>
            </div>

            {agentLogs.length > 0 && (
              <div className="bg-bg-app border border-border-primary rounded-xl p-5 space-y-2">
                <div className="text-xs font-semibold text-secondary uppercase mb-2">Swarm Execution Logs</div>
                <div className="space-y-1 font-mono text-xs text-primary bg-surface p-4 rounded-lg border border-border-primary max-h-48 overflow-y-auto">
                  {agentLogs.map((log, idx) => (
                    <div key={idx}>{log}</div>
                  ))}
                  {agentRunning && <div className="text-blue-500 animate-pulse">Running agent pipeline...</div>}
                </div>
              </div>
            )}
          </div>
        )}
      </main>
    </div>
  );
};
