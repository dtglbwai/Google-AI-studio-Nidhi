import React, { useState } from 'react';
import {
  Check,
  Code2,
  Copy,
  Palette,
  Send,
  Terminal,
  Webhook,
} from 'lucide-react';
import type { WebhookEventRecord } from '../../types/comms';

interface CommsDeveloperConsoleProps {
  webhooks: WebhookEventRecord[];
}

type SdkPlatform =
  | 'react'
  | 'typescript'
  | 'angular'
  | 'flutter'
  | 'react-native'
  | 'android'
  | 'ios';

const SDK_SNIPPETS: Record<SdkPlatform, { label: string; install: string; code: string }> = {
  react: {
    label: 'React UI Kit',
    install: 'npm install @bcloudai/comms-sdk @bcloudai/comms-uikit-react',
    code: `import { BCloudConnectProvider, ChatWorkspace, VideoCallFrame } from '@bcloudai/comms-uikit-react';

export function EnterpriseComms({ authToken }: { authToken: string }) {
  return (
    <BCloudConnectProvider
      appId="bcloud_app_prod_92a1"
      region="ap-south-1"
      e2ee={{ enabled: true, algorithm: 'AES-256-GCM' }}
      authToken={authToken}
    >
      <ChatWorkspace enableTranslation enableModeration />
    </BCloudConnectProvider>
  );
}`,
  },
  typescript: {
    label: 'JavaScript / TS',
    install: 'npm install @bcloudai/comms-sdk',
    code: `import { BCloudConnect } from '@bcloudai/comms-sdk';

const comms = await BCloudConnect.init({
  appId: 'bcloud_app_prod_92a1',
  deployment: 'cloud', // or 'self-hosted' with custom wssUrl
  encryption: 'AES-256-GCM',
});

await comms.connectUser({ userId: 'usr-arjun', token: serverSignedJwt });

const message = await comms.chat.send({
  channelId: 'ch-general',
  text: 'Quarterly compliance brief attached.',
  ttlSeconds: 86400,
});`,
  },
  angular: {
    label: 'Angular',
    install: 'npm install @bcloudai/comms-sdk @bcloudai/comms-angular',
    code: `import { Component, OnInit } from '@angular/core';
import { BCloudCommsService } from '@bcloudai/comms-angular';

@Component({ selector: 'app-comms', template: '<bcloud-chat-shell></bcloud-chat-shell>' })
export class CommsComponent implements OnInit {
  constructor(private comms: BCloudCommsService) {}

  async ngOnInit() {
    await this.comms.initialize({ appId: 'bcloud_app_prod_92a1', region: 'ap-south-1' });
    await this.comms.joinCallRoom('bcloud-room-alpha', { video: true, audio: true });
  }
}`,
  },
  flutter: {
    label: 'Flutter',
    install: 'flutter pub add bcloudai_comms_sdk',
    code: `import 'package:bcloudai_comms_sdk/bcloudai_comms_sdk.dart';

Future<void> bootComms() async {
  await BCloudComms.instance.initialize(
    appId: 'bcloud_app_prod_92a1',
    pushConfig: PushConfig(fcmEnabled: true, apnsVoipEnabled: true),
  );
  await BCloudComms.instance.login(userId: 'usr-arjun', jwt: token);
  await BCloudComms.instance.calls.startVideoCall(roomId: 'support-402');
}`,
  },
  'react-native': {
    label: 'React Native',
    install: 'npm install @bcloudai/comms-react-native react-native-webrtc',
    code: `import { BCloudCommsRN } from '@bcloudai/comms-react-native';

await BCloudCommsRN.initialize({
  appId: 'bcloud_app_prod_92a1',
  callKitIntegration: true,
  connectionService: true,
});

await BCloudCommsRN.sendVoiceCall({ calleeId: 'usr-priya', srtp: true });`,
  },
  android: {
    label: 'Android Kotlin',
    install: "implementation 'ai.bcloud:comms-android-sdk:4.2.0'",
    code: `import ai.bcloud.comms.BCloudConnect
import ai.bcloud.comms.config.CommsOptions

BCloudConnect.initialize(
  context = applicationContext,
  options = CommsOptions(
    appId = "bcloud_app_prod_92a1",
    enableEndToEndEncryption = true,
    enableCallForegroundService = true
  )
)

BCloudConnect.chat.sendText("ch-e2ee-vault", "Zero-trust handoff verified.")`,
  },
  ios: {
    label: 'iOS Swift',
    install: 'pod "BCloudAICommsSDK", "~> 4.2"',
    code: `import BCloudAICommsSDK
import CallKit

try await BCloudConnect.shared.configure(
  appId: "bcloud_app_prod_92a1",
  voipPushToken: apnsDeviceToken,
  e2eeMode: .strictAesGcm
)

try await BCloudConnect.shared.calls.startCall(
  to: "usr-priya",
  media: [.audio, .video]
)`,
  },
};

export const CommsDeveloperConsole: React.FC<CommsDeveloperConsoleProps> = ({
  webhooks,
}) => {
  const [platform, setPlatform] = useState<SdkPlatform>('react');
  const [copiedId, setCopiedId] = useState<string | null>(null);

  // UI Kit Theme Customizer
  const [accentHex, setAccentHex] = useState('#0f172a');
  const [radiusPx, setRadiusPx] = useState(12);
  const [compactDensity, setCompactDensity] = useState(false);

  // Live Webhook Test Dispatch
  const [webhookUrl, setWebhookUrl] = useState('');
  const [webhookEvent, setWebhookEvent] = useState<WebhookEventRecord['event']>('message.sent');
  const [dispatchResult, setDispatchResult] = useState<string | null>(null);
  const [dispatching, setDispatching] = useState(false);

  const snippet = SDK_SNIPPETS[platform];

  const handleCopy = (id: string, text: string) => {
    navigator.clipboard?.writeText(text);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 1500);
  };

  const handleDispatchWebhook = async (e: React.FormEvent) => {
    e.preventDefault();
    setDispatching(true);
    setDispatchResult(null);
    try {
      const res = await fetch('/api/comms/webhooks/test', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          url: webhookUrl.trim() || undefined,
          event: webhookEvent,
          payload: {
            source: 'bcloudai-developer-console',
            event: webhookEvent,
            triggeredAt: new Date().toISOString(),
          },
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setDispatchResult(`Error: ${data.error || 'Dispatch rejected'}`);
      } else {
        setDispatchResult(
          `Signed ${data.webhook.signature.slice(0, 22)}... · Status ${
            data.deliveryStatus.statusCode
          } (${data.deliveryStatus.mode})`
        );
      }
    } catch (err: any) {
      setDispatchResult(`Network error: ${err?.message || 'Failed'}`);
    } finally {
      setDispatching(false);
    }
  };

  return (
    <div className="space-y-5">
      {/* Multi-Platform SDK Generator + UI Kit Preview */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        <div className="lg:col-span-7 bg-surface border border-slate-200 dark:border-slate-800 rounded-xl p-5 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200 dark:border-slate-800 pb-3">
            <div>
              <h3 className="text-sm font-semibold text-primary">
                @bcloudai/comms-sdk Multi-Platform Snippets
              </h3>
              <p className="text-xs text-secondary mt-0.5">
                Unified chat, WebRTC, and push initialization across Web & Mobile
              </p>
            </div>
            <Code2 className="w-4 h-4 text-primary" />
          </div>

          <div className="flex flex-wrap gap-1.5">
            {(Object.keys(SDK_SNIPPETS) as SdkPlatform[]).map((key) => {
              const active = platform === key;
              return (
                <button
                  key={key}
                  onClick={() => setPlatform(key)}
                  className={`whitespace-nowrap px-2.5 py-1.5 rounded-lg text-xs font-medium border transition-colors ${
                    active
                      ? 'bg-slate-900 dark:bg-white text-white dark:text-slate-900 border-slate-900 dark:border-white'
                      : 'border-slate-200 dark:border-slate-700 text-secondary hover:text-primary'
                  }`}
                >
                  {SDK_SNIPPETS[key].label}
                </button>
              );
            })}
          </div>

          <div className="flex items-center justify-between gap-2 px-3 py-2 rounded-lg bg-slate-950 text-slate-200 text-xs font-mono">
            <div className="flex items-center gap-2 truncate">
              <Terminal className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
              <span className="truncate">{snippet.install}</span>
            </div>
            <button
              onClick={() => handleCopy('install', snippet.install)}
              className="text-slate-400 hover:text-white shrink-0"
            >
              {copiedId === 'install' ? (
                <Check className="w-3.5 h-3.5 text-emerald-400" />
              ) : (
                <Copy className="w-3.5 h-3.5" />
              )}
            </button>
          </div>

          <div className="relative rounded-lg bg-slate-950 border border-slate-800 p-4 overflow-x-auto">
            <button
              onClick={() => handleCopy('code', snippet.code)}
              className="absolute top-3 right-3 px-2 py-1 rounded bg-slate-800 text-slate-200 text-[11px] hover:bg-slate-700 inline-flex items-center gap-1"
            >
              {copiedId === 'code' ? (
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
              <code>{snippet.code}</code>
            </pre>
          </div>
        </div>

        {/* White-Label UI Kit Customizer */}
        <div className="lg:col-span-5 bg-surface border border-slate-200 dark:border-slate-800 rounded-xl p-5 flex flex-col justify-between space-y-4">
          <div className="flex items-center justify-between border-b border-slate-200 dark:border-slate-800 pb-3">
            <div>
              <h3 className="text-sm font-semibold text-primary">
                White-Label UI Kit Customizer
              </h3>
              <p className="text-xs text-secondary mt-0.5">
                Live preview of embeddable BCloudAI chat widget tokens
              </p>
            </div>
            <Palette className="w-4 h-4 text-primary" />
          </div>

          <div className="grid grid-cols-3 gap-3 text-xs">
            <div>
              <label className="block text-secondary mb-1">Brand Color</label>
              <input
                type="color"
                value={accentHex}
                onChange={(e) => setAccentHex(e.target.value)}
                className="w-full h-8 rounded border border-slate-200 dark:border-slate-700 bg-transparent cursor-pointer"
              />
            </div>
            <div>
              <label className="block text-secondary mb-1">
                Radius ({radiusPx}px)
              </label>
              <input
                type="range"
                min={4}
                max={20}
                value={radiusPx}
                onChange={(e) => setRadiusPx(Number(e.target.value))}
                className="w-full mt-2"
              />
            </div>
            <label className="flex flex-col justify-between text-secondary cursor-pointer">
              <span>Compact</span>
              <input
                type="checkbox"
                checked={compactDensity}
                onChange={(e) => setCompactDensity(e.target.checked)}
                className="self-start mb-2"
              />
            </label>
          </div>

          {/* Live Embed Preview */}
          <div
            className="border border-slate-200 dark:border-slate-700 overflow-hidden bg-slate-50 dark:bg-slate-900/60"
            style={{ borderRadius: `${radiusPx}px` }}
          >
            <div
              className="px-4 py-2.5 text-white flex items-center justify-between text-xs font-semibold"
              style={{ backgroundColor: accentHex }}
            >
              <span>BCloudAI Support Desk</span>
              <span className="font-mono text-[11px] opacity-80">E2EE · Live</span>
            </div>
            <div className={compactDensity ? 'p-3 space-y-2' : 'p-4 space-y-3'}>
              <div
                className="max-w-[82%] px-3 py-2 bg-surface border border-slate-200 dark:border-slate-700 text-xs text-primary"
                style={{ borderRadius: `${Math.max(4, radiusPx - 2)}px` }}
              >
                Hello! Our WebRTC agent is ready to assist your account.
              </div>
              <div className="flex justify-end">
                <div
                  className="max-w-[82%] px-3 py-2 text-xs text-white"
                  style={{
                    backgroundColor: accentHex,
                    borderRadius: `${Math.max(4, radiusPx - 2)}px`,
                  }}
                >
                  Let&apos;s escalate this to a screen-share session.
                </div>
              </div>
            </div>
          </div>

          <div className="p-2.5 rounded-lg bg-slate-950 text-slate-200 text-[11px] font-mono">
            {`<BCloudWidget theme={{ accent: "${accentHex}", radius: ${radiusPx}, compact: ${compactDensity} }} />`}
          </div>
        </div>
      </div>

      {/* Real-Time HMAC-SHA256 Webhook Stream & Test Dispatcher */}
      <div className="bg-surface border border-slate-200 dark:border-slate-800 rounded-xl p-5 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200 dark:border-slate-800 pb-3">
          <div>
            <h3 className="text-sm font-semibold text-primary">
              HMAC-SHA256 Signed Webhook Event Stream
            </h3>
            <p className="text-xs text-secondary mt-0.5">
              Every message, presence update, moderation event, and call generates a signed payload
            </p>
          </div>
          <Webhook className="w-4 h-4 text-primary" />
        </div>

        <form
          onSubmit={handleDispatchWebhook}
          className="grid grid-cols-1 md:grid-cols-12 gap-2.5 items-center"
        >
          <select
            value={webhookEvent}
            onChange={(e) =>
              setWebhookEvent(e.target.value as WebhookEventRecord['event'])
            }
            className="md:col-span-3 px-3 py-2 text-xs font-mono rounded-lg border border-slate-200 dark:border-slate-700 bg-surface text-primary"
          >
            <option value="message.sent">message.sent</option>
            <option value="message.read">message.read</option>
            <option value="message.moderated">message.moderated</option>
            <option value="user.presence.changed">user.presence.changed</option>
            <option value="call.started">call.started</option>
            <option value="call.ended">call.ended</option>
            <option value="stream.updated">stream.updated</option>
          </select>
          <input
            type="url"
            value={webhookUrl}
            onChange={(e) => setWebhookUrl(e.target.value)}
            placeholder="Optional public HTTPS endpoint (leave blank for signed loopback test)"
            className="md:col-span-7 px-3 py-2 text-xs rounded-lg border border-slate-200 dark:border-slate-700 bg-transparent text-primary"
          />
          <button
            type="submit"
            disabled={dispatching}
            className="md:col-span-2 whitespace-nowrap inline-flex items-center justify-center gap-1.5 px-4 py-2 rounded-lg bg-slate-900 dark:bg-white text-white dark:text-slate-900 text-xs font-semibold disabled:opacity-40"
          >
            <Send className="w-3.5 h-3.5" />
            <span>{dispatching ? 'Signing...' : 'Dispatch Test'}</span>
          </button>
        </form>

        {dispatchResult && (
          <div className="px-3 py-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900/50 text-xs font-mono text-primary">
            {dispatchResult}
          </div>
        )}

        <div className="max-h-64 overflow-y-auto divide-y divide-slate-100 dark:divide-slate-800/70 border border-slate-200 dark:border-slate-800 rounded-lg">
          {webhooks.length === 0 ? (
            <div className="p-6 text-center text-xs text-tertiary">
              No webhook events recorded yet. Send a chat message or click Dispatch Test.
            </div>
          ) : (
            webhooks.map((wh) => (
              <div key={wh.id} className="p-3 text-xs space-y-1">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="font-mono font-semibold text-primary">
                    {wh.event}
                  </span>
                  <span className="font-mono text-[11px] text-tertiary tabular-nums">
                    {new Date(wh.timestamp).toLocaleTimeString()} ·{' '}
                    {wh.signature.slice(0, 24)}...
                  </span>
                </div>
                <pre className="text-[11px] font-mono text-secondary overflow-x-auto">
                  {JSON.stringify(wh.payload)}
                </pre>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
};
