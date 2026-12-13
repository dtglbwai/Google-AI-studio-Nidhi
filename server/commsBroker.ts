import crypto from 'crypto';
import type { IncomingMessage } from 'http';
import type { WebSocket, WebSocketServer } from 'ws';
import type {
  CallRecord,
  ChannelType,
  CommsChannel,
  CommsInitState,
  CommsMessage,
  CommsUser,
  LiveStreamState,
  PresenceStatus,
  SipTrunkConfig,
  WebhookEventRecord,
} from '../types/comms';

interface ConnectedClient {
  ws: WebSocket;
  userId: string;
  callRoomId?: string;
  watchingStream?: boolean;
}

const WEBHOOK_SECRET =
  process.env.BCLOUDAI_WEBHOOK_SECRET || 'bcloudai_hmac_signing_key_2026';

export class CommsBroker {
  private clients = new Map<WebSocket, ConnectedClient>();
  private users = new Map<string, CommsUser>();
  private channels = new Map<string, CommsChannel>();
  private messages = new Map<string, CommsMessage[]>();
  private typingByChannel = new Map<string, Set<string>>();
  private callLogs: CallRecord[] = [];
  private sipTrunks: SipTrunkConfig[] = [];
  private webhooks: WebhookEventRecord[] = [];
  private liveStream: LiveStreamState;

  constructor() {
    const now = Date.now();

    const initialUsers: CommsUser[] = [
      {
        id: 'usr-arjun',
        name: 'Arjun Mehta',
        role: 'Solutions Architect',
        status: 'online',
        device: 'Web',
        lastSeen: now,
      },
      {
        id: 'usr-priya',
        name: 'Priya Sharma',
        role: 'Security Lead',
        status: 'online',
        device: 'Desktop',
        lastSeen: now,
      },
      {
        id: 'usr-rohan',
        name: 'Rohan Nair',
        role: 'Support Operations',
        status: 'busy',
        device: 'Mobile',
        lastSeen: now - 120000,
      },
    ];
    initialUsers.forEach((u) => this.users.set(u.id, u));

    const initialChannels: CommsChannel[] = [
      {
        id: 'ch-general',
        name: 'Enterprise Core',
        type: 'group',
        description: 'Organization-wide real-time messaging, announcements, and file sharing',
        e2eeEnabled: false,
        ttlSeconds: 0,
        memberIds: ['usr-arjun', 'usr-priya', 'usr-rohan'],
        unreadCount: 0,
        createdAt: now - 86400000,
      },
      {
        id: 'ch-e2ee-vault',
        name: 'Zero-Trust Security',
        type: 'group',
        description: 'End-to-end AES-256-GCM encrypted compliance channel',
        e2eeEnabled: true,
        ttlSeconds: 0,
        memberIds: ['usr-arjun', 'usr-priya'],
        unreadCount: 0,
        createdAt: now - 43200000,
      },
      {
        id: 'ch-dm-priya',
        name: 'Priya Sharma (Direct)',
        type: 'direct',
        description: '1-to-1 encrypted direct conversation',
        e2eeEnabled: true,
        ttlSeconds: 0,
        memberIds: ['usr-priya'],
        unreadCount: 0,
        createdAt: now - 21600000,
      },
      {
        id: 'ch-support',
        name: 'Customer Escalations',
        type: 'support',
        description: 'Omnichannel customer chat queue with AI translation and moderation',
        e2eeEnabled: false,
        ttlSeconds: 0,
        memberIds: ['usr-arjun', 'usr-rohan'],
        unreadCount: 0,
        createdAt: now - 10800000,
      },
    ];
    initialChannels.forEach((c) => this.channels.set(c.id, c));

    this.messages.set('ch-general', [
      {
        id: 'msg-init-1',
        channelId: 'ch-general',
        senderId: 'usr-priya',
        senderName: 'Priya Sharma',
        text: 'Welcome to BCloudAI Connect. All channels run over authoritative WebSocket transport with delivery/read receipts and optional E2EE.',
        reactions: [{ emoji: '👍', userIds: ['usr-arjun'] }],
        status: 'read',
        readBy: ['usr-arjun', 'usr-priya'],
        createdAt: now - 1800000,
      },
    ]);
    this.messages.set('ch-e2ee-vault', []);
    this.messages.set('ch-dm-priya', []);
    this.messages.set('ch-support', []);

    this.sipTrunks = [
      {
        id: 'sip-in-mum-01',
        name: 'Mumbai Primary Carrier',
        sipDomain: 'sip-mum.bcloudai.in',
        didNumber: '+91 22 6108 4400',
        transport: 'TLS',
        codecPriority: 'Opus 48kHz > G.722 > PCMU',
        callRecording: true,
        forwardingNumber: '+91 22 6108 4499',
        ivrEnabled: true,
        status: 'registered',
      },
      {
        id: 'sip-sg-edge-02',
        name: 'APAC Failover Gateway',
        sipDomain: 'sip-apac.bcloudai.in',
        didNumber: '+65 6812 9040',
        transport: 'WSS',
        codecPriority: 'Opus 48kHz > AMR-WB > PCMA',
        callRecording: false,
        forwardingNumber: '+65 6812 9099',
        ivrEnabled: false,
        status: 'standby',
      },
    ];

    this.callLogs = [
      {
        id: 'call-seed-1',
        type: 'video',
        roomOrNumber: 'bcloud-room-alpha',
        direction: 'conference',
        participants: ['Arjun Mehta', 'Priya Sharma'],
        codec: 'VP9 / Opus',
        quality: '1080p HD',
        durationSec: 412,
        encrypted: true,
        status: 'completed',
        startedAt: now - 3600000,
      },
      {
        id: 'call-seed-2',
        type: 'sip',
        roomOrNumber: '+91 22 6108 4400',
        direction: 'inbound',
        participants: ['Rohan Nair', 'PSTN Bridge'],
        codec: 'G.722 / TLS-SRTP',
        quality: 'HD Voice',
        durationSec: 185,
        encrypted: true,
        status: 'completed',
        startedAt: now - 1400000,
      },
    ];

    this.liveStream = {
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
    };
  }

  attach(wss: WebSocketServer) {
    wss.on('connection', (ws: WebSocket, req: IncomingMessage) => {
      const url = new URL(req.url || '/api/comms', 'http://localhost');
      const requestedId =
        url.searchParams.get('userId') ||
        `usr-${crypto.randomBytes(3).toString('hex')}`;
      const requestedName =
        url.searchParams.get('name') || 'Enterprise Operator';

      const user: CommsUser = this.users.get(requestedId) || {
        id: requestedId,
        name: requestedName,
        role: 'Workspace Member',
        status: 'online',
        device: 'Web',
        lastSeen: Date.now(),
      };
      user.status = 'online';
      user.lastSeen = Date.now();
      this.users.set(user.id, user);

      this.clients.set(ws, { ws, userId: user.id });

      // Send authoritative initial snapshot
      this.send(ws, {
        type: 'init:state',
        payload: this.getInitState(user.id),
      });

      this.broadcast(
        {
          type: 'presence:updated',
          payload: { user },
        },
        ws
      );

      this.recordWebhook('user.presence.changed', {
        userId: user.id,
        name: user.name,
        status: user.status,
      });

      ws.on('message', (raw) => {
        try {
          const event = JSON.parse(raw.toString());
          this.handleEvent(ws, event);
        } catch {
          this.send(ws, {
            type: 'comms:error',
            payload: { message: 'Malformed real-time event payload.' },
          });
        }
      });

      ws.on('close', () => {
        const client = this.clients.get(ws);
        if (!client) return;

        if (client.callRoomId) {
          this.broadcastToCallRoom(
            client.callRoomId,
            {
              type: 'rtc:peer-left',
              payload: { peerId: client.userId, roomId: client.callRoomId },
            },
            ws
          );
        }

        if (client.watchingStream) {
          this.liveStream.viewerCount = Math.max(
            0,
            this.liveStream.viewerCount - 1
          );
          this.broadcast({
            type: 'stream:updated',
            payload: { liveStream: this.liveStream },
          });
        }

        this.clients.delete(ws);

        // Only mark offline if no remaining sockets for this user
        const hasOtherSocket = Array.from(this.clients.values()).some(
          (c) => c.userId === client.userId
        );
        if (!hasOtherSocket) {
          const existing = this.users.get(client.userId);
          if (existing) {
            existing.status = 'offline';
            existing.lastSeen = Date.now();
            this.broadcast({
              type: 'presence:updated',
              payload: { user: existing },
            });
          }
        }
        this.broadcastStats();
      });

      this.broadcastStats();
    });
  }

  private getInitState(selfUserId: string): CommsInitState {
    const messagesObj: Record<string, CommsMessage[]> = {};
    this.pruneExpiredMessages();
    for (const [channelId, list] of this.messages.entries()) {
      messagesObj[channelId] = list;
    }

    return {
      selfUserId,
      channels: Array.from(this.channels.values()),
      messages: messagesObj,
      users: Array.from(this.users.values()),
      callLogs: this.callLogs.slice(0, 30),
      sipTrunks: this.sipTrunks,
      liveStream: this.liveStream,
      webhooks: this.webhooks.slice(0, 40),
      stats: this.getStats(),
    };
  }

  private getStats() {
    let totalMessages = 0;
    for (const list of this.messages.values()) {
      totalMessages += list.length;
    }
    return {
      activeSockets: this.clients.size,
      totalMessages,
      totalCalls: this.callLogs.length,
      webhookCount: this.webhooks.length,
    };
  }

  private pruneExpiredMessages() {
    const now = Date.now();
    for (const [channelId, list] of this.messages.entries()) {
      const filtered = list.filter((m) => !m.expiresAt || m.expiresAt > now);
      if (filtered.length !== list.length) {
        this.messages.set(channelId, filtered);
      }
    }
  }

  private handleEvent(ws: WebSocket, event: { type: string; payload?: any }) {
    const client = this.clients.get(ws);
    if (!client) return;
    const payload = event.payload || {};

    switch (event.type) {
      case 'state:sync': {
        this.send(ws, {
          type: 'init:state',
          payload: this.getInitState(client.userId),
        });
        break;
      }

      case 'presence:status': {
        const user = this.users.get(client.userId);
        if (user && payload.status) {
          user.status = payload.status as PresenceStatus;
          user.lastSeen = Date.now();
          this.broadcast({ type: 'presence:updated', payload: { user } });
          this.recordWebhook('user.presence.changed', {
            userId: user.id,
            status: user.status,
          });
        }
        break;
      }

      case 'channel:create': {
        const name = String(payload.name || '').trim();
        if (!name) return;
        const id = `ch-${crypto.randomBytes(4).toString('hex')}`;
        const channel: CommsChannel = {
          id,
          name,
          type: (payload.type as ChannelType) || 'group',
          description: String(payload.description || 'Custom workspace channel'),
          e2eeEnabled: Boolean(payload.e2eeEnabled),
          ttlSeconds: Number(payload.ttlSeconds || 0),
          memberIds: [client.userId],
          unreadCount: 0,
          createdAt: Date.now(),
        };
        this.channels.set(id, channel);
        this.messages.set(id, []);
        this.broadcast({ type: 'channel:created', payload: { channel } });
        break;
      }

      case 'channel:update': {
        const channel = this.channels.get(payload.channelId);
        if (!channel) return;
        if (typeof payload.e2eeEnabled === 'boolean') {
          channel.e2eeEnabled = payload.e2eeEnabled;
        }
        if (typeof payload.ttlSeconds === 'number') {
          channel.ttlSeconds = Math.max(0, payload.ttlSeconds);
        }
        this.broadcast({ type: 'channel:updated', payload: { channel } });
        break;
      }

      case 'typing:start':
      case 'typing:stop': {
        const channelId = String(payload.channelId || '');
        if (!channelId) return;
        const set = this.typingByChannel.get(channelId) || new Set<string>();
        if (event.type === 'typing:start') {
          set.add(client.userId);
        } else {
          set.delete(client.userId);
        }
        this.typingByChannel.set(channelId, set);
        const user = this.users.get(client.userId);
        this.broadcast(
          {
            type: 'typing:updated',
            payload: {
              channelId,
              userIds: Array.from(set),
              lastActorName: user?.name || 'User',
            },
          },
          ws
        );
        break;
      }

      case 'message:send': {
        const channelId = String(payload.channelId || '');
        const channel = this.channels.get(channelId);
        if (!channel) return;

        const messageId =
          typeof payload.id === 'string' && payload.id
            ? payload.id
            : `msg-${crypto.randomBytes(6).toString('hex')}`;

        const list = this.messages.get(channelId) || [];
        // Idempotency guard
        if (list.some((m) => m.id === messageId)) return;

        const sender = this.users.get(client.userId);
        const ttl = Number(payload.ttlSeconds ?? channel.ttlSeconds ?? 0);
        const msg: CommsMessage = {
          id: messageId,
          channelId,
          senderId: client.userId,
          senderName: sender?.name || 'Workspace Member',
          text: String(payload.text || ''),
          encrypted: Boolean(payload.encrypted),
          ciphertext: payload.ciphertext,
          iv: payload.iv,
          attachment: payload.attachment,
          replyToId: payload.replyToId,
          replyPreview: payload.replyPreview,
          reactions: [],
          expiresAt: ttl > 0 ? Date.now() + ttl * 1000 : undefined,
          status: 'delivered',
          readBy: [client.userId],
          moderationFlag: payload.moderationFlag,
          createdAt: Date.now(),
        };

        list.push(msg);
        if (list.length > 250) list.shift();
        this.messages.set(channelId, list);

        // Clear typing for sender
        const typing = this.typingByChannel.get(channelId);
        if (typing?.delete(client.userId)) {
          this.broadcast({
            type: 'typing:updated',
            payload: { channelId, userIds: Array.from(typing) },
          });
        }

        this.broadcast({ type: 'message:new', payload: { message: msg } });
        this.recordWebhook('message.sent', {
          messageId: msg.id,
          channelId,
          senderId: msg.senderId,
          encrypted: Boolean(msg.encrypted),
          hasAttachment: Boolean(msg.attachment),
        });
        this.broadcastStats();
        break;
      }

      case 'message:read': {
        const { channelId, messageId } = payload;
        const list = this.messages.get(channelId);
        if (!list) return;
        let updated = false;
        for (const m of list) {
          if (!messageId || m.id === messageId) {
            if (!m.readBy.includes(client.userId)) {
              m.readBy.push(client.userId);
              m.status = 'read';
              updated = true;
            }
          }
        }
        if (updated) {
          this.broadcast({
            type: 'message:receipt',
            payload: { channelId, readerId: client.userId, messageId },
          });
        }
        break;
      }

      case 'message:react': {
        const { channelId, messageId, emoji } = payload;
        const list = this.messages.get(channelId);
        const msg = list?.find((m) => m.id === messageId);
        if (!msg || !emoji) return;

        let reaction = msg.reactions.find((r) => r.emoji === emoji);
        if (!reaction) {
          reaction = { emoji, userIds: [client.userId] };
          msg.reactions.push(reaction);
        } else if (reaction.userIds.includes(client.userId)) {
          reaction.userIds = reaction.userIds.filter((id) => id !== client.userId);
          if (reaction.userIds.length === 0) {
            msg.reactions = msg.reactions.filter((r) => r.emoji !== emoji);
          }
        } else {
          reaction.userIds.push(client.userId);
        }
        this.broadcast({ type: 'message:updated', payload: { message: msg } });
        break;
      }

      case 'message:edit': {
        const { channelId, messageId, text } = payload;
        const msg = this.messages.get(channelId)?.find((m) => m.id === messageId);
        if (!msg || msg.senderId !== client.userId) return;
        msg.text = String(text || '');
        msg.edited = true;
        this.broadcast({ type: 'message:updated', payload: { message: msg } });
        break;
      }

      case 'message:delete': {
        const { channelId, messageId } = payload;
        const msg = this.messages.get(channelId)?.find((m) => m.id === messageId);
        if (!msg || msg.senderId !== client.userId) return;
        msg.deleted = true;
        msg.text = 'This message was deleted.';
        msg.attachment = undefined;
        this.broadcast({ type: 'message:updated', payload: { message: msg } });
        break;
      }

      case 'message:pin': {
        const { channelId, messageId } = payload;
        const msg = this.messages.get(channelId)?.find((m) => m.id === messageId);
        if (!msg) return;
        msg.pinned = !msg.pinned;
        this.broadcast({ type: 'message:updated', payload: { message: msg } });
        break;
      }

      // Real WebRTC Signaling Relay
      case 'rtc:join': {
        const roomId = String(payload.roomId || 'bcloud-room-alpha');
        client.callRoomId = roomId;
        const peersInRoom = Array.from(this.clients.values())
          .filter((c) => c.callRoomId === roomId && c.ws !== ws)
          .map((c) => ({
            peerId: c.userId,
            name: this.users.get(c.userId)?.name || 'Participant',
          }));

        this.send(ws, {
          type: 'rtc:room-peers',
          payload: { roomId, peers: peersInRoom },
        });
        this.broadcastToCallRoom(
          roomId,
          {
            type: 'rtc:peer-joined',
            payload: {
              roomId,
              peerId: client.userId,
              name: this.users.get(client.userId)?.name || 'Participant',
            },
          },
          ws
        );
        break;
      }

      case 'rtc:leave': {
        const roomId = client.callRoomId;
        if (roomId) {
          client.callRoomId = undefined;
          this.broadcastToCallRoom(
            roomId,
            {
              type: 'rtc:peer-left',
              payload: { roomId, peerId: client.userId },
            },
            ws
          );
        }
        break;
      }

      case 'rtc:offer':
      case 'rtc:answer':
      case 'rtc:ice': {
        const targetPeerId = String(payload.targetPeerId || '');
        for (const [peerWs, peerClient] of this.clients.entries()) {
          if (peerClient.userId === targetPeerId && peerWs !== ws) {
            this.send(peerWs, {
              type: event.type,
              payload: {
                ...payload,
                fromPeerId: client.userId,
              },
            });
          }
        }
        break;
      }

      case 'call:log': {
        const record: CallRecord = {
          id: `call-${crypto.randomBytes(4).toString('hex')}`,
          type: payload.type || 'video',
          roomOrNumber: String(payload.roomOrNumber || 'bcloud-room'),
          direction: payload.direction || 'outbound',
          participants: Array.isArray(payload.participants)
            ? payload.participants
            : [this.users.get(client.userId)?.name || 'Operator'],
          codec: String(payload.codec || 'VP9 / Opus'),
          quality: String(payload.quality || '720p HD'),
          durationSec: Number(payload.durationSec || 0),
          encrypted: payload.encrypted !== false,
          status: payload.status || 'completed',
          startedAt: Date.now(),
        };
        this.callLogs.unshift(record);
        if (this.callLogs.length > 50) this.callLogs.pop();
        this.broadcast({ type: 'call:logged', payload: { record } });
        this.recordWebhook(
          record.status === 'active' ? 'call.started' : 'call.ended',
          {
            callId: record.id,
            type: record.type,
            roomOrNumber: record.roomOrNumber,
            durationSec: record.durationSec,
          }
        );
        this.broadcastStats();
        break;
      }

      case 'sip:update': {
        const updated: SipTrunkConfig = payload.trunk;
        if (!updated?.id) return;
        const idx = this.sipTrunks.findIndex((t) => t.id === updated.id);
        if (idx >= 0) {
          this.sipTrunks[idx] = updated;
        } else {
          this.sipTrunks.push(updated);
        }
        this.broadcast({
          type: 'sip:updated',
          payload: { sipTrunks: this.sipTrunks },
        });
        break;
      }

      case 'stream:update': {
        if (typeof payload.isLive === 'boolean') {
          this.liveStream.isLive = payload.isLive;
          this.liveStream.startedAt = payload.isLive ? Date.now() : undefined;
        }
        if (typeof payload.title === 'string' && payload.title.trim()) {
          this.liveStream.title = payload.title.trim();
        }
        if (payload.latencyMode) {
          this.liveStream.latencyMode = payload.latencyMode;
        }
        if (payload.resolution) {
          this.liveStream.resolution = payload.resolution;
        }
        if (typeof payload.dvrEnabled === 'boolean') {
          this.liveStream.dvrEnabled = payload.dvrEnabled;
        }
        if (payload.regenerateKey) {
          const key = `bcloud_live_${crypto.randomBytes(4).toString('hex')}`;
          this.liveStream.streamId = key;
          this.liveStream.ingestUrl = `whip://ingest.bcloudai.in/v1/live/${key}`;
          this.liveStream.playbackUrl = `https://edge.bcloudai.in/ll-hls/${key}/master.m3u8`;
        }
        this.broadcast({
          type: 'stream:updated',
          payload: { liveStream: this.liveStream },
        });
        this.recordWebhook('stream.updated', {
          streamId: this.liveStream.streamId,
          isLive: this.liveStream.isLive,
          title: this.liveStream.title,
        });
        break;
      }

      case 'stream:viewer': {
        const watching = Boolean(payload.watching);
        if (client.watchingStream !== watching) {
          client.watchingStream = watching;
          this.liveStream.viewerCount = Math.max(
            0,
            this.liveStream.viewerCount + (watching ? 1 : -1)
          );
          this.broadcast({
            type: 'stream:updated',
            payload: { liveStream: this.liveStream },
          });
        }
        break;
      }

      case 'stream:reaction': {
        this.broadcast({
          type: 'stream:reaction',
          payload: {
            emoji: String(payload.emoji || '👏'),
            senderName: this.users.get(client.userId)?.name || 'Viewer',
            id: crypto.randomBytes(4).toString('hex'),
          },
        });
        break;
      }
    }
  }

  public recordWebhook(
    event: WebhookEventRecord['event'],
    payload: Record<string, unknown>
  ): WebhookEventRecord {
    const timestamp = Date.now();
    const raw = JSON.stringify({ event, timestamp, payload });
    const signature = crypto
      .createHmac('sha256', WEBHOOK_SECRET)
      .update(raw)
      .digest('hex');

    const record: WebhookEventRecord = {
      id: `wh-${crypto.randomBytes(4).toString('hex')}`,
      event,
      timestamp,
      signature: `sha256=${signature}`,
      payload,
    };

    this.webhooks.unshift(record);
    if (this.webhooks.length > 60) this.webhooks.pop();
    this.broadcast({ type: 'webhook:event', payload: { webhook: record } });
    return record;
  }

  private broadcastToCallRoom(
    roomId: string,
    data: Record<string, unknown>,
    excludeWs?: WebSocket
  ) {
    for (const [ws, client] of this.clients.entries()) {
      if (client.callRoomId === roomId && ws !== excludeWs) {
        this.send(ws, data);
      }
    }
  }

  private broadcast(data: Record<string, unknown>, excludeWs?: WebSocket) {
    for (const ws of this.clients.keys()) {
      if (ws !== excludeWs) {
        this.send(ws, data);
      }
    }
  }

  private broadcastStats() {
    this.broadcast({ type: 'stats:updated', payload: { stats: this.getStats() } });
  }

  private send(ws: WebSocket, data: Record<string, unknown>) {
    if (ws.readyState === ws.OPEN) {
      ws.send(JSON.stringify(data));
    }
  }
}

export const commsBroker = new CommsBroker();
