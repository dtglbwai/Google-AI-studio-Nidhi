import React, { useState } from 'react';
import {
  Check,
  Copy,
  KeyRound,
  Lock,
  Server,
  ShieldAlert,
  ShieldCheck,
  Smartphone,
} from 'lucide-react';
import type { ModerationResult } from '../../types/comms';

export const CommsSecurityDeployment: React.FC = () => {
  const [policyInput, setPolicyInput] = useState(
    'Hi team, please update the staging billing token sk-live-9481029384 for customer Priya.'
  );
  const [moderationResult, setModerationResult] = useState<ModerationResult | null>(null);
  const [scanning, setScanning] = useState(false);
  const [scanError, setScanError] = useState<string | null>(null);

  // Compliance Standards
  const [standards, setStandards] = useState({
    hipaaBaa: true,
    gdprErasure: true,
    soc2Audit: true,
    iso27001: true,
  });

  // Push Notification Providers
  const [apnsKeyId, setApnsKeyId] = useState('BCLOUD9X4K');
  const [fcmSenderId, setFcmSenderId] = useState('847291044312');
  const [vapidEnabled, setVapidEnabled] = useState(true);

  // Self-Hosted Orchestration Format
  const [manifestTab, setManifestTab] = useState<'docker' | 'helm'>('docker');
  const [copiedManifest, setCopiedManifest] = useState(false);

  const runModerationScan = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!policyInput.trim()) return;
    setScanning(true);
    setScanError(null);
    try {
      const res = await fetch('/api/comms/ai', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ mode: 'moderate', text: policyInput }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Moderation failed');
      setModerationResult(data);
    } catch (err: any) {
      setScanError(err?.message || 'Unable to run Gemini moderation check.');
    } finally {
      setScanning(false);
    }
  };

  const dockerManifest = `services:
  bcloudai-signaling:
    image: registry.bcloudai.in/comms-signaling:4.2-lts
    ports: ["3000:3000", "8443:8443"]
    environment:
      BCLOUDAI_DEPLOYMENT_MODE: self-hosted
      BCLOUDAI_E2EE_POLICY: strict-aes-256-gcm
      BCLOUDAI_HIPAA_AUDIT_LOG: "${standards.hipaaBaa}"
      BCLOUDAI_GDPR_RTBF_WEBHOOK: "${standards.gdprErasure}"
  bcloudai-coturn:
    image: registry.bcloudai.in/comms-turn-sfu:4.2-lts
    network_mode: host
    environment:
      TURNS_TLS_PORT: "5349"
      MEDIA_CODECS: "vp9,h264,opus"`;

  const helmManifest = `helm repo add bcloudai https://charts.bcloudai.in
helm install bcloudai-connect bcloudai/comms-enterprise \\
  --namespace bcloudai-comms --create-namespace \\
  --set global.dataResidency=on-premise \\
  --set compliance.hipaa=${standards.hipaaBaa} \\
  --set compliance.gdpr=${standards.gdprErasure} \\
  --set push.apnsKeyId=${apnsKeyId} \\
  --set push.fcmSenderId=${fcmSenderId}`;

  const activeManifest = manifestTab === 'docker' ? dockerManifest : helmManifest;

  return (
    <div className="space-y-5">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        {/* Gemini AI Moderation Policy Tester */}
        <div className="lg:col-span-6 bg-surface border border-slate-200 dark:border-slate-800 rounded-xl p-5 space-y-4">
          <div className="flex items-center justify-between border-b border-slate-200 dark:border-slate-800 pb-3">
            <div>
              <h3 className="text-sm font-semibold text-primary">
                AI Content Moderation & PII Redaction
              </h3>
              <p className="text-xs text-secondary mt-0.5">
                Test live Gemini policy inspection for credentials, PII, spam, and toxicity
              </p>
            </div>
            <ShieldAlert className="w-4 h-4 text-primary" />
          </div>

          <form onSubmit={runModerationScan} className="space-y-3">
            <textarea
              rows={3}
              value={policyInput}
              onChange={(e) => setPolicyInput(e.target.value)}
              className="w-full p-3 text-xs rounded-lg border border-slate-200 dark:border-slate-700 bg-transparent text-primary focus:outline-none focus:border-slate-400"
              placeholder="Enter sample user message to inspect..."
            />
            <div className="flex items-center justify-between">
              <span className="text-[11px] text-tertiary">
                Flags automatically dispatch signed `message.moderated` webhooks
              </span>
              <button
                type="submit"
                disabled={scanning || !policyInput.trim()}
                className="whitespace-nowrap px-4 py-2 rounded-lg bg-slate-900 dark:bg-white text-white dark:text-slate-900 text-xs font-semibold disabled:opacity-40"
              >
                {scanning ? 'Analyzing...' : 'Run Policy Scan'}
              </button>
            </div>
          </form>

          {scanError && (
            <div className="p-2.5 rounded-lg border border-rose-500/30 bg-rose-500/10 text-xs text-rose-700 dark:text-rose-300">
              {scanError}
            </div>
          )}

          {moderationResult && (
            <div className="p-3.5 rounded-lg border border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-900/50 space-y-2 text-xs">
              <div className="flex items-center justify-between">
                <span className="font-semibold text-primary">
                  Verdict: {moderationResult.allowed ? 'ALLOWED' : 'BLOCKED'} · Risk{' '}
                  {moderationResult.riskLevel.toUpperCase()}
                </span>
                <span className="font-mono text-[11px] text-secondary">
                  {moderationResult.categories.join(', ') || 'clean'}
                </span>
              </div>
              <p className="text-secondary">{moderationResult.reason}</p>
              {moderationResult.redactedText && (
                <div className="pt-2 border-t border-slate-200 dark:border-slate-800">
                  <div className="text-[11px] font-semibold text-secondary mb-1">
                    Redacted Output:
                  </div>
                  <div className="font-mono text-[11px] text-primary">
                    {moderationResult.redactedText}
                  </div>
                </div>
              )}
            </div>
          )}
        </div>

        {/* Compliance & Push Gateway */}
        <div className="lg:col-span-6 bg-surface border border-slate-200 dark:border-slate-800 rounded-xl p-5 space-y-4">
          <div className="flex items-center justify-between border-b border-slate-200 dark:border-slate-800 pb-3">
            <div>
              <h3 className="text-sm font-semibold text-primary">
                Compliance Posture & Push Gateways
              </h3>
              <p className="text-xs text-secondary mt-0.5">
                Configure regulatory enforcement and mobile CallKit/FCM wakeups
              </p>
            </div>
            <ShieldCheck className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-xs">
            {[
              {
                key: 'hipaaBaa' as const,
                label: 'HIPAA Audit & BAA Controls',
              },
              {
                key: 'gdprErasure' as const,
                label: 'GDPR Right-to-Erasure Hooks',
              },
              {
                key: 'soc2Audit' as const,
                label: 'SOC 2 Type II Immutable Logs',
              },
              {
                key: 'iso27001' as const,
                label: 'ISO 27001 Key Rotation',
              },
            ].map((item) => (
              <label
                key={item.key}
                className="flex items-center justify-between p-2.5 rounded-lg border border-slate-200 dark:border-slate-800 cursor-pointer"
              >
                <span className="text-primary font-medium">{item.label}</span>
                <input
                  type="checkbox"
                  checked={standards[item.key]}
                  onChange={(e) =>
                    setStandards({ ...standards, [item.key]: e.target.checked })
                  }
                />
              </label>
            ))}
          </div>

          <div className="pt-2 border-t border-slate-200 dark:border-slate-800 space-y-3 text-xs">
            <div className="flex items-center gap-2 font-semibold text-primary">
              <Smartphone className="w-3.5 h-3.5" />
              <span>Push Notification Credentials (APNs VoIP / FCM / WebPush)</span>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block text-secondary mb-1">APNs Key ID (iOS)</label>
                <input
                  type="text"
                  value={apnsKeyId}
                  onChange={(e) => setApnsKeyId(e.target.value)}
                  className="w-full px-2.5 py-1.5 font-mono rounded border border-slate-200 dark:border-slate-700 bg-transparent text-primary"
                />
              </div>
              <div>
                <label className="block text-secondary mb-1">FCM Sender ID (Android)</label>
                <input
                  type="text"
                  value={fcmSenderId}
                  onChange={(e) => setFcmSenderId(e.target.value)}
                  className="w-full px-2.5 py-1.5 font-mono rounded border border-slate-200 dark:border-slate-700 bg-transparent text-primary"
                />
              </div>
            </div>
            <label className="flex items-center justify-between text-primary cursor-pointer">
              <span>Enable Browser WebPush VAPID Wakeups</span>
              <input
                type="checkbox"
                checked={vapidEnabled}
                onChange={(e) => setVapidEnabled(e.target.checked)}
              />
            </label>
          </div>
        </div>
      </div>

      {/* Self-Hosted On-Premise Infrastructure Manifests */}
      <div className="bg-surface border border-slate-200 dark:border-slate-800 rounded-xl p-5 space-y-3.5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <Server className="w-4 h-4 text-primary" />
            <div>
              <h3 className="text-sm font-semibold text-primary">
                Self-Hosted Private Cloud Orchestration
              </h3>
              <p className="text-xs text-secondary">
                Deploy BCloudAI Connect signaling + TURN/SFU inside your private VPC or Kubernetes
                cluster
              </p>
            </div>
          </div>

          <div className="inline-flex rounded-lg border border-slate-200 dark:border-slate-700 p-0.5 text-xs">
            <button
              onClick={() => setManifestTab('docker')}
              className={`px-3 py-1 rounded-md font-medium ${
                manifestTab === 'docker'
                  ? 'bg-slate-900 dark:bg-white text-white dark:text-slate-900'
                  : 'text-secondary hover:text-primary'
              }`}
            >
              Docker Compose
            </button>
            <button
              onClick={() => setManifestTab('helm')}
              className={`px-3 py-1 rounded-md font-medium ${
                manifestTab === 'helm'
                  ? 'bg-slate-900 dark:bg-white text-white dark:text-slate-900'
                  : 'text-secondary hover:text-primary'
              }`}
            >
              Kubernetes Helm
            </button>
          </div>
        </div>

        <div className="relative rounded-lg bg-slate-950 border border-slate-800 p-4 overflow-x-auto">
          <button
            onClick={() => {
              navigator.clipboard?.writeText(activeManifest);
              setCopiedManifest(true);
              setTimeout(() => setCopiedManifest(false), 1500);
            }}
            className="absolute top-3 right-3 px-2.5 py-1 rounded bg-slate-800 text-slate-200 text-[11px] hover:bg-slate-700 inline-flex items-center gap-1"
          >
            {copiedManifest ? (
              <>
                <Check className="w-3 h-3 text-emerald-400" />
                <span>Copied</span>
              </>
            ) : (
              <>
                <Copy className="w-3 h-3" />
                <span>Copy</span>
              </>
            )}
          </button>
          <pre className="text-xs font-mono text-slate-100 leading-relaxed">
            <code>{activeManifest}</code>
          </pre>
        </div>
      </div>
    </div>
  );
};
