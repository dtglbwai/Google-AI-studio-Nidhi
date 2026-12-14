import React, { useState, useEffect } from 'react';
import {
    UsersIcon, MessageSquareIcon, FlowIcon, PuzzleIcon,
    WhatsAppIcon, MessengerIcon, SlackIcon, GlobeIcon,
    AnalyticsIcon, PlayIcon, Trash2Icon, EditIcon, CheckCircleIcon, XIcon
} from './icons';

type BuilderTab = 'dashboard' | 'stories' | 'livechat' | 'publish';

interface StoryNodeItem {
    id: string;
    type: 'Trigger' | 'Text Message' | 'Image / Media' | 'User Input' | 'Integration';
    content: string;
    isStart?: boolean;
}

interface ChatVisitor {
    id: string;
    name: string;
    channel: string;
    time: string;
    takenOver: boolean;
    messages: { sender: 'visitor' | 'agent'; text: string }[];
}

const STORY_STORAGE = 'bharatcloud_yantrasamvad_nodes_v1';

const DEFAULT_NODES: StoryNodeItem[] = [
    { id: 'n1', type: 'Trigger', content: "User says: 'Hello' or 'Hi'", isStart: true },
    { id: 'n2', type: 'Text Message', content: 'Hi there! Welcome to Bharatcloudai Support. How can I help you today?' },
    { id: 'n3', type: 'User Input', content: 'Choose: Pricing Plans | Talk to Support' },
];

const INITIAL_VISITORS: ChatVisitor[] = [
    {
        id: 'v1', name: 'Visitor #301', channel: 'Website', time: '12:30 PM', takenOver: false,
        messages: [
            { sender: 'visitor', text: "Hi, I'm looking for enterprise pricing info." },
            { sender: 'agent', text: 'Hello! Our plans start at ₹1,999/month. Would you like a walkthrough?' }
        ]
    },
    {
        id: 'v2', name: 'Visitor #302', channel: 'WhatsApp', time: '12:18 PM', takenOver: false,
        messages: [
            { sender: 'visitor', text: 'Can I integrate YantraSamvad with Razorpay webhooks?' }
        ]
    },
    {
        id: 'v3', name: 'Visitor #303', channel: 'Slack', time: '11:45 AM', takenOver: true,
        messages: [
            { sender: 'visitor', text: 'Need help exporting our chatbot analytics CSV.' }
        ]
    }
];

const StatCard: React.FC<{ title: string; value: string; icon: React.ElementType; color: string }> = ({ title, value, icon: Icon, color }) => (
    <div className="bg-surface p-5 rounded-xl border border-border-primary shadow-sm">
        <div className="flex justify-between items-start">
            <div>
                <p className="text-secondary text-sm font-medium">{title}</p>
                <h3 className="text-2xl font-bold text-primary mt-1">{value}</h3>
            </div>
            <div className={`p-2 rounded-lg ${color}`}>
                <Icon className="w-6 h-6 text-white" />
            </div>
        </div>
    </div>
);

export const BotBuilderView: React.FC = () => {
    const [activeTab, setActiveTab] = useState<BuilderTab>('dashboard');
    const [nodes, setNodes] = useState<StoryNodeItem[]>(() => {
        try {
            const saved = localStorage.getItem(STORY_STORAGE);
            if (saved) return JSON.parse(saved);
        } catch { /* ignore */ }
        return DEFAULT_NODES;
    });
    const [editingId, setEditingId] = useState<string | null>(null);
    const [editValue, setEditValue] = useState('');
    const [showTester, setShowTester] = useState(false);
    const [testInput, setTestInput] = useState('');
    const [testLog, setTestLog] = useState<{ from: 'user' | 'bot'; text: string }[]>([]);

    const [channels, setChannels] = useState<Record<string, boolean>>({
        'Website Widget': true,
        'WhatsApp': false,
        'Facebook Messenger': false,
        'Slack': false,
    });

    const [visitors, setVisitors] = useState<ChatVisitor[]>(INITIAL_VISITORS);
    const [activeVisitorId, setActiveVisitorId] = useState('v1');
    const [visitorSearch, setVisitorSearch] = useState('');
    const [replyDraft, setReplyDraft] = useState('');
    const [toast, setToast] = useState<string | null>(null);

    useEffect(() => {
        try {
            localStorage.setItem(STORY_STORAGE, JSON.stringify(nodes));
        } catch { /* ignore */ }
    }, [nodes]);

    const addNode = (type: StoryNodeItem['type']) => {
        const defaults: Record<StoryNodeItem['type'], string> = {
            Trigger: "User says: 'Help'",
            'Text Message': 'Thank you for reaching out! An advisor will respond shortly.',
            'Image / Media': 'https://cdn.bharatcloud.ai/catalog-brochure.pdf',
            'User Input': 'Ask user for email or phone number',
            Integration: 'POST https://api.bharatcloud.ai/crm/lead'
        };
        setNodes(prev => [...prev, { id: `n-${Date.now()}`, type, content: defaults[type] }]);
        setToast(`Added ${type} node.`);
    };

    const runBotStep = (e: React.FormEvent) => {
        e.preventDefault();
        if (!testInput.trim()) return;
        const msg = testInput.trim();
        const responseNodes = nodes.filter(n => !n.isStart);
        const reply = responseNodes.map(n => `[${n.type}] ${n.content}`).join('\n') || 'Bot flow has no response nodes yet.';
        setTestLog(prev => [...prev, { from: 'user', text: msg }, { from: 'bot', text: reply }]);
        setTestInput('');
    };

    const activeVisitor = visitors.find(v => v.id === activeVisitorId) || visitors[0];
    const filteredVisitors = visitors.filter(v => v.name.toLowerCase().includes(visitorSearch.toLowerCase()));

    const sendLiveReply = (e: React.FormEvent) => {
        e.preventDefault();
        if (!replyDraft.trim() || !activeVisitor) return;
        setVisitors(prev => prev.map(v => v.id === activeVisitor.id ? {
            ...v,
            messages: [...v.messages, { sender: 'agent', text: replyDraft.trim() }]
        } : v));
        setReplyDraft('');
    };

    return (
        <div className="flex-grow flex flex-col h-full bg-app overflow-hidden relative">
            {toast && (
                <div className="fixed bottom-6 right-6 z-50 bg-slate-900 text-white px-4 py-2.5 rounded-xl shadow-xl flex items-center gap-2 text-xs font-bold">
                    <CheckCircleIcon className="w-4 h-4 text-emerald-400" />
                    <span>{toast}</span>
                    <button onClick={() => setToast(null)}><XIcon className="w-4 h-4 text-slate-400" /></button>
                </div>
            )}

            <header className="flex-shrink-0 bg-surface border-b border-border-primary px-6 py-4">
                <div className="max-w-7xl mx-auto flex flex-wrap justify-between items-center gap-4">
                    <div className="flex items-center space-x-3">
                        <FlowIcon className="w-8 h-8 text-accent" />
                        <div>
                            <h1 className="text-2xl font-bold text-primary tracking-tight">YantraSamvad</h1>
                            <p className="text-sm text-secondary">Visual Chatbot Builder & Automation Platform</p>
                        </div>
                    </div>
                    <div className="flex bg-app p-1 rounded-lg border border-border-secondary">
                        {[
                            { id: 'dashboard', label: 'Dashboard', icon: AnalyticsIcon },
                            { id: 'stories', label: 'Stories', icon: FlowIcon },
                            { id: 'livechat', label: 'Live Chat', icon: MessageSquareIcon },
                            { id: 'publish', label: 'Publish', icon: GlobeIcon }
                        ].map((tab) => (
                            <button
                                key={tab.id}
                                onClick={() => setActiveTab(tab.id as BuilderTab)}
                                className={`flex items-center px-4 py-2 text-sm font-medium rounded-md transition-all ${
                                    activeTab === tab.id ? 'bg-surface text-accent shadow-sm' : 'text-secondary hover:text-primary'
                                }`}
                            >
                                <tab.icon className="w-4 h-4 mr-2" />
                                {tab.label}
                            </button>
                        ))}
                    </div>
                </div>
            </header>

            <main className="flex-grow overflow-y-auto p-6 md:p-8">
                <div className="max-w-7xl mx-auto">
                    {activeTab === 'dashboard' && (
                        <div className="space-y-8">
                            <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                                <StatCard title="Story Nodes" value={String(nodes.length)} icon={FlowIcon} color="bg-green-500" />
                                <StatCard title="Connected Channels" value={String(Object.values(channels).filter(Boolean).length)} icon={GlobeIcon} color="bg-blue-500" />
                                <StatCard title="Active Chats" value={String(visitors.length)} icon={MessageSquareIcon} color="bg-purple-500" />
                                <StatCard title="Human Handover" value={String(visitors.filter(v => v.takenOver).length)} icon={UsersIcon} color="bg-orange-500" />
                            </div>
                            <div className="bg-surface rounded-2xl border border-border-primary p-6">
                                <h3 className="text-lg font-bold text-primary mb-4">Active Visitor Sessions</h3>
                                <div className="space-y-3">
                                    {visitors.map(v => (
                                        <div key={v.id} onClick={() => { setActiveVisitorId(v.id); setActiveTab('livechat'); }} className="flex items-center justify-between p-3 rounded-xl hover:bg-hover-subtle cursor-pointer border border-border-primary">
                                            <div>
                                                <p className="text-sm font-bold text-primary">{v.name}</p>
                                                <p className="text-xs text-secondary">{v.channel} • {v.messages[v.messages.length - 1]?.text}</p>
                                            </div>
                                            <span className="text-xs text-accent font-semibold">Open Chat →</span>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </div>
                    )}

                    {activeTab === 'stories' && (
                        <div className="flex flex-col space-y-4">
                            <div className="flex justify-between items-center">
                                <h2 className="text-xl font-bold text-primary">Story Editor ({nodes.length} nodes)</h2>
                                <div className="flex space-x-2">
                                    <button onClick={() => setShowTester(!showTester)} className="px-4 py-2 bg-app hover:bg-hover-subtle text-primary border border-border-secondary rounded-lg text-sm font-medium">
                                        {showTester ? 'Hide Simulator' : 'Test Bot'}
                                    </button>
                                    <button onClick={() => { localStorage.setItem(STORY_STORAGE, JSON.stringify(nodes)); setToast('Story flow saved.'); }} className="px-4 py-2 bg-accent hover:bg-accent-hover text-white rounded-lg text-sm font-medium">
                                        Save Changes
                                    </button>
                                </div>
                            </div>

                            <div className="min-h-[540px] bg-app border border-border-primary rounded-xl flex overflow-hidden">
                                <div className="w-52 bg-surface border-r border-border-primary p-4 flex flex-col gap-3 flex-shrink-0">
                                    <h3 className="font-semibold text-xs text-secondary uppercase">Add Node</h3>
                                    <button onClick={() => addNode('Text Message')} className="flex items-center p-2.5 bg-app hover:bg-hover-subtle border border-border-secondary rounded-lg text-xs font-medium text-primary">
                                        <MessageSquareIcon className="w-4 h-4 mr-2 text-accent" /> Text Message
                                    </button>
                                    <button onClick={() => addNode('Image / Media')} className="flex items-center p-2.5 bg-app hover:bg-hover-subtle border border-border-secondary rounded-lg text-xs font-medium text-primary">
                                        <GlobeIcon className="w-4 h-4 mr-2 text-green-500" /> Image / Media
                                    </button>
                                    <button onClick={() => addNode('User Input')} className="flex items-center p-2.5 bg-app hover:bg-hover-subtle border border-border-secondary rounded-lg text-xs font-medium text-primary">
                                        <UsersIcon className="w-4 h-4 mr-2 text-purple-500" /> User Input
                                    </button>
                                    <button onClick={() => addNode('Integration')} className="flex items-center p-2.5 bg-app hover:bg-hover-subtle border border-border-secondary rounded-lg text-xs font-medium text-primary">
                                        <PuzzleIcon className="w-4 h-4 mr-2 text-orange-500" /> Integration
                                    </button>
                                </div>

                                <div className="flex-grow p-6 overflow-y-auto space-y-4">
                                    {nodes.map((node, idx) => (
                                        <div key={node.id} className={`bg-surface border-2 ${node.isStart ? 'border-accent' : 'border-border-secondary'} rounded-xl p-4 shadow-sm`}>
                                            <div className="flex justify-between items-center mb-2">
                                                <span className="text-xs font-bold text-secondary uppercase">#{idx + 1} • {node.type}</span>
                                                <div className="flex space-x-2">
                                                    <button onClick={() => { setEditingId(node.id); setEditValue(node.content); }} className="p-1 hover:bg-hover-subtle rounded"><EditIcon className="w-3.5 h-3.5 text-secondary" /></button>
                                                    {!node.isStart && (
                                                        <button onClick={() => setNodes(prev => prev.filter(n => n.id !== node.id))} className="p-1 hover:bg-red-100 rounded"><Trash2Icon className="w-3.5 h-3.5 text-red-500" /></button>
                                                    )}
                                                </div>
                                            </div>
                                            {editingId === node.id ? (
                                                <div className="flex gap-2">
                                                    <input value={editValue} onChange={e => setEditValue(e.target.value)} className="flex-grow px-3 py-1.5 border rounded-lg text-sm" />
                                                    <button
                                                        onClick={() => {
                                                            setNodes(prev => prev.map(n => n.id === node.id ? { ...n, content: editValue } : n));
                                                            setEditingId(null);
                                                        }}
                                                        className="px-3 py-1.5 bg-accent text-white rounded-lg text-xs font-bold"
                                                    >
                                                        Save
                                                    </button>
                                                </div>
                                            ) : (
                                                <p className="text-sm text-primary">{node.content}</p>
                                            )}
                                        </div>
                                    ))}
                                </div>

                                {showTester && (
                                    <div className="w-80 bg-surface border-l border-border-primary flex flex-col">
                                        <div className="p-4 border-b border-border-primary flex justify-between items-center">
                                            <span className="font-bold text-sm">Bot Simulator</span>
                                            <button onClick={() => setTestLog([])} className="text-xs text-secondary">Reset</button>
                                        </div>
                                        <div className="flex-grow p-4 space-y-3 overflow-y-auto max-h-[420px]">
                                            {testLog.length === 0 && <p className="text-xs text-secondary">Send "Hello" to execute your current story flow.</p>}
                                            {testLog.map((entry, idx) => (
                                                <div key={idx} className={`p-2.5 rounded-xl text-xs whitespace-pre-wrap ${entry.from === 'user' ? 'bg-accent text-white ml-6' : 'bg-app border border-border-primary mr-6'}`}>
                                                    {entry.text}
                                                </div>
                                            ))}
                                        </div>
                                        <form onSubmit={runBotStep} className="p-3 border-t border-border-primary flex gap-2">
                                            <input value={testInput} onChange={e => setTestInput(e.target.value)} placeholder="Type test message..." className="flex-grow px-3 py-1.5 border rounded-lg text-xs" />
                                            <button type="submit" className="px-3 py-1.5 bg-accent text-white rounded-lg text-xs font-bold">Run</button>
                                        </form>
                                    </div>
                                )}
                            </div>
                        </div>
                    )}

                    {activeTab === 'publish' && (
                        <div>
                            <h2 className="text-xl font-bold text-primary mb-6">Connect Channels</h2>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                {[
                                    { icon: GlobeIcon, name: 'Website Widget', color: 'bg-blue-500' },
                                    { icon: WhatsAppIcon, name: 'WhatsApp', color: 'bg-green-500' },
                                    { icon: MessengerIcon, name: 'Facebook Messenger', color: 'bg-blue-600' },
                                    { icon: SlackIcon, name: 'Slack', color: 'bg-purple-600' },
                                ].map(ch => {
                                    const isConnected = !!channels[ch.name];
                                    return (
                                        <div key={ch.name} className="bg-surface p-6 rounded-xl border border-border-primary flex items-center justify-between">
                                            <div className="flex items-center">
                                                <div className={`p-3 rounded-full ${ch.color} bg-opacity-10 mr-4`}>
                                                    <ch.icon className={`w-8 h-8 ${ch.color.replace('bg-', 'text-')}`} />
                                                </div>
                                                <div>
                                                    <h4 className="font-bold text-primary">{ch.name}</h4>
                                                    <p className="text-sm text-secondary">{isConnected ? 'Webhook active & receiving events' : `Automate conversations on ${ch.name}`}</p>
                                                </div>
                                            </div>
                                            <button
                                                onClick={() => {
                                                    setChannels(prev => ({ ...prev, [ch.name]: !isConnected }));
                                                    setToast(`${ch.name} ${isConnected ? 'disconnected' : 'connected'}.`);
                                                }}
                                                className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${isConnected ? 'bg-green-100 text-green-700 hover:bg-green-200' : 'bg-app text-primary border border-border-secondary hover:bg-hover-subtle'}`}
                                            >
                                                {isConnected ? 'Connected' : 'Connect'}
                                            </button>
                                        </div>
                                    );
                                })}
                            </div>
                        </div>
                    )}

                    {activeTab === 'livechat' && activeVisitor && (
                        <div className="flex h-[580px] bg-surface rounded-2xl border border-border-primary overflow-hidden">
                            <div className="w-1/3 border-r border-border-primary bg-app flex flex-col">
                                <div className="p-4 border-b border-border-primary">
                                    <input
                                        type="text"
                                        value={visitorSearch}
                                        onChange={e => setVisitorSearch(e.target.value)}
                                        placeholder="Search conversations..."
                                        className="w-full bg-surface px-3 py-2 rounded-lg border border-border-secondary text-sm"
                                    />
                                </div>
                                <div className="overflow-y-auto flex-grow">
                                    {filteredVisitors.map(v => (
                                        <div
                                            key={v.id}
                                            onClick={() => setActiveVisitorId(v.id)}
                                            className={`p-4 border-b border-border-primary cursor-pointer hover:bg-hover-subtle ${v.id === activeVisitor.id ? 'bg-surface border-l-4 border-l-accent' : ''}`}
                                        >
                                            <div className="flex justify-between mb-1">
                                                <span className="font-semibold text-sm text-primary">{v.name}</span>
                                                <span className="text-xs text-secondary">{v.time}</span>
                                            </div>
                                            <p className="text-xs text-secondary truncate">{v.messages[v.messages.length - 1]?.text}</p>
                                        </div>
                                    ))}
                                </div>
                            </div>
                            <div className="flex-grow flex flex-col">
                                <div className="p-4 border-b border-border-primary flex justify-between items-center bg-surface">
                                    <div>
                                        <h3 className="font-bold text-primary">{activeVisitor.name}</h3>
                                        <p className="text-xs text-secondary">Via {activeVisitor.channel} • {activeVisitor.takenOver ? 'Human Agent Active' : 'Bot Automated'}</p>
                                    </div>
                                    <button
                                        onClick={() => setVisitors(prev => prev.map(v => v.id === activeVisitor.id ? { ...v, takenOver: !v.takenOver } : v))}
                                        className={`px-3 py-1.5 text-xs font-bold rounded ${activeVisitor.takenOver ? 'bg-emerald-600 text-white' : 'bg-accent text-white'}`}
                                    >
                                        {activeVisitor.takenOver ? 'Agent In Control' : 'Take Over'}
                                    </button>
                                </div>
                                <div className="flex-grow p-4 space-y-4 bg-app overflow-y-auto">
                                    {activeVisitor.messages.map((m, idx) => (
                                        <div key={idx} className={`flex ${m.sender === 'agent' ? 'justify-end' : 'justify-start'}`}>
                                            <div className={`p-3 rounded-xl max-w-[80%] text-sm ${m.sender === 'agent' ? 'bg-accent text-white' : 'bg-surface border border-border-primary text-primary'}`}>
                                                {m.text}
                                            </div>
                                        </div>
                                    ))}
                                </div>
                                <form onSubmit={sendLiveReply} className="p-4 bg-surface border-t border-border-primary flex gap-2">
                                    <input
                                        type="text"
                                        value={replyDraft}
                                        onChange={e => setReplyDraft(e.target.value)}
                                        placeholder="Type a reply..."
                                        className="flex-grow bg-app border border-border-secondary rounded-lg px-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-accent"
                                    />
                                    <button type="submit" className="p-2 bg-accent text-white rounded-lg"><PlayIcon className="w-5 h-5" /></button>
                                </form>
                            </div>
                        </div>
                    )}
                </div>
            </main>
        </div>
    );
};
