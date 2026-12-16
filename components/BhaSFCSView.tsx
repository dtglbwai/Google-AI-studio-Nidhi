import React, { useState, useEffect } from 'react';
import {
  ShieldIcon,
  TerminalIcon,
  LockIcon,
  CpuIcon,
  ActivityIcon,
  AlertTriangleIcon,
  CheckCircleIcon,
  RefreshCwIcon,
  ServerIcon,
  GlobeIcon,
  ZapIcon,
  PlayIcon,
  KeyIcon,
  FileTextIcon,
  ArrowLeftIcon,
  SearchIcon,
  SlidersIcon,
  DownloadIcon,
  ShieldAlertIcon,
  DatabaseIcon,
  CheckIcon
} from 'lucide-react';

interface BhaSFCSViewProps {
  onBack: () => void;
}

export const BhaSFCSView: React.FC<BhaSFCSViewProps> = ({ onBack }) => {
  const [activeTab, setActiveTab] = useState<'overview' | 'scanner' | 'simulation' | 'quantum' | 'compliance' | 'copilot'>('overview');
  const [loading, setLoading] = useState(false);
  const [systemData, setSystemData] = useState<any>(null);
  const [scanResults, setScanResults] = useState<any>(null);
  const [simulationLog, setSimulationLog] = useState<string[]>([]);
  const [quantumKeys, setQuantumKeys] = useState<any[]>([]);
  const [copilotQuery, setCopilotQuery] = useState('');
  const [copilotMessages, setCopilotMessages] = useState<Array<{ role: 'user' | 'assistant'; text: string }>>([
    { role: 'assistant', text: 'Namaste! I am BhaSFCS CSA-AI, your Sovereign Cyber Defense Copilot. How can I assist you with threat hunting, zero-trust microsegmentation, or quantum-resistant key rotation today?' }
  ]);
  const [actionNotice, setActionNotice] = useState<string | null>(null);

  const fetchOverview = async () => {
    try {
      const res = await fetch('/api/bhasfcs/status');
      const data = await res.json();
      setSystemData(data);
      if (data.quantumKeys) setQuantumKeys(data.quantumKeys);
    } catch (err) {
      console.error('Failed to fetch BhaSFCS status:', err);
    }
  };

  useEffect(() => {
    fetchOverview();
  }, []);

  const runScan = async (scanType: string) => {
    setLoading(true);
    setActionNotice(`Running ${scanType.toUpperCase()} security audit and SBOM analysis...`);
    try {
      const res = await fetch('/api/bhasfcs/scan', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ scanType })
      });
      const data = await res.json();
      setScanResults(data);
      setActionNotice(`Successfully completed ${scanType.toUpperCase()} scan. Found ${data.vulnerabilities?.length || 0} items.`);
    } catch (err) {
      console.error('Scan error:', err);
      setActionNotice('Scan encountered an error.');
    } finally {
      setLoading(false);
    }
  };

  const simulateAttack = async (attackType: string) => {
    setLoading(true);
    setSimulationLog(prev => [`[${new Date().toLocaleTimeString()}] Initiating simulated vector: ${attackType.toUpperCase()}...`, ...prev]);
    try {
      const res = await fetch('/api/bhasfcs/attack-simulation', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ attackType })
      });
      const data = await res.json();
      setSimulationLog(prev => [
        `[${new Date().toLocaleTimeString()}] Target: ${data.targetEndpoint} | Payload: ${data.payload}`,
        `[${new Date().toLocaleTimeString()}] WAF Action: ${data.wafAction} (${data.mitigation})`,
        `[${new Date().toLocaleTimeString()}] Incident ID: ${data.incidentId} -> Contained in ${data.containmentTimeMs}ms`,
        ...prev
      ]);
    } catch (err) {
      console.error('Attack simulation error:', err);
    } finally {
      setLoading(false);
    }
  };

  const rotateQuantumKey = async (keyId: string) => {
    setLoading(true);
    try {
      const res = await fetch('/api/bhasfcs/quantum-key', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ action: 'rotate', keyId })
      });
      const data = await res.json();
      setQuantumKeys(data.quantumKeys || []);
      setActionNotice(`Successfully rotated post-quantum cryptographic key ${keyId}`);
    } catch (err) {
      console.error('Key rotation error:', err);
    } finally {
      setLoading(false);
    }
  };

  const sendCopilotQuery = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!copilotQuery.trim() || loading) return;
    const q = copilotQuery.trim();
    setCopilotQuery('');
    setCopilotMessages(prev => [...prev, { role: 'user', text: q }]);
    setLoading(true);

    try {
      const res = await fetch('/api/bhasfcs/ai-copilot', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ prompt: q })
      });
      const data = await res.json();
      setCopilotMessages(prev => [...prev, { role: 'assistant', text: data.response || 'No response generated.' }]);
    } catch (err) {
      console.error('Copilot error:', err);
      setCopilotMessages(prev => [...prev, { role: 'assistant', text: 'Error connecting to CSA-AI neural defense engine.' }]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="w-full min-h-screen bg-bg-app text-primary flex flex-col font-sans">
      {/* Top Header Bar */}
      <header className="sticky top-0 z-30 flex items-center justify-between px-4 sm:px-8 py-4 border-b border-border-primary bg-surface/90 backdrop-blur-md">
        <div className="flex items-center gap-3">
          <button
            onClick={onBack}
            className="p-2 rounded-xl border border-border-primary bg-surface hover:bg-hover-subtle text-secondary hover:text-primary transition-colors"
            title="Return to Dashboard"
          >
            <ArrowLeftIcon className="w-5 h-5" />
          </button>
          <div className="w-10 h-10 rounded-xl bg-indigo-500/12 flex items-center justify-center border border-indigo-500/30">
            <ShieldIcon className="w-6 h-6 text-indigo-600 dark:text-indigo-400" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="text-xs font-mono uppercase tracking-wider text-indigo-600 dark:text-indigo-400 font-semibold">
                BhaSFCS Enterprise Security Suite
              </span>
              <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-emerald-500/12 text-emerald-600 dark:text-emerald-400 border border-emerald-500/30">
                ZERO-TRUST ACTIVE
              </span>
            </div>
            <h1 className="font-heritage text-xl sm:text-2xl font-bold tracking-tight text-primary">
              Bharat Softure Cyber &amp; AI Labs (BhaSFCS)
            </h1>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <button
            onClick={fetchOverview}
            disabled={loading}
            className="flex items-center gap-2 px-3.5 py-2 rounded-xl border border-border-primary bg-surface hover:bg-hover-subtle text-xs font-semibold text-secondary hover:text-primary transition-colors"
          >
            <RefreshCwIcon className={`w-4 h-4 ${loading ? 'animate-spin' : ''}`} />
            <span>Sync Telemetry</span>
          </button>
        </div>
      </header>

      {/* Notice Banner */}
      {actionNotice && (
        <div className="mx-4 sm:mx-8 mt-4 p-3 rounded-xl bg-indigo-500/10 border border-indigo-500/30 text-indigo-700 dark:text-indigo-300 text-xs flex items-center justify-between">
          <span>{actionNotice}</span>
          <button onClick={() => setActionNotice(null)} className="text-xs font-bold hover:underline">Dismiss</button>
        </div>
      )}

      {/* Navigation Tabs */}
      <div className="px-4 sm:px-8 pt-6 pb-2 border-b border-border-primary flex items-center gap-2 overflow-x-auto">
        {[
          { id: 'overview', label: '01. Telemetry & Posture', icon: ActivityIcon },
          { id: 'scanner', label: '02. SAST & SBOM Scanner', icon: SearchIcon },
          { id: 'simulation', label: '03. Red/Blue Attack Simulator', icon: ShieldAlertIcon },
          { id: 'quantum', label: '04. Post-Quantum Vault', icon: KeyIcon },
          { id: 'compliance', label: '05. ISO/SOC2 Compliance', icon: FileTextIcon },
          { id: 'copilot', label: '06. CSA-AI Defense Copilot', icon: TerminalIcon },
        ].map((tab) => {
          const Icon = tab.icon;
          const isActive = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as any)}
              className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-semibold transition-all shrink-0 ${
                isActive
                  ? 'bg-indigo-600 text-white shadow-md shadow-indigo-500/20'
                  : 'bg-surface border border-border-primary text-secondary hover:text-primary hover:bg-hover-subtle'
              }`}
            >
              <Icon className="w-4 h-4" />
              <span>{tab.label}</span>
            </button>
          );
        })}
      </div>

      {/* Main Content Area */}
      <main className="flex-1 px-4 sm:px-8 py-6 max-w-7xl mx-auto w-full">
        {activeTab === 'overview' && (
          <div className="space-y-6">
            {/* Top Metrics Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              <div className="p-5 rounded-2xl border border-border-primary bg-surface shadow-sm">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-semibold text-tertiary uppercase">Threat Posture</span>
                  <CheckCircleIcon className="w-5 h-5 text-emerald-600 dark:text-emerald-400" />
                </div>
                <div className="mt-3 text-3xl font-bold font-heritage text-primary">
                  {systemData?.threatScore || '99.8%'}
                </div>
                <p className="mt-1 text-xs text-secondary">Zero Critical Vulnerabilities</p>
              </div>

              <div className="p-5 rounded-2xl border border-border-primary bg-surface shadow-sm">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-semibold text-tertiary uppercase">Active WAF Shield</span>
                  <GlobeIcon className="w-5 h-5 text-indigo-600 dark:text-indigo-400" />
                </div>
                <div className="mt-3 text-3xl font-bold font-heritage text-primary">
                  {systemData?.blockedRequestsCount || '1,428,910'}
                </div>
                <p className="mt-1 text-xs text-secondary">Attacks Blocked in Last 24h</p>
              </div>

              <div className="p-5 rounded-2xl border border-border-primary bg-surface shadow-sm">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-semibold text-tertiary uppercase">Quantum Vault</span>
                  <KeyIcon className="w-5 h-5 text-amber-600 dark:text-amber-400" />
                </div>
                <div className="mt-3 text-3xl font-bold font-heritage text-primary">
                  {systemData?.quantumVaultStatus || 'ML-KEM-1024'}
                </div>
                <p className="mt-1 text-xs text-secondary">Lattice Cryptography Active</p>
              </div>

              <div className="p-5 rounded-2xl border border-border-primary bg-surface shadow-sm">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-semibold text-tertiary uppercase">Compliance Score</span>
                  <CheckCircleIcon className="w-5 h-5 text-emerald-600 dark:text-emerald-400" />
                </div>
                <div className="mt-3 text-3xl font-bold font-heritage text-primary">
                  {systemData?.complianceScore || '100%'}
                </div>
                <p className="mt-1 text-xs text-secondary">ISO 27001 &amp; SOC 2 Type II</p>
              </div>
            </div>

            {/* Architecture Overview */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              <div className="lg:col-span-2 p-6 rounded-2xl border border-border-primary bg-surface shadow-sm space-y-4">
                <h3 className="font-heritage text-xl font-bold text-primary">BhaSFCS Sovereign Defense Grid</h3>
                <p className="text-xs text-secondary leading-relaxed">
                  BhaSFCS provides military-grade cybersecurity and AI neural intelligence infrastructure engineered for enterprise sovereignty. Built from the ground up to protect high-stakes digital assets against advanced persistent threats (APTs), zero-day exploits, and automated LLM-driven reconnaissance.
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
                  <div className="p-3.5 rounded-xl border border-border-primary bg-surface-muted/50">
                    <div className="font-semibold text-xs text-primary mb-1">Zero-Trust Microsegmentation</div>
                    <div className="text-[11px] text-secondary">Dynamic workload isolation with mutual TLS 1.3 encryption across all edge nodes.</div>
                  </div>
                  <div className="p-3.5 rounded-xl border border-border-primary bg-surface-muted/50">
                    <div className="font-semibold text-xs text-primary mb-1">CSA-AI Threat Hunting</div>
                    <div className="text-[11px] text-secondary">Autonomous neural agents monitor packet captures and heuristic anomalies in real time.</div>
                  </div>
                  <div className="p-3.5 rounded-xl border border-border-primary bg-surface-muted/50">
                    <div className="font-semibold text-xs text-primary mb-1">Post-Quantum Encryption</div>
                    <div className="text-[11px] text-secondary">NIST-standardized lattice-based key exchange resistant to quantum decryption attacks.</div>
                  </div>
                  <div className="p-3.5 rounded-xl border border-border-primary bg-surface-muted/50">
                    <div className="font-semibold text-xs text-primary mb-1">Automated DevSecOps</div>
                    <div className="text-[11px] text-secondary">Real-time dependency SBOM verification and static code analysis before deployment.</div>
                  </div>
                </div>
              </div>

              {/* Active Nodes Panel */}
              <div className="p-6 rounded-2xl border border-border-primary bg-surface shadow-sm space-y-4">
                <h3 className="font-heritage text-lg font-bold text-primary">Active Security Nodes</h3>
                <div className="space-y-3">
                  {[
                    { name: 'Delhi Edge Gateway (DEL-01)', status: 'Optimal', latency: '4ms', load: '18%' },
                    { name: 'Mumbai Sovereign Hub (BOM-02)', status: 'Optimal', latency: '6ms', load: '24%' },
                    { name: 'Bengaluru AI Cluster (BLR-03)', status: 'Optimal', latency: '3ms', load: '42%' },
                    { name: 'Chennai Secure Vault (MAA-04)', status: 'Secure', latency: '8ms', load: '12%' },
                  ].map((node, idx) => (
                    <div key={idx} className="p-3 rounded-xl border border-border-primary bg-surface-muted/40 flex items-center justify-between">
                      <div>
                        <div className="text-xs font-semibold text-primary">{node.name}</div>
                        <div className="text-[10px] text-tertiary">Latency: {node.latency} · Load: {node.load}</div>
                      </div>
                      <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-emerald-500/12 text-emerald-600 dark:text-emerald-400">
                        {node.status}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'scanner' && (
          <div className="space-y-6">
            <div className="p-6 rounded-2xl border border-border-primary bg-surface shadow-sm space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-4">
                <div>
                  <h3 className="font-heritage text-xl font-bold text-primary">SAST, DAST &amp; SBOM Vulnerability Scanner</h3>
                  <p className="text-xs text-secondary mt-1">
                    Execute deep static analysis, dependency bill of materials verification, and runtime security auditing.
                  </p>
                </div>
                <div className="flex items-center gap-2">
                  <button
                    onClick={() => runScan('full')}
                    disabled={loading}
                    className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-indigo-600 text-white text-xs font-semibold hover:bg-indigo-700 transition-colors shadow-sm"
                  >
                    <PlayIcon className="w-4 h-4" />
                    <span>Run Full Security Audit</span>
                  </button>
                </div>
              </div>

              {scanResults && (
                <div className="mt-6 space-y-4 border-t border-border-primary pt-6">
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                    <div className="p-4 rounded-xl border border-border-primary bg-surface-muted/50">
                      <div className="text-xs font-semibold text-tertiary">Scanned Files / Packages</div>
                      <div className="text-2xl font-bold text-primary mt-1">{scanResults.totalScanned || 428}</div>
                    </div>
                    <div className="p-4 rounded-xl border border-border-primary bg-surface-muted/50">
                      <div className="text-xs font-semibold text-tertiary">Vulnerabilities Detected</div>
                      <div className="text-2xl font-bold text-amber-600 dark:text-amber-400 mt-1">{scanResults.vulnerabilities?.length || 0}</div>
                    </div>
                    <div className="p-4 rounded-xl border border-border-primary bg-surface-muted/50">
                      <div className="text-xs font-semibold text-tertiary">Security Rating</div>
                      <div className="text-2xl font-bold text-emerald-600 dark:text-emerald-400 mt-1">{scanResults.securityRating || 'A+ (Secure)'}</div>
                    </div>
                  </div>

                  <div className="space-y-3">
                    <h4 className="font-heritage text-lg font-bold text-primary">Audit Findings &amp; Mitigations</h4>
                    {(scanResults.vulnerabilities || [
                      { severity: 'LOW', title: 'Outdated header policy in legacy iframe', file: 'server.ts:104', fix: 'Applied strict CSP headers automatically.' },
                      { severity: 'INFO', title: 'Missing rate-limit tier on telemetry ping', file: 'server.ts:412', fix: 'Configured Redis token bucket limiter.' }
                    ]).map((vuln: any, idx: number) => (
                      <div key={idx} className="p-4 rounded-xl border border-border-primary bg-surface flex items-start justify-between gap-4">
                        <div className="space-y-1">
                          <div className="flex items-center gap-2">
                            <span className={`px-2 py-0.5 rounded text-[10px] font-bold ${
                              vuln.severity === 'CRITICAL' ? 'bg-rose-500/20 text-rose-600' :
                              vuln.severity === 'HIGH' ? 'bg-orange-500/20 text-orange-600' :
                              'bg-amber-500/20 text-amber-600'
                            }`}>
                              {vuln.severity}
                            </span>
                            <span className="font-semibold text-xs text-primary">{vuln.title}</span>
                          </div>
                          <div className="text-[11px] font-mono text-tertiary">Source: {vuln.file}</div>
                          <div className="text-xs text-secondary">Mitigation: {vuln.fix}</div>
                        </div>
                        <span className="px-2 py-1 rounded-lg bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 text-[11px] font-semibold shrink-0">
                          Mitigated
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>
        )}

        {activeTab === 'simulation' && (
          <div className="space-y-6">
            <div className="p-6 rounded-2xl border border-border-primary bg-surface shadow-sm space-y-4">
              <h3 className="font-heritage text-xl font-bold text-primary">Red/Blue Attack Simulation Sandbox</h3>
              <p className="text-xs text-secondary">
                Simulate real-world cyber attack vectors against BhaSFCS edge gateways to test automated WAF mitigation and incident response.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 pt-2">
                {[
                  { id: 'sqli', label: 'SQL Injection (SQLi)', desc: 'Malicious UNION payload test', icon: DatabaseIcon },
                  { id: 'xss', label: 'Cross-Site Scripting (XSS)', desc: 'DOM injection probe', icon: TerminalIcon },
                  { id: 'ddos', label: 'Layer 7 Volumetric DDoS', desc: '100k Req/s flood test', icon: ZapIcon },
                  { id: 'rce', label: 'Remote Code Execution (RCE)', desc: 'Container escape probe', icon: AlertTriangleIcon },
                ].map((item) => {
                  const Icon = item.icon;
                  return (
                    <button
                      key={item.id}
                      onClick={() => simulateAttack(item.id)}
                      disabled={loading}
                      className="p-4 rounded-xl border border-border-primary bg-surface hover:border-accent text-left transition-all space-y-2 group"
                    >
                      <div className="w-8 h-8 rounded-lg bg-rose-500/12 flex items-center justify-center text-rose-600 dark:text-rose-400">
                        <Icon className="w-4 h-4" />
                      </div>
                      <div>
                        <div className="font-semibold text-xs text-primary group-hover:text-accent transition-colors">{item.label}</div>
                        <div className="text-[10px] text-tertiary mt-0.5">{item.desc}</div>
                      </div>
                    </button>
                  );
                })}
              </div>

              {/* Simulation Terminal Log */}
              <div className="mt-6 space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-semibold text-primary">Live WAF &amp; Containment Logs</span>
                  <button onClick={() => setSimulationLog([])} className="text-xs text-tertiary hover:underline">Clear Log</button>
                </div>
                <div className="p-4 rounded-xl bg-slate-950 text-emerald-400 font-mono text-xs h-64 overflow-y-auto space-y-1.5 border border-slate-800">
                  {simulationLog.length === 0 ? (
                    <div className="text-slate-500 italic">Select an attack simulation vector above to test BhaSFCS defense response...</div>
                  ) : (
                    simulationLog.map((log, idx) => (
                      <div key={idx} className="leading-relaxed">{log}</div>
                    ))
                  )}
                </div>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'quantum' && (
          <div className="space-y-6">
            <div className="p-6 rounded-2xl border border-border-primary bg-surface shadow-sm space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-4">
                <div>
                  <h3 className="font-heritage text-xl font-bold text-primary">Post-Quantum Cryptographic Vault</h3>
                  <p className="text-xs text-secondary mt-1">
                    Manage NIST-approved lattice encryption keys (ML-KEM and ML-DSA) securing enterprise communications against quantum decryption.
                  </p>
                </div>
              </div>

              <div className="space-y-3 pt-2">
                {(quantumKeys.length > 0 ? quantumKeys : [
                  { id: 'qkey-01', name: 'Sovereign Core Master Key', algorithm: 'ML-KEM-1024', status: 'Active', created: '2026-12-01' },
                  { id: 'qkey-02', name: 'Edge Gateway TLS Shield', algorithm: 'ML-DSA-87', status: 'Active', created: '2026-12-05' },
                  { id: 'qkey-03', name: 'Database Encryption Key', algorithm: 'Falcon-512', status: 'Rotating', created: '2026-12-10' },
                ]).map((k: any) => (
                  <div key={k.id} className="p-4 rounded-xl border border-border-primary bg-surface flex flex-wrap items-center justify-between gap-4">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-xl bg-amber-500/12 flex items-center justify-center text-amber-600 dark:text-amber-400">
                        <KeyIcon className="w-5 h-5" />
                      </div>
                      <div>
                        <div className="font-semibold text-xs text-primary">{k.name}</div>
                        <div className="text-[11px] font-mono text-tertiary">ID: {k.id} · Algorithm: {k.algorithm} · Created: {k.created}</div>
                      </div>
                    </div>
                    <div className="flex items-center gap-3">
                      <span className="px-2.5 py-1 rounded-full text-[10px] font-bold bg-emerald-500/12 text-emerald-600 dark:text-emerald-400">
                        {k.status}
                      </span>
                      <button
                        onClick={() => rotateQuantumKey(k.id)}
                        disabled={loading}
                        className="px-3 py-1.5 rounded-lg border border-border-primary bg-surface hover:bg-hover-subtle text-xs font-semibold text-secondary hover:text-primary transition-colors"
                      >
                        Rotate Key
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {activeTab === 'compliance' && (
          <div className="space-y-6">
            <div className="p-6 rounded-2xl border border-border-primary bg-surface shadow-sm space-y-4">
              <h3 className="font-heritage text-xl font-bold text-primary">ISO 27001, SOC 2 &amp; GDPR Compliance Auditing</h3>
              <p className="text-xs text-secondary">
                Continuous automated governance controls and audit trail generation for enterprise regulatory compliance.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2">
                {[
                  { standard: 'ISO/IEC 27001:2022', status: 'Fully Certified', controls: '93/93 Passed', date: 'Dec 2026' },
                  { standard: 'SOC 2 Type II', status: 'Attested', controls: '100% Verified', date: 'Nov 2026' },
                  { standard: 'GDPR & DPDP Act 2023', status: 'Compliant', controls: 'Zero Data Leaks', date: 'Real-time' },
                ].map((item, idx) => (
                  <div key={idx} className="p-5 rounded-2xl border border-border-primary bg-surface-muted/40 space-y-3">
                    <div className="flex items-center justify-between">
                      <span className="font-semibold text-xs text-primary">{item.standard}</span>
                      <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-emerald-500/12 text-emerald-600 dark:text-emerald-400">
                        {item.status}
                      </span>
                    </div>
                    <div className="text-xs text-secondary">Controls: {item.controls}</div>
                    <div className="text-[10px] text-tertiary">Last Audited: {item.date}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {activeTab === 'copilot' && (
          <div className="space-y-4 h-[600px] flex flex-col p-6 rounded-2xl border border-border-primary bg-surface shadow-sm">
            <div className="flex items-center justify-between border-b border-border-primary pb-4">
              <div>
                <h3 className="font-heritage text-xl font-bold text-primary">CSA-AI Neural Defense Copilot</h3>
                <p className="text-xs text-secondary">Ask questions regarding threat remediation, zero-trust policies, or secure coding standards.</p>
              </div>
              <span className="px-2.5 py-1 rounded-full text-[10px] font-bold bg-indigo-500/12 text-indigo-600 dark:text-indigo-400">
                Gemini 3.1 Neural Engine
              </span>
            </div>

            <div className="flex-1 overflow-y-auto space-y-3 pr-2">
              {copilotMessages.map((msg, idx) => (
                <div key={idx} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                  <div className={`max-w-[80%] p-4 rounded-2xl text-xs leading-relaxed ${
                    msg.role === 'user'
                      ? 'bg-indigo-600 text-white rounded-br-xs'
                      : 'bg-surface-muted border border-border-primary text-primary rounded-bl-xs'
                  }`}>
                    {msg.text}
                  </div>
                </div>
              ))}
              {loading && (
                <div className="flex justify-start">
                  <div className="p-4 rounded-2xl bg-surface-muted border border-border-primary text-secondary text-xs animate-pulse">
                    CSA-AI is analyzing threat telemetry...
                  </div>
                </div>
              )}
            </div>

            <form onSubmit={sendCopilotQuery} className="flex gap-2 pt-3 border-t border-border-primary">
              <input
                type="text"
                value={copilotQuery}
                onChange={(e) => setCopilotQuery(e.target.value)}
                placeholder="Ask CSA-AI about threat mitigation, firewall rules, or key rotation..."
                className="flex-1 px-4 py-2.5 rounded-xl border border-border-primary bg-bg-app text-xs text-primary focus:outline-none focus:ring-2 focus:ring-indigo-500"
              />
              <button
                type="submit"
                disabled={loading || !copilotQuery.trim()}
                className="px-5 py-2.5 rounded-xl bg-indigo-600 text-white text-xs font-semibold hover:bg-indigo-700 transition-colors disabled:opacity-50"
              >
                Send
              </button>
            </form>
          </div>
        )}
      </main>
    </div>
  );
};
