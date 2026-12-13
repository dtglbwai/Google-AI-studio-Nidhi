import React, { useState } from 'react';
import {
  Activity,
  ArrowUpRight,
  Cloud,
  Code2,
  Cpu,
  Globe,
  Lock,
  MessageSquare,
  PhoneCall,
  Radio,
  Server,
  ShieldCheck,
  Video,
  Webhook,
} from 'lucide-react';
import type { CommsUser, LiveStreamState } from '../../types/comms';
import type { SocketStatus } from '../../hooks/useCommsSocket';

export type CommsTabId =
  | 'overview'
  | 'messaging'
  | 'video'
  | 'voice'
  | 'livestream'
  | 'developer'
  | 'security';

interface CommsOverviewProps {
  socketStatus: SocketStatus;
  latencyMs: number;
  stats: {
    activeSockets: number;
    totalMessages: number;
    totalCalls: number;
    webhookCount: number;
  };
  users: CommsUser[];
  liveStream: LiveStreamState;
  onNavigate: (tab: CommsTabId) => void;
}

const PROTOCOL_MATRIX = [
  {
    id: 'ws',
    name: 'Full-Duplex Messaging Transport',
    protocol: 'WSS / JSON-RPC 2.0',
    latency: '< 25 ms',
    security: 'TLS 1.3 + AES-256-GCM E2EE',
    capabilities: [
      '1:1 Direct, Group, Support & Broadcast channels',
      'Sent, Delivered & Read receipts with typing state',
      'Reactions, reply threads, edit/delete, pin & TTL expiry',
      'Offline message queue & automatic reconnect sync',
    ],
  },
  {
    id: 'webrtc',
    name: 'Adaptive Video Conferencing',
    protocol: 'WebRTC / DTLS-SRTP / ICE-STUN',
    latency: '< 90 ms',
    security: 'DTLS 1.2 + End-to-End Media Frames',
    capabilities: [
      'Peer-to-peer & SFU multi-party video rooms',
      'Dynamic VP9 / H.264 / Opus simulcast switching',
      'Screen sharing, noise suppression & background blur',
      'Local MediaRecorder session capture & WebM export',
    ],
  },
  {
    id: 'sip',
    name: 'Cloud Voice & SIP/VoIP Gateway',
    protocol: 'SIP over TLS / WSS + RTP/SRTP',
    latency: '< 60 ms',
    security: 'SRTP Media + Carrier DID ACLs',
    capabilities: [
      'Browser softphone dialpad with live DTMF synthesis',
      'Inbound/outbound PSTN trunk routing & DID binding',
      'Automated IVR trees, call forwarding & CDR logging',
      'Configurable compliance call recording policies',
    ],
  },
  {
    id: 'stream',
    name: 'Interactive Live Broadcasting',
    protocol: 'WHIP Ingest + WebRTC / LL-HLS',
    latency: '350 ms – 1.8 s',
    security: 'Signed Playback Tokens + Stream Key ACL',
    capabilities: [
      'Sub-second WebRTC broadcast or scalable LL-HLS edge',
      'Live audience viewer counter & ephemeral reactions',
      'Instant stream key rotation & DVR rewind toggle',
      'Synchronized live broadcast chat channel',
    ],
  },
];

export const CommsOverview: React.FC<CommsOverviewProps> = ({
  socketStatus,
  latencyMs,
  stats,
  users,
  liveStream,
  onNavigate,
}) => {
  const [selectedProtocol, setSelectedProtocol] = useState<string>('ws');
  const [deployMode, setDeployMode] = useState<'cloud' | 'self-hosted'>('cloud');

  const onlineUsers = users.filter((u) => u.status !== 'offline').length;
  const activeProto =
    PROTOCOL_MATRIX.find((p) => p.id === selectedProtocol) || PROTOCOL_MATRIX[0];

  return (
    <div className="space-y-6">
      {/* Header Summary Strip */}
      <div className="bg-surface border border-slate-200 dark:border-slate-800 rounded-xl p-6 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-5">
        <div>
          <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
            <span>BCloudAI Connect</span>
            <span>·</span>
            <span>Enterprise CPaaS Core</span>
            <span>·</span>
            <span className="font-mono text-emerald-600 dark:text-emerald-400">
              {socketStatus === 'connected' ? 'WSS CONNECTED' : socketStatus.toUpperCase()}
            </span>
          </div>
          <h2 className="text-2xl font-bold tracking-tight text-primary mt-1.5">
            Real-Time Chat, Video, Voice & Live Broadcast Infrastructure
          </h2>
          <p className="text-sm text-secondary mt-1 max-w-2xl">
            Embed programmable messaging, WebRTC HD video, SIP/PSTN calling, WHIP live streaming, and
            AI moderation via a unified `@bcloudai/comms-sdk` layer—hosted on BCloudAI Cloud or
            deployed inside your own VPC.
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-2.5 shrink-0">
          <button
            onClick={() => onNavigate('messaging')}
            className="whitespace-nowrap shrink-0 inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-slate-900 dark:bg-white text-white dark:text-slate-900 text-xs font-semibold hover:opacity-90 transition-opacity"
          >
            <MessageSquare className="w-3.5 h-3.5" />
            <span>Open Messenger</span>
          </button>
          <button
            onClick={() => onNavigate('video')}
            className="whitespace-nowrap shrink-0 inline-flex items-center gap-2 px-4 py-2.5 rounded-lg border border-slate-200 dark:border-slate-700 bg-surface text-primary text-xs font-semibold hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors"
          >
            <Video className="w-3.5 h-3.5" />
            <span>Launch Video Room</span>
          </button>
        </div>
      </div>

      {/* Live Telemetry Metrics */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-surface border border-slate-200 dark:border-slate-800 rounded-xl p-5">
          <div className="flex items-center justify-between text-xs font-medium text-secondary">
            <span>Active Socket Mesh</span>
            <Activity className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
          </div>
          <div className="mt-2.5 flex items-baseline justify-between">
            <span className="text-3xl font-bold font-mono tabular-nums text-primary">
              {stats.activeSockets}
            </span>
            <span className="text-xs font-mono tabular-nums text-emerald-600 dark:text-emerald-400">
              {latencyMs} ms RTT
            </span>
          </div>
          <p className="mt-1.5 text-xs text-tertiary">
            {onlineUsers} workspace operators online
          </p>
        </div>

        <div className="bg-surface border border-slate-200 dark:border-slate-800 rounded-xl p-5">
          <div className="flex items-center justify-between text-xs font-medium text-secondary">
            <span>Messages Processed</span>
            <MessageSquare className="w-4 h-4 text-blue-600 dark:text-blue-400" />
          </div>
          <div className="mt-2.5 flex items-baseline justify-between">
            <span className="text-3xl font-bold font-mono tabular-nums text-primary">
              {stats.totalMessages}
            </span>
            <span className="text-xs font-mono text-secondary">AES-GCM Ready</span>
          </div>
          <p className="mt-1.5 text-xs text-tertiary">
            Authoritative receipt & TTL sync
          </p>
        </div>

        <div className="bg-surface border border-slate-200 dark:border-slate-800 rounded-xl p-5">
          <div className="flex items-center justify-between text-xs font-medium text-secondary">
            <span>Voice & Video CDRs</span>
            <PhoneCall className="w-4 h-4 text-indigo-600 dark:text-indigo-400" />
          </div>
          <div className="mt-2.5 flex items-baseline justify-between">
            <span className="text-3xl font-bold font-mono tabular-nums text-primary">
              {stats.totalCalls}
            </span>
            <span className="text-xs font-mono text-secondary">SRTP / VP9</span>
          </div>
          <p className="mt-1.5 text-xs text-tertiary">
            {liveStream.isLive
              ? `Live stream active (${liveStream.viewerCount} viewers)`
              : 'WebRTC & SIP gateways standby'}
          </p>
        </div>

        <div className="bg-surface border border-slate-200 dark:border-slate-800 rounded-xl p-5">
          <div className="flex items-center justify-between text-xs font-medium text-secondary">
            <span>Signed Webhooks</span>
            <Webhook className="w-4 h-4 text-amber-600 dark:text-amber-400" />
          </div>
          <div className="mt-2.5 flex items-baseline justify-between">
            <span className="text-3xl font-bold font-mono tabular-nums text-primary">
              {stats.webhookCount}
            </span>
            <span className="text-xs font-mono text-secondary">HMAC-SHA256</span>
          </div>
          <p className="mt-1.5 text-xs text-tertiary">
            Real-time event dispatch log
          </p>
        </div>
      </div>

      {/* Capability Explorer & Deployment Architecture */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        {/* Protocol Matrix */}
        <div className="lg:col-span-7 bg-surface border border-slate-200 dark:border-slate-800 rounded-xl p-5 flex flex-col">
          <div className="flex items-center justify-between border-b border-slate-200 dark:border-slate-800 pb-3.5 mb-4">
            <div>
              <h3 className="text-sm font-semibold text-primary">
                Communication Stack & Protocols
              </h3>
              <p className="text-xs text-secondary mt-0.5">
                Inspect live capabilities across BCloudAI real-time engines
              </p>
            </div>
            <Cpu className="w-4 h-4 text-tertiary" />
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 mb-4">
            {PROTOCOL_MATRIX.map((item) => {
              const active = item.id === selectedProtocol;
              return (
                <button
                  key={item.id}
                  onClick={() => setSelectedProtocol(item.id)}
                  className={`px-3 py-2 rounded-lg text-left border transition-colors ${
                    active
                      ? 'border-slate-900 dark:border-white bg-slate-900 dark:bg-white text-white dark:text-slate-900'
                      : 'border-slate-200 dark:border-slate-800 text-secondary hover:text-primary hover:bg-slate-50 dark:hover:bg-slate-800/50'
                  }`}
                >
                  <div className="text-xs font-semibold uppercase tracking-wide">
                    {item.id}
                  </div>
                  <div
                    className={`text-[11px] font-mono mt-0.5 ${
                      active ? 'opacity-80' : 'text-tertiary'
                    }`}
                  >
                    {item.latency}
                  </div>
                </button>
              );
            })}
          </div>

          <div className="flex-1 rounded-lg border border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-900/50 p-4 space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="text-sm font-semibold text-primary">{activeProto.name}</div>
              <span className="text-xs font-mono text-secondary">{activeProto.protocol}</span>
            </div>
            <div className="text-xs text-secondary flex items-center gap-2">
              <Lock className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400 shrink-0" />
              <span>Security posture: {activeProto.security}</span>
            </div>
            <ul className="space-y-1.5 pt-1">
              {activeProto.capabilities.map((cap) => (
                <li key={cap} className="text-xs text-primary flex items-start gap-2">
                  <span className="text-emerald-600 dark:text-emerald-400 font-mono">→</span>
                  <span>{cap}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Cloud SaaS vs Self-Hosted Comparison */}
        <div className="lg:col-span-5 bg-surface border border-slate-200 dark:border-slate-800 rounded-xl p-5 flex flex-col">
          <div className="flex items-center justify-between border-b border-slate-200 dark:border-slate-800 pb-3.5 mb-4">
            <div>
              <h3 className="text-sm font-semibold text-primary">Deployment Topology</h3>
              <p className="text-xs text-secondary mt-0.5">
                Cloud SaaS or 100% On-Premise Self-Hosted
              </p>
            </div>
            <div className="inline-flex rounded-lg border border-slate-200 dark:border-slate-800 p-0.5">
              <button
                onClick={() => setDeployMode('cloud')}
                className={`whitespace-nowrap px-2.5 py-1 text-xs font-medium rounded-md transition-colors ${
                  deployMode === 'cloud'
                    ? 'bg-slate-900 dark:bg-white text-white dark:text-slate-900'
                    : 'text-secondary hover:text-primary'
                }`}
              >
                Cloud SaaS
              </button>
              <button
                onClick={() => setDeployMode('self-hosted')}
                className={`whitespace-nowrap px-2.5 py-1 text-xs font-medium rounded-md transition-colors ${
                  deployMode === 'self-hosted'
                    ? 'bg-slate-900 dark:bg-white text-white dark:text-slate-900'
                    : 'text-secondary hover:text-primary'
                }`}
              >
                Self-Hosted
              </button>
            </div>
          </div>

          {deployMode === 'cloud' ? (
            <div className="space-y-3 text-xs flex-1">
              <div className="flex items-center gap-2.5 text-primary font-semibold">
                <Cloud className="w-4 h-4 text-blue-600 dark:text-blue-400" />
                <span>BCloudAI Managed Global Edge (Multi-Region)</span>
              </div>
              <p className="text-secondary leading-relaxed">
                Zero-ops multi-tenant SaaS with elastic auto-scaling, 99.999% uptime SLA, global
                TURN relays, and instant API key provisioning.
              </p>
              <div className="border-t border-slate-200 dark:border-slate-800 pt-3 space-y-2 font-mono">
                <div className="flex justify-between">
                  <span className="text-secondary">Edge Regions</span>
                  <span className="text-primary">Mumbai · Singapore · Frankfurt · US-East</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-secondary">Provisioning Time</span>
                  <span className="text-primary">&lt; 5 minutes via SDK</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-secondary">Compliance</span>
                  <span className="text-primary">SOC 2 · HIPAA · GDPR · ISO 27001</span>
                </div>
              </div>
            </div>
          ) : (
            <div className="space-y-3 text-xs flex-1">
              <div className="flex items-center gap-2.5 text-primary font-semibold">
                <Server className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
                <span>BCloudAI Private VPC / Air-Gapped License</span>
              </div>
              <p className="text-secondary leading-relaxed">
                Deploy the full signaling, TURN, SIP, and storage cluster on AWS, GCP, Azure, or
                bare-metal Kubernetes with 100% data sovereignty and source ownership.
              </p>
              <div className="border-t border-slate-200 dark:border-slate-800 pt-3 space-y-2 font-mono">
                <div className="flex justify-between">
                  <span className="text-secondary">Orchestration</span>
                  <span className="text-primary">Docker Compose · Kubernetes Helm</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-secondary">Data Residency</span>
                  <span className="text-primary">100% Customer VPC / On-Prem</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-secondary">White-Label Rights</span>
                  <span className="text-primary">Full UI & SDK Rebranding</span>
                </div>
              </div>
            </div>
          )}

          <button
            onClick={() => onNavigate('security')}
            className="mt-4 w-full inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-lg border border-slate-200 dark:border-slate-800 text-xs font-semibold text-primary hover:bg-slate-50 dark:hover:bg-slate-800/60 transition-colors"
          >
            <span>Configure Deployment & Security Manifests</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      {/* Quick Module Launchers */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {[
          {
            id: 'messaging' as CommsTabId,
            icon: MessageSquare,
            title: 'In-App Chat & AI Copilot',
            desc: 'Real-time channels, read receipts, file uploads, E2EE & Gemini moderation.',
            iconColor: 'text-sky-500',
            badgeBg: 'bg-sky-500/15',
          },
          {
            id: 'video' as CommsTabId,
            icon: Video,
            title: 'WebRTC Video Conferencing',
            desc: 'Live camera/mic, screen share, multi-tab P2P calling & WebM recording.',
            iconColor: 'text-violet-500',
            badgeBg: 'bg-violet-500/15',
          },
          {
            id: 'voice' as CommsTabId,
            icon: PhoneCall,
            title: 'Voice Calling & SIP/VoIP',
            desc: 'Interactive DTMF dialpad, SIP trunk routing, IVR & Call Detail Records.',
            iconColor: 'text-indigo-500',
            badgeBg: 'bg-indigo-500/15',
          },
          {
            id: 'livestream' as CommsTabId,
            icon: Radio,
            title: 'Live Streaming Studio',
            desc: 'WHIP/LL-HLS broadcast desk, synchronized viewer counts & live reactions.',
            iconColor: 'text-rose-500',
            badgeBg: 'bg-rose-500/15',
          },
          {
            id: 'developer' as CommsTabId,
            icon: Code2,
            title: 'SDKs, UI Kits & Webhooks',
            desc: 'React, Flutter, Kotlin, Swift SDKs & HMAC-SHA256 webhook event testing.',
            iconColor: 'text-amber-500',
            badgeBg: 'bg-amber-500/15',
          },
          {
            id: 'security' as CommsTabId,
            icon: ShieldCheck,
            title: 'Moderation, Compliance & Push',
            desc: 'Gemini PII scanner, HIPAA/GDPR controls, APNs/FCM & Helm manifests.',
            iconColor: 'text-emerald-500',
            badgeBg: 'bg-emerald-500/15',
          },
        ].map((card) => {
          const Icon = card.icon;
          return (
            <button
              key={card.id}
              onClick={() => onNavigate(card.id)}
              className="text-left bg-surface border border-slate-200 dark:border-slate-800 hover:border-slate-400 dark:hover:border-slate-600 rounded-xl p-4 transition-colors group"
            >
              <div className="flex items-center justify-between">
                <span className={`icon-jewel-badge p-2 rounded-xl ${card.badgeBg}`}>
                  <Icon className={`w-4 h-4 icon-crisp-glow ${card.iconColor}`} />
                </span>
                <ArrowUpRight className="w-4 h-4 text-tertiary group-hover:text-primary transition-colors" />
              </div>
              <div className="text-sm font-semibold text-primary mt-3">{card.title}</div>
              <p className="text-xs text-secondary mt-1">{card.desc}</p>
            </button>
          );
        })}
      </div>
    </div>
  );
};
