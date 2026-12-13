
import React, { useState } from 'react';
import { 
    UsersIcon, MessageSquareIcon, FlowIcon, PuzzleIcon, 
    WhatsAppIcon, MessengerIcon, SlackIcon, GlobeIcon, 
    SettingsIcon, AnalyticsIcon, PlusIcon, PlayIcon, 
    Trash2Icon, EditIcon
} from './icons';
import { useTranslation } from '../hooks/useTranslation';

type BuilderTab = 'dashboard' | 'stories' | 'livechat' | 'publish';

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

const StoryNode: React.FC<{ type: string; content: string; isStart?: boolean }> = ({ type, content, isStart }) => (
    <div className={`w-64 bg-surface border-2 ${isStart ? 'border-accent' : 'border-border-secondary'} rounded-lg p-3 shadow-sm relative group`}>
        {isStart && <span className="absolute -top-3 left-3 bg-accent text-white text-xs px-2 py-0.5 rounded-full uppercase font-bold">Start</span>}
        <div className="flex justify-between items-center mb-2">
            <span className="text-xs font-semibold text-secondary uppercase">{type}</span>
            <div className="flex space-x-1 opacity-0 group-hover:opacity-100 transition-opacity">
                <button className="p-1 hover:bg-hover-subtle rounded"><EditIcon className="w-3 h-3 text-secondary" /></button>
                <button className="p-1 hover:bg-red-100 rounded"><Trash2Icon className="w-3 h-3 text-red-500" /></button>
            </div>
        </div>
        <p className="text-sm text-primary line-clamp-2">{content}</p>
        <div className="absolute -right-3 top-1/2 w-3 h-3 bg-accent rounded-full border-2 border-white transform -translate-y-1/2 cursor-pointer hover:scale-125 transition-transform" title="Connect"></div>
    </div>
);

const StoryBuilder: React.FC = () => {
    return (
        <div className="h-[600px] bg-app border border-border-primary rounded-xl relative overflow-hidden flex">
            {/* Sidebar for Node Types */}
            <div className="w-48 bg-surface border-r border-border-primary p-4 flex flex-col gap-3">
                <h3 className="font-semibold text-sm text-secondary uppercase mb-2">Add Node</h3>
                <button className="flex items-center p-2 bg-app hover:bg-hover-subtle border border-border-secondary rounded text-sm text-primary">
                    <MessageSquareIcon className="w-4 h-4 mr-2 text-accent" /> Text Message
                </button>
                <button className="flex items-center p-2 bg-app hover:bg-hover-subtle border border-border-secondary rounded text-sm text-primary">
                    <GlobeIcon className="w-4 h-4 mr-2 text-green-500" /> Image / Media
                </button>
                <button className="flex items-center p-2 bg-app hover:bg-hover-subtle border border-border-secondary rounded text-sm text-primary">
                    <UsersIcon className="w-4 h-4 mr-2 text-purple-500" /> User Input
                </button>
                <button className="flex items-center p-2 bg-app hover:bg-hover-subtle border border-border-secondary rounded text-sm text-primary">
                    <PuzzleIcon className="w-4 h-4 mr-2 text-orange-500" /> Integration
                </button>
            </div>

            {/* Canvas Area (Simulated) */}
            <div className="flex-grow relative bg-slate-50 dark:bg-slate-900/50 p-8 overflow-auto">
                <div className="absolute inset-0 opacity-10 pointer-events-none" style={{ backgroundImage: 'radial-gradient(#64748b 1px, transparent 1px)', backgroundSize: '20px 20px' }}></div>
                
                {/* Simulated Flow */}
                <div className="relative h-full w-full">
                    <div className="absolute top-10 left-10">
                        <StoryNode type="Trigger" content="User says: 'Hello' or 'Hi'" isStart />
                    </div>
                    
                    {/* Connecting Line */}
                    <svg className="absolute top-0 left-0 w-full h-full pointer-events-none" style={{ zIndex: 0 }}>
                        <path d="M 306 75 C 356 75, 356 75, 406 75" stroke="#94a3b8" strokeWidth="2" fill="none" />
                    </svg>

                    <div className="absolute top-10 left-[400px]">
                        <StoryNode type="Response" content="Hi there! Welcome to BharatAI Support. How can I help you today?" />
                    </div>

                     <svg className="absolute top-0 left-0 w-full h-full pointer-events-none" style={{ zIndex: 0 }}>
                        <path d="M 666 75 C 716 75, 716 180, 766 180" stroke="#94a3b8" strokeWidth="2" fill="none" />
                        <path d="M 666 75 C 716 75, 716 -30, 766 -30" stroke="#94a3b8" strokeWidth="2" fill="none" />
                    </svg>

                    <div className="absolute top-[-60px] left-[760px]">
                        <StoryNode type="Button" content="I want to buy something" />
                    </div>
                    <div className="absolute top-[150px] left-[760px]">
                        <StoryNode type="Button" content="Talk to support" />
                    </div>
                </div>
            </div>
        </div>
    );
};

const ChannelCard: React.FC<{ icon: React.ElementType; name: string; status: 'connected' | 'disconnected'; color: string }> = ({ icon: Icon, name, status, color }) => (
    <div className="bg-surface p-6 rounded-xl border border-border-primary flex items-center justify-between">
        <div className="flex items-center">
            <div className={`p-3 rounded-full ${color} bg-opacity-10 mr-4`}>
                <Icon className={`w-8 h-8 ${color.replace('bg-', 'text-')}`} />
            </div>
            <div>
                <h4 className="font-bold text-primary">{name}</h4>
                <p className="text-sm text-secondary">Automate conversations on {name}</p>
            </div>
        </div>
        <button 
            className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                status === 'connected' 
                ? 'bg-green-100 text-green-700 hover:bg-green-200' 
                : 'bg-app text-primary hover:bg-hover-subtle border border-border-secondary'
            }`}
        >
            {status === 'connected' ? 'Connected' : 'Connect'}
        </button>
    </div>
);

export const BotBuilderView: React.FC = () => {
    const { t } = useTranslation();
    const [activeTab, setActiveTab] = useState<BuilderTab>('dashboard');

    return (
        <div className="flex-grow flex flex-col h-full bg-app overflow-hidden">
            {/* Header */}
            <header className="flex-shrink-0 bg-surface border-b border-border-primary px-6 py-4">
                <div className="max-w-7xl mx-auto flex justify-between items-center">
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
                                    activeTab === tab.id 
                                    ? 'bg-surface text-accent shadow-sm' 
                                    : 'text-secondary hover:text-primary'
                                }`}
                            >
                                <tab.icon className="w-4 h-4 mr-2" />
                                {tab.label}
                            </button>
                        ))}
                    </div>
                </div>
            </header>

            {/* Main Content */}
            <main className="flex-grow overflow-y-auto p-6 md:p-8">
                <div className="max-w-7xl mx-auto">
                    {activeTab === 'dashboard' && (
                        <div className="animate-in fade-in slide-in-from-bottom-4 duration-300">
                            <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
                                <StatCard title="Total Users" value="12,450" icon={UsersIcon} color="bg-blue-500" />
                                <StatCard title="Messages Sent" value="85,302" icon={MessageSquareIcon} color="bg-purple-500" />
                                <StatCard title="Active Bots" value="4" icon={FlowIcon} color="bg-green-500" />
                                <StatCard title="Human Handover" value="1.2%" icon={UsersIcon} color="bg-orange-500" />
                            </div>
                            
                            <div className="bg-surface rounded-2xl border border-border-primary p-6">
                                <h3 className="text-lg font-bold text-primary mb-4">Recent Activity</h3>
                                <div className="space-y-4">
                                    {[1, 2, 3].map(i => (
                                        <div key={i} className="flex items-center justify-between border-b border-border-primary pb-3 last:border-0 last:pb-0">
                                            <div className="flex items-center">
                                                <div className="w-10 h-10 rounded-full bg-app flex items-center justify-center mr-3">
                                                    <UsersIcon className="w-5 h-5 text-secondary" />
                                                </div>
                                                <div>
                                                    <p className="text-sm font-medium text-primary">User #{2400 + i}</p>
                                                    <p className="text-xs text-secondary">Started conversation on Website</p>
                                                </div>
                                            </div>
                                            <span className="text-xs text-tertiary">{i * 5} mins ago</span>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </div>
                    )}

                    {activeTab === 'stories' && (
                        <div className="animate-in fade-in slide-in-from-bottom-4 duration-300 h-full flex flex-col">
                            <div className="flex justify-between items-center mb-4">
                                <h2 className="text-xl font-bold text-primary">Story Editor</h2>
                                <div className="flex space-x-2">
                                    <button className="px-4 py-2 bg-app hover:bg-hover-subtle text-primary border border-border-secondary rounded-lg text-sm font-medium">Test Bot</button>
                                    <button className="px-4 py-2 bg-accent hover:bg-accent-hover text-white rounded-lg text-sm font-medium">Save Changes</button>
                                </div>
                            </div>
                            <StoryBuilder />
                        </div>
                    )}

                    {activeTab === 'publish' && (
                        <div className="animate-in fade-in slide-in-from-bottom-4 duration-300">
                            <h2 className="text-xl font-bold text-primary mb-6">Connect Channels</h2>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                <ChannelCard icon={GlobeIcon} name="Website Widget" status="connected" color="bg-blue-500" />
                                <ChannelCard icon={WhatsAppIcon} name="WhatsApp" status="disconnected" color="bg-green-500" />
                                <ChannelCard icon={MessengerIcon} name="Facebook Messenger" status="disconnected" color="bg-blue-600" />
                                <ChannelCard icon={SlackIcon} name="Slack" status="disconnected" color="bg-purple-600" />
                            </div>
                        </div>
                    )}

                    {activeTab === 'livechat' && (
                        <div className="animate-in fade-in slide-in-from-bottom-4 duration-300 flex h-[600px] bg-surface rounded-2xl border border-border-primary overflow-hidden">
                            <div className="w-1/3 border-r border-border-primary bg-app">
                                <div className="p-4 border-b border-border-primary">
                                    <input type="text" placeholder="Search conversations..." className="w-full bg-surface px-3 py-2 rounded-lg border border-border-secondary text-sm" />
                                </div>
                                <div>
                                    {[1, 2, 3, 4].map(i => (
                                        <div key={i} className={`p-4 border-b border-border-primary cursor-pointer hover:bg-hover-subtle ${i === 1 ? 'bg-white dark:bg-slate-800 border-l-4 border-l-accent' : ''}`}>
                                            <div className="flex justify-between mb-1">
                                                <span className="font-semibold text-sm text-primary">Visitor #{300 + i}</span>
                                                <span className="text-xs text-secondary">12:30 PM</span>
                                            </div>
                                            <p className="text-xs text-secondary truncate">I need help with pricing regarding the...</p>
                                        </div>
                                    ))}
                                </div>
                            </div>
                            <div className="flex-grow flex flex-col">
                                <div className="p-4 border-b border-border-primary flex justify-between items-center bg-surface">
                                    <div>
                                        <h3 className="font-bold text-primary">Visitor #301</h3>
                                        <p className="text-xs text-secondary">Via Website • Online</p>
                                    </div>
                                    <button className="px-3 py-1 bg-accent text-white text-xs font-bold rounded">Take Over</button>
                                </div>
                                <div className="flex-grow p-4 space-y-4 bg-app overflow-y-auto">
                                    <div className="flex justify-start">
                                        <div className="bg-white dark:bg-slate-800 p-3 rounded-tr-xl rounded-br-xl rounded-bl-xl border border-border-primary max-w-[80%]">
                                            <p className="text-sm text-primary">Hi, I'm looking for pricing info.</p>
                                        </div>
                                    </div>
                                    <div className="flex justify-end">
                                        <div className="bg-accent text-white p-3 rounded-tl-xl rounded-bl-xl rounded-br-xl max-w-[80%]">
                                            <p className="text-sm">Hello! You can find our pricing plans on the pricing page. Would you like me to send you the link?</p>
                                        </div>
                                    </div>
                                </div>
                                <div className="p-4 bg-surface border-t border-border-primary">
                                    <div className="flex gap-2">
                                        <input type="text" placeholder="Type a reply..." className="flex-grow bg-app border border-border-secondary rounded-lg px-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-accent" />
                                        <button className="p-2 bg-accent text-white rounded-lg"><PlayIcon className="w-5 h-5" /></button>
                                    </div>
                                </div>
                            </div>
                        </div>
                    )}
                </div>
            </main>
        </div>
    );
};
