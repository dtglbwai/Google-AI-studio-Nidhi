export type PresenceStatus = 'online' | 'busy' | 'away' | 'offline';
export type ChannelType = 'direct' | 'group' | 'broadcast' | 'support';
export type MessageDeliveryStatus = 'sending' | 'sent' | 'delivered' | 'read';

export interface CommsUser {
  id: string;
  name: string;
  role: string;
  status: PresenceStatus;
  device: 'Web' | 'Mobile' | 'Desktop';
  lastSeen: number;
}

export interface CommsAttachment {
  id: string;
  name: string;
  mimeType: string;
  size: number;
  dataUrl?: string;
}

export interface CommsReaction {
  emoji: string;
  userIds: string[];
}

export interface CommsMessage {
  id: string;
  channelId: string;
  senderId: string;
  senderName: string;
  text: string;
  encrypted?: boolean;
  ciphertext?: string;
  iv?: string;
  attachment?: CommsAttachment;
  replyToId?: string;
  replyPreview?: string;
  reactions: CommsReaction[];
  pinned?: boolean;
  edited?: boolean;
  deleted?: boolean;
  expiresAt?: number;
  status: MessageDeliveryStatus;
  readBy: string[];
  moderationFlag?: {
    riskLevel: 'safe' | 'low' | 'medium' | 'high';
    reason?: string;
  };
  createdAt: number;
}

export interface CommsChannel {
  id: string;
  name: string;
  type: ChannelType;
  description: string;
  e2eeEnabled: boolean;
  ttlSeconds: number;
  memberIds: string[];
  unreadCount: number;
  createdAt: number;
}

export interface CallRecord {
  id: string;
  type: 'video' | 'voice' | 'sip';
  roomOrNumber: string;
  direction: 'inbound' | 'outbound' | 'conference';
  participants: string[];
  codec: string;
  quality: string;
  durationSec: number;
  encrypted: boolean;
  status: 'active' | 'completed' | 'missed';
  startedAt: number;
}

export interface SipTrunkConfig {
  id: string;
  name: string;
  sipDomain: string;
  didNumber: string;
  transport: 'TLS' | 'WSS' | 'UDP' | 'TCP';
  codecPriority: string;
  callRecording: boolean;
  forwardingNumber: string;
  ivrEnabled: boolean;
  status: 'registered' | 'standby';
}

export interface LiveStreamState {
  isLive: boolean;
  streamId: string;
  title: string;
  hostName: string;
  viewerCount: number;
  latencyMode: 'ultra-low-webrtc' | 'll-hls';
  resolution: '1080p' | '720p';
  dvrEnabled: boolean;
  ingestUrl: string;
  playbackUrl: string;
  startedAt?: number;
}

export interface WebhookEventRecord {
  id: string;
  event:
    | 'message.sent'
    | 'message.read'
    | 'message.moderated'
    | 'user.presence.changed'
    | 'call.started'
    | 'call.ended'
    | 'stream.updated';
  timestamp: number;
  signature: string;
  payload: Record<string, unknown>;
}

export interface ModerationResult {
  allowed: boolean;
  riskLevel: 'safe' | 'low' | 'medium' | 'high';
  categories: string[];
  reason: string;
  redactedText?: string;
}

export interface CommsInitState {
  selfUserId: string;
  channels: CommsChannel[];
  messages: Record<string, CommsMessage[]>;
  users: CommsUser[];
  callLogs: CallRecord[];
  sipTrunks: SipTrunkConfig[];
  liveStream: LiveStreamState;
  webhooks: WebhookEventRecord[];
  stats: {
    activeSockets: number;
    totalMessages: number;
    totalCalls: number;
    webhookCount: number;
  };
}
