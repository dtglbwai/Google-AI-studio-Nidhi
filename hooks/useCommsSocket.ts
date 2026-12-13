import { useCallback, useEffect, useRef, useState } from 'react';
import type {
  CallRecord,
  ChannelType,
  CommsAttachment,
  CommsChannel,
  CommsInitState,
  CommsMessage,
  CommsUser,
  LiveStreamState,
  PresenceStatus,
  SipTrunkConfig,
  WebhookEventRecord,
} from '../types/comms';

export type SocketStatus = 'connecting' | 'connected' | 'reconnecting' | 'disconnected';

export interface RtcSignalEvent {
  type:
    | 'rtc:room-peers'
    | 'rtc:peer-joined'
    | 'rtc:peer-left'
    | 'rtc:offer'
    | 'rtc:answer'
    | 'rtc:ice'
    | 'stream:reaction';
  payload: any;
}

const getSessionIdentity = (): { userId: string; name: string } => {
  if (typeof window === 'undefined') {
    return { userId: 'usr-operator', name: 'Enterprise Operator' };
  }
  let userId = sessionStorage.getItem('bcloudai_comms_uid');
  if (!userId) {
    const rand = Math.random().toString(36).slice(2, 7);
    userId = `usr-${rand}`;
    sessionStorage.setItem('bcloudai_comms_uid', userId);
  }
  const savedName = localStorage.getItem('bcloudai_comms_name');
  const name = savedName || `Operator ${userId.slice(-4).toUpperCase()}`;
  return { userId, name };
};

const toBase64 = (buf: ArrayBuffer | Uint8Array): string => {
  const bytes = buf instanceof Uint8Array ? buf : new Uint8Array(buf);
  let binary = '';
  for (let i = 0; i < bytes.byteLength; i++) {
    binary += String.fromCharCode(bytes[i]);
  }
  return btoa(binary);
};

const fromBase64 = (b64: string): Uint8Array => {
  const binary = atob(b64);
  const bytes = new Uint8Array(binary.length);
  for (let i = 0; i < binary.length; i++) {
    bytes[i] = binary.charCodeAt(i);
  }
  return bytes;
};

export async function deriveChannelKey(
  channelId: string,
  passphrase = 'bcloudai-zero-trust-mesh-2026'
): Promise<CryptoKey> {
  const enc = new TextEncoder();
  const baseKey = await window.crypto.subtle.importKey(
    'raw',
    enc.encode(`${passphrase}:${channelId}`),
    { name: 'PBKDF2' },
    false,
    ['deriveKey']
  );
  return window.crypto.subtle.deriveKey(
    {
      name: 'PBKDF2',
      salt: enc.encode(`bcloudai-salt-${channelId}`),
      iterations: 10000,
      hash: 'SHA-256',
    },
    baseKey,
    { name: 'AES-GCM', length: 256 },
    false,
    ['encrypt', 'decrypt']
  );
}

export async function encryptMessageText(
  plaintext: string,
  channelId: string,
  passphrase?: string
): Promise<{ ciphertext: string; iv: string }> {
  const key = await deriveChannelKey(channelId, passphrase);
  const iv = window.crypto.getRandomValues(new Uint8Array(12));
  const encoded = new TextEncoder().encode(plaintext);
  const cipherBuffer = await window.crypto.subtle.encrypt(
    { name: 'AES-GCM', iv },
    key,
    encoded
  );
  return {
    ciphertext: toBase64(cipherBuffer),
    iv: toBase64(iv),
  };
}

export async function decryptMessageText(
  ciphertext: string,
  ivB64: string,
  channelId: string,
  passphrase?: string
): Promise<string> {
  try {
    const key = await deriveChannelKey(channelId, passphrase);
    const iv = fromBase64(ivB64);
    const data = fromBase64(ciphertext);
    const decrypted = await window.crypto.subtle.decrypt(
      { name: 'AES-GCM', iv: new Uint8Array(iv) },
      key,
      new Uint8Array(data)
    );
    return new TextDecoder().decode(decrypted);
  } catch {
    return '[Encrypted payload — key mismatch or rotated secret]';
  }
}

export function useCommsSocket() {
  const identityRef = useRef(getSessionIdentity());
  const wsRef = useRef<WebSocket | null>(null);
  const queueRef = useRef<Array<{ type: string; payload?: any }>>([]);
  const reconnectAttemptRef = useRef(0);
  const reconnectTimerRef = useRef<number | null>(null);
  const rtcListenersRef = useRef<Set<(event: RtcSignalEvent) => void>>(new Set());

  const [socketStatus, setSocketStatus] = useState<SocketStatus>('connecting');
  const [latencyMs, setLatencyMs] = useState<number>(18);
  const [selfUserId, setSelfUserId] = useState<string>(identityRef.current.userId);
  const [channels, setChannels] = useState<CommsChannel[]>([]);
  const [messagesByChannel, setMessagesByChannel] = useState<Record<string, CommsMessage[]>>({});
  const [users, setUsers] = useState<CommsUser[]>([]);
  const [typingByChannel, setTypingByChannel] = useState<Record<string, string[]>>({});
  const [callLogs, setCallLogs] = useState<CallRecord[]>([]);
  const [sipTrunks, setSipTrunks] = useState<SipTrunkConfig[]>([]);
  const [liveStream, setLiveStream] = useState<LiveStreamState>({
    isLive: false,
    streamId: 'bcloud_live_94a2f1',
    title: 'BCloudAI Q4 Enterprise Townhall',
    hostName: 'Arjun Mehta',
    viewerCount: 0,
    latencyMode: 'ultra-low-webrtc',
    resolution: '1080p',
    dvrEnabled: true,
    ingestUrl: 'whip://ingest.bcloudai.in/v1/live/bcloud_live_94a2f1',
    playbackUrl: 'https://edge.bcloudai.in/ll-hls/bcloud_live_94a2f1/master.m3u8',
  });
  const [webhooks, setWebhooks] = useState<WebhookEventRecord[]>([]);
  const [stats, setStats] = useState({
    activeSockets: 1,
    totalMessages: 0,
    totalCalls: 0,
    webhookCount: 0,
  });

  const emit = useCallback((type: string, payload?: any) => {
    const ws = wsRef.current;
    const envelope = { type, payload };
    if (ws && ws.readyState === WebSocket.OPEN) {
      ws.send(JSON.stringify(envelope));
    } else {
      queueRef.current.push(envelope);
    }
  }, []);

  useEffect(() => {
    let unmounted = false;

    const connect = () => {
      if (unmounted) return;
      const proto = window.location.protocol === 'https:' ? 'wss:' : 'ws:';
      const { userId, name } = identityRef.current;
      const url = `${proto}//${window.location.host}/api/comms?userId=${encodeURIComponent(
        userId
      )}&name=${encodeURIComponent(name)}`;

      setSocketStatus(reconnectAttemptRef.current > 0 ? 'reconnecting' : 'connecting');
      const connectStarted = performance.now();
      const ws = new WebSocket(url);
      wsRef.current = ws;

      ws.onopen = () => {
        if (unmounted) {
          ws.close();
          return;
        }
        setLatencyMs(Math.max(4, Math.round(performance.now() - connectStarted)));
        reconnectAttemptRef.current = 0;
        setSocketStatus('connected');

        while (queueRef.current.length > 0) {
          const item = queueRef.current.shift();
          if (item) ws.send(JSON.stringify(item));
        }
      };

      ws.onmessage = (evt) => {
        try {
          const msg = JSON.parse(evt.data);
          const { type, payload } = msg;

          switch (type) {
            case 'init:state': {
              const init = payload as CommsInitState;
              setSelfUserId(init.selfUserId);
              setChannels(init.channels);
              setMessagesByChannel(init.messages);
              setUsers(init.users);
              setCallLogs(init.callLogs);
              setSipTrunks(init.sipTrunks);
              setLiveStream(init.liveStream);
              setWebhooks(init.webhooks);
              setStats(init.stats);
              break;
            }

            case 'presence:updated': {
              const updatedUser = payload.user as CommsUser;
              setUsers((prev) => {
                const idx = prev.findIndex((u) => u.id === updatedUser.id);
                if (idx >= 0) {
                  const next = [...prev];
                  next[idx] = updatedUser;
                  return next;
                }
                return [...prev, updatedUser];
              });
              break;
            }

            case 'channel:created': {
              const channel = payload.channel as CommsChannel;
              setChannels((prev) =>
                prev.some((c) => c.id === channel.id) ? prev : [...prev, channel]
              );
              setMessagesByChannel((prev) => ({
                ...prev,
                [channel.id]: prev[channel.id] || [],
              }));
              break;
            }

            case 'channel:updated': {
              const updated = payload.channel as CommsChannel;
              setChannels((prev) =>
                prev.map((c) => (c.id === updated.id ? updated : c))
              );
              break;
            }

            case 'typing:updated': {
              const { channelId, userIds } = payload as {
                channelId: string;
                userIds: string[];
              };
              setTypingByChannel((prev) => ({
                ...prev,
                [channelId]: userIds.filter((id) => id !== identityRef.current.userId),
              }));
              break;
            }

            case 'message:new': {
              const incoming = payload.message as CommsMessage;
              setMessagesByChannel((prev) => {
                const existing = prev[incoming.channelId] || [];
                if (existing.some((m) => m.id === incoming.id)) return prev;
                return {
                  ...prev,
                  [incoming.channelId]: [...existing, incoming],
                };
              });
              break;
            }

            case 'message:updated': {
              const updated = payload.message as CommsMessage;
              setMessagesByChannel((prev) => ({
                ...prev,
                [updated.channelId]: (prev[updated.channelId] || []).map((m) =>
                  m.id === updated.id ? updated : m
                ),
              }));
              break;
            }

            case 'message:receipt': {
              const { channelId, readerId, messageId } = payload;
              setMessagesByChannel((prev) => ({
                ...prev,
                [channelId]: (prev[channelId] || []).map((m) => {
                  if (messageId && m.id !== messageId) return m;
                  if (m.readBy.includes(readerId)) return m;
                  return {
                    ...m,
                    status: 'read',
                    readBy: [...m.readBy, readerId],
                  };
                }),
              }));
              break;
            }

            case 'call:logged': {
              const record = payload.record as CallRecord;
              setCallLogs((prev) =>
                prev.some((r) => r.id === record.id) ? prev : [record, ...prev]
              );
              break;
            }

            case 'sip:updated': {
              setSipTrunks(payload.sipTrunks || []);
              break;
            }

            case 'stream:updated': {
              setLiveStream(payload.liveStream);
              break;
            }

            case 'webhook:event': {
              const hook = payload.webhook as WebhookEventRecord;
              setWebhooks((prev) =>
                prev.some((w) => w.id === hook.id) ? prev : [hook, ...prev].slice(0, 60)
              );
              break;
            }

            case 'stats:updated': {
              if (payload.stats) setStats(payload.stats);
              break;
            }

            case 'rtc:room-peers':
            case 'rtc:peer-joined':
            case 'rtc:peer-left':
            case 'rtc:offer':
            case 'rtc:answer':
            case 'rtc:ice':
            case 'stream:reaction': {
              rtcListenersRef.current.forEach((cb) => cb({ type, payload }));
              break;
            }
          }
        } catch {
          // ignore malformed incoming packets
        }
      };

      ws.onclose = () => {
        if (unmounted) return;
        setSocketStatus('disconnected');
        const delay = Math.min(10000, 1000 * Math.pow(2, reconnectAttemptRef.current));
        reconnectAttemptRef.current += 1;
        reconnectTimerRef.current = window.setTimeout(connect, delay);
      };
    };

    connect();

    return () => {
      unmounted = true;
      if (reconnectTimerRef.current) clearTimeout(reconnectTimerRef.current);
      if (wsRef.current) {
        wsRef.current.close();
        wsRef.current = null;
      }
    };
  }, []);

  const addRtcListener = useCallback((cb: (event: RtcSignalEvent) => void) => {
    rtcListenersRef.current.add(cb);
    return () => {
      rtcListenersRef.current.delete(cb);
    };
  }, []);

  const sendMessage = useCallback(
    async (opts: {
      channelId: string;
      text: string;
      e2eeEnabled?: boolean;
      e2eePassphrase?: string;
      attachment?: CommsAttachment;
      replyToId?: string;
      replyPreview?: string;
      ttlSeconds?: number;
      moderationFlag?: CommsMessage['moderationFlag'];
    }) => {
      const id = `msg-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
      let ciphertext: string | undefined;
      let iv: string | undefined;
      let wireText = opts.text;

      if (opts.e2eeEnabled && opts.text.trim()) {
        const encrypted = await encryptMessageText(
          opts.text,
          opts.channelId,
          opts.e2eePassphrase
        );
        ciphertext = encrypted.ciphertext;
        iv = encrypted.iv;
        wireText = '[AES-256-GCM Encrypted Message]';
      }

      emit('message:send', {
        id,
        channelId: opts.channelId,
        text: wireText,
        encrypted: Boolean(opts.e2eeEnabled && ciphertext),
        ciphertext,
        iv,
        attachment: opts.attachment,
        replyToId: opts.replyToId,
        replyPreview: opts.replyPreview,
        ttlSeconds: opts.ttlSeconds,
        moderationFlag: opts.moderationFlag,
      });
    },
    [emit]
  );

  const markChannelRead = useCallback(
    (channelId: string, messageId?: string) => {
      emit('message:read', { channelId, messageId });
    },
    [emit]
  );

  const toggleReaction = useCallback(
    (channelId: string, messageId: string, emoji: string) => {
      emit('message:react', { channelId, messageId, emoji });
    },
    [emit]
  );

  const editMessage = useCallback(
    (channelId: string, messageId: string, text: string) => {
      emit('message:edit', { channelId, messageId, text });
    },
    [emit]
  );

  const deleteMessage = useCallback(
    (channelId: string, messageId: string) => {
      emit('message:delete', { channelId, messageId });
    },
    [emit]
  );

  const pinMessage = useCallback(
    (channelId: string, messageId: string) => {
      emit('message:pin', { channelId, messageId });
    },
    [emit]
  );

  const setTyping = useCallback(
    (channelId: string, active: boolean) => {
      emit(active ? 'typing:start' : 'typing:stop', { channelId });
    },
    [emit]
  );

  const createChannel = useCallback(
    (data: {
      name: string;
      type: ChannelType;
      description?: string;
      e2eeEnabled?: boolean;
      ttlSeconds?: number;
    }) => {
      emit('channel:create', data);
    },
    [emit]
  );

  const updateChannel = useCallback(
    (data: { channelId: string; e2eeEnabled?: boolean; ttlSeconds?: number }) => {
      emit('channel:update', data);
    },
    [emit]
  );

  const setPresence = useCallback(
    (status: PresenceStatus) => {
      emit('presence:status', { status });
    },
    [emit]
  );

  const logCall = useCallback(
    (record: Omit<CallRecord, 'id' | 'startedAt'>) => {
      emit('call:log', record);
    },
    [emit]
  );

  const updateSipTrunk = useCallback(
    (trunk: SipTrunkConfig) => {
      emit('sip:update', { trunk });
    },
    [emit]
  );

  const updateLiveStream = useCallback(
    (patch: Partial<LiveStreamState> & { regenerateKey?: boolean }) => {
      emit('stream:update', patch);
    },
    [emit]
  );

  const setWatchingStream = useCallback(
    (watching: boolean) => {
      emit('stream:viewer', { watching });
    },
    [emit]
  );

  const sendStreamReaction = useCallback(
    (emoji: string) => {
      emit('stream:reaction', { emoji });
    },
    [emit]
  );

  const sendRtcJoin = useCallback(
    (roomId: string) => {
      emit('rtc:join', { roomId });
    },
    [emit]
  );

  const sendRtcLeave = useCallback(() => {
    emit('rtc:leave', {});
  }, [emit]);

  const sendRtcSignal = useCallback(
    (type: 'rtc:offer' | 'rtc:answer' | 'rtc:ice', payload: any) => {
      emit(type, payload);
    },
    [emit]
  );

  const syncState = useCallback(() => {
    emit('state:sync', {});
  }, [emit]);

  return {
    socketStatus,
    latencyMs,
    selfUserId,
    selfName: identityRef.current.name,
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
  };
}
