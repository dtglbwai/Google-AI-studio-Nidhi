import React, { useEffect, useState } from 'react';
import {
  ActivityIcon,
  AlertTriangleIcon,
  ArrowLeftIcon,
  BellIcon,
  ClockIcon,
  FilterIcon,
  NetworkIcon,
  PlayIcon,
  RadioIcon,
  RefreshCwIcon,
  SearchIcon,
  SendIcon,
  SlidersIcon,
  TerminalIcon,
  Trash2Icon,
} from 'lucide-react';

interface SkydiveViewProps {
  onBack: () => void;
}

interface SkydiveNode {
  ID: string;
  Host: string;
  Metadata: {
    Name: string;
    Type: string;
    State?: string;
    MAC?: string;
    IPV4?: string[];
    MTU?: number;
    Driver?: string;
    EncapType?: string;
    Speed?: number;
    Manager?: string;
    K8s?: { Namespace?: string; Pod?: string };
    Metric?: {
      RxBytes: number;
      TxBytes: number;
      RxPackets: number;
      TxPackets: number;
      RxDropped: number;
    };
  };
  X: number;
  Y: number;
}

interface SkydiveEdge {
  ID: string;
  Parent: string;
  Child: string;
  Metadata: {
    RelationType: 'ownership' | 'layer2' | 'veth' | 'tunnel';
    VNI?: number;
  };
}

interface SkydiveCapture {
  UUID: string;
  GremlinQuery: string;
  BPFFilter: string;
  Type: string;
  State: 'active' | 'stopped';
  Count: number;
  CreatedAt: string;
}

interface SkydiveFlow {
  UUID: string;
  TrackingID: string;
  L3TrackingID: string;
  NodeTID: string;
  LayersPath: string;
  Application: string;
  Network: { A: string; B: string; Protocol: string };
  Transport: { A: number; B: number; Protocol: string };
  Metric: { ABPackets: number; ABBytes: number; BAPackets: number; BABytes: number; RTT: number };
  PathHops: string[];
  Start: string;
}

interface SkydiveAlert {
  UUID: string;
  Name: string;
  Expression: string;
  Action: string;
  Status: 'TRIGGERED' | 'NOMINAL' | 'DISABLED';
  LastTriggered?: string;
  MatchCount: number;
}

type SkydiveTab = 'topology' | 'gremlin' | 'captures' | 'injector' | 'alerts';

export const SkydiveView: React.FC<SkydiveViewProps> = ({ onBack }) => {
  const [activeTab, setActiveTab] = useState<SkydiveTab>('topology');
  const [loading, setLoading] = useState(false);
  const [snapshotAt, setSnapshotAt] = useState<'live' | '-5m' | '-15m' | '-30m'>('live');
  const [nodes, setNodes] = useState<SkydiveNode[]>([]);
  const [edges, setEdges] = useState<SkydiveEdge[]>([]);
  const [captures, setCaptures] = useState<SkydiveCapture[]>([]);
  const [flows, setFlows] = useState<SkydiveFlow[]>([]);
  const [alerts, setAlerts] = useState<SkydiveAlert[]>([]);
  const [selectedNode, setSelectedNode] = useState<SkydiveNode | null>(null);
  const [selectedFlow, setSelectedFlow] = useState<SkydiveFlow | null>(null);
  const [notice, setNotice] = useState<string | null>(null);

  // Gremlin Query state
  const [gremlinQuery, setGremlinQuery] = useState("G.V().Has('Type', 'ovsbridge').Out()");
  const [gremlinResult, setGremlinResult] = useState<any>(null);

  // Capture Creation state
  const [captureTarget, setCaptureTarget] = useState("G.V().Has('Name', 'eth0')");
  const [captureBpf, setCaptureBpf] = useState('tcp port 8443 or udp port 4789');
  const [captureType, setCaptureType] = useState<'ebpf' | 'afpacket' | 'pcapsocket' | 'ovssflow' | 'dpdk'>('ebpf');

  // Packet Injector state
  const [injSrc, setInjSrc] = useState('pod-pay');
  const [injDst, setInjDst] = useState('pod-ledger');
  const [injType, setInjType] = useState<'icmp4' | 'icmp6' | 'tcp4' | 'udp4'>('tcp4');
  const [injDstPort, setInjDstPort] = useState(8443);
  const [injCount, setInjCount] = useState(10);
  const [injPayload, setInjPayload] = useState('skydive-probe-diag');
  const [injectedFlow, setInjectedFlow] = useState<SkydiveFlow | null>(null);

  // Alert Rule state
  const [alertName, setAlertName] = useState('VXLAN Tunnel Drop Threshold');
  const [alertExpr, setAlertExpr] = useState("G.V().Has('Type', 'vxlan').Has('Metric.RxDropped', Gt(0))");
  const [alertWebhook, setAlertWebhook] = useState('webhook://soc.bharatcloudai.in/hooks/skydive');

  const fetchTopology = async (at = snapshotAt) => {
    setLoading(true);
    try {
      const res = await fetch(`/api/skydive/topology?at=${encodeURIComponent(at)}`);
      const data = await res.json();
      setNodes(data.nodes || []);
      setEdges(data.edges || []);
      setCaptures(data.captures || []);
      setFlows(data.flows || []);
      setAlerts(data.alerts || []);
      if (!selectedNode && data.nodes?.length) {
        setSelectedNode(data.nodes[2]); // br-int default inspect
      }
      if (!selectedFlow && data.flows?.length) {
        setSelectedFlow(data.flows[0]);
      }
    } catch (err) {
      console.error('Skydive topology fetch failed:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchTopology(snapshotAt);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [snapshotAt]);

  const runGremlin = async (queryOverride?: string) => {
    const q = queryOverride || gremlinQuery;
    if (queryOverride) setGremlinQuery(queryOverride);
    setLoading(true);
    try {
      const res = await fetch('/api/skydive/gremlin', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ query: q }),
      });
      const data = await res.json();
      setGremlinResult(data);
    } catch (err) {
      console.error('Gremlin query error:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleCaptureAction = async (action: 'create' | 'toggle' | 'delete', uuid?: string) => {
    setLoading(true);
    try {
      const res = await fetch('/api/skydive/capture', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          action,
          uuid,
          gremlinQuery: captureTarget,
          bpfFilter: captureBpf,
          type: captureType,
        }),
      });
      const data = await res.json();
      setCaptures(data.captures || []);
      setNotice(`Capture ${action} applied.`);
    } catch (err) {
      console.error('Capture error:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleInjectPacket = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      const res = await fetch('/api/skydive/inject', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          srcNodeId: injSrc,
          dstNodeId: injDst,
          type: injType,
          dstPort: injDstPort,
          count: injCount,
          payload: injPayload,
        }),
      });
      const data = await res.json();
      setInjectedFlow(data.flow);
      setFlows(data.flows || []);
      setSelectedFlow(data.flow);
      setNotice(`Injected ${injCount} ${injType.toUpperCase()} packets (TrackingID: ${data.trackingId}).`);
    } catch (err) {
      console.error('Packet injection error:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleAlertAction = async (action: 'create' | 'evaluate' | 'toggle' | 'delete', uuid?: string) => {
    setLoading(true);
    try {
      const res = await fetch('/api/skydive/alerts', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          action,
          uuid,
          name: alertName,
          expression: alertExpr,
          webhook: alertWebhook,
        }),
      });
      const data = await res.json();
      setAlerts(data.alerts || []);
      setNotice(`Alert rule ${action} completed.`);
    } catch (err) {
      console.error('Alert error:', err);
    } finally {
      setLoading(false);
    }
  };

  const formatBytes = (bytes?: number) => {
    if (!bytes) return '0 B';
    if (bytes >= 1024 * 1024) return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
    if (bytes >= 1024) return `${(bytes / 1024).toFixed(1)} KB`;
    return `${bytes} B`;
  };

  const getNodeColor = (node: SkydiveNode) => {
    if (node.Metadata.State === 'DOWN') return '#dc2626';
    switch (node.Metadata.Type) {
      case 'host':
        return '#1e293b';
      case 'ovsbridge':
      case 'bridge':
        return '#2563eb';
      case 'vxlan':
        return '#d97706';
      case 'pod':
        return '#059669';
      default:
        return '#475569';
    }
  };

  const activeHopSet = new Set(selectedFlow?.PathHops || []);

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
              Skydive Real-Time Network Topology &amp; Protocol Analyzer
            </h1>
            <div className="flex items-center gap-2 text-xs text-tertiary">
              <span>Distributed Agents + Analyzer</span>
              <span aria-hidden="true">·</span>
              <span>Gremlin Graph Traversal</span>
              <span aria-hidden="true">·</span>
              <span>eBPF / AFPacket / OVS / VXLAN</span>
            </div>
          </div>
        </div>

        <div className="flex items-center gap-3 shrink-0">
          <div className="hidden sm:flex items-center gap-1 p-1 rounded-lg border border-border-primary bg-bg-app">
            {(['live', '-5m', '-15m', '-30m'] as const).map((snap) => (
              <button
                key={snap}
                type="button"
                onClick={() => setSnapshotAt(snap)}
                className={`px-2.5 py-1 rounded text-xs font-mono transition-colors ${
                  snapshotAt === snap
                    ? 'bg-accent text-white font-semibold'
                    : 'text-secondary hover:text-primary'
                }`}
              >
                {snap === 'live' ? 'Live' : `At(${snap})`}
              </button>
            ))}
          </div>

          <button
            onClick={() => fetchTopology(snapshotAt)}
            disabled={loading}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-lg border border-border-primary bg-surface hover:bg-hover-subtle text-xs font-semibold text-secondary hover:text-primary transition-colors whitespace-nowrap shrink-0"
          >
            <RefreshCwIcon className={`w-3.5 h-3.5 ${loading ? 'animate-spin' : ''}`} />
            <span>Sync Graph</span>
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
          { id: 'topology', label: '01. Live Topology Graph & Flow Path', icon: NetworkIcon },
          { id: 'gremlin', label: '02. Unified Gremlin Query (G.V / G.Flows)', icon: TerminalIcon },
          { id: 'captures', label: '03. eBPF & PCAP Captures + 5-Tuple Flows', icon: ActivityIcon },
          { id: 'injector', label: '04. Packet Injector (POST /api/injectpacket)', icon: SendIcon },
          { id: 'alerts', label: '05. Alerting Rules & Exporter Config', icon: BellIcon },
        ].map((tab) => {
          const Icon = tab.icon;
          const active = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as SkydiveTab)}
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
        {/* TAB 1: Topology Graph & Metadata Inspector */}
        {activeTab === 'topology' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            <section className="lg:col-span-8 p-6 rounded-xl border border-border-primary bg-surface space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <h2 className="font-heritage text-lg font-bold text-primary">
                    Infrastructure Topology Graph ({snapshotAt === 'live' ? 'Real-Time Stream' : `Time-Travel G.At('${snapshotAt}')`})
                  </h2>
                  <div className="text-xs text-tertiary mt-0.5 tabular-nums">
                    {nodes.length} Graph Vertices · {edges.length} Topology Edges · Highlighting Flow {selectedFlow?.TrackingID || 'None'}
                  </div>
                </div>
                <div className="flex items-center gap-3 text-xs text-secondary">
                  <span>Host</span>
                  <span aria-hidden="true">·</span>
                  <span className="text-blue-600 dark:text-blue-400">OVS / Bridge</span>
                  <span aria-hidden="true">·</span>
                  <span className="text-amber-600 dark:text-amber-400">VXLAN Overlay</span>
                  <span aria-hidden="true">·</span>
                  <span className="text-emerald-600 dark:text-emerald-400">K8s Pod</span>
                </div>
              </div>

              {/* Interactive Topology SVG Canvas */}
              <div className="w-full rounded-lg border border-border-primary bg-slate-950 overflow-x-auto">
                <svg viewBox="0 0 900 490" className="w-full h-auto min-w-[680px] select-none">
                  {/* Edges */}
                  {edges.map((edge) => {
                    const parent = nodes.find((n) => n.ID === edge.Parent);
                    const child = nodes.find((n) => n.ID === edge.Child);
                    if (!parent || !child) return null;
                    const isTunnel = edge.Metadata.RelationType === 'tunnel';
                    const isVeth = edge.Metadata.RelationType === 'veth';
                    const highlighted =
                      activeHopSet.has(parent.Metadata.Name) && activeHopSet.has(child.Metadata.Name);
                    return (
                      <g key={edge.ID}>
                        <line
                          x1={parent.X}
                          y1={parent.Y}
                          x2={child.X}
                          y2={child.Y}
                          stroke={
                            highlighted
                              ? '#f59e0b'
                              : isTunnel
                              ? '#fbbf24'
                              : isVeth
                              ? '#34d399'
                              : '#475569'
                          }
                          strokeWidth={highlighted ? 3 : isTunnel ? 2.2 : 1.5}
                          strokeDasharray={isTunnel ? '6 4' : isVeth ? '3 3' : undefined}
                        />
                        {isTunnel && edge.Metadata.VNI && (
                          <text
                            x={(parent.X + child.X) / 2}
                            y={(parent.Y + child.Y) / 2 - 8}
                            textAnchor="middle"
                            className="fill-amber-400 text-[10px] font-mono"
                          >
                            VXLAN VNI {edge.Metadata.VNI}
                          </text>
                        )}
                      </g>
                    );
                  })}

                  {/* Nodes */}
                  {nodes.map((node) => {
                    const isSelected = selectedNode?.ID === node.ID;
                    const isOnPath = activeHopSet.has(node.Metadata.Name);
                    const fill = getNodeColor(node);
                    return (
                      <g
                        key={node.ID}
                        transform={`translate(${node.X}, ${node.Y})`}
                        onClick={() => setSelectedNode(node)}
                        className="cursor-pointer"
                      >
                        {isOnPath && (
                          <circle r={30} fill="none" stroke="#f59e0b" strokeWidth={1.8} strokeDasharray="4 3" />
                        )}
                        <circle
                          r={23}
                          fill={fill}
                          stroke={isSelected ? '#ffffff' : '#94a3b8'}
                          strokeWidth={isSelected ? 3 : 1.2}
                        />
                        <text
                          y={4}
                          textAnchor="middle"
                          className="fill-white text-[9px] font-mono font-bold pointer-events-none"
                        >
                          {node.Metadata.Type.slice(0, 6).toUpperCase()}
                        </text>
                        <text
                          y={37}
                          textAnchor="middle"
                          className="fill-slate-200 text-[11px] font-mono pointer-events-none"
                        >
                          {node.Metadata.Name}
                        </text>
                      </g>
                    );
                  })}
                </svg>
              </div>

              {/* Multi-Hop Flow Path Bar */}
              {selectedFlow && (
                <div className="pt-2 border-t border-border-primary space-y-2">
                  <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                    <span className="font-semibold text-primary">
                      Traced Multi-Hop Flow Path ({selectedFlow.TrackingID})
                    </span>
                    <span className="font-mono text-tertiary tabular-nums">
                      {selectedFlow.LayersPath} · RTT {(selectedFlow.Metric.RTT / 1000).toFixed(2)} ms
                    </span>
                  </div>
                  <div className="flex flex-wrap items-center gap-2 text-xs font-mono text-secondary">
                    {selectedFlow.PathHops.map((hop, idx) => (
                      <React.Fragment key={`${hop}-${idx}`}>
                        <span className="px-2 py-1 rounded border border-border-primary bg-bg-app text-primary">
                          {hop}
                        </span>
                        {idx < selectedFlow.PathHops.length - 1 && (
                          <span className="text-tertiary" aria-hidden="true">→</span>
                        )}
                      </React.Fragment>
                    ))}
                  </div>
                </div>
              )}
            </section>

            {/* Right Metadata & Flow Switcher */}
            <section className="lg:col-span-4 space-y-6">
              <div className="p-6 rounded-xl border border-border-primary bg-surface space-y-4">
                <div>
                  <h3 className="font-heritage text-base font-bold text-primary">
                    Node Metadata Inspector
                  </h3>
                  <div className="text-xs font-mono text-tertiary mt-0.5">
                    {selectedNode ? `${selectedNode.Metadata.Name} (${selectedNode.ID})` : 'Select a node on graph'}
                  </div>
                </div>

                {selectedNode && (
                  <div className="space-y-3 text-xs">
                    <div className="grid grid-cols-2 gap-2 border-b border-border-primary pb-3">
                      <div>
                        <div className="text-tertiary">Type</div>
                        <div className="font-mono font-semibold text-primary">{selectedNode.Metadata.Type}</div>
                      </div>
                      <div>
                        <div className="text-tertiary">State</div>
                        <div
                          className={`font-mono font-semibold ${
                            selectedNode.Metadata.State === 'DOWN'
                              ? 'text-rose-600 dark:text-rose-400'
                              : 'text-emerald-700 dark:text-emerald-400'
                          }`}
                        >
                          {selectedNode.Metadata.State || 'UP'}
                        </div>
                      </div>
                      <div>
                        <div className="text-tertiary">Host Agent</div>
                        <div className="font-mono text-primary">{selectedNode.Host}</div>
                      </div>
                      <div>
                        <div className="text-tertiary">Driver / Manager</div>
                        <div className="font-mono text-primary">
                          {selectedNode.Metadata.Driver || selectedNode.Metadata.Manager || 'linux-kernel'}
                        </div>
                      </div>
                    </div>

                    {selectedNode.Metadata.Metric && (
                      <div className="grid grid-cols-2 gap-2 border-b border-border-primary pb-3 tabular-nums font-mono">
                        <div>
                          <div className="text-tertiary font-sans">Rx Throughput</div>
                          <div className="text-primary">{formatBytes(selectedNode.Metadata.Metric.RxBytes)}</div>
                        </div>
                        <div>
                          <div className="text-tertiary font-sans">Tx Throughput</div>
                          <div className="text-primary">{formatBytes(selectedNode.Metadata.Metric.TxBytes)}</div>
                        </div>
                        <div>
                          <div className="text-tertiary font-sans">Rx Packets</div>
                          <div className="text-primary">{selectedNode.Metadata.Metric.RxPackets.toLocaleString()}</div>
                        </div>
                        <div>
                          <div className="text-tertiary font-sans">Dropped</div>
                          <div className="text-primary">{selectedNode.Metadata.Metric.RxDropped}</div>
                        </div>
                      </div>
                    )}

                    <pre className="p-3 rounded-lg bg-slate-950 text-slate-200 font-mono text-[11px] overflow-x-auto max-h-48">
                      {JSON.stringify(selectedNode.Metadata, null, 2)}
                    </pre>
                  </div>
                )}
              </div>

              <div className="p-6 rounded-xl border border-border-primary bg-surface space-y-3">
                <h3 className="font-heritage text-base font-bold text-primary">Trace Flow on Graph</h3>
                <div className="divide-y divide-border-primary">
                  {flows.slice(0, 4).map((fl) => (
                    <button
                      key={fl.UUID}
                      type="button"
                      onClick={() => setSelectedFlow(fl)}
                      className={`w-full py-2.5 text-left transition-colors ${
                        selectedFlow?.UUID === fl.UUID ? 'text-accent' : 'text-primary hover:text-accent'
                      }`}
                    >
                      <div className="flex items-center justify-between text-xs font-mono tabular-nums">
                        <span className="font-semibold">{fl.Application} ({fl.Transport.Protocol})</span>
                        <span>{(fl.Metric.RTT / 1000).toFixed(2)} ms</span>
                      </div>
                      <div className="text-[11px] font-mono text-tertiary truncate">
                        {fl.Network.A}:{fl.Transport.A} → {fl.Network.B}:{fl.Transport.B}
                      </div>
                    </button>
                  ))}
                </div>
              </div>
            </section>
          </div>
        )}

        {/* TAB 2: Gremlin Query Console */}
        {activeTab === 'gremlin' && (
          <div className="space-y-6">
            <section className="p-6 rounded-xl border border-border-primary bg-surface space-y-4">
              <div>
                <h2 className="font-heritage text-lg font-bold text-primary">Unified Gremlin Graph &amp; Flow Query Engine</h2>
                <p className="text-xs text-secondary mt-1">
                  Traverse topology nodes, edges, metrics, and captured 5-tuple flows using Apache TinkerPop Gremlin syntax.
                </p>
              </div>

              <div className="flex flex-wrap gap-2">
                {[
                  "G.V().Has('Type', 'ovsbridge').Out()",
                  "G.V().Has('Type', 'pod')",
                  "G.V().Has('EncapType', 'ether').Metrics()",
                  "G.Flows().Has('Transport', 'TCP').Sort('Metric.ABBytes')",
                  "G.Flows().Has('RTT', Gt(20000))",
                  "G.V().Count()",
                ].map((preset) => (
                  <button
                    key={preset}
                    type="button"
                    onClick={() => runGremlin(preset)}
                    className="px-3 py-1.5 rounded-lg border border-border-primary bg-bg-app hover:border-accent text-xs font-mono text-secondary hover:text-primary transition-colors"
                  >
                    {preset}
                  </button>
                ))}
              </div>

              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  runGremlin();
                }}
                className="flex gap-2 pt-2"
              >
                <input
                  type="text"
                  value={gremlinQuery}
                  onChange={(e) => setGremlinQuery(e.target.value)}
                  className="flex-1 px-4 py-2.5 rounded-lg border border-border-primary bg-bg-app font-mono text-xs text-primary"
                  placeholder="Enter Gremlin expression e.g. G.V().Has('Name', 'br-int').Out()"
                />
                <button
                  type="submit"
                  disabled={loading}
                  className="px-5 py-2.5 rounded-lg bg-accent text-white text-xs font-semibold hover:opacity-90 whitespace-nowrap"
                >
                  Execute Query
                </button>
              </form>

              {gremlinResult && (
                <div className="space-y-2 pt-3 border-t border-border-primary">
                  <div className="flex items-center justify-between text-xs font-mono text-tertiary tabular-nums">
                    <span>
                      Result Kind: {gremlinResult.kind} · Matches: {gremlinResult.count}
                    </span>
                    <span>Execution Time: {gremlinResult.durationMs} ms</span>
                  </div>
                  <pre className="p-4 rounded-lg bg-slate-950 text-emerald-400 font-mono text-xs overflow-x-auto max-h-[420px]">
                    {JSON.stringify(gremlinResult.result, null, 2)}
                  </pre>
                </div>
              )}
            </section>
          </div>
        )}

        {/* TAB 3: Captures & Flows */}
        {activeTab === 'captures' && (
          <div className="space-y-6">
            <section className="p-6 rounded-xl border border-border-primary bg-surface space-y-4">
              <h2 className="font-heritage text-lg font-bold text-primary">
                Packet Captures &amp; Kernel Probes (`ebpf` / `afpacket` / `pcapsocket` / `ovssflow` / `dpdk`)
              </h2>

              <div className="grid grid-cols-1 md:grid-cols-4 gap-3 pt-2">
                <div className="md:col-span-2">
                  <label className="block text-xs font-semibold text-secondary mb-1.5">Gremlin Target Query</label>
                  <input
                    type="text"
                    value={captureTarget}
                    onChange={(e) => setCaptureTarget(e.target.value)}
                    className="w-full px-3 py-2 rounded-lg border border-border-primary bg-bg-app text-xs font-mono text-primary"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-secondary mb-1.5">BPF Filter</label>
                  <input
                    type="text"
                    value={captureBpf}
                    onChange={(e) => setCaptureBpf(e.target.value)}
                    className="w-full px-3 py-2 rounded-lg border border-border-primary bg-bg-app text-xs font-mono text-primary"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-secondary mb-1.5">Probe Type</label>
                  <div className="flex gap-2">
                    <select
                      value={captureType}
                      onChange={(e) => setCaptureType(e.target.value as any)}
                      className="flex-1 px-3 py-2 rounded-lg border border-border-primary bg-bg-app text-xs font-mono text-primary"
                    >
                      <option value="ebpf">ebpf</option>
                      <option value="afpacket">afpacket</option>
                      <option value="pcapsocket">pcapsocket</option>
                      <option value="ovssflow">ovssflow</option>
                      <option value="dpdk">dpdk</option>
                    </select>
                    <button
                      type="button"
                      onClick={() => handleCaptureAction('create')}
                      className="px-4 py-2 rounded-lg bg-accent text-white text-xs font-semibold hover:opacity-90"
                    >
                      Start
                    </button>
                  </div>
                </div>
              </div>

              <div className="overflow-x-auto border-t border-border-primary pt-4">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="border-b border-border-primary text-xs text-tertiary">
                      <th className="py-2.5 pr-4 font-semibold">Capture UUID</th>
                      <th className="py-2.5 pr-4 font-semibold">Target Query</th>
                      <th className="py-2.5 pr-4 font-semibold">BPF Filter</th>
                      <th className="py-2.5 pr-4 font-semibold">Probe</th>
                      <th className="py-2.5 pr-4 font-semibold text-right">Packets</th>
                      <th className="py-2.5 pr-4 font-semibold">State</th>
                      <th className="py-2.5 font-semibold text-right">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-border-primary text-xs">
                    {captures.map((cap) => (
                      <tr key={cap.UUID} className="hover:bg-hover-subtle">
                        <td className="py-3 pr-4 font-mono text-primary">{cap.UUID}</td>
                        <td className="py-3 pr-4 font-mono text-secondary">{cap.GremlinQuery}</td>
                        <td className="py-3 pr-4 font-mono text-tertiary">{cap.BPFFilter}</td>
                        <td className="py-3 pr-4 font-mono text-primary">{cap.Type}</td>
                        <td className="py-3 pr-4 font-mono text-right tabular-nums text-primary">
                          {cap.Count.toLocaleString()}
                        </td>
                        <td className="py-3 pr-4 font-semibold">
                          <span
                            className={
                              cap.State === 'active'
                                ? 'text-emerald-700 dark:text-emerald-400'
                                : 'text-tertiary'
                            }
                          >
                            {cap.State}
                          </span>
                        </td>
                        <td className="py-3 text-right space-x-2">
                          <button
                            type="button"
                            onClick={() => handleCaptureAction('toggle', cap.UUID)}
                            className="text-xs font-semibold text-accent hover:underline"
                          >
                            {cap.State === 'active' ? 'Pause' : 'Resume'}
                          </button>
                          <button
                            type="button"
                            onClick={() => handleCaptureAction('delete', cap.UUID)}
                            className="text-xs font-semibold text-rose-600 dark:text-rose-400 hover:underline"
                          >
                            Delete
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </section>

            {/* Captured 5-Tuple Flows Table */}
            <section className="p-6 rounded-xl border border-border-primary bg-surface space-y-4">
              <h3 className="font-heritage text-base font-bold text-primary">
                Captured Multi-Layer Network Flows (5-Tuple &amp; Encapsulation Stack)
              </h3>
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="border-b border-border-primary text-xs text-tertiary">
                      <th className="py-2.5 pr-4 font-semibold">TrackingID</th>
                      <th className="py-2.5 pr-4 font-semibold">Endpoints (L3 / L4)</th>
                      <th className="py-2.5 pr-4 font-semibold">Application</th>
                      <th className="py-2.5 pr-4 font-semibold">Layers Path</th>
                      <th className="py-2.5 pr-4 font-semibold text-right">AB Bytes</th>
                      <th className="py-2.5 font-semibold text-right">RTT</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-border-primary text-xs font-mono tabular-nums">
                    {flows.map((fl) => (
                      <tr
                        key={fl.UUID}
                        onClick={() => {
                          setSelectedFlow(fl);
                          setActiveTab('topology');
                        }}
                        className="hover:bg-hover-subtle cursor-pointer"
                      >
                        <td className="py-3 pr-4 text-accent font-semibold">{fl.TrackingID}</td>
                        <td className="py-3 pr-4 text-primary">
                          {fl.Network.A}:{fl.Transport.A} → {fl.Network.B}:{fl.Transport.B}
                        </td>
                        <td className="py-3 pr-4 text-secondary">
                          {fl.Application} ({fl.Transport.Protocol})
                        </td>
                        <td className="py-3 pr-4 text-tertiary">{fl.LayersPath}</td>
                        <td className="py-3 pr-4 text-right text-primary">{formatBytes(fl.Metric.ABBytes)}</td>
                        <td
                          className={`py-3 text-right font-semibold ${
                            fl.Metric.RTT > 20000
                              ? 'text-rose-600 dark:text-rose-400'
                              : 'text-emerald-700 dark:text-emerald-400'
                          }`}
                        >
                          {(fl.Metric.RTT / 1000).toFixed(2)} ms
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </section>
          </div>
        )}

        {/* TAB 4: Packet Injector */}
        {activeTab === 'injector' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            <section className="lg:col-span-5 p-6 rounded-xl border border-border-primary bg-surface space-y-4">
              <h2 className="font-heritage text-lg font-bold text-primary">Synthetic Packet Injector</h2>
              <p className="text-xs text-secondary">
                Inject crafted ICMP, TCP, or UDP probes directly into a source network namespace or pod interface and track its multi-hop encapsulation path across overlays.
              </p>

              <form onSubmit={handleInjectPacket} className="space-y-4 pt-2">
                <div>
                  <label className="block text-xs font-semibold text-secondary mb-1.5">Source Interface / Pod</label>
                  <select
                    value={injSrc}
                    onChange={(e) => setInjSrc(e.target.value)}
                    className="w-full px-3 py-2 rounded-lg border border-border-primary bg-bg-app text-xs font-mono text-primary"
                  >
                    {nodes.map((n) => (
                      <option key={n.ID} value={n.ID}>
                        {n.Metadata.Name} ({n.Host} · {n.Metadata.Type})
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-secondary mb-1.5">Destination Node</label>
                  <select
                    value={injDst}
                    onChange={(e) => setInjDst(e.target.value)}
                    className="w-full px-3 py-2 rounded-lg border border-border-primary bg-bg-app text-xs font-mono text-primary"
                  >
                    {nodes.map((n) => (
                      <option key={n.ID} value={n.ID}>
                        {n.Metadata.Name} ({n.Host} · {n.Metadata.Type})
                      </option>
                    ))}
                  </select>
                </div>

                <div className="grid grid-cols-3 gap-3">
                  <div>
                    <label className="block text-xs font-semibold text-secondary mb-1.5">Protocol</label>
                    <select
                      value={injType}
                      onChange={(e) => setInjType(e.target.value as any)}
                      className="w-full px-3 py-2 rounded-lg border border-border-primary bg-bg-app text-xs font-mono text-primary"
                    >
                      <option value="tcp4">tcp4</option>
                      <option value="udp4">udp4</option>
                      <option value="icmp4">icmp4</option>
                      <option value="icmp6">icmp6</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-secondary mb-1.5">Dest Port</label>
                    <input
                      type="number"
                      value={injDstPort}
                      onChange={(e) => setInjDstPort(Number(e.target.value))}
                      className="w-full px-3 py-2 rounded-lg border border-border-primary bg-bg-app text-xs font-mono text-primary tabular-nums"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-secondary mb-1.5">Packet Count</label>
                    <input
                      type="number"
                      value={injCount}
                      onChange={(e) => setInjCount(Number(e.target.value))}
                      className="w-full px-3 py-2 rounded-lg border border-border-primary bg-bg-app text-xs font-mono text-primary tabular-nums"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-secondary mb-1.5">Payload String</label>
                  <input
                    type="text"
                    value={injPayload}
                    onChange={(e) => setInjPayload(e.target.value)}
                    className="w-full px-3 py-2 rounded-lg border border-border-primary bg-bg-app text-xs font-mono text-primary"
                  />
                </div>

                <button
                  type="submit"
                  disabled={loading}
                  className="w-full py-2.5 px-4 rounded-lg bg-accent text-white text-xs font-semibold hover:opacity-90"
                >
                  Inject Packets &amp; Trace Flow
                </button>
              </form>
            </section>

            <section className="lg:col-span-7 p-6 rounded-xl border border-border-primary bg-surface space-y-4">
              <h3 className="font-heritage text-base font-bold text-primary">Packet Injection Telemetry &amp; Flow Trace</h3>
              {injectedFlow ? (
                <div className="space-y-4">
                  <div className="text-xs font-mono text-secondary space-y-1">
                    <div>TrackingID: {injectedFlow.TrackingID} · L3TrackingID: {injectedFlow.L3TrackingID}</div>
                    <div>Layers Stack: {injectedFlow.LayersPath}</div>
                    <div>Measured RTT: {(injectedFlow.Metric.RTT / 1000).toFixed(2)} ms · AB Packets: {injectedFlow.Metric.ABPackets}</div>
                  </div>
                  <pre className="p-4 rounded-lg bg-slate-950 text-emerald-400 font-mono text-xs overflow-x-auto">
                    {JSON.stringify(injectedFlow, null, 2)}
                  </pre>
                </div>
              ) : (
                <div className="p-8 rounded-lg border border-border-primary bg-bg-app text-center text-xs text-tertiary">
                  Configure packet injection parameters on the left and submit to record a tracked multi-hop flow.
                </div>
              )}
            </section>
          </div>
        )}

        {/* TAB 5: Alerts & Configuration */}
        {activeTab === 'alerts' && (
          <div className="space-y-6">
            <section className="p-6 rounded-xl border border-border-primary bg-surface space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-4">
                <div>
                  <h2 className="font-heritage text-lg font-bold text-primary">Gremlin Alerting Rules &amp; Webhook Triggers</h2>
                  <p className="text-xs text-secondary mt-1">
                    Continuous Gremlin expressions evaluated by Skydive Analyzer against live topology and flow telemetry.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => handleAlertAction('evaluate')}
                  className="px-4 py-2 rounded-lg bg-accent text-white text-xs font-semibold hover:opacity-90"
                >
                  Evaluate All Rules Now
                </button>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-4 gap-3 pt-2">
                <div>
                  <label className="block text-xs font-semibold text-secondary mb-1.5">Rule Name</label>
                  <input
                    type="text"
                    value={alertName}
                    onChange={(e) => setAlertName(e.target.value)}
                    className="w-full px-3 py-2 rounded-lg border border-border-primary bg-bg-app text-xs text-primary"
                  />
                </div>
                <div className="md:col-span-2">
                  <label className="block text-xs font-semibold text-secondary mb-1.5">Gremlin Expression</label>
                  <input
                    type="text"
                    value={alertExpr}
                    onChange={(e) => setAlertExpr(e.target.value)}
                    className="w-full px-3 py-2 rounded-lg border border-border-primary bg-bg-app text-xs font-mono text-primary"
                  />
                </div>
                <div className="flex items-end">
                  <button
                    type="button"
                    onClick={() => handleAlertAction('create')}
                    className="w-full py-2 px-4 rounded-lg border border-border-primary bg-bg-app hover:bg-hover-subtle text-xs font-semibold text-primary"
                  >
                    Add Alert Rule
                  </button>
                </div>
              </div>

              <div className="divide-y divide-border-primary border-t border-border-primary pt-2">
                {alerts.map((al) => (
                  <div key={al.UUID} className="py-3.5 flex flex-wrap items-center justify-between gap-4">
                    <div className="space-y-1">
                      <div className="text-xs font-semibold text-primary">{al.Name}</div>
                      <div className="text-xs font-mono text-secondary">{al.Expression}</div>
                      <div className="text-[11px] font-mono text-tertiary">
                        Action: {al.Action} · Matches: {al.MatchCount}
                        {al.LastTriggered ? ` · Last Triggered: ${al.LastTriggered}` : ''}
                      </div>
                    </div>
                    <div className="flex items-center gap-3">
                      <span
                        className={`text-xs font-semibold ${
                          al.Status === 'TRIGGERED'
                            ? 'text-rose-600 dark:text-rose-400'
                            : al.Status === 'NOMINAL'
                            ? 'text-emerald-700 dark:text-emerald-400'
                            : 'text-tertiary'
                        }`}
                      >
                        {al.Status}
                      </span>
                      <button
                        type="button"
                        onClick={() => handleAlertAction('toggle', al.UUID)}
                        className="text-xs font-semibold text-accent hover:underline"
                      >
                        {al.Status === 'DISABLED' ? 'Enable' : 'Disable'}
                      </button>
                      <button
                        type="button"
                        onClick={() => handleAlertAction('delete', al.UUID)}
                        className="text-xs font-semibold text-rose-600 dark:text-rose-400 hover:underline"
                      >
                        Delete
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </section>
          </div>
        )}
      </main>
    </div>
  );
};
