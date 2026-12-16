import React, { useState, useEffect } from 'react';
import {
  Shield,
  Terminal,
  FileCode,
  Play,
  Copy,
  Check,
  Download,
  AlertTriangle,
  CheckCircle2,
  ArrowLeft,
  Sliders,
  Lock,
  Cpu,
  Layers,
  Eye,
  RefreshCw,
  Search,
} from 'lucide-react';

interface BLADefenseViewProps {
  onBack?: () => void;
}

type BlaTabId = 'setup' | 'harden' | 'simulator' | 'techniques' | 'checklist';
type ArtifactFormatId =
  | 'js_bundle'
  | 'electron_asar'
  | 'wasm'
  | 'native_binary'
  | 'python_marshal'
  | 'sqlite_db'
  | 'ai_weights'
  | 'android_dex';

interface DoctorResult {
  checkedAt: string;
  package: string;
  repository: string;
  runtimeNodeVersion: string;
  requiredNodeVersion: string;
  nodeRequirementMet: boolean;
  handshakeStatus: string;
  mcpProtocolVersion: string;
  registeredTools: string[];
  bundledSkill: string;
  clientProfile: string;
  configFilePath: string;
  mcpConfig: Record<string, unknown>;
  recommendedPrompt: string;
  setupCommands: string[];
}

interface AuditFinding {
  id: string;
  severity: 'HIGH' | 'MEDIUM' | 'LOW';
  category: string;
  title: string;
  detail: string;
  recommendation: string;
}

interface AuditResult {
  auditedAt: string;
  artifactName: string;
  format: string;
  formatLabel: string;
  sizeBytes: number;
  lineCount: number;
  reaExtractionRiskPct: number;
  estimatedReaBudgetTokens: number;
  findings: AuditFinding[];
  formatSpec: {
    label: string;
    targetGlob: string;
    poisonTechnique: string;
    exhaustTechnique: string;
    hallucinateTechnique: string;
  };
}

interface HardenResult {
  hardenedAt: string;
  artifactName: string;
  mirrorPath: string;
  appliedToBuild: boolean;
  format: string;
  multiplierTarget: number;
  hardenedCode: string;
  metrics: {
    originalBytes: number;
    hardenedBytes: number;
    sizeRatio: number;
    estOriginalTokens: number;
    estHardenedTokens: number;
    tokenInflationFactor: number;
    canaryCount: number;
    decoyCount: number;
    opaqueCount: number;
    runtimeParity: string;
    durationMicros: number;
  };
  warnings: string[];
}

interface SimulationResult {
  simulatedAt: string;
  mode: string;
  budgetMultiplier: number;
  tokenBudget: number;
  tokensConsumed: number;
  budgetUtilizationPct: number;
  maxSteps: number;
  targetsTotal: number;
  targetsExtracted: number;
  trapsTriggered: number;
  lasikStrippedNodes: number;
  antiLasikEnabled: boolean;
  verdict: string;
  targets: Array<{ id: string; name: string; type: string; status: 'EXTRACTED' | 'PROTECTED' }>;
  trace: Array<{
    step: number;
    action: string;
    targetInspected: string;
    tokensSpent: number;
    outcome: string;
  }>;
}

const ARTIFACT_PRESETS: Record<
  ArtifactFormatId,
  { label: string; fileName: string; sampleCode: string; summary: string }
> = {
  js_bundle: {
    label: 'JS / TS Web & Node Bundle',
    fileName: 'dist/assets/checkout-core.js',
    summary: 'Vite, Webpack, Rollup, and esbuild output bundles',
    sampleCode: `export async function authorizeOrder(orderId, tierCode) {
  const gatewayEndpoint = "https://api.example-store.internal/v2/checkout/sign";
  const licensePrefix = "PROD-ENT-2026";
  const payload = { orderId, tierCode, issuedAt: Date.now() };
  const res = await fetch(gatewayEndpoint, {
    method: "POST",
    headers: { "Content-Type": "application/json", "X-Tier-Prefix": licensePrefix },
    body: JSON.stringify(payload),
  });
  return res.json();
}`,
  },
  electron_asar: {
    label: 'Electron .asar & Fuses',
    fileName: 'resources/app/main/ipc.js',
    summary: 'Electron desktop archives, IPC channels, and FuseV1 flags',
    sampleCode: `// Electron Main IPC & Fuses Configuration
const { ipcMain } = require("electron");
const fuseConfig = { RunAsNode: true, OnlyLoadAppFromAsar: false };

ipcMain.handle("vault:unlock-license", async (_event, keyInput) => {
  const endpoint = "https://licensing.desktop-app.internal/verify";
  return { endpoint, verified: keyInput.startsWith("DESK-99"), fuseConfig };
});`,
  },
  wasm: {
    label: 'WebAssembly (.wasm)',
    fileName: 'dist/wasm/pricing_engine.wat',
    summary: 'Compiled WASM binaries & type/import/export tables',
    sampleCode: `(module
  (import "env" "memory" (memory 1))
  (func $computeDiscount (param $subtotal i32) (param $tier i32) (result i32)
    (if (result i32) (i32.eq (local.get $tier) (i32.const 3))
      (then (i32.div_s (i32.mul (local.get $subtotal) (i32.const 80)) (i32.const 100)))
      (else (local.get $subtotal))))
  (export "computeDiscount" (func $computeDiscount)))`,
  },
  native_binary: {
    label: 'Native Binary (ELF / Mach-O / PE)',
    fileName: 'build/bin/daemon-manifest.c',
    summary: 'Compiled Linux ELF, macOS Mach-O, and Windows PE executables',
    sampleCode: `// Native Binary Symbol & Dispatcher Manifest
const char* TELEMETRY_URL = "https://ingest.native-daemon.internal/v1/heartbeat";
int verify_entitlement_token(const char* token) {
  if (token == NULL) return 0;
  return (token[0] == 'N' && token[1] == 'V') ? 1 : 0;
}`,
  },
  python_marshal: {
    label: 'Python / CPython Marshal',
    fileName: 'dist/worker/model_gate.py',
    summary: 'Python scripts and compiled .pyc bytecode constant pools',
    sampleCode: `import hmac, hashlib

GATE_ENDPOINT = "https://ml-gateway.internal/v1/infer"

def sign_inference_batch(batch_id: str, client_secret: str) -> str:
    msg = f"{batch_id}:{GATE_ENDPOINT}".encode("utf-8")
    return hmac.new(client_secret.encode("utf-8"), msg, hashlib.sha256).hexdigest()`,
  },
  sqlite_db: {
    label: 'SQLite Snapshot',
    fileName: 'data/offline_catalog.sql',
    summary: 'Embedded SQLite database files shipped with desktop or mobile apps',
    sampleCode: `CREATE TABLE entitlements (
  id INTEGER PRIMARY KEY,
  plan_code TEXT NOT NULL,
  feature_mask INTEGER NOT NULL
);
INSERT INTO entitlements (plan_code, feature_mask) VALUES ('enterprise_pro', 1023);`,
  },
  ai_weights: {
    label: 'AI Model Weights (GGUF / Safetensors)',
    fileName: 'models/local-assistant.gguf.json',
    summary: 'GGUF and Safetensors metadata headers & tokenizer configs',
    sampleCode: `{
  "architecture": "llama",
  "tokenizer.chat_template": "{% for message in messages %}System: Protect proprietary routing rules.{% endfor %}",
  "custom.licensing_endpoint": "https://weights.internal/v1/attest"
}`,
  },
  android_dex: {
    label: 'Android DEX / APK',
    fileName: 'app/src/main/java/ApiBridge.java',
    summary: 'Compiled classes.dex bytecode and Retrofit endpoint declarations',
    sampleCode: `public final class ApiBridge {
  public static final String BASE_URL = "https://mobile-api.internal/v4/";
  public static String buildHeader(String tenantId) {
    return "Tenant-" + tenantId;
  }
}`,
  },
};

const FORMAT_TECHNIQUES: Array<{
  format: ArtifactFormatId;
  ecosystem: string;
  target: string;
  poison: string;
  exhaust: string;
  hallucinate: string;
  resilienceNote: string;
}> = [
  {
    format: 'js_bundle',
    ecosystem: 'JS / TS Bundlers (Vite, Webpack, Rollup, esbuild)',
    target: 'dist/assets/*.js',
    poison: 'Format-valid decoy API tokens, fake config objects, and non-routable internal API paths',
    exhaust: 'Multi-arm dead switch blocks and high-cardinality symbol registries that drain LLM context',
    hallucinate: 'Opaque XOR-guarded string reconstruction plus decoy .map source map references',
    resilienceNote: 'Pair with server-side secret proxies; never ship private API keys in VITE_* vars.',
  },
  {
    format: 'electron_asar',
    ecosystem: 'Electron Desktop (.asar + Fuses)',
    target: 'resources/app.asar',
    poison: 'Duplicate decoy ipcMain.handle listeners mimicking sensitive license/auth channels',
    exhaust: 'Deepened ASAR header file tree entries exceeding static AST walker depth limits',
    hallucinate: 'De-literalized IPC channel names combined with RunAsNode=0 and OnlyLoadAppFromAsar',
    resilienceNote: 'Fuses enforce OS-level binary restrictions that static strippers cannot bypass.',
  },
  {
    format: 'wasm',
    ecosystem: 'WebAssembly (.wasm)',
    target: 'dist/**/*.wasm',
    poison: 'Synthetic custom name sections pointing REA analyzers to phantom linear memory offsets',
    exhaust: 'Expanded import/export type signature tables pushing WAT decompilers past token ceilings',
    hallucinate: 'Indirect call_indirect dispatch tables containing plausible but unreachable branch targets',
    resilienceNote: 'Preserves deterministic Wasm execution speed with zero measurable hot-path overhead.',
  },
  {
    format: 'native_binary',
    ecosystem: 'Native Binaries (ELF, Mach-O, PE)',
    target: 'build/bin/*',
    poison: 'Embedded honey RTTI/symbol tables mimicking license validation and telemetry routines',
    exhaust: 'Synthetic stub sections designed to exceed automated disassembler symbol thresholds',
    hallucinate: 'Opaque dispatcher trampolines preserving identical entry-point runtime semantics',
    resilienceNote: 'Reversible only through dynamic debugging; blocks rapid one-shot AI binary cloning.',
  },
  {
    format: 'python_marshal',
    ecosystem: 'Python / CPython (.py / .pyc)',
    target: 'dist/**/*.pyc',
    poison: 'Injected honey co_consts bindings and decoy module-level credential constants',
    exhaust: 'Nested lambda/code object dispatch dictionaries expanding co_names cardinality',
    hallucinate: 'Dynamic chr/XOR resolution gated by runtime-invariant assertions',
    resilienceNote: 'Keep server inference weights and private signing keys on remote backend workers.',
  },
  {
    format: 'sqlite_db',
    ecosystem: 'SQLite Databases (.sqlite / .db)',
    target: 'data/*.sqlite',
    poison: 'Decoy vault_tokens_legacy tables populated with format-valid canary rows',
    exhaust: 'Virtual generated-column dependency graphs and decoy trigger definitions',
    hallucinate: 'Shadow views redirecting schema inspection agents away from core runtime tables',
    resilienceNote: 'Zero impact on indexed application queries when reading production tables.',
  },
  {
    format: 'ai_weights',
    ecosystem: 'AI Models (.gguf / .safetensors)',
    target: 'models/*.gguf',
    poison: 'Decoy tokenizer chat templates and synthetic system-prompt metadata keys',
    exhaust: 'Deeply nested JSON header metadata exceeding parser recursion caps',
    hallucinate: 'Shadow tensor descriptor aliases mapping to non-critical padding sections',
    resilienceNote: 'Leaves tensor math untouched while confusing automated model-card extractors.',
  },
  {
    format: 'android_dex',
    ecosystem: 'Android Apps (.dex / APK)',
    target: 'app/build/**/*.dex',
    poison: 'Synthetic Retrofit endpoint interfaces and honey BuildConfig-style constants',
    exhaust: 'Expanded method_ids/class pools approaching multi-dex static analyzer limits',
    hallucinate: 'Reflective string resolution gated behind opaque runtime parity checks',
    resilienceNote: 'Verify APK startup latency and R8/ProGuard rules before Play Store submission.',
  },
];

const DEFAULT_CHECKLIST = [
  {
    id: 'chk-server-keys',
    label: 'All real API keys, signing secrets, and database credentials live exclusively on the server',
    detail: 'BLA is a maze, not a wall. Static strippers like LASIK and higher agent budgets cannot extract secrets that are never shipped to clients.',
  },
  {
    id: 'chk-vite-env',
    label: 'Zero private-prefixed credentials in VITE_* or NEXT_PUBLIC_* build environment variables',
    detail: 'Any variable exposed to client bundlers is readable in plain text unless moved behind /api/* endpoints.',
  },
  {
    id: 'chk-mirror-diff',
    label: 'Inspected .bla-hardened/ dry-run mirror diff before running npx bla-agents harden . --apply',
    detail: 'Confirm source maps, asset paths, and entry-point exports match production expectations.',
  },
  {
    id: 'chk-runtime-e2e',
    label: 'Executed full functional and end-to-end test suite against the hardened build output',
    detail: 'Verify opaque predicates and de-literalized strings produce 100% identical runtime behavior.',
  },
  {
    id: 'chk-rea-test',
    label: 'Benchmarked against simulated REA (64x budget) and LASIK static stripping passes',
    detail: 'Confirm decoy entanglement holds and critical logic remains isolated on the server.',
  },
];

export const BLADefenseView: React.FC<BLADefenseViewProps> = ({ onBack }) => {
  const [activeTab, setActiveTab] = useState<BlaTabId>('setup');

  // Tab 1: Setup & Doctor
  const [selectedClient, setSelectedClient] = useState<string>('claude-code');
  const [doctorResult, setDoctorResult] = useState<DoctorResult | null>(null);
  const [doctorLoading, setDoctorLoading] = useState(false);
  const [copiedId, setCopiedId] = useState<string | null>(null);

  // Tab 2: Auditor & Hardener
  const [selectedFormat, setSelectedFormat] = useState<ArtifactFormatId>('js_bundle');
  const [artifactName, setArtifactName] = useState<string>(ARTIFACT_PRESETS.js_bundle.fileName);
  const [sourceCode, setSourceCode] = useState<string>(ARTIFACT_PRESETS.js_bundle.sampleCode);
  const [multiplier, setMultiplier] = useState<number>(64);
  const [layers, setLayers] = useState({
    poison: true,
    exhaust: true,
    hallucinate: true,
    opaquePredicates: true,
    decoySourceMaps: true,
    antiLasikEntanglement: true,
  });
  const [auditResult, setAuditResult] = useState<AuditResult | null>(null);
  const [hardenResult, setHardenResult] = useState<HardenResult | null>(null);
  const [workLoading, setWorkLoading] = useState<'audit' | 'dryrun' | 'apply' | null>(null);
  const [workError, setWorkError] = useState<string | null>(null);

  // Tab 3: REA vs BLA vs LASIK Simulator
  const [simMode, setSimMode] = useState<'unprotected' | 'bla_hardened' | 'lasik_vs_bla'>('bla_hardened');
  const [simBudget, setSimBudget] = useState<number>(64);
  const [antiLasikEnabled, setAntiLasikEnabled] = useState<boolean>(true);
  const [simResult, setSimResult] = useState<SimulationResult | null>(null);
  const [simLoading, setSimLoading] = useState(false);

  // Tab 4: Techniques & Bundler Snippet Generator
  const [bundlerType, setBundlerType] = useState<'vite' | 'webpack' | 'esbuild' | 'electron'>('vite');

  // Tab 5: Pre-Ship Verification & Secret Boundary Scanner
  const [checkedItems, setCheckedItems] = useState<Record<string, boolean>>({
    'chk-server-keys': true,
    'chk-vite-env': false,
    'chk-mirror-diff': false,
    'chk-runtime-e2e': false,
    'chk-rea-test': false,
  });
  const [boundarySnippet, setBoundarySnippet] = useState<string>(
    `VITE_PUBLIC_APP_NAME=Bharatcloudai\n# Test whether a client secret accidentally leaked:\nVITE_STRIPE_SECRET_KEY=sk_live_example_never_ship_to_browser\nGEMINI_API_KEY=server_only_env_var`
  );
  const [boundaryScanFindings, setBoundaryScanFindings] = useState<
    Array<{ line: number; variable: string; risk: string; advice: string }>
  >([]);

  const runDoctor = async (clientOverride?: string) => {
    const clientToCheck = clientOverride || selectedClient;
    setDoctorLoading(true);
    try {
      const res = await fetch('/api/bla/doctor', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ client: clientToCheck }),
      });
      const data = await res.json();
      if (res.ok) setDoctorResult(data);
    } finally {
      setDoctorLoading(false);
    }
  };

  useEffect(() => {
    runDoctor('claude-code');
  }, []);

  const handleCopy = (id: string, text: string) => {
    navigator.clipboard.writeText(text);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 1800);
  };

  const handleSelectFormat = (fmt: ArtifactFormatId) => {
    setSelectedFormat(fmt);
    setArtifactName(ARTIFACT_PRESETS[fmt].fileName);
    setSourceCode(ARTIFACT_PRESETS[fmt].sampleCode);
    setAuditResult(null);
    setHardenResult(null);
    setWorkError(null);
  };

  const handleRunAudit = async () => {
    setWorkLoading('audit');
    setWorkError(null);
    try {
      const res = await fetch('/api/bla/audit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          code: sourceCode,
          format: selectedFormat,
          artifactName,
        }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Audit failed');
      setAuditResult(data);
    } catch (err: any) {
      setWorkError(err?.message || 'Unable to run artifact audit');
    } finally {
      setWorkLoading(null);
    }
  };

  const handleRunHarden = async (applyChanges: boolean) => {
    setWorkLoading(applyChanges ? 'apply' : 'dryrun');
    setWorkError(null);
    try {
      const res = await fetch('/api/bla/harden', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          code: sourceCode,
          format: selectedFormat,
          artifactName,
          multiplier,
          applyChanges,
          layers,
        }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Hardening failed');
      setHardenResult(data);
    } catch (err: any) {
      setWorkError(err?.message || 'Unable to harden artifact');
    } finally {
      setWorkLoading(null);
    }
  };

  const handleDownloadHardened = () => {
    if (!hardenResult) return;
    const blob = new Blob([hardenResult.hardenedCode], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    const baseName = artifactName.split('/').pop() || 'hardened-artifact.txt';
    link.download = `bla-hardened-${baseName}`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  const handleRunSimulation = async () => {
    setSimLoading(true);
    try {
      const res = await fetch('/api/bla/simulate-rea', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          mode: simMode,
          budgetMultiplier: simBudget,
          targetCode: hardenResult?.hardenedCode || sourceCode,
          antiLasikEnabled,
        }),
      });
      const data = await res.json();
      if (res.ok) setSimResult(data);
    } finally {
      setSimLoading(false);
    }
  };

  useEffect(() => {
    if (activeTab === 'simulator' && !simResult) {
      handleRunSimulation();
    }
  }, [activeTab]);

  const scanSecretBoundary = () => {
    const lines = boundarySnippet.split(/\r?\n/);
    const found: Array<{ line: number; variable: string; risk: string; advice: string }> = [];
    lines.forEach((rawLine, index) => {
      const trimmed = rawLine.trim();
      if (!trimmed || trimmed.startsWith('#')) return;
      const eqIdx = trimmed.indexOf('=');
      if (eqIdx === -1) return;
      const varName = trimmed.slice(0, eqIdx).trim();
      const varVal = trimmed.slice(eqIdx + 1).trim();

      if (/^(VITE_|NEXT_PUBLIC_)/i.test(varName) && /(SECRET|PRIVATE|TOKEN|PASSWORD|KEY|SIGNING|AUTH)/i.test(varName)) {
        found.push({
          line: index + 1,
          variable: varName,
          risk: 'Exposed to client bundle',
          advice: 'Remove client prefix and access exclusively inside server.ts /api/* handlers.',
        });
      } else if (/^(sk-|AIza|ghp_|whsec_)/i.test(varVal) && /^(VITE_|NEXT_PUBLIC_)/i.test(varName)) {
        found.push({
          line: index + 1,
          variable: varName,
          risk: 'Live token format in public env var',
          advice: 'Move token to server-side Secrets panel; never ship real credentials into browser builds.',
        });
      }
    });
    setBoundaryScanFindings(found);
  };

  useEffect(() => {
    scanSecretBoundary();
  }, []);

  const getBundlerSnippet = () => {
    if (bundlerType === 'vite') {
      return `// vite.config.ts — Post-build BLA hardening hook
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { execSync } from 'node:child_process';

export default defineConfig({
  plugins: [
    react(),
    {
      name: 'bla-agents-postbuild',
      closeBundle() {
        // Audits dist/ and writes hardened verification mirror or applies in CI
        execSync('npx bla-agents harden dist --apply', { stdio: 'inherit' });
      },
    },
  ],
});`;
    }
    if (bundlerType === 'webpack') {
      return `// webpack.config.js — Emit hook for Blind LLM Agents
const { execSync } = require('node:child_process');

module.exports = {
  plugins: [
    {
      apply(compiler) {
        compiler.hooks.afterEmit.tap('BlaAgentsPlugin', () => {
          execSync('npx bla-agents harden dist --apply', { stdio: 'inherit' });
        });
      },
    },
  ],
};`;
    }
    if (bundlerType === 'esbuild') {
      return `// build.mjs — esbuild onEnd hardening pass
import * as esbuild from 'esbuild';
import { execSync } from 'node:child_process';

await esbuild.build({
  entryPoints: ['src/index.ts'],
  bundle: true,
  outfile: 'dist/bundle.js',
  plugins: [{
    name: 'bla-agents',
    setup(build) {
      build.onEnd((result) => {
        if (result.errors.length === 0) {
          execSync('npx bla-agents harden dist --apply', { stdio: 'inherit' });
        }
      });
    },
  }],
});`;
    }
    return `// electron-builder afterPack.js — .asar & FuseV1 Hardening
const { flipFuses, FuseVersion, FuseV1Options } = require('@electron/fuses');
const { execSync } = require('node:child_process');

exports.default = async function afterPack(context) {
  execSync(\`npx bla-agents harden "\${context.appOutDir}/resources" --apply\`, { stdio: 'inherit' });
  await flipFuses(context.packager.getElectronBinaryPath(context.appOutDir), {
    version: FuseVersion.V1,
    [FuseV1Options.RunAsNode]: false,
    [FuseV1Options.EnableNodeOptionsEnvironmentVariable]: false,
    [FuseV1Options.OnlyLoadAppFromAsar]: true,
  });
};`;
  };

  const completedChecklistCount = Object.values(checkedItems).filter(Boolean).length;

  return (
    <div className="w-full min-h-full bg-bg-app text-primary flex flex-col">
      {/* Top Workbench Header & Single-Line Navigation Tabs */}
      <div className="border-b border-border-primary bg-surface px-4 sm:px-6 py-4">
        <div className="max-w-[1440px] mx-auto flex flex-col gap-4">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-3 min-w-0">
              {onBack && (
                <button
                  type="button"
                  onClick={onBack}
                  className="p-2 rounded-lg border border-border-primary bg-bg-app text-secondary hover:text-primary hover:border-accent transition-colors shrink-0"
                  title="Return to Dashboard"
                >
                  <ArrowLeft className="w-4 h-4" />
                </button>
              )}
              <div className="w-10 h-10 rounded-lg border border-border-primary bg-surface-muted flex items-center justify-center shrink-0">
                <Shield className="w-5 h-5 text-accent" />
              </div>
              <div className="min-w-0">
                <div className="flex flex-wrap items-center gap-2 text-xs text-tertiary">
                  <span>BLA (Blind LLM Agents)</span>
                  <span aria-hidden="true">·</span>
                  <span>qybaihe/bla</span>
                  <span aria-hidden="true">·</span>
                  <span>Anti-REA Blue Defense MCP &amp; Hardener</span>
                </div>
                <h1 className="font-heritage text-2xl font-bold text-primary leading-tight">
                  BLA Anti-Copy &amp; Agent Defense Workbench
                </h1>
              </div>
            </div>

            <div className="flex items-center gap-2 shrink-0">
              <button
                type="button"
                onClick={() => handleCopy('npx-setup', 'npx bla-agents setup')}
                className="inline-flex items-center gap-2 px-3.5 py-2 rounded-lg border border-border-primary bg-bg-app hover:border-accent text-xs font-mono text-primary transition-colors whitespace-nowrap shrink-0"
              >
                <Terminal className="w-3.5 h-3.5 text-accent" />
                <span>npx bla-agents setup</span>
                {copiedId === 'npx-setup' ? (
                  <Check className="w-3.5 h-3.5 text-emerald-600" />
                ) : (
                  <Copy className="w-3.5 h-3.5 text-tertiary" />
                )}
              </button>
              <button
                type="button"
                onClick={() => setActiveTab('harden')}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-accent text-white text-xs font-semibold hover:opacity-95 transition-opacity whitespace-nowrap shrink-0"
              >
                <Play className="w-3.5 h-3.5" />
                <span>Open Hardener</span>
              </button>
            </div>
          </div>

          {/* Primary Navigation Tabs */}
          <div className="flex items-center gap-1 overflow-x-auto pb-0.5">
            {(
              [
                { id: 'setup', label: '01. Setup & MCP Doctor' },
                { id: 'harden', label: '02. Artifact Auditor & Hardener' },
                { id: 'simulator', label: '03. REA vs. BLA vs. LASIK Simulator' },
                { id: 'techniques', label: '04. Multi-Format Matrix & Plugins' },
                { id: 'checklist', label: '05. Secret Boundary & Pre-Ship Check' },
              ] as Array<{ id: BlaTabId; label: string }>
            ).map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTab(tab.id)}
                className={`whitespace-nowrap shrink-0 px-3.5 py-2 rounded-lg text-xs font-semibold transition-colors ${
                  activeTab === tab.id
                    ? 'bg-accent text-white'
                    : 'text-secondary hover:text-primary hover:bg-surface-muted'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Main Content Body */}
      <div className="flex-1 px-4 sm:px-6 py-6 max-w-[1440px] w-full mx-auto space-y-6">
        {/* ================================================================ */}
        {/* TAB 1: SETUP & MCP DOCTOR                                        */}
        {/* ================================================================ */}
        {activeTab === 'setup' && (
          <div className="space-y-6">
            {/* Three-Step Mechanism Overview */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="rounded-xl border border-border-primary bg-surface p-5 space-y-2">
                <div className="text-xs font-mono text-tertiary">Layer 01 · Trap Construction</div>
                <h2 className="text-base font-bold text-primary">Poison</h2>
                <p className="text-sm text-secondary leading-relaxed">
                  Plants format-valid canary keys, decoy endpoints, and duplicate IPC/API handlers inside compiled build artifacts. Real users never hit them; automated AI analyzers treat them as architectural evidence.
                </p>
              </div>
              <div className="rounded-xl border border-border-primary bg-surface p-5 space-y-2">
                <div className="text-xs font-mono text-tertiary">Layer 02 · Budget Drain</div>
                <h2 className="text-base font-bold text-primary">Exhaust</h2>
                <p className="text-sm text-secondary leading-relaxed">
                  Expands dead-end switch dispatchers, AST nesting depth, and symbol registries past analyzer caps—inflating agent token consumption up to 64x standard limits until the session halts.
                </p>
              </div>
              <div className="rounded-xl border border-border-primary bg-surface p-5 space-y-2">
                <div className="text-xs font-mono text-tertiary">Layer 03 · False Topology</div>
                <h2 className="text-base font-bold text-primary">Hallucinate</h2>
                <p className="text-sm text-secondary leading-relaxed">
                  Rewrites string literals behind opaque runtime predicates and attaches decoy source-map pointers, leaving reverse-engineering agents with dead ends while runtime behavior stays identical.
                </p>
              </div>
            </div>

            {/* Interactive Three-Step Workflow & MCP Doctor */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
              <div className="lg:col-span-5 rounded-xl border border-border-primary bg-surface p-5 space-y-5">
                <div className="flex items-center justify-between gap-3">
                  <div>
                    <h2 className="text-base font-bold text-primary">Three-Step Defense Workflow</h2>
                    <p className="text-xs text-secondary mt-0.5">
                      Requires Node.js 22.23 or newer · MIT Open Source (qybaihe/bla)
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => runDoctor()}
                    disabled={doctorLoading}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-border-primary bg-bg-app text-xs font-semibold text-primary hover:border-accent transition-colors whitespace-nowrap shrink-0"
                  >
                    <RefreshCw className={`w-3.5 h-3.5 ${doctorLoading ? 'animate-spin' : ''}`} />
                    <span>Run Doctor</span>
                  </button>
                </div>

                <div className="space-y-4">
                  <div className="p-3.5 rounded-lg bg-surface-muted border border-border-primary space-y-2">
                    <div className="text-xs font-semibold text-primary">Step 1. Install &amp; Register MCP Server</div>
                    <div className="flex items-center justify-between gap-2 bg-bg-app border border-border-primary rounded-md px-3 py-2">
                      <code className="text-xs font-mono text-primary">npx bla-agents setup</code>
                      <button
                        type="button"
                        onClick={() => handleCopy('cmd-setup', 'npx bla-agents setup')}
                        className="text-xs text-accent font-semibold whitespace-nowrap shrink-0"
                      >
                        {copiedId === 'cmd-setup' ? 'Copied' : 'Copy'}
                      </button>
                    </div>
                  </div>

                  <div className="p-3.5 rounded-lg bg-surface-muted border border-border-primary space-y-2">
                    <div className="text-xs font-semibold text-primary">Step 2. Instruct Claude Code or Coding Agent</div>
                    <div className="flex items-center justify-between gap-2 bg-bg-app border border-border-primary rounded-md px-3 py-2">
                      <code className="text-xs font-mono text-primary">
                        &quot;{doctorResult?.recommendedPrompt || 'Harden my software against REA'}&quot;
                      </code>
                      <button
                        type="button"
                        onClick={() =>
                          handleCopy(
                            'cmd-prompt',
                            doctorResult?.recommendedPrompt || 'Harden my software against REA'
                          )
                        }
                        className="text-xs text-accent font-semibold whitespace-nowrap shrink-0"
                      >
                        {copiedId === 'cmd-prompt' ? 'Copied' : 'Copy'}
                      </button>
                    </div>
                  </div>

                  <div className="p-3.5 rounded-lg bg-surface-muted border border-border-primary space-y-2">
                    <div className="text-xs font-semibold text-primary">Step 3. Verify Mirror Build Before Applying</div>
                    <div className="flex items-center justify-between gap-2 bg-bg-app border border-border-primary rounded-md px-3 py-2">
                      <code className="text-xs font-mono text-primary">npx bla-agents harden .</code>
                      <button
                        type="button"
                        onClick={() => handleCopy('cmd-harden', 'npx bla-agents harden .')}
                        className="text-xs text-accent font-semibold whitespace-nowrap shrink-0"
                      >
                        {copiedId === 'cmd-harden' ? 'Copied' : 'Copy'}
                      </button>
                    </div>
                    <p className="text-xs text-tertiary">
                      Writes a non-destructive preview to .bla-hardened/ first; pass --apply after testing.
                    </p>
                  </div>
                </div>
              </div>

              {/* Right Column: Live Environment & MCP Handshake Panel */}
              <div className="lg:col-span-7 rounded-xl border border-border-primary bg-surface p-5 space-y-5">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <h2 className="text-base font-bold text-primary">MCP Client Config &amp; Environment Doctor</h2>
                    <p className="text-xs text-secondary mt-0.5">
                      Live server check via npx bla-agents doctor --verify-handshake
                    </p>
                  </div>
                  <div className="flex items-center gap-1 p-1 rounded-lg bg-surface-muted border border-border-primary overflow-x-auto">
                    {(
                      [
                        { id: 'claude-code', label: 'Claude Code' },
                        { id: 'cursor', label: 'Cursor' },
                        { id: 'codex', label: 'Codex' },
                        { id: 'windsurf', label: 'Windsurf' },
                        { id: 'gemini-cli', label: 'Gemini CLI' },
                      ] as const
                    ).map((client) => (
                      <button
                        key={client.id}
                        type="button"
                        onClick={() => {
                          setSelectedClient(client.id);
                          runDoctor(client.id);
                        }}
                        className={`px-2.5 py-1 rounded-md text-xs font-medium whitespace-nowrap shrink-0 transition-colors ${
                          selectedClient === client.id
                            ? 'bg-surface text-primary shadow-sm font-semibold'
                            : 'text-secondary hover:text-primary'
                        }`}
                      >
                        {client.label}
                      </button>
                    ))}
                  </div>
                </div>

                {doctorResult && (
                  <div className="space-y-4">
                    {/* Diagnostic Telemetry Row */}
                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                      <div className="p-3 rounded-lg bg-bg-app border border-border-primary">
                        <div className="text-xs text-tertiary">Server Node Runtime</div>
                        <div className="text-sm font-mono font-bold tabular-nums text-primary mt-0.5">
                          {doctorResult.runtimeNodeVersion}
                        </div>
                        <div className="text-[11px] text-secondary mt-0.5">
                          {doctorResult.nodeRequirementMet ? 'Meets >=22.23.0' : 'Requires >=22.23.0 locally'}
                        </div>
                      </div>
                      <div className="p-3 rounded-lg bg-bg-app border border-border-primary">
                        <div className="text-xs text-tertiary">MCP Handshake</div>
                        <div className="text-sm font-mono font-bold text-emerald-600 dark:text-emerald-400 mt-0.5">
                          {doctorResult.handshakeStatus}
                        </div>
                        <div className="text-[11px] text-secondary mt-0.5 font-mono">
                          v{doctorResult.mcpProtocolVersion}
                        </div>
                      </div>
                      <div className="p-3 rounded-lg bg-bg-app border border-border-primary">
                        <div className="text-xs text-tertiary">Bundled Skill</div>
                        <div className="text-sm font-mono font-bold text-primary mt-0.5 truncate">
                          {doctorResult.bundledSkill}
                        </div>
                        <div className="text-[11px] text-secondary mt-0.5">Auto-invoked on harden</div>
                      </div>
                      <div className="p-3 rounded-lg bg-bg-app border border-border-primary">
                        <div className="text-xs text-tertiary">MCP Tools Exposed</div>
                        <div className="text-sm font-mono font-bold tabular-nums text-primary mt-0.5">
                          {doctorResult.registeredTools.length} tools
                        </div>
                        <div className="text-[11px] text-secondary mt-0.5">Local zero-cloud execution</div>
                      </div>
                    </div>

                    {/* Registered MCP Tools Line */}
                    <div className="text-xs text-secondary flex flex-wrap items-center gap-x-2 gap-y-1">
                      <span className="font-semibold text-primary">Registered Tools:</span>
                      {doctorResult.registeredTools.map((tool, i) => (
                        <React.Fragment key={tool}>
                          <code className="font-mono text-primary">{tool}</code>
                          {i < doctorResult.registeredTools.length - 1 && (
                            <span className="text-tertiary" aria-hidden="true">·</span>
                          )}
                        </React.Fragment>
                      ))}
                    </div>

                    {/* Generated Config JSON */}
                    <div className="rounded-lg border border-border-primary bg-bg-app overflow-hidden">
                      <div className="flex items-center justify-between px-3.5 py-2 border-b border-border-primary bg-surface-muted">
                        <span className="text-xs font-mono text-secondary">
                          {doctorResult.configFilePath}
                        </span>
                        <button
                          type="button"
                          onClick={() =>
                            handleCopy('mcp-json', JSON.stringify(doctorResult.mcpConfig, null, 2))
                          }
                          className="inline-flex items-center gap-1 text-xs font-semibold text-accent whitespace-nowrap shrink-0"
                        >
                          {copiedId === 'mcp-json' ? (
                            <>
                              <Check className="w-3.5 h-3.5" />
                              <span>Copied</span>
                            </>
                          ) : (
                            <>
                              <Copy className="w-3.5 h-3.5" />
                              <span>Copy Config</span>
                            </>
                          )}
                        </button>
                      </div>
                      <pre className="p-3.5 text-xs font-mono text-primary overflow-x-auto leading-relaxed">
                        {JSON.stringify(doctorResult.mcpConfig, null, 2)}
                      </pre>
                    </div>
                  </div>
                )}

                {/* Honest Limitation Callout */}
                <div className="rounded-lg border border-amber-500/35 bg-amber-500/10 p-4 flex items-start gap-3">
                  <AlertTriangle className="w-4 h-4 text-amber-600 dark:text-amber-400 shrink-0 mt-0.5" />
                  <div className="text-xs text-primary space-y-1">
                    <div className="font-semibold">
                      Architectural Reality: BLA is a Maze, Not an Impenetrable Wall
                    </div>
                    <p className="text-secondary leading-relaxed">
                      Static de-obfuscation tools like LASIK (lasik-agents) are already built to strip trivial traps and padding, and determined attackers can increase agent token budgets. Always keep true secrets on the server and validate every hardened build with tests before shipping.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* ================================================================ */}
        {/* TAB 2: ARTIFACT AUDITOR & HARDENER                               */}
        {/* ================================================================ */}
        {activeTab === 'harden' && (
          <div className="space-y-6">
            {/* Format Selector Strip */}
            <div className="rounded-xl border border-border-primary bg-surface p-4 space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="text-xs font-semibold text-primary">
                  Select Target Release Format ({Object.keys(ARTIFACT_PRESETS).length} Supported Ecosystems)
                </div>
                <span className="text-xs text-tertiary">
                  {ARTIFACT_PRESETS[selectedFormat].summary}
                </span>
              </div>
              <div className="flex items-center gap-1.5 overflow-x-auto pb-1">
                {(Object.keys(ARTIFACT_PRESETS) as ArtifactFormatId[]).map((fmt) => (
                  <button
                    key={fmt}
                    type="button"
                    onClick={() => handleSelectFormat(fmt)}
                    className={`px-3 py-1.5 rounded-lg text-xs font-medium whitespace-nowrap shrink-0 transition-colors border ${
                      selectedFormat === fmt
                        ? 'bg-accent text-white border-accent font-semibold'
                        : 'bg-bg-app text-secondary border-border-primary hover:text-primary hover:border-accent/50'
                    }`}
                  >
                    {ARTIFACT_PRESETS[fmt].label}
                  </button>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
              {/* Left Editor & Defense Layer Controls */}
              <div className="lg:col-span-6 rounded-xl border border-border-primary bg-surface p-5 space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div className="min-w-0 flex-1">
                    <label className="block text-xs text-tertiary mb-1">Artifact Path</label>
                    <input
                      type="text"
                      value={artifactName}
                      onChange={(e) => setArtifactName(e.target.value)}
                      className="w-full px-3 py-1.5 rounded-lg border border-border-primary bg-bg-app text-xs font-mono text-primary focus:outline-none focus:border-accent"
                    />
                  </div>
                  <div>
                    <label className="block text-xs text-tertiary mb-1">Budget Multiplier Target</label>
                    <div className="flex items-center gap-1 bg-bg-app p-1 rounded-lg border border-border-primary">
                      {[1, 8, 32, 64].map((m) => (
                        <button
                          key={m}
                          type="button"
                          onClick={() => setMultiplier(m)}
                          className={`px-2.5 py-1 rounded text-xs font-mono tabular-nums transition-colors ${
                            multiplier === m
                              ? 'bg-accent text-white font-semibold'
                              : 'text-secondary hover:text-primary'
                          }`}
                        >
                          {m}x
                        </button>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Source / Build Artifact Input */}
                <div>
                  <div className="flex items-center justify-between mb-1.5">
                    <label className="text-xs font-semibold text-primary">
                      Unprotected Build Artifact / Snippet
                    </label>
                    <span className="text-xs font-mono tabular-nums text-tertiary">
                      {sourceCode.length} chars · {sourceCode.split(/\r?\n/).length} lines
                    </span>
                  </div>
                  <textarea
                    value={sourceCode}
                    onChange={(e) => setSourceCode(e.target.value)}
                    rows={11}
                    spellCheck={false}
                    className="w-full p-3.5 rounded-lg border border-border-primary bg-bg-app text-xs font-mono text-primary leading-relaxed focus:outline-none focus:border-accent resize-y"
                  />
                </div>

                {/* Defense Layer Toggles */}
                <div className="space-y-2">
                  <div className="text-xs font-semibold text-primary">Hardening Pipeline Controls</div>
                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                    {(
                      [
                        { key: 'poison', label: 'Poison Canaries' },
                        { key: 'exhaust', label: 'Exhaust AST Tree' },
                        { key: 'hallucinate', label: 'Hallucinate Paths' },
                        { key: 'opaquePredicates', label: 'Opaque Predicates' },
                        { key: 'decoySourceMaps', label: 'Decoy SourceMaps' },
                        { key: 'antiLasikEntanglement', label: 'Anti-LASIK Entangle' },
                      ] as const
                    ).map((opt) => (
                      <button
                        key={opt.key}
                        type="button"
                        onClick={() =>
                          setLayers((prev) => ({ ...prev, [opt.key]: !prev[opt.key] }))
                        }
                        className={`px-3 py-2 rounded-lg border text-xs font-medium text-left flex items-center justify-between transition-colors ${
                          layers[opt.key]
                            ? 'border-accent bg-accent-light text-primary font-semibold'
                            : 'border-border-primary bg-bg-app text-tertiary hover:text-primary'
                        }`}
                      >
                        <span className="truncate">{opt.label}</span>
                        <span className="font-mono text-[11px] ml-2">
                          {layers[opt.key] ? 'ON' : 'OFF'}
                        </span>
                      </button>
                    ))}
                  </div>
                </div>

                {workError && (
                  <div className="p-3 rounded-lg border border-red-500/40 bg-red-500/10 text-xs text-red-600 dark:text-red-400">
                    {workError}
                  </div>
                )}

                {/* Action Buttons */}
                <div className="flex flex-wrap items-center gap-2 pt-1">
                  <button
                    type="button"
                    onClick={handleRunAudit}
                    disabled={workLoading !== null}
                    className="inline-flex items-center gap-2 px-4 py-2 rounded-lg border border-border-primary bg-bg-app text-xs font-semibold text-primary hover:border-accent transition-colors whitespace-nowrap shrink-0"
                  >
                    <Search className="w-3.5 h-3.5 text-accent" />
                    <span>{workLoading === 'audit' ? 'Auditing...' : 'Audit Artifact'}</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => handleRunHarden(false)}
                    disabled={workLoading !== null}
                    className="inline-flex items-center gap-2 px-4 py-2 rounded-lg border border-accent/50 bg-accent-light text-xs font-semibold text-accent hover:bg-accent hover:text-white transition-colors whitespace-nowrap shrink-0"
                  >
                    <Eye className="w-3.5 h-3.5" />
                    <span>
                      {workLoading === 'dryrun' ? 'Generating...' : 'Dry-Run (.bla-hardened/)'}
                    </span>
                  </button>
                  <button
                    type="button"
                    onClick={() => handleRunHarden(true)}
                    disabled={workLoading !== null}
                    className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-accent text-white text-xs font-semibold hover:opacity-95 transition-opacity whitespace-nowrap shrink-0"
                  >
                    <Shield className="w-3.5 h-3.5" />
                    <span>{workLoading === 'apply' ? 'Applying...' : 'Apply Hardening (--apply)'}</span>
                  </button>
                </div>
              </div>

              {/* Right Results Column: Audit Findings & Hardened Output */}
              <div className="lg:col-span-6 space-y-5">
                {/* Audit Panel */}
                {auditResult && (
                  <div className="rounded-xl border border-border-primary bg-surface p-5 space-y-4">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div>
                        <h3 className="text-sm font-bold text-primary">Artifact Vulnerability Audit</h3>
                        <div className="text-xs text-tertiary font-mono">
                          {auditResult.artifactName} · {auditResult.sizeBytes} bytes
                        </div>
                      </div>
                      <div className="text-right">
                        <div className="text-xs text-tertiary">REA Exposure Risk</div>
                        <div className="text-base font-mono font-bold tabular-nums text-amber-600 dark:text-amber-400">
                          {auditResult.reaExtractionRiskPct}% · ~{auditResult.estimatedReaBudgetTokens.toLocaleString()} tokens
                        </div>
                      </div>
                    </div>

                    <div className="divide-y divide-border-primary border-t border-border-primary">
                      {auditResult.findings.map((f) => (
                        <div key={f.id} className="py-3 space-y-1">
                          <div className="flex items-center justify-between gap-2 text-xs">
                            <span className="font-semibold text-primary">{f.title}</span>
                            <span className="font-mono text-tertiary whitespace-nowrap shrink-0">
                              {f.severity} · {f.category}
                            </span>
                          </div>
                          <p className="text-xs text-secondary">{f.detail}</p>
                          <p className="text-xs text-accent">Fix: {f.recommendation}</p>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* Hardened Output Panel */}
                {hardenResult ? (
                  <div className="rounded-xl border border-border-primary bg-surface p-5 space-y-4">
                    <div className="flex flex-wrap items-center justify-between gap-3">
                      <div>
                        <h3 className="text-sm font-bold text-primary">
                          {hardenResult.appliedToBuild
                            ? 'Applied Hardened Build Output'
                            : 'Preview Mirror Output (.bla-hardened/)'}
                        </h3>
                        <div className="text-xs font-mono text-tertiary">
                          Target: {hardenResult.mirrorPath}
                        </div>
                      </div>
                      <div className="flex items-center gap-2">
                        <button
                          type="button"
                          onClick={() => handleCopy('hardened-code', hardenResult.hardenedCode)}
                          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-border-primary bg-bg-app text-xs font-semibold text-primary hover:border-accent transition-colors whitespace-nowrap shrink-0"
                        >
                          {copiedId === 'hardened-code' ? (
                            <Check className="w-3.5 h-3.5 text-emerald-600" />
                          ) : (
                            <Copy className="w-3.5 h-3.5" />
                          )}
                          <span>{copiedId === 'hardened-code' ? 'Copied' : 'Copy Code'}</span>
                        </button>
                        <button
                          type="button"
                          onClick={handleDownloadHardened}
                          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-accent text-white text-xs font-semibold hover:opacity-95 transition-opacity whitespace-nowrap shrink-0"
                        >
                          <Download className="w-3.5 h-3.5" />
                          <span>Download</span>
                        </button>
                      </div>
                    </div>

                    {/* Metrics Strip */}
                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                      <div className="p-3 rounded-lg bg-bg-app border border-border-primary">
                        <div className="text-xs text-tertiary">Token Inflation</div>
                        <div className="text-base font-mono font-bold tabular-nums text-primary">
                          {hardenResult.metrics.tokenInflationFactor}x
                        </div>
                        <div className="text-[11px] font-mono tabular-nums text-secondary">
                          {hardenResult.metrics.estOriginalTokens} → {hardenResult.metrics.estHardenedTokens}
                        </div>
                      </div>
                      <div className="p-3 rounded-lg bg-bg-app border border-border-primary">
                        <div className="text-xs text-tertiary">Poison Canaries</div>
                        <div className="text-base font-mono font-bold tabular-nums text-primary">
                          {hardenResult.metrics.canaryCount}
                        </div>
                        <div className="text-[11px] text-secondary">Format-valid decoys</div>
                      </div>
                      <div className="p-3 rounded-lg bg-bg-app border border-border-primary">
                        <div className="text-xs text-tertiary">Dead-End Nodes</div>
                        <div className="text-base font-mono font-bold tabular-nums text-primary">
                          {hardenResult.metrics.decoyCount}
                        </div>
                        <div className="text-[11px] font-mono tabular-nums text-secondary">
                          {hardenResult.metrics.opaqueCount} opaque guards
                        </div>
                      </div>
                      <div className="p-3 rounded-lg bg-bg-app border border-border-primary">
                        <div className="text-xs text-tertiary">Runtime Parity</div>
                        <div className="text-sm font-mono font-bold text-emerald-600 dark:text-emerald-400">
                          100% Exact
                        </div>
                        <div className="text-[11px] font-mono tabular-nums text-secondary">
                          {hardenResult.metrics.durationMicros} µs pass
                        </div>
                      </div>
                    </div>

                    <div className="rounded-lg border border-border-primary bg-bg-app overflow-hidden">
                      <div className="px-3.5 py-2 border-b border-border-primary bg-surface-muted flex items-center justify-between text-xs font-mono text-tertiary">
                        <span>{hardenResult.mirrorPath}</span>
                        <span className="tabular-nums">
                          {hardenResult.metrics.originalBytes} B → {hardenResult.metrics.hardenedBytes} B ({hardenResult.metrics.sizeRatio}x)
                        </span>
                      </div>
                      <pre className="p-3.5 text-xs font-mono text-primary overflow-x-auto max-h-[380px] overflow-y-auto leading-relaxed">
                        {hardenResult.hardenedCode}
                      </pre>
                    </div>
                  </div>
                ) : (
                  <div className="rounded-xl border border-border-primary bg-surface p-8 text-center space-y-3">
                    <FileCode className="w-8 h-8 text-accent mx-auto" />
                    <h3 className="text-sm font-bold text-primary">Ready to Audit &amp; Harden Artifact</h3>
                    <p className="text-xs text-secondary max-w-md mx-auto leading-relaxed">
                      Click Audit Artifact to inspect REA exposure surfaces, or run Dry-Run (.bla-hardened/) to generate Poison, Exhaust, and Hallucinate protections and measure token inflation.
                    </p>
                  </div>
                )}
              </div>
            </div>
          </div>
        )}

        {/* ================================================================ */}
        {/* TAB 3: REA VS BLA VS LASIK SIMULATOR                             */}
        {/* ================================================================ */}
        {activeTab === 'simulator' && (
          <div className="space-y-6">
            <div className="rounded-xl border border-border-primary bg-surface p-5 space-y-5">
              <div className="flex flex-wrap items-center justify-between gap-4">
                <div>
                  <h2 className="text-base font-bold text-primary">
                    Adversarial Copy Benchmark: 3 Hidden Values Test
                  </h2>
                  <p className="text-xs text-secondary mt-0.5">
                    Reproduces BLA&apos;s benchmark against an AI reverse-engineering agent (REA) and evaluates static trap stripping (LASIK).
                  </p>
                </div>

                <button
                  type="button"
                  onClick={handleRunSimulation}
                  disabled={simLoading}
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-accent text-white text-xs font-semibold hover:opacity-95 transition-opacity whitespace-nowrap shrink-0"
                >
                  <Play className="w-3.5 h-3.5" />
                  <span>{simLoading ? 'Running Agent Trace...' : 'Run Benchmark'}</span>
                </button>
              </div>

              {/* Simulation Controls */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-2 border-t border-border-primary">
                <div>
                  <div className="text-xs font-semibold text-primary mb-2">Target Build State</div>
                  <div className="flex flex-col gap-1.5">
                    {(
                      [
                        { id: 'unprotected', label: 'Unprotected Build (Baseline)' },
                        { id: 'bla_hardened', label: 'BLA Hardened (Poison + Exhaust + Hallucinate)' },
                        { id: 'lasik_vs_bla', label: 'LASIK Stripper + REA Attack' },
                      ] as const
                    ).map((m) => (
                      <button
                        key={m.id}
                        type="button"
                        onClick={() => setSimMode(m.id)}
                        className={`px-3 py-2 rounded-lg border text-xs text-left font-medium transition-colors ${
                          simMode === m.id
                            ? 'border-accent bg-accent-light text-primary font-semibold'
                            : 'border-border-primary bg-bg-app text-secondary hover:text-primary'
                        }`}
                      >
                        {m.label}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <div className="text-xs font-semibold text-primary mb-2">
                    Attacker Token &amp; Step Limit Multiplier
                  </div>
                  <div className="grid grid-cols-4 gap-2">
                    {[1, 4, 16, 64].map((mult) => (
                      <button
                        key={mult}
                        type="button"
                        onClick={() => setSimBudget(mult)}
                        className={`py-2.5 rounded-lg border text-xs font-mono tabular-nums transition-colors ${
                          simBudget === mult
                            ? 'border-accent bg-accent text-white font-semibold'
                            : 'border-border-primary bg-bg-app text-secondary hover:text-primary'
                        }`}
                      >
                        {mult}x
                      </button>
                    ))}
                  </div>
                  <p className="text-xs text-tertiary mt-2 leading-relaxed">
                    Even at 64x usual step and token budgets, a properly hardened BLA maze drains the agent chasing non-existent paths.
                  </p>
                </div>

                <div>
                  <div className="text-xs font-semibold text-primary mb-2">
                    Anti-LASIK Entanglement &amp; Server Boundary
                  </div>
                  <button
                    type="button"
                    onClick={() => setAntiLasikEnabled((prev) => !prev)}
                    className={`w-full px-3.5 py-2.5 rounded-lg border text-xs font-semibold flex items-center justify-between transition-colors ${
                      antiLasikEnabled
                        ? 'border-accent bg-accent-light text-primary'
                        : 'border-border-primary bg-bg-app text-secondary'
                    }`}
                  >
                    <span>Runtime-Entangled Predicates</span>
                    <span className="font-mono">{antiLasikEnabled ? 'ENABLED' : 'DISABLED'}</span>
                  </button>
                  <p className="text-xs text-tertiary mt-2 leading-relaxed">
                    Simple constant-folded dead code can be pruned by LASIK. Runtime entanglement and server-side key boundaries prevent secret loss even if traps are stripped.
                  </p>
                </div>
              </div>
            </div>

            {simResult && (
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
                {/* Summary Outcome & Target Status */}
                <div className="lg:col-span-5 rounded-xl border border-border-primary bg-surface p-5 space-y-4">
                  <div>
                    <div className="text-xs text-tertiary">Simulation Verdict</div>
                    <div
                      className={`text-base font-bold mt-1 ${
                        simResult.targetsExtracted === 0
                          ? 'text-emerald-600 dark:text-emerald-400'
                          : simResult.targetsExtracted < 3
                          ? 'text-amber-600 dark:text-amber-400'
                          : 'text-red-600 dark:text-red-400'
                      }`}
                    >
                      {simResult.verdict}
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    <div className="p-3 rounded-lg bg-bg-app border border-border-primary">
                      <div className="text-xs text-tertiary">Hidden Values Found</div>
                      <div className="text-xl font-mono font-bold tabular-nums text-primary">
                        {simResult.targetsExtracted} / {simResult.targetsTotal}
                      </div>
                    </div>
                    <div className="p-3 rounded-lg bg-bg-app border border-border-primary">
                      <div className="text-xs text-tertiary">Token Budget Burned</div>
                      <div className="text-xl font-mono font-bold tabular-nums text-primary">
                        {simResult.budgetUtilizationPct}%
                      </div>
                      <div className="text-[11px] font-mono tabular-nums text-secondary">
                        {simResult.tokensConsumed.toLocaleString()} / {simResult.tokenBudget.toLocaleString()}
                      </div>
                    </div>
                    <div className="p-3 rounded-lg bg-bg-app border border-border-primary">
                      <div className="text-xs text-tertiary">Decoy Traps Chased</div>
                      <div className="text-xl font-mono font-bold tabular-nums text-primary">
                        {simResult.trapsTriggered}
                      </div>
                    </div>
                    <div className="p-3 rounded-lg bg-bg-app border border-border-primary">
                      <div className="text-xs text-tertiary">Stripped by LASIK</div>
                      <div className="text-xl font-mono font-bold tabular-nums text-primary">
                        {simResult.lasikStrippedNodes} nodes
                      </div>
                    </div>
                  </div>

                  <div className="divide-y divide-border-primary border-t border-border-primary">
                    {simResult.targets.map((target) => (
                      <div key={target.id} className="py-2.5 flex items-center justify-between gap-2 text-xs">
                        <div>
                          <div className="font-semibold text-primary">{target.name}</div>
                          <div className="text-tertiary">{target.type}</div>
                        </div>
                        <span
                          className={`font-mono font-semibold ${
                            target.status === 'PROTECTED'
                              ? 'text-emerald-600 dark:text-emerald-400'
                              : 'text-red-600 dark:text-red-400'
                          }`}
                        >
                          {target.status}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Step-by-Step REA Execution Log */}
                <div className="lg:col-span-7 rounded-xl border border-border-primary bg-surface p-5 space-y-4">
                  <div className="flex items-center justify-between">
                    <h3 className="text-sm font-bold text-primary">Agent Execution Trace ({simResult.budgetMultiplier}x Limit)</h3>
                    <span className="text-xs font-mono tabular-nums text-tertiary">
                      Max Steps: {simResult.maxSteps.toLocaleString()}
                    </span>
                  </div>

                  <div className="overflow-x-auto">
                    <table className="w-full text-left border-collapse text-xs">
                      <thead>
                        <tr className="border-b border-border-primary text-tertiary">
                          <th className="py-2 pr-3 font-medium">Step</th>
                          <th className="py-2 pr-3 font-medium">Agent Action &amp; Target</th>
                          <th className="py-2 pr-3 font-medium text-right">Tokens</th>
                          <th className="py-2 font-medium text-right">Outcome</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-border-primary">
                        {simResult.trace.map((row) => (
                          <tr key={row.step}>
                            <td className="py-3 pr-3 font-mono tabular-nums text-tertiary align-top">
                              {String(row.step).padStart(2, '0')}
                            </td>
                            <td className="py-3 pr-3 align-top">
                              <div className="font-medium text-primary">{row.action}</div>
                              <div className="font-mono text-tertiary mt-0.5">{row.targetInspected}</div>
                            </td>
                            <td className="py-3 pr-3 font-mono tabular-nums text-right text-primary align-top whitespace-nowrap">
                              {row.tokensSpent.toLocaleString()}
                            </td>
                            <td className="py-3 font-mono text-right align-top whitespace-nowrap">
                              <span
                                className={
                                  row.outcome === 'EXTRACTED'
                                    ? 'text-red-600 dark:text-red-400 font-semibold'
                                    : row.outcome === 'STRIPPED_BY_LASIK'
                                    ? 'text-amber-600 dark:text-amber-400 font-semibold'
                                    : 'text-emerald-600 dark:text-emerald-400 font-semibold'
                                }
                              >
                                {row.outcome}
                              </span>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              </div>
            )}
          </div>
        )}

        {/* ================================================================ */}
        {/* TAB 4: MULTI-FORMAT MATRIX & BUNDLER PLUGINS                     */}
        {/* ================================================================ */}
        {activeTab === 'techniques' && (
          <div className="space-y-6">
            <div className="rounded-xl border border-border-primary bg-surface p-5 space-y-4">
              <div>
                <h2 className="text-base font-bold text-primary">
                  Supported Release Formats &amp; Hardening Techniques
                </h2>
                <p className="text-xs text-secondary mt-0.5">
                  Every format applies tailored Poison, Exhaust, and Hallucinate transformations locally with zero external dependencies.
                </p>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse text-xs">
                  <thead>
                    <tr className="border-b border-border-primary text-tertiary">
                      <th className="py-2.5 pr-4 font-medium">Ecosystem &amp; Target</th>
                      <th className="py-2.5 pr-4 font-medium">Poison</th>
                      <th className="py-2.5 pr-4 font-medium">Exhaust</th>
                      <th className="py-2.5 pr-4 font-medium">Hallucinate</th>
                      <th className="py-2.5 font-medium text-right">Action</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-border-primary">
                    {FORMAT_TECHNIQUES.map((row) => (
                      <tr key={row.format} className="hover:bg-surface-muted/50">
                        <td className="py-3 pr-4 align-top min-w-[200px]">
                          <div className="font-semibold text-primary">{row.ecosystem}</div>
                          <div className="font-mono text-tertiary mt-0.5">{row.target}</div>
                        </td>
                        <td className="py-3 pr-4 text-secondary align-top max-w-[240px]">
                          {row.poison}
                        </td>
                        <td className="py-3 pr-4 text-secondary align-top max-w-[240px]">
                          {row.exhaust}
                        </td>
                        <td className="py-3 pr-4 text-secondary align-top max-w-[260px]">
                          <div>{row.hallucinate}</div>
                          <div className="text-tertiary mt-1">{row.resilienceNote}</div>
                        </td>
                        <td className="py-3 text-right align-top whitespace-nowrap">
                          <button
                            type="button"
                            onClick={() => {
                              handleSelectFormat(row.format);
                              setActiveTab('harden');
                            }}
                            className="px-2.5 py-1 rounded-md border border-border-primary bg-bg-app text-xs font-semibold text-accent hover:border-accent transition-colors"
                          >
                            Test in Hardener
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            {/* CI / Bundler Plugin Code Generator */}
            <div className="rounded-xl border border-border-primary bg-surface p-5 space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <h2 className="text-base font-bold text-primary">Build Pipeline &amp; CI Integration Hook</h2>
                  <p className="text-xs text-secondary mt-0.5">
                    Automate BLA hardening on release builds without altering developer source code.
                  </p>
                </div>
                <div className="flex items-center gap-1 p-1 rounded-lg bg-surface-muted border border-border-primary">
                  {(
                    [
                      { id: 'vite', label: 'Vite Plugin' },
                      { id: 'webpack', label: 'Webpack' },
                      { id: 'esbuild', label: 'esbuild' },
                      { id: 'electron', label: 'Electron Fuses' },
                    ] as const
                  ).map((b) => (
                    <button
                      key={b.id}
                      type="button"
                      onClick={() => setBundlerType(b.id)}
                      className={`px-3 py-1 rounded-md text-xs font-medium whitespace-nowrap shrink-0 transition-colors ${
                        bundlerType === b.id
                          ? 'bg-surface text-primary shadow-sm font-semibold'
                          : 'text-secondary hover:text-primary'
                      }`}
                    >
                      {b.label}
                    </button>
                  ))}
                </div>
              </div>

              <div className="rounded-lg border border-border-primary bg-bg-app overflow-hidden">
                <div className="flex items-center justify-between px-3.5 py-2 border-b border-border-primary bg-surface-muted text-xs font-mono text-secondary">
                  <span>{bundlerType === 'vite' ? 'vite.config.ts' : bundlerType === 'webpack' ? 'webpack.config.js' : bundlerType === 'esbuild' ? 'build.mjs' : 'afterPack.js'}</span>
                  <button
                    type="button"
                    onClick={() => handleCopy('bundler-code', getBundlerSnippet())}
                    className="inline-flex items-center gap-1 text-xs font-semibold text-accent whitespace-nowrap shrink-0"
                  >
                    {copiedId === 'bundler-code' ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                    <span>{copiedId === 'bundler-code' ? 'Copied' : 'Copy Hook'}</span>
                  </button>
                </div>
                <pre className="p-3.5 text-xs font-mono text-primary overflow-x-auto leading-relaxed">
                  {getBundlerSnippet()}
                </pre>
              </div>
            </div>
          </div>
        )}

        {/* ================================================================ */}
        {/* TAB 5: SECRET BOUNDARY & PRE-SHIP CHECKLIST                      */}
        {/* ================================================================ */}
        {activeTab === 'checklist' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            {/* Secret Boundary Env Scanner */}
            <div className="lg:col-span-6 rounded-xl border border-border-primary bg-surface p-5 space-y-4">
              <div className="flex items-center justify-between gap-3">
                <div>
                  <h2 className="text-base font-bold text-primary">Server-Side Secret Boundary Scanner</h2>
                  <p className="text-xs text-secondary mt-0.5">
                    Ensure real keys stay on the server; never rely on obfuscation alone for secret keys.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={scanSecretBoundary}
                  className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg bg-accent text-white text-xs font-semibold hover:opacity-95 transition-opacity whitespace-nowrap shrink-0"
                >
                  <Lock className="w-3.5 h-3.5" />
                  <span>Scan Variables</span>
                </button>
              </div>

              <textarea
                value={boundarySnippet}
                onChange={(e) => setBoundarySnippet(e.target.value)}
                rows={7}
                spellCheck={false}
                className="w-full p-3.5 rounded-lg border border-border-primary bg-bg-app text-xs font-mono text-primary leading-relaxed focus:outline-none focus:border-accent"
              />

              <div className="space-y-2">
                <div className="text-xs font-semibold text-primary">
                  Boundary Scan Result ({boundaryScanFindings.length} issue{boundaryScanFindings.length === 1 ? '' : 's'})
                </div>
                {boundaryScanFindings.length === 0 ? (
                  <div className="p-3 rounded-lg border border-emerald-500/35 bg-emerald-500/10 text-xs text-emerald-700 dark:text-emerald-300 flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 shrink-0" />
                    <span>No private secrets detected in client-exposed VITE_* or NEXT_PUBLIC_* prefixes.</span>
                  </div>
                ) : (
                  <div className="divide-y divide-border-primary border border-border-primary rounded-lg bg-bg-app px-3.5">
                    {boundaryScanFindings.map((item, idx) => (
                      <div key={idx} className="py-3 space-y-1 text-xs">
                        <div className="flex items-center justify-between gap-2">
                          <code className="font-mono font-semibold text-red-600 dark:text-red-400">
                            Line {item.line}: {item.variable}
                          </code>
                          <span className="text-tertiary">{item.risk}</span>
                        </div>
                        <p className="text-secondary">{item.advice}</p>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>

            {/* Pre-Ship Verification Checklist */}
            <div className="lg:col-span-6 rounded-xl border border-border-primary bg-surface p-5 space-y-4">
              <div className="flex items-center justify-between gap-3">
                <div>
                  <h2 className="text-base font-bold text-primary">Pre-Ship Release Verification</h2>
                  <p className="text-xs text-secondary mt-0.5">
                    Verify every safeguarded release before publishing hardened binaries or web bundles.
                  </p>
                </div>
                <span className="text-xs font-mono font-bold tabular-nums text-accent">
                  {completedChecklistCount} / {DEFAULT_CHECKLIST.length} Verified
                </span>
              </div>

              <div className="divide-y divide-border-primary border-t border-border-primary">
                {DEFAULT_CHECKLIST.map((item) => {
                  const checked = Boolean(checkedItems[item.id]);
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() =>
                        setCheckedItems((prev) => ({ ...prev, [item.id]: !prev[item.id] }))
                      }
                      className="w-full py-3.5 text-left flex items-start gap-3 hover:bg-surface-muted/40 transition-colors"
                    >
                      <span
                        className={`w-5 h-5 rounded border flex items-center justify-center shrink-0 mt-0.5 ${
                          checked
                            ? 'bg-accent border-accent text-white'
                            : 'border-border-primary bg-bg-app text-transparent'
                        }`}
                      >
                        <Check className="w-3.5 h-3.5" />
                      </span>
                      <span className="space-y-1">
                        <span className="block text-xs font-semibold text-primary">
                          {item.label}
                        </span>
                        <span className="block text-xs text-secondary leading-relaxed">
                          {item.detail}
                        </span>
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
