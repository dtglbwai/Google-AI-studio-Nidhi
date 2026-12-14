import React, { useState } from 'react';
import {
  DatabaseIcon,
  ZapIcon,
  TrendingUpIcon,
  GlobeIcon,
  CodeIcon,
  LayersIcon,
  CpuIcon,
  ActivityIcon,
  ServerIcon,
  SettingsIcon,
  PuzzleIcon,
  PlayIcon,
  DownloadIcon,
  XIcon
} from './icons';

interface ScyllaFeature {
  id: string;
  title: string;
  description: string;
  icon: React.ElementType;
  badge?: string;
  accent: string;
  capabilities: string[];
  specDetail: string;
}

const SCYLLA_FEATURES: ScyllaFeature[] = [
  {
    id: 'performance',
    title: 'Master of Throughput',
    description: 'Built with a shared-nothing, shard-per-core architecture that utilizes 100% of modern CPU and NVMe storage.',
    icon: ZapIcon,
    badge: 'Top Tier',
    accent: 'bg-orange-500',
    capabilities: ['Sub-ms Latency', 'Multi-million OPS', 'CPU-Bound Design'],
    specDetail: 'Each CPU core owns an isolated memory pool and NVMe queue with zero cross-core lock contention.'
  },
  {
    id: 'architecture',
    title: 'Close-to-the-Metal C++',
    description: 'Written in C++ using the Seastar framework, bypassing the heavy overhead of JVM and Garbage Collection.',
    icon: CpuIcon,
    badge: 'No-JVM',
    accent: 'bg-emerald-600',
    capabilities: ['Seastar Core', 'Zero-copy', 'Direct I/O'],
    specDetail: 'Asynchronous futures/promises runtime with userspace networking and DMA-aligned SSTable writes.'
  },
  {
    id: 'compatibility',
    title: 'Cassandra & DynamoDB API',
    description: 'Native support for CQL and Amazon DynamoDB API (Alternator). Switch without rewriting your application code.',
    icon: PuzzleIcon,
    accent: 'bg-blue-600',
    capabilities: ['CQL Support', 'Alternator API', 'Driver Compatibility'],
    specDetail: 'Supports CQL v3 binary protocol on port 9042 and DynamoDB JSON HTTP API on port 8000.'
  },
  {
    id: 'automation',
    title: 'Self-Optimizing Database',
    description: 'Autonomous database that handles compaction, repair, and workload prioritization automatically.',
    icon: SettingsIcon,
    badge: 'Enterprise',
    accent: 'bg-indigo-600',
    capabilities: ['Auto-Tuning', 'Workload Isolation', 'Self-Healing'],
    specDetail: 'Incremental compaction strategy + dynamic io-scheduler prevents P99 latency spikes during background compactions.'
  },
  {
    id: 'cdc',
    title: 'Change Data Capture',
    description: 'Stream every data change in real-time to downstream systems like Kafka or Snowflake with sub-ms delay.',
    icon: ActivityIcon,
    accent: 'bg-rose-500',
    capabilities: ['Real-time Streams', 'Kafka Connector', 'Event-Driven'],
    specDetail: 'CDC logs stored as standard CQL tables partitioned by time window for parallel consumer reads.'
  },
  {
    id: 'wasm',
    title: 'WASM Runtime',
    description: 'Execute high-performance User-Defined Functions (UDFs) safely within the database using WebAssembly.',
    icon: CodeIcon,
    accent: 'bg-cyan-600',
    capabilities: ['Safe UDFs', 'Rust/C++/Go', 'Sandbox Security'],
    specDetail: 'Sandboxed Wasmtime memory isolation executes per-row transformations directly on shard workers.'
  },
  {
    id: 'serverless',
    title: 'ScyllaDB Cloud',
    description: 'Fully managed NoSQL database-as-a-service. Pay only for what you use with serverless scaling.',
    icon: GlobeIcon,
    badge: 'Cloud',
    accent: 'bg-violet-600',
    capabilities: ['Auto-Scaling', 'SOC2 Compliant', 'Multi-Cloud'],
    specDetail: 'Multi-AZ replication factor 3 with automated point-in-time recovery and VPC peering.'
  },
  {
    id: 'storage',
    title: 'Hybrid Storage Engine',
    description: 'Optimized for tiered storage, automatically moving cold data to cheaper S3-compatible object storage.',
    icon: LayersIcon,
    accent: 'bg-slate-800',
    capabilities: ['Tiered Storage', 'S3 Integration', 'Cost Effective'],
    specDetail: 'Hot partition keys stay pinned to local NVMe while cold SSTables tier out to S3/GCS buckets.'
  }
];

interface TelemetryRow {
  event_id: string;
  region: string;
  sensor: string;
  latency_ms: number;
  payload: string;
}

const INITIAL_ROWS: TelemetryRow[] = [
  { event_id: 'evt_9012', region: 'ap-south-1', sensor: 'upi-gateway-04', latency_ms: 0.42, payload: 'tx_verified' },
  { event_id: 'evt_9013', region: 'ap-south-1', sensor: 'iot-meter-882', latency_ms: 0.38, payload: 'kwh_reading:4.2' },
  { event_id: 'evt_9014', region: 'eu-west-1', sensor: 'edge-cdn-11', latency_ms: 0.51, payload: 'cache_hit' },
];

export const ScyllaDBView: React.FC = () => {
  const [cqlInput, setCqlInput] = useState('SELECT * FROM telemetry.events WHERE region = \'ap-south-1\';');
  const [rows, setRows] = useState<TelemetryRow[]>(INITIAL_ROWS);
  const [queryOutput, setQueryOutput] = useState<string>('Ready. Execute CQL statements against in-memory shard keyspace `telemetry`.');
  const [nodes, setNodes] = useState([
    { id: 'scylla-n1', region: 'ap-south-1a', cpu: 42, ram: 12.4, status: 'UP' },
    { id: 'scylla-n2', region: 'ap-south-1b', cpu: 38, ram: 11.8, status: 'UP' },
    { id: 'scylla-n3', region: 'ap-south-1c', cpu: 45, ram: 12.1, status: 'UP' },
    { id: 'scylla-n4', region: 'eu-west-1a', cpu: 12, ram: 4.2, status: 'UP' },
    { id: 'scylla-n5', region: 'eu-west-1b', cpu: 14, ram: 4.5, status: 'UP' },
    { id: 'scylla-n6', region: 'eu-west-1c', cpu: 15, ram: 4.3, status: 'UP' },
  ]);
  const [activeSpec, setActiveSpec] = useState<ScyllaFeature | null>(null);
  const [showConsole, setShowConsole] = useState(false);

  const executeCql = (cmdText?: string) => {
    const q = (cmdText ?? cqlInput).trim();
    const lower = q.toLowerCase();
    if (lower.startsWith('describe keyspaces')) {
      setQueryOutput(JSON.stringify(['system_auth', 'system_schema', 'telemetry', 'upi_ledger'], null, 2));
      return;
    }
    if (lower.startsWith('insert')) {
      const id = `evt_${Math.floor(1000 + Math.random() * 8999)}`;
      const newRow: TelemetryRow = {
        event_id: id,
        region: 'ap-south-1',
        sensor: 'cql-console',
        latency_ms: Number((0.3 + Math.random() * 0.4).toFixed(2)),
        payload: q.slice(0, 40)
      };
      setRows((prev) => [newRow, ...prev]);
      setQueryOutput(`INSERT OK (1 shard write, 0.39ms) -> ${id}`);
      return;
    }
    if (lower.startsWith('select')) {
      const regionMatch = q.match(/region\s*=\s*'([^']+)'/i);
      const filtered = regionMatch ? rows.filter((r) => r.region === regionMatch[1]) : rows;
      setQueryOutput(JSON.stringify(filtered, null, 2));
      return;
    }
    setQueryOutput(`Executed: "${q}" (0 errors, quorum consistency LOCAL_QUORUM)`);
  };

  const addShardNode = () => {
    const idx = nodes.length + 1;
    setNodes((prev) => [
      ...prev,
      { id: `scylla-n${idx}`, region: 'ap-south-1c', cpu: 19, ram: 6.4, status: 'UP' }
    ]);
    setQueryOutput(`Provisioned scylla-n${idx} and rebalanced token ring vnodes.`);
  };

  const exportClusterSnapshot = () => {
    const blob = new Blob([JSON.stringify({ cluster: 'bharatcloud-scylla-prod', nodes, rows }, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'scylladb_cluster_snapshot.json';
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="flex-grow flex flex-col h-full bg-app overflow-hidden">
      <header className="flex-shrink-0 glossy-glass border-b border-white/50 p-8 md:p-10 relative overflow-hidden">
        <div className="max-w-7xl mx-auto relative z-10 flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
          <div className="flex items-center space-x-6">
            <div className="p-4 rounded-[2rem] bg-gradient-to-br from-orange-500 via-red-600 to-indigo-900 shadow-2xl embossed-3d">
              <DatabaseIcon className="w-10 h-10 text-white" />
            </div>
            <div>
              <h1 className="text-4xl md:text-5xl font-black text-primary tracking-tighter uppercase italic">
                SCYLLADB <span className="text-accent text-lg not-italic align-top ml-1">MONSTER</span>
              </h1>
              <p className="text-secondary text-[11px] font-black uppercase tracking-[0.4em] mt-2 opacity-70">The Real-Time Big Data Powerhouse</p>
            </div>
          </div>

          <div className="flex flex-wrap gap-3">
            <button
              onClick={() => setShowConsole((v) => !v)}
              className="px-5 py-3 bg-orange-500 text-white rounded-2xl font-black uppercase text-xs tracking-wider shadow-lg hover:bg-orange-600 transition-colors"
            >
              {showConsole ? 'Hide CQL Console' : 'Open CQL Console'}
            </button>
            <button
              onClick={exportClusterSnapshot}
              className="px-5 py-3 bg-white border border-slate-200 rounded-2xl font-black uppercase text-xs tracking-wider text-slate-700 hover:bg-slate-50 flex items-center gap-2"
            >
              <DownloadIcon className="w-4 h-4" /> Export Cluster JSON
            </button>
          </div>
        </div>
      </header>

      <main className="flex-grow overflow-y-auto p-8 md:p-12 custom-scrollbar">
        <div className="max-w-7xl mx-auto space-y-12">
          {/* Interactive CQL Console */}
          {showConsole && (
            <div className="bg-slate-900 text-white rounded-[2.5rem] p-8 shadow-2xl border border-slate-700 space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-4">
                <h3 className="text-sm font-black uppercase tracking-widest text-orange-400">Interactive CQLSH Workbench</h3>
                <div className="flex flex-wrap gap-2">
                  {[
                    "SELECT * FROM telemetry.events;",
                    "INSERT INTO telemetry.events (event_id, payload) VALUES ('new', 'ping');",
                    "DESCRIBE KEYSPACES;"
                  ].map((q) => (
                    <button
                      key={q}
                      onClick={() => { setCqlInput(q); executeCql(q); }}
                      className="px-3 py-1 bg-white/10 hover:bg-white/20 rounded-lg text-[11px] font-mono text-amber-300"
                    >
                      {q.split(' ')[0]}
                    </button>
                  ))}
                </div>
              </div>
              <div className="flex gap-3">
                <input
                  type="text"
                  value={cqlInput}
                  onChange={(e) => setCqlInput(e.target.value)}
                  className="flex-grow px-4 py-3 rounded-xl bg-black/60 border border-white/15 font-mono text-xs text-emerald-300 outline-none focus:border-orange-500"
                />
                <button
                  onClick={() => executeCql()}
                  className="px-6 py-3 bg-orange-500 hover:bg-orange-600 rounded-xl font-black uppercase text-xs flex items-center gap-2"
                >
                  <PlayIcon className="w-4 h-4" /> Execute
                </button>
              </div>
              <pre className="bg-black/70 border border-white/10 rounded-xl p-4 text-xs font-mono text-slate-200 max-h-56 overflow-auto whitespace-pre-wrap">
                {queryOutput}
              </pre>
            </div>
          )}

          {/* Hero Stats */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-white p-8 rounded-[2.5rem] embossed-heavy border border-white/50">
              <h4 className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-2">P99 Latency</h4>
              <p className="text-4xl font-black text-primary tracking-tighter">&lt; 1ms</p>
              <p className="text-xs font-bold text-accent mt-2 italic">Extreme Consistency</p>
            </div>
            <div className="bg-white p-8 rounded-[2.5rem] embossed-heavy border border-white/50">
              <h4 className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-2">Active Nodes</h4>
              <p className="text-4xl font-black text-primary tracking-tighter">{nodes.length} Shards</p>
              <p className="text-xs font-bold text-emerald-500 mt-2 italic">Token Ring Balanced</p>
            </div>
            <div className="bg-white p-8 rounded-[2.5rem] embossed-heavy border border-white/50">
              <h4 className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-2">Stored Records</h4>
              <p className="text-4xl font-black text-primary tracking-tighter">{rows.length}</p>
              <p className="text-xs font-bold text-indigo-500 mt-2 italic">Keyspace: telemetry</p>
            </div>
          </div>

          {/* Operational Cluster Dashboard */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            <div className="bg-white rounded-[3rem] p-10 border border-slate-100 shadow-xl">
              <div className="flex items-center justify-between mb-8">
                <h3 className="text-sm font-black text-navy-royal uppercase italic tracking-tight">Production Nodes</h3>
                <button
                  onClick={addShardNode}
                  className="px-4 py-2 bg-slate-900 text-white rounded-xl text-[10px] font-black uppercase tracking-wider hover:bg-orange-600 transition-colors"
                >
                  + Scale Node
                </button>
              </div>
              <div className="grid grid-cols-2 md:grid-cols-3 gap-6">
                {nodes.map((node) => (
                  <div key={node.id} className="p-5 bg-slate-50 rounded-2xl border border-slate-100">
                    <div className="text-[10px] font-black text-navy-royal uppercase mb-1">{node.id}</div>
                    <div className="text-[8px] font-bold text-slate-400 uppercase tracking-widest mb-3">{node.region}</div>
                    <div className="text-[9px] font-bold text-slate-600">CPU: {node.cpu}% • RAM: {node.ram}GB</div>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-slate-900 rounded-[3rem] p-10 text-white shadow-2xl flex flex-col justify-between">
              <div>
                <h3 className="text-[10px] font-black text-orange-400 uppercase tracking-widest mb-6 flex items-center gap-2">
                  <ZapIcon className="w-4 h-4" />
                  Advanced I/O Optimization
                </h3>
                <div className="space-y-4">
                  {[
                    { label: 'Cache Hit Rate', val: '98.4%', trend: '+0.2%' },
                    { label: 'Shard Balancing', val: '99.1%', trend: 'Optimum' },
                    { label: 'NVMe Read Latency', val: '0.2ms', trend: 'Ultra' },
                  ].map((stat, i) => (
                    <div key={i} className="flex items-center justify-between p-4 bg-white/5 rounded-2xl border border-white/5">
                      <div>
                        <div className="text-[8px] font-black text-white/40 uppercase tracking-widest mb-1">{stat.label}</div>
                        <div className="text-xl font-black italic">{stat.val}</div>
                      </div>
                      <div className="text-[9px] font-black text-emerald-400 uppercase">{stat.trend}</div>
                    </div>
                  ))}
                </div>
              </div>
              <button
                onClick={() => { setShowConsole(true); executeCql('DESCRIBE KEYSPACES;'); }}
                className="w-full py-4 bg-orange-500 text-white rounded-2xl font-black uppercase text-[10px] tracking-widest shadow-xl hover:bg-orange-600 transition-all mt-6"
              >
                Open Scylla Manager & CQLSH
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
            {SCYLLA_FEATURES.map((feature) => (
              <div key={feature.id} className="group bg-white rounded-[2.5rem] embossed-heavy overflow-hidden hover:shadow-2xl transition-all flex flex-col h-full border border-white/40">
                <div className={`p-8 ${feature.accent} bg-opacity-5 flex items-center justify-between`}>
                  <div className={`p-4 rounded-2xl ${feature.accent} text-white shadow-xl`}>
                    <feature.icon className="w-6 h-6" />
                  </div>
                  {feature.badge && (
                    <span className="text-[8px] font-black uppercase px-3 py-1 bg-white shadow-md rounded-full text-primary tracking-widest border border-black/5">
                      {feature.badge}
                    </span>
                  )}
                </div>

                <div className="p-8 flex-grow flex flex-col">
                  <h3 className="text-xl font-black text-primary mb-3 tracking-tight uppercase italic">{feature.title}</h3>
                  <p className="text-xs font-semibold text-slate-400 mb-6 leading-relaxed italic">{feature.description}</p>
                  <div className="space-y-2 mb-8 bg-slate-50/50 p-5 rounded-2xl">
                    {feature.capabilities.map((cap, idx) => (
                      <div key={idx} className="flex items-center text-[9px] font-black text-slate-600 uppercase tracking-wide">
                        <div className={`w-1.5 h-1.5 rounded-full ${feature.accent} mr-3`} />
                        {cap}
                      </div>
                    ))}
                  </div>
                  <button
                    onClick={() => setActiveSpec(feature)}
                    className="mt-auto w-full py-4 shiny-gradient-navy text-white rounded-2xl font-black uppercase text-[9px] tracking-[0.2em] transition-all hover:scale-[1.03] shadow-xl"
                  >
                    Technical Specs
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </main>

      {activeSpec && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-sm flex items-center justify-center p-4" onClick={() => setActiveSpec(null)}>
          <div className="bg-white rounded-3xl max-w-lg w-full p-8 shadow-2xl border border-slate-200" onClick={(e) => e.stopPropagation()}>
            <div className="flex justify-between items-center mb-4">
              <h3 className="text-xl font-black text-slate-900 uppercase italic">{activeSpec.title} Architecture</h3>
              <button onClick={() => setActiveSpec(null)} className="p-1 text-slate-400 hover:text-slate-800">
                <XIcon className="w-5 h-5" />
              </button>
            </div>
            <p className="text-sm text-slate-600 leading-relaxed mb-6">{activeSpec.specDetail}</p>
            <div className="flex flex-wrap gap-2 mb-6">
              {activeSpec.capabilities.map((c) => (
                <span key={c} className="px-3 py-1 rounded-full bg-slate-100 text-xs font-bold text-slate-700">{c}</span>
              ))}
            </div>
            <button
              onClick={() => { setActiveSpec(null); setShowConsole(true); }}
              className="w-full py-3 bg-orange-600 text-white rounded-xl font-black uppercase text-xs tracking-wider"
            >
              Test in CQLSH Workbench
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
