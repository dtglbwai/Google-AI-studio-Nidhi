import React, { useMemo, useState } from 'react';
import {
  Activity,
  Code2,
  MessageSquare,
  PhoneCall,
  Radio,
  RefreshCw,
  ShieldCheck,
  Video,
  Wifi,
} from 'lucide-react';
import { useCommsSocket } from '../hooks/useCommsSocket';
import { CommsOverview, type CommsTabId } from './comms/CommsOverview';
import { CommsMessaging } from './comms/CommsMessaging';
import { CommsVideoStudio } from './comms/CommsVideoStudio';
import { CommsVoiceSip } from './comms/CommsVoiceSip';
import { CommsLiveStream } from './comms/CommsLiveStream';
import { CommsDeveloperConsole } from './comms/CommsDeveloperConsole';
import { CommsSecurityDeployment } from './comms/CommsSecurityDeployment';

const NAV_ITEMS: Array<{
  id: CommsTabId;
  label: string;
  subtitle: string;
  icon: React.ElementType;
  colorClass: string;
}> = [
  {
    id: 'overview',
    label: 'Command Center',
    subtitle: 'Telemetry & protocols',
    icon: Activity,
    colorClass: 'text-emerald-500',
  },
  {
    id: 'messaging',
    label: 'In-App Chat',
    subtitle: 'Channels, E2EE & AI',
    icon: MessageSquare,
    colorClass: 'text-sky-500',
  },
  {
    id: 'video',
    label: 'Video Studio',
    subtitle: 'WebRTC & recording',
    icon: Video,
    colorClass: 'text-violet-500',
  },
  {
    id: 'voice',
    label: 'Voice & SIP',
    subtitle: 'Softphone & trunks',
    icon: PhoneCall,
    colorClass: 'text-indigo-500',
  },
  {
    id: 'livestream',
    label: 'Live Broadcast',
    subtitle: 'WHIP & LL-HLS',
    icon: Radio,
    colorClass: 'text-rose-500',
  },
  {
    id: 'developer',
    label: 'SDKs & Webhooks',
    subtitle: 'UI Kits & HMAC stream',
    icon: Code2,
    colorClass: 'text-amber-500',
  },
  {
    id: 'security',
    label: 'Security & Deploy',
    subtitle: 'Moderation & Helm',
    icon: ShieldCheck,
    colorClass: 'text-teal-500',
  },
];

export const CommunicationHubView: React.FC = () => {
  const [activeTab, setActiveTab] = useState<CommsTabId>('overview');

  const {
    socketStatus,
    latencyMs,
    selfUserId,
    selfName,
    channels,
    messagesByChannel,
    users,
    typingByChannel,
    callLogs,
    sipTrunks,
    liveStream,
    webhooks,
    stats,
    addRtcListener,
    sendMessage,
    markChannelRead,
    toggleReaction,
    editMessage,
    deleteMessage,
    pinMessage,
    setTyping,
    createChannel,
    updateChannel,
    setPresence,
    logCall,
    updateSipTrunk,
    updateLiveStream,
    setWatchingStream,
    sendStreamReaction,
    sendRtcJoin,
    sendRtcLeave,
    sendRtcSignal,
    syncState,
  } = useCommsSocket();

  const currentTabMeta = useMemo(
    () => NAV_ITEMS.find((n) => n.id === activeTab) || NAV_ITEMS[0],
    [activeTab]
  );

  const broadcastMessages = useMemo(() => {
    return messagesByChannel['ch-general'] || [];
  }, [messagesByChannel]);

  return (
    <div className="flex-grow flex h-full w-full overflow-hidden bg-app text-primary">
      {/* Desktop Left Workspace Rail (240px) */}
      <aside className="hidden lg:flex w-60 shrink-0 flex-col border-r border-slate-200 dark:border-slate-800 bg-surface">
        <div className="px-4 py-4 border-b border-slate-200 dark:border-slate-800">
          <div className="text-[11px] font-mono uppercase tracking-wider text-tertiary">
            SamvadSetu CPaaS
          </div>
          <div className="text-base font-bold tracking-tight text-primary mt-0.5">
            BCloudAI Connect
          </div>
          <div className="text-xs text-secondary mt-1 truncate">
            Session: <span className="font-mono">{selfName}</span>
          </div>
        </div>

        <nav className="flex-1 overflow-y-auto p-2.5 space-y-1">
          {NAV_ITEMS.map((item) => {
            const Icon = item.icon;
            const active = activeTab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => setActiveTab(item.id)}
                className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-left transition-colors ${
                  active
                    ? 'bg-slate-900 dark:bg-white text-white dark:text-slate-900'
                    : 'text-secondary hover:text-primary hover:bg-slate-100 dark:hover:bg-slate-800/60'
                }`}
              >
                <span className={`icon-jewel-badge p-1.5 rounded-lg shrink-0 ${active ? 'bg-white/15' : 'bg-white dark:bg-slate-800'}`}>
                  <Icon className={`w-4 h-4 icon-crisp-glow ${item.colorClass}`} />
                </span>
                <div className="min-w-0">
                  <div className="text-xs font-semibold truncate">{item.label}</div>
                  <div
                    className={`text-[11px] truncate ${
                      active ? 'opacity-75' : 'text-tertiary'
                    }`}
                  >
                    {item.subtitle}
                  </div>
                </div>
              </button>
            );
          })}
        </nav>

        <div className="p-3.5 border-t border-slate-200 dark:border-slate-800 space-y-2 text-xs">
          <div className="flex items-center justify-between">
            <span className="text-secondary">Transport</span>
            <span
              className={`font-mono font-medium ${
                socketStatus === 'connected'
                  ? 'text-emerald-600 dark:text-emerald-400'
                  : 'text-amber-600 dark:text-amber-400'
              }`}
            >
              {socketStatus}
            </span>
          </div>
          <div className="flex items-center justify-between">
            <span className="text-secondary">Socket Latency</span>
            <span className="font-mono tabular-nums text-primary">{latencyMs} ms</span>
          </div>
          <button
            onClick={syncState}
            className="w-full mt-1 inline-flex items-center justify-center gap-1.5 px-2.5 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 text-xs font-medium text-primary hover:bg-slate-50 dark:hover:bg-slate-800"
          >
            <RefreshCw className="w-3 h-3" />
            <span>Sync State</span>
          </button>
        </div>
      </aside>

      {/* Main Content Shell */}
      <div className="flex-1 flex flex-col min-w-0 overflow-hidden">
        {/* Top Utility & Mobile Navigation Bar */}
        <div className="shrink-0 bg-surface border-b border-slate-200 dark:border-slate-800 px-4 lg:px-6 py-3 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2 text-xs">
            <span className="text-tertiary">BCloudAI Connect</span>
            <span className="text-tertiary">/</span>
            <span className="font-semibold text-primary">{currentTabMeta.label}</span>
          </div>

          <div className="flex items-center gap-3 text-xs">
            <div className="flex items-center gap-1.5 font-mono text-secondary">
              <Wifi className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400" />
              <span className="tabular-nums">{stats.activeSockets} sockets</span>
              <span>·</span>
              <span className="tabular-nums">{latencyMs} ms</span>
            </div>
          </div>

          {/* Mobile/Tablet Horizontal Module Tabs */}
          <div className="w-full lg:hidden flex items-center gap-1.5 overflow-x-auto pb-1">
            {NAV_ITEMS.map((item) => {
              const Icon = item.icon;
              const active = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => setActiveTab(item.id)}
                  className={`whitespace-nowrap shrink-0 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold border ${
                    active
                      ? 'bg-slate-900 dark:bg-white text-white dark:text-slate-900 border-slate-900 dark:border-white'
                      : 'border-slate-200 dark:border-slate-700 text-secondary'
                  }`}
                >
                  <Icon className="w-3.5 h-3.5" />
                  <span>{item.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Scrollable Workspace Content */}
        <div className="flex-1 overflow-y-auto p-4 lg:p-6">
          <div className="max-w-[1440px] mx-auto">
            {activeTab === 'overview' && (
              <CommsOverview
                socketStatus={socketStatus}
                latencyMs={latencyMs}
                stats={stats}
                users={users}
                liveStream={liveStream}
                onNavigate={setActiveTab}
              />
            )}

            {activeTab === 'messaging' && (
              <CommsMessaging
                selfUserId={selfUserId}
                channels={channels}
                messagesByChannel={messagesByChannel}
                users={users}
                typingByChannel={typingByChannel}
                onSendMessage={sendMessage}
                onMarkRead={markChannelRead}
                onReact={toggleReaction}
                onEdit={editMessage}
                onDelete={deleteMessage}
                onPin={pinMessage}
                onTyping={setTyping}
                onCreateChannel={createChannel}
                onUpdateChannel={updateChannel}
                onSetPresence={setPresence}
              />
            )}

            {activeTab === 'video' && (
              <CommsVideoStudio
                selfUserId={selfUserId}
                selfName={selfName}
                addRtcListener={addRtcListener}
                sendRtcJoin={sendRtcJoin}
                sendRtcLeave={sendRtcLeave}
                sendRtcSignal={sendRtcSignal}
                onLogCall={logCall}
              />
            )}

            {activeTab === 'voice' && (
              <CommsVoiceSip
                selfName={selfName}
                callLogs={callLogs}
                sipTrunks={sipTrunks}
                onLogCall={logCall}
                onUpdateSipTrunk={updateSipTrunk}
              />
            )}

            {activeTab === 'livestream' && (
              <CommsLiveStream
                selfName={selfName}
                liveStream={liveStream}
                broadcastMessages={broadcastMessages}
                addRtcListener={addRtcListener}
                onUpdateStream={updateLiveStream}
                onSetWatching={setWatchingStream}
                onSendReaction={sendStreamReaction}
                onSendChat={(text) =>
                  sendMessage({
                    channelId: 'ch-general',
                    text: `[Live Stage] ${text}`,
                  })
                }
              />
            )}

            {activeTab === 'developer' && (
              <CommsDeveloperConsole webhooks={webhooks} />
            )}

            {activeTab === 'security' && <CommsSecurityDeployment />}
          </div>
        </div>
      </div>
    </div>
  );
};
