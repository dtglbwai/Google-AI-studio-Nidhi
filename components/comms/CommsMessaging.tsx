import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  Bot,
  Check,
  CheckCheck,
  Clock,
  Edit3,
  Eye,
  EyeOff,
  FileText,
  KeyRound,
  Languages,
  Lock,
  MessageSquare,
  Paperclip,
  Pin,
  Plus,
  Reply,
  Search,
  Send,
  ShieldAlert,
  ShieldCheck,
  Smile,
  Sparkles,
  Trash2,
  Unlock,
  Users,
  X,
} from 'lucide-react';
import type {
  ChannelType,
  CommsAttachment,
  CommsChannel,
  CommsMessage,
  CommsUser,
  ModerationResult,
  PresenceStatus,
} from '../../types/comms';
import { decryptMessageText } from '../../hooks/useCommsSocket';

interface CommsMessagingProps {
  selfUserId: string;
  channels: CommsChannel[];
  messagesByChannel: Record<string, CommsMessage[]>;
  users: CommsUser[];
  typingByChannel: Record<string, string[]>;
  onSendMessage: (opts: {
    channelId: string;
    text: string;
    e2eeEnabled?: boolean;
    e2eePassphrase?: string;
    attachment?: CommsAttachment;
    replyToId?: string;
    replyPreview?: string;
    ttlSeconds?: number;
    moderationFlag?: CommsMessage['moderationFlag'];
  }) => Promise<void>;
  onMarkRead: (channelId: string, messageId?: string) => void;
  onReact: (channelId: string, messageId: string, emoji: string) => void;
  onEdit: (channelId: string, messageId: string, text: string) => void;
  onDelete: (channelId: string, messageId: string) => void;
  onPin: (channelId: string, messageId: string) => void;
  onTyping: (channelId: string, active: boolean) => void;
  onCreateChannel: (data: {
    name: string;
    type: ChannelType;
    description?: string;
    e2eeEnabled?: boolean;
    ttlSeconds?: number;
  }) => void;
  onUpdateChannel: (data: {
    channelId: string;
    e2eeEnabled?: boolean;
    ttlSeconds?: number;
  }) => void;
  onSetPresence: (status: PresenceStatus) => void;
}

const REACTION_EMOJIS = ['👍', '🚀', '✅', '❤️', '👏'];
const LANGUAGES = ['Hindi', 'Spanish', 'French', 'German', 'Japanese', 'Arabic'];

export const CommsMessaging: React.FC<CommsMessagingProps> = ({
  selfUserId,
  channels,
  messagesByChannel,
  users,
  typingByChannel,
  onSendMessage,
  onMarkRead,
  onReact,
  onEdit,
  onDelete,
  onPin,
  onTyping,
  onCreateChannel,
  onUpdateChannel,
  onSetPresence,
}) => {
  const [selectedChannelId, setSelectedChannelId] = useState<string>('ch-general');
  const [channelFilter, setChannelFilter] = useState('');
  const [draft, setDraft] = useState('');
  const [replyTo, setReplyTo] = useState<CommsMessage | null>(null);
  const [editingMsgId, setEditingMsgId] = useState<string | null>(null);
  const [editingText, setEditingText] = useState('');
  const [pendingAttachment, setPendingAttachment] = useState<CommsAttachment | undefined>();
  const [showNewChannel, setShowNewChannel] = useState(false);
  const [newChannelName, setNewChannelName] = useState('');
  const [newChannelType, setNewChannelType] = useState<ChannelType>('group');
  const [newChannelE2EE, setNewChannelE2EE] = useState(false);

  // E2EE decryption cache & inspector
  const [decryptedMap, setDecryptedMap] = useState<Record<string, string>>({});
  const [showCiphertext, setShowCiphertext] = useState(false);
  const [e2eePassphrase, setE2eePassphrase] = useState('bcloudai-zero-trust-mesh-2026');

  // AI Copilot state
  const [targetLang, setTargetLang] = useState('Hindi');
  const [translatedMap, setTranslatedMap] = useState<Record<string, string>>({});
  const [smartReplies, setSmartReplies] = useState<string[]>([]);
  const [summaryData, setSummaryData] = useState<{
    summary: string;
    actionItems: string[];
  } | null>(null);
  const [moderationCheck, setModerationCheck] = useState<ModerationResult | null>(null);
  const [aiBusy, setAiBusy] = useState<string | null>(null);
  const [aiError, setAiError] = useState<string | null>(null);

  const fileInputRef = useRef<HTMLInputElement>(null);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const typingTimerRef = useRef<number | null>(null);

  const activeChannel = useMemo(
    () => channels.find((c) => c.id === selectedChannelId) || channels[0],
    [channels, selectedChannelId]
  );

  const activeMessages = useMemo(
    () => (activeChannel ? messagesByChannel[activeChannel.id] || [] : []),
    [messagesByChannel, activeChannel]
  );

  const selfUser = useMemo(
    () => users.find((u) => u.id === selfUserId),
    [users, selfUserId]
  );

  // Mark channel read when opened or new messages arrive
  useEffect(() => {
    if (!activeChannel) return;
    const hasUnread = activeMessages.some((m) => !m.readBy.includes(selfUserId));
    if (hasUnread) {
      onMarkRead(activeChannel.id);
    }
  }, [activeChannel, activeMessages, selfUserId, onMarkRead]);

  // Decrypt E2EE messages client-side via Web Crypto AES-256-GCM
  useEffect(() => {
    let cancelled = false;
    const decryptAll = async () => {
      if (!activeChannel) return;
      const encryptedMsgs = activeMessages.filter(
        (m) => m.encrypted && m.ciphertext && m.iv && !m.deleted
      );
      if (encryptedMsgs.length === 0) return;

      const updates: Record<string, string> = {};
      for (const m of encryptedMsgs) {
        if (m.ciphertext && m.iv) {
          updates[`${m.id}:${e2eePassphrase}`] = await decryptMessageText(
            m.ciphertext,
            m.iv,
            activeChannel.id,
            e2eePassphrase
          );
        }
      }
      if (!cancelled) {
        setDecryptedMap((prev) => ({ ...prev, ...updates }));
      }
    };
    decryptAll();
    return () => {
      cancelled = true;
    };
  }, [activeMessages, activeChannel, e2eePassphrase]);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [activeMessages.length, selectedChannelId]);

  const filteredChannels = useMemo(() => {
    const q = channelFilter.trim().toLowerCase();
    if (!q) return channels;
    return channels.filter(
      (c) =>
        c.name.toLowerCase().includes(q) ||
        c.type.toLowerCase().includes(q)
    );
  }, [channels, channelFilter]);

  const typingUserIds = activeChannel ? typingByChannel[activeChannel.id] || [] : [];
  const typingNames = typingUserIds
    .map((id) => users.find((u) => u.id === id)?.name || 'Participant')
    .join(', ');

  const pinnedMessages = activeMessages.filter((m) => m.pinned && !m.deleted);

  const handleDraftChange = (val: string) => {
    setDraft(val);
    setModerationCheck(null);
    if (!activeChannel) return;
    onTyping(activeChannel.id, val.trim().length > 0);
    if (typingTimerRef.current) clearTimeout(typingTimerRef.current);
    if (val.trim().length > 0) {
      typingTimerRef.current = window.setTimeout(() => {
        onTyping(activeChannel.id, false);
      }, 2200);
    }
  };

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      setPendingAttachment({
        id: `att-${Date.now()}`,
        name: file.name,
        mimeType: file.type || 'application/octet-stream',
        size: file.size,
        dataUrl: typeof reader.result === 'string' ? reader.result : undefined,
      });
    };
    reader.readAsDataURL(file);
    e.target.value = '';
  };

  const handleSend = async () => {
    if (!activeChannel || (!draft.trim() && !pendingAttachment)) return;
    await onSendMessage({
      channelId: activeChannel.id,
      text: draft.trim(),
      e2eeEnabled: activeChannel.e2eeEnabled,
      e2eePassphrase,
      attachment: pendingAttachment,
      replyToId: replyTo?.id,
      replyPreview: replyTo
        ? `${replyTo.senderName}: ${
            (replyTo.encrypted
              ? decryptedMap[`${replyTo.id}:${e2eePassphrase}`]
              : replyTo.text) || ''
          }`.slice(0, 72)
        : undefined,
      ttlSeconds: activeChannel.ttlSeconds,
      moderationFlag: moderationCheck
        ? { riskLevel: moderationCheck.riskLevel, reason: moderationCheck.reason }
        : undefined,
    });
    setDraft('');
    setPendingAttachment(undefined);
    setReplyTo(null);
    setModerationCheck(null);
    onTyping(activeChannel.id, false);
  };

  const callCommsAi = async (
    mode: 'moderate' | 'translate' | 'smart-reply' | 'summarize',
    payload: Record<string, unknown>,
    messageId?: string
  ) => {
    setAiBusy(mode + (messageId || ''));
    setAiError(null);
    try {
      const res = await fetch('/api/comms/ai', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ mode, ...payload }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'AI service error');

      if (mode === 'moderate') {
        setModerationCheck(data as ModerationResult);
      } else if (mode === 'translate' && messageId) {
        setTranslatedMap((prev) => ({
          ...prev,
          [messageId]: `${data.targetLanguage}: ${data.translatedText}`,
        }));
      } else if (mode === 'smart-reply') {
        setSmartReplies(data.suggestions || []);
      } else if (mode === 'summarize') {
        setSummaryData(data);
      }
    } catch (err: any) {
      setAiError(err.message || 'Failed to reach BCloudAI AI engine.');
    } finally {
      setAiBusy(null);
    }
  };

  const getDisplayText = (msg: CommsMessage): string => {
    if (msg.deleted) return msg.text;
    if (msg.encrypted) {
      if (showCiphertext && msg.ciphertext) return msg.ciphertext;
      return decryptedMap[`${msg.id}:${e2eePassphrase}`] || msg.text;
    }
    return msg.text;
  };

  const handleCreateChannelSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newChannelName.trim()) return;
    onCreateChannel({
      name: newChannelName.trim(),
      type: newChannelType,
      e2eeEnabled: newChannelE2EE,
    });
    setNewChannelName('');
    setNewChannelE2EE(false);
    setShowNewChannel(false);
  };

  const statusDotColor = (status: PresenceStatus) => {
    switch (status) {
      case 'online':
        return 'bg-emerald-500';
      case 'busy':
        return 'bg-rose-500';
      case 'away':
        return 'bg-amber-500';
      default:
        return 'bg-slate-400';
    }
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 h-[calc(100vh-13rem)] min-h-[600px]">
      {/* Pane 1: Channels & Directory */}
      <aside className="lg:col-span-3 bg-surface border border-slate-200 dark:border-slate-800 rounded-xl flex flex-col overflow-hidden">
        <div className="p-3.5 border-b border-slate-200 dark:border-slate-800 space-y-2.5">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold uppercase tracking-wider text-secondary">
              Channels ({channels.length})
            </span>
            <button
              onClick={() => setShowNewChannel((v) => !v)}
              className="whitespace-nowrap shrink-0 inline-flex items-center gap-1 px-2 py-1 rounded-md border border-slate-200 dark:border-slate-700 text-xs font-medium text-primary hover:bg-slate-50 dark:hover:bg-slate-800"
            >
              <Plus className="w-3.5 h-3.5" />
              <span>New</span>
            </button>
          </div>
          <div className="relative">
            <Search className="w-3.5 h-3.5 text-tertiary absolute left-2.5 top-2.5" />
            <input
              type="text"
              value={channelFilter}
              onChange={(e) => setChannelFilter(e.target.value)}
              placeholder="Search channels..."
              className="w-full pl-8 pr-2.5 py-1.5 text-xs rounded-lg border border-slate-200 dark:border-slate-700 bg-transparent text-primary focus:outline-none focus:border-slate-400"
            />
          </div>
        </div>

        {showNewChannel && (
          <form
            onSubmit={handleCreateChannelSubmit}
            className="p-3 border-b border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900/50 space-y-2"
          >
            <input
              type="text"
              value={newChannelName}
              onChange={(e) => setNewChannelName(e.target.value)}
              placeholder="Channel or DM title"
              className="w-full px-2.5 py-1.5 text-xs rounded-md border border-slate-200 dark:border-slate-700 bg-surface text-primary"
              required
            />
            <div className="flex items-center gap-2">
              <select
                value={newChannelType}
                onChange={(e) => setNewChannelType(e.target.value as ChannelType)}
                className="flex-1 px-2 py-1 text-xs rounded-md border border-slate-200 dark:border-slate-700 bg-surface text-primary"
              >
                <option value="group">Group</option>
                <option value="direct">1:1 Direct</option>
                <option value="support">Support Queue</option>
                <option value="broadcast">Broadcast</option>
              </select>
              <label className="inline-flex items-center gap-1 text-xs text-secondary cursor-pointer">
                <input
                  type="checkbox"
                  checked={newChannelE2EE}
                  onChange={(e) => setNewChannelE2EE(e.target.checked)}
                />
                <span>E2EE</span>
              </label>
            </div>
            <div className="flex justify-end gap-1.5">
              <button
                type="button"
                onClick={() => setShowNewChannel(false)}
                className="px-2.5 py-1 text-xs text-secondary hover:text-primary"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="px-2.5 py-1 rounded-md bg-slate-900 dark:bg-white text-white dark:text-slate-900 text-xs font-semibold"
              >
                Create
              </button>
            </div>
          </form>
        )}

        <div className="flex-1 overflow-y-auto divide-y divide-slate-100 dark:divide-slate-800/70">
          {filteredChannels.map((ch) => {
            const active = activeChannel?.id === ch.id;
            const msgs = messagesByChannel[ch.id] || [];
            const unread = msgs.filter((m) => !m.readBy.includes(selfUserId)).length;
            return (
              <button
                key={ch.id}
                onClick={() => {
                  setSelectedChannelId(ch.id);
                  setSummaryData(null);
                  setSmartReplies([]);
                }}
                className={`w-full text-left px-3.5 py-3 transition-colors ${
                  active
                    ? 'bg-slate-100 dark:bg-slate-800/80'
                    : 'hover:bg-slate-50 dark:hover:bg-slate-800/40'
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-semibold text-primary truncate flex items-center gap-1.5">
                    {ch.e2eeEnabled && (
                      <Lock className="w-3 h-3 text-emerald-600 dark:text-emerald-400 shrink-0" />
                    )}
                    <span className="truncate">{ch.name}</span>
                  </span>
                  {unread > 0 && (
                    <span className="font-mono text-[11px] font-semibold px-1.5 py-0.5 rounded bg-slate-900 dark:bg-white text-white dark:text-slate-900">
                      {unread}
                    </span>
                  )}
                </div>
                <div className="flex items-center justify-between mt-1 text-[11px] text-tertiary">
                  <span className="uppercase">{ch.type}</span>
                  <span className="font-mono">{msgs.length} msgs</span>
                </div>
              </button>
            );
          })}
        </div>

        {/* Presence & Active Members */}
        <div className="p-3 border-t border-slate-200 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-900/40 space-y-2">
          <div className="flex items-center justify-between">
            <span className="text-[11px] font-semibold uppercase tracking-wider text-secondary">
              Your Status
            </span>
            <select
              value={selfUser?.status || 'online'}
              onChange={(e) => onSetPresence(e.target.value as PresenceStatus)}
              className="text-xs px-2 py-0.5 rounded border border-slate-200 dark:border-slate-700 bg-surface text-primary"
            >
              <option value="online">Online</option>
              <option value="busy">Busy</option>
              <option value="away">Away</option>
              <option value="offline">Appear Offline</option>
            </select>
          </div>
          <div className="max-h-24 overflow-y-auto space-y-1">
            {users.slice(0, 6).map((u) => (
              <div key={u.id} className="flex items-center justify-between text-xs">
                <div className="flex items-center gap-2 truncate">
                  <span className={`w-2 h-2 rounded-full shrink-0 ${statusDotColor(u.status)}`} />
                  <span className="text-primary truncate">
                    {u.name}
                    {u.id === selfUserId ? ' (You)' : ''}
                  </span>
                </div>
                <span className="text-[11px] text-tertiary">{u.device}</span>
              </div>
            ))}
          </div>
        </div>
      </aside>

      {/* Pane 2: Active Conversation */}
      <section className="lg:col-span-6 bg-surface border border-slate-200 dark:border-slate-800 rounded-xl flex flex-col overflow-hidden">
        {activeChannel ? (
          <>
            {/* Channel Header */}
            <div className="px-4 py-3 border-b border-slate-200 dark:border-slate-800 flex flex-wrap items-center justify-between gap-2">
              <div className="min-w-0">
                <div className="flex items-center gap-2">
                  <h3 className="text-sm font-semibold text-primary truncate">
                    {activeChannel.name}
                  </h3>
                  <span className="text-[11px] font-mono uppercase text-tertiary">
                    · {activeChannel.type}
                  </span>
                </div>
                <p className="text-xs text-secondary truncate">{activeChannel.description}</p>
              </div>

              <div className="flex items-center gap-2">
                <button
                  onClick={() =>
                    onUpdateChannel({
                      channelId: activeChannel.id,
                      e2eeEnabled: !activeChannel.e2eeEnabled,
                    })
                  }
                  className={`whitespace-nowrap shrink-0 inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md border text-xs font-medium transition-colors ${
                    activeChannel.e2eeEnabled
                      ? 'border-emerald-500/40 bg-emerald-500/10 text-emerald-700 dark:text-emerald-300'
                      : 'border-slate-200 dark:border-slate-700 text-secondary hover:text-primary'
                  }`}
                  title="Toggle client-side AES-256-GCM encryption"
                >
                  {activeChannel.e2eeEnabled ? (
                    <Lock className="w-3.5 h-3.5" />
                  ) : (
                    <Unlock className="w-3.5 h-3.5" />
                  )}
                  <span>{activeChannel.e2eeEnabled ? 'E2EE On' : 'E2EE Off'}</span>
                </button>

                <select
                  value={activeChannel.ttlSeconds}
                  onChange={(e) =>
                    onUpdateChannel({
                      channelId: activeChannel.id,
                      ttlSeconds: Number(e.target.value),
                    })
                  }
                  title="Disappearing message retention timer"
                  className="text-xs px-2 py-1 rounded-md border border-slate-200 dark:border-slate-700 bg-surface text-primary"
                >
                  <option value={0}>Retain Forever</option>
                  <option value={30}>TTL 30s</option>
                  <option value={300}>TTL 5m</option>
                  <option value={3600}>TTL 1h</option>
                </select>

                {activeChannel.e2eeEnabled && (
                  <button
                    onClick={() => setShowCiphertext((v) => !v)}
                    className="p-1.5 rounded-md border border-slate-200 dark:border-slate-700 text-secondary hover:text-primary"
                    title={showCiphertext ? 'Show decrypted text' : 'Inspect wire ciphertext'}
                  >
                    {showCiphertext ? (
                      <EyeOff className="w-3.5 h-3.5" />
                    ) : (
                      <Eye className="w-3.5 h-3.5" />
                    )}
                  </button>
                )}
              </div>
            </div>

            {/* Pinned Bar */}
            {pinnedMessages.length > 0 && (
              <div className="px-4 py-2 bg-amber-500/10 border-b border-amber-500/20 flex items-center justify-between text-xs">
                <div className="flex items-center gap-2 truncate text-amber-800 dark:text-amber-200">
                  <Pin className="w-3.5 h-3.5 shrink-0" />
                  <span className="font-semibold">Pinned:</span>
                  <span className="truncate">{getDisplayText(pinnedMessages[0])}</span>
                </div>
                <span className="font-mono text-[11px] text-amber-700 dark:text-amber-300 shrink-0">
                  {pinnedMessages.length} pinned
                </span>
              </div>
            )}

            {/* Message Thread */}
            <div className="flex-1 overflow-y-auto p-4 space-y-3">
              {activeMessages.length === 0 ? (
                <div className="h-full flex flex-col items-center justify-center text-center text-secondary py-12">
                  <MessageSquare className="w-8 h-8 text-tertiary mb-2" />
                  <p className="text-sm font-medium text-primary">No messages yet</p>
                  <p className="text-xs text-tertiary mt-1 max-w-xs">
                    Send a message below—multi-tab WebSocket sync, delivery receipts, and optional
                    AES-256-GCM encryption are active.
                  </p>
                </div>
              ) : (
                activeMessages.map((msg) => {
                  const isMine = msg.senderId === selfUserId;
                  const displayText = getDisplayText(msg);
                  const translated = translatedMap[msg.id];
                  const isEditing = editingMsgId === msg.id;

                  return (
                    <div
                      key={msg.id}
                      className={`flex flex-col ${isMine ? 'items-end' : 'items-start'}`}
                    >
                      <div
                        className={`max-w-[85%] rounded-xl px-3.5 py-2.5 border ${
                          isMine
                            ? 'bg-slate-900 dark:bg-slate-800 text-white border-slate-900 dark:border-slate-700'
                            : 'bg-slate-50 dark:bg-slate-900/70 text-primary border-slate-200 dark:border-slate-800'
                        }`}
                      >
                        <div className="flex items-center justify-between gap-4 text-[11px] mb-1">
                          <span className={`font-semibold ${isMine ? 'text-slate-200' : 'text-primary'}`}>
                            {msg.senderName}
                          </span>
                          <div className="flex items-center gap-1.5 font-mono tabular-nums opacity-70">
                            {msg.encrypted && <Lock className="w-3 h-3 text-emerald-400" />}
                            {msg.expiresAt && <Clock className="w-3 h-3 text-amber-400" />}
                            <span>
                              {new Date(msg.createdAt).toLocaleTimeString([], {
                                hour: '2-digit',
                                minute: '2-digit',
                              })}
                            </span>
                            {isMine &&
                              (msg.readBy.length > 1 || msg.status === 'read' ? (
                                <CheckCheck className="w-3.5 h-3.5 text-emerald-400" />
                              ) : (
                                <Check className="w-3.5 h-3.5" />
                              ))}
                          </div>
                        </div>

                        {msg.replyPreview && !msg.deleted && (
                          <div
                            className={`text-[11px] px-2 py-1 rounded mb-1.5 border ${
                              isMine
                                ? 'border-white/15 bg-white/5 text-slate-300'
                                : 'border-slate-200 dark:border-slate-700 bg-surface text-secondary'
                            }`}
                          >
                            ↩ {msg.replyPreview}
                          </div>
                        )}

                        {isEditing ? (
                          <div className="flex items-center gap-1.5 mt-1">
                            <input
                              type="text"
                              value={editingText}
                              onChange={(e) => setEditingText(e.target.value)}
                              className="px-2 py-1 text-xs rounded bg-surface text-primary border border-slate-300 dark:border-slate-600"
                            />
                            <button
                              onClick={() => {
                                if (editingText.trim()) {
                                  onEdit(activeChannel.id, msg.id, editingText.trim());
                                }
                                setEditingMsgId(null);
                              }}
                              className="px-2 py-1 text-xs font-semibold rounded bg-emerald-600 text-white"
                            >
                              Save
                            </button>
                            <button
                              onClick={() => setEditingMsgId(null)}
                              className="px-2 py-1 text-xs text-slate-400"
                            >
                              Cancel
                            </button>
                          </div>
                        ) : (
                          <p
                            className={`text-xs leading-relaxed break-words whitespace-pre-wrap ${
                              msg.deleted ? 'italic opacity-60' : ''
                            } ${showCiphertext && msg.encrypted ? 'font-mono text-[11px]' : ''}`}
                          >
                            {displayText}
                            {msg.edited && !msg.deleted && (
                              <span className="ml-1.5 text-[10px] opacity-60">(edited)</span>
                            )}
                          </p>
                        )}

                        {msg.attachment && !msg.deleted && (
                          <div className="mt-2 pt-2 border-t border-white/10 dark:border-slate-700">
                            {msg.attachment.mimeType.startsWith('image/') &&
                            msg.attachment.dataUrl ? (
                              <img
                                src={msg.attachment.dataUrl}
                                alt={msg.attachment.name}
                                className="max-h-44 rounded-lg border border-white/20 object-cover"
                              />
                            ) : (
                              <div className="flex items-center gap-2 text-xs">
                                <FileText className="w-3.5 h-3.5" />
                                <span className="truncate">{msg.attachment.name}</span>
                                <span className="font-mono text-[10px] opacity-70">
                                  ({Math.max(1, Math.round(msg.attachment.size / 1024))} KB)
                                </span>
                              </div>
                            )}
                          </div>
                        )}

                        {translated && (
                          <div
                            className={`mt-1.5 pt-1.5 border-t text-[11px] ${
                              isMine
                                ? 'border-white/10 text-emerald-300'
                                : 'border-slate-200 dark:border-slate-700 text-emerald-700 dark:text-emerald-300'
                            }`}
                          >
                            {translated}
                          </div>
                        )}

                        {msg.reactions.length > 0 && (
                          <div className="flex flex-wrap gap-1 mt-2">
                            {msg.reactions.map((r) => (
                              <button
                                key={r.emoji}
                                onClick={() => onReact(activeChannel.id, msg.id, r.emoji)}
                                className={`px-1.5 py-0.5 rounded text-[11px] font-mono border ${
                                  isMine
                                    ? 'border-white/20 bg-white/10 text-white'
                                    : 'border-slate-200 dark:border-slate-700 bg-surface text-primary'
                                }`}
                              >
                                {r.emoji} {r.userIds.length}
                              </button>
                            ))}
                          </div>
                        )}
                      </div>

                      {/* Quick Action Row */}
                      {!msg.deleted && (
                        <div className="flex items-center gap-1 mt-1 px-1 text-[11px] text-tertiary">
                          {REACTION_EMOJIS.slice(0, 3).map((em) => (
                            <button
                              key={em}
                              onClick={() => onReact(activeChannel.id, msg.id, em)}
                              className="hover:scale-110 transition-transform px-0.5"
                              title={`React ${em}`}
                            >
                              {em}
                            </button>
                          ))}
                          <button
                            onClick={() => setReplyTo(msg)}
                            className="p-1 hover:text-primary"
                            title="Reply"
                          >
                            <Reply className="w-3 h-3" />
                          </button>
                          <button
                            onClick={() => onPin(activeChannel.id, msg.id)}
                            className="p-1 hover:text-primary"
                            title="Pin message"
                          >
                            <Pin className="w-3 h-3" />
                          </button>
                          <button
                            onClick={() =>
                              callCommsAi(
                                'translate',
                                { text: displayText, targetLanguage: targetLang },
                                msg.id
                              )
                            }
                            className="p-1 hover:text-primary inline-flex items-center gap-0.5"
                            title={`Translate to ${targetLang}`}
                          >
                            <Languages className="w-3 h-3" />
                          </button>
                          {isMine && (
                            <>
                              <button
                                onClick={() => {
                                  setEditingMsgId(msg.id);
                                  setEditingText(displayText);
                                }}
                                className="p-1 hover:text-primary"
                                title="Edit"
                              >
                                <Edit3 className="w-3 h-3" />
                              </button>
                              <button
                                onClick={() => onDelete(activeChannel.id, msg.id)}
                                className="p-1 hover:text-rose-500"
                                title="Delete"
                              >
                                <Trash2 className="w-3 h-3" />
                              </button>
                            </>
                          )}
                        </div>
                      )}
                    </div>
                  );
                })
              )}
              <div ref={messagesEndRef} />
            </div>

            {/* Typing indicator */}
            {typingNames && (
              <div className="px-4 py-1 text-[11px] text-secondary border-t border-slate-100 dark:border-slate-800/60">
                {typingNames} is typing...
              </div>
            )}

            {/* Moderation Warning Strip */}
            {moderationCheck && (
              <div
                className={`px-4 py-2 border-t text-xs flex flex-wrap items-center justify-between gap-2 ${
                  moderationCheck.allowed
                    ? 'bg-emerald-500/10 border-emerald-500/20 text-emerald-700 dark:text-emerald-300'
                    : 'bg-rose-500/10 border-rose-500/20 text-rose-700 dark:text-rose-300'
                }`}
              >
                <div className="flex items-center gap-2">
                  {moderationCheck.allowed ? (
                    <ShieldCheck className="w-4 h-4 shrink-0" />
                  ) : (
                    <ShieldAlert className="w-4 h-4 shrink-0" />
                  )}
                  <span>
                    <strong>Policy: {moderationCheck.riskLevel.toUpperCase()}</strong> —{' '}
                    {moderationCheck.reason}
                  </span>
                </div>
                {moderationCheck.redactedText &&
                  moderationCheck.redactedText !== draft && (
                    <button
                      onClick={() => setDraft(moderationCheck.redactedText || draft)}
                      className="px-2 py-0.5 rounded bg-slate-900 dark:bg-white text-white dark:text-slate-900 font-semibold text-[11px]"
                    >
                      Apply Redaction
                    </button>
                  )}
              </div>
            )}

            {/* Smart Replies Bar */}
            {smartReplies.length > 0 && (
              <div className="px-4 py-2 border-t border-slate-200 dark:border-slate-800 flex flex-wrap gap-1.5 bg-slate-50/70 dark:bg-slate-900/40">
                {smartReplies.map((sr, i) => (
                  <button
                    key={i}
                    onClick={() => {
                      setDraft(sr);
                      setSmartReplies([]);
                    }}
                    className="text-xs px-2.5 py-1 rounded-md border border-slate-200 dark:border-slate-700 bg-surface text-primary hover:border-slate-400 transition-colors"
                  >
                    {sr}
                  </button>
                ))}
              </div>
            )}

            {/* Composer */}
            <div className="p-3 border-t border-slate-200 dark:border-slate-800 space-y-2">
              {(replyTo || pendingAttachment) && (
                <div className="flex flex-wrap items-center gap-2 text-xs">
                  {replyTo && (
                    <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded bg-slate-100 dark:bg-slate-800 text-primary">
                      <Reply className="w-3 h-3" />
                      <span>Replying to {replyTo.senderName}</span>
                      <button onClick={() => setReplyTo(null)}>
                        <X className="w-3 h-3" />
                      </button>
                    </div>
                  )}
                  {pendingAttachment && (
                    <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded bg-slate-100 dark:bg-slate-800 text-primary">
                      <Paperclip className="w-3 h-3" />
                      <span className="truncate max-w-[160px]">{pendingAttachment.name}</span>
                      <button onClick={() => setPendingAttachment(undefined)}>
                        <X className="w-3 h-3" />
                      </button>
                    </div>
                  )}
                </div>
              )}

              <div className="flex items-center gap-2">
                <input
                  ref={fileInputRef}
                  type="file"
                  className="hidden"
                  onChange={handleFileSelect}
                />
                <button
                  onClick={() => fileInputRef.current?.click()}
                  className="p-2 rounded-lg border border-slate-200 dark:border-slate-700 text-secondary hover:text-primary"
                  title="Attach file or image"
                >
                  <Paperclip className="w-4 h-4" />
                </button>
                <input
                  type="text"
                  value={draft}
                  onChange={(e) => handleDraftChange(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' && !e.shiftKey) {
                      e.preventDefault();
                      handleSend();
                    }
                  }}
                  placeholder={
                    activeChannel.e2eeEnabled
                      ? `Write AES-256-GCM encrypted message to ${activeChannel.name}...`
                      : `Message ${activeChannel.name}...`
                  }
                  className="flex-1 px-3 py-2 text-xs rounded-lg border border-slate-200 dark:border-slate-700 bg-transparent text-primary focus:outline-none focus:border-slate-400"
                />
                <button
                  onClick={() => {
                    if (draft.trim()) {
                      callCommsAi('moderate', { text: draft.trim() });
                    }
                  }}
                  disabled={!draft.trim() || aiBusy === 'moderate'}
                  className="whitespace-nowrap shrink-0 px-2.5 py-2 rounded-lg border border-slate-200 dark:border-slate-700 text-xs font-medium text-primary hover:bg-slate-50 dark:hover:bg-slate-800 disabled:opacity-40"
                  title="Scan draft for PII, toxicity & policy compliance via Gemini"
                >
                  {aiBusy === 'moderate' ? 'Scanning...' : 'Scan'}
                </button>
                <button
                  onClick={handleSend}
                  disabled={!draft.trim() && !pendingAttachment}
                  className="whitespace-nowrap shrink-0 inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-slate-900 dark:bg-white text-white dark:text-slate-900 text-xs font-semibold disabled:opacity-40"
                >
                  <Send className="w-3.5 h-3.5" />
                  <span>Send</span>
                </button>
              </div>
            </div>
          </>
        ) : null}
      </section>

      {/* Pane 3: E2EE Vault & Gemini Communication Copilot */}
      <aside className="lg:col-span-3 bg-surface border border-slate-200 dark:border-slate-800 rounded-xl flex flex-col overflow-hidden">
        <div className="p-3.5 border-b border-slate-200 dark:border-slate-800 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Bot className="w-4 h-4 text-primary" />
            <span className="text-xs font-semibold uppercase tracking-wider text-secondary">
              AI & Crypto Tools
            </span>
          </div>
          <Sparkles className="w-3.5 h-3.5 text-amber-500" />
        </div>

        <div className="flex-1 overflow-y-auto p-3.5 space-y-4">
          {aiError && (
            <div className="p-2.5 rounded-lg border border-rose-500/30 bg-rose-500/10 text-xs text-rose-700 dark:text-rose-300">
              {aiError}
            </div>
          )}

          {/* E2EE Passphrase Management */}
          <div className="p-3 rounded-lg border border-slate-200 dark:border-slate-800 space-y-2">
            <div className="flex items-center justify-between text-xs font-semibold text-primary">
              <span className="inline-flex items-center gap-1.5">
                <KeyRound className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400" />
                <span>Web Crypto AES-256-GCM</span>
              </span>
            </div>
            <p className="text-[11px] text-secondary">
              Shared secret used to derive per-channel PBKDF2 keys directly in browser memory.
            </p>
            <input
              type="password"
              value={e2eePassphrase}
              onChange={(e) => setE2eePassphrase(e.target.value)}
              className="w-full px-2.5 py-1.5 text-xs font-mono rounded border border-slate-200 dark:border-slate-700 bg-transparent text-primary"
              placeholder="Channel passphrase"
            />
          </div>

          {/* Translation Language */}
          <div className="p-3 rounded-lg border border-slate-200 dark:border-slate-800 space-y-2">
            <div className="flex items-center justify-between text-xs font-semibold text-primary">
              <span className="inline-flex items-center gap-1.5">
                <Languages className="w-3.5 h-3.5 text-blue-600 dark:text-blue-400" />
                <span>Real-Time Translator</span>
              </span>
            </div>
            <select
              value={targetLang}
              onChange={(e) => setTargetLang(e.target.value)}
              className="w-full px-2.5 py-1.5 text-xs rounded border border-slate-200 dark:border-slate-700 bg-surface text-primary"
            >
              {LANGUAGES.map((l) => (
                <option key={l} value={l}>
                  {l}
                </option>
              ))}
            </select>
            <p className="text-[11px] text-tertiary">
              Click the translate icon beneath any message to translate inline.
            </p>
          </div>

          {/* Smart Replies & Summary */}
          <div className="p-3 rounded-lg border border-slate-200 dark:border-slate-800 space-y-2.5">
            <div className="text-xs font-semibold text-primary">Thread Intelligence</div>
            <button
              onClick={() =>
                callCommsAi('smart-reply', {
                  messages: activeMessages.map((m) => ({
                    senderName: m.senderName,
                    text: getDisplayText(m),
                  })),
                })
              }
              disabled={activeMessages.length === 0 || aiBusy === 'smart-reply'}
              className="w-full py-2 px-3 rounded-lg border border-slate-200 dark:border-slate-700 text-xs font-semibold text-primary hover:bg-slate-50 dark:hover:bg-slate-800 disabled:opacity-40"
            >
              {aiBusy === 'smart-reply' ? 'Generating...' : 'Suggest Smart Replies'}
            </button>
            <button
              onClick={() =>
                callCommsAi('summarize', {
                  messages: activeMessages.map((m) => ({
                    senderName: m.senderName,
                    text: getDisplayText(m),
                  })),
                })
              }
              disabled={activeMessages.length === 0 || aiBusy === 'summarize'}
              className="w-full py-2 px-3 rounded-lg bg-slate-900 dark:bg-white text-white dark:text-slate-900 text-xs font-semibold disabled:opacity-40"
            >
              {aiBusy === 'summarize' ? 'Summarizing...' : 'Summarize Channel'}
            </button>

            {summaryData && (
              <div className="pt-2 border-t border-slate-200 dark:border-slate-800 space-y-2 text-xs">
                <div className="font-semibold text-primary">Channel Summary</div>
                <p className="text-secondary leading-relaxed">{summaryData.summary}</p>
                {summaryData.actionItems?.length > 0 && (
                  <div>
                    <div className="font-semibold text-primary mb-1">Action Items</div>
                    <ul className="space-y-1 text-secondary">
                      {summaryData.actionItems.map((item, idx) => (
                        <li key={idx} className="flex items-start gap-1.5">
                          <span className="font-mono text-emerald-600 dark:text-emerald-400">
                            •
                          </span>
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            )}
          </div>
        </div>
      </aside>
    </div>
  );
};
