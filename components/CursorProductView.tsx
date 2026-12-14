import React, { useState } from 'react';
import {
    CodeIcon,
    ZapIcon,
    MessageSquareIcon,
    CpuIcon,
    LayersIcon,
    ShieldIcon,
    SettingsIcon,
    TerminalIcon,
    MousePointerIcon,
    StarIcon,
    SparklesIcon,
    XIcon,
    CopyIcon,
    CheckIcon,
    DownloadIcon
} from './icons';

interface CursorFeature {
    id: string;
    title: string;
    description: string;
    icon: React.ElementType;
    badge?: string;
    accent: string;
    capabilities: string[];
    shortcut: string;
    docGuide: string;
    snippet: string;
}

const CURSOR_FEATURES: CursorFeature[] = [
    {
        id: 'chat',
        title: 'AI Chat',
        description: 'Context-aware conversation about your entire codebase. Ask questions, get explanations, or request refactors.',
        icon: MessageSquareIcon,
        badge: 'Popular',
        accent: 'bg-indigo-500',
        capabilities: ['File Context', 'Code Generation', 'Doc Search'],
        shortcut: 'Cmd/Ctrl + L',
        docGuide: 'Mention files with @filename, symbol definitions with @symbol, or index external docs with @Docs to ground every response in real project context.',
        snippet: '@Codebase Trace where user permissions are validated and highlight any unguarded routes.'
    },
    {
        id: 'composer',
        title: 'Cursor Composer',
        description: 'Multi-file AI workspace. Create entire features across multiple files with a single prompt.',
        icon: LayersIcon,
        badge: 'Powerful',
        accent: 'bg-emerald-600',
        capabilities: ['Multi-file Edit', 'System Design', 'Plan Execution'],
        shortcut: 'Cmd/Ctrl + I',
        docGuide: 'Composer coordinates edits across React components, Express routes, and TypeScript types simultaneously with reviewable inline diffs.',
        snippet: 'Create /api/invoices endpoint in server.ts and wire an InvoiceTable component in components/ using existing Tailwind tokens.'
    },
    {
        id: 'tab',
        title: 'Copilot++ (Tab)',
        description: 'Next-generation autocomplete that predicts your next few lines and edits based on current context.',
        icon: ZapIcon,
        accent: 'bg-orange-500',
        capabilities: ['Fast Prediction', 'Edit Detection', 'Pattern Sync'],
        shortcut: 'Tab / Esc',
        docGuide: 'Predicts multi-line diffs, missing imports, and next cursor jump locations automatically after you modify a function signature.',
        snippet: '// Rename parameter `userId` -> `accountId`; press Tab to propagate edits across the call sites.'
    },
    {
        id: 'indexing',
        title: 'Smart Indexing',
        description: 'High-performance local indexing (RAG) that gives the AI a perfect mental model of your project.',
        icon: CodeIcon,
        accent: 'bg-blue-600',
        capabilities: ['Symlink Support', 'Fast Refresh', 'Local Embeddings'],
        shortcut: 'Cmd/Ctrl + Shift + P -> Resync Index',
        docGuide: 'Configure .cursorignore to exclude build artifacts, dist/, and node_modules/ so semantic embeddings stay fast and accurate.',
        snippet: '# .cursorignore\ndist/\nnode_modules/\n*.log\n.env*'
    },
    {
        id: 'cmdk',
        title: 'AI Cmd K',
        description: 'Edit code in-place using natural language. Highlight blocks and tell Cursor what to change.',
        icon: MousePointerIcon,
        accent: 'bg-rose-500',
        capabilities: ['Instant Edits', 'Inline Diff', 'Natural Language'],
        shortcut: 'Cmd/Ctrl + K',
        docGuide: 'Select any function or JSX block and press Cmd/Ctrl + K to apply scoped transformations with red/green diff review.',
        snippet: 'Convert this callback-based helper to async/await with typed AbortSignal cancellation support.'
    },
    {
        id: 'terminal',
        title: 'Terminal AI',
        description: 'Debug errors and generate CLI commands directly in the terminal with AI assistance.',
        icon: TerminalIcon,
        accent: 'bg-slate-800',
        capabilities: ['Error Debugging', 'Command Gen', 'Shell Context'],
        shortcut: 'Cmd/Ctrl + K (inside Terminal)',
        docGuide: 'Generate safe bash pipelines, Docker commands, or git history filters without leaving your integrated shell.',
        snippet: 'Find all TypeScript files modified in the last 24h excluding node_modules and run tsc --noEmit'
    },
    {
        id: 'rules',
        title: 'Custom Rules',
        description: 'Define your own personality for the AI using .cursorrules to enforce coding standards.',
        icon: SettingsIcon,
        accent: 'bg-violet-600',
        capabilities: ['Standard Enforcement', 'Project Guides', 'Style Sync'],
        shortcut: '.cursor/rules/*.mdc',
        docGuide: 'Store project-specific architecture conventions, Tailwind rules, and TypeScript strictness guidelines inside .cursorrules.',
        snippet: 'Always use TypeScript strict mode, Tailwind utility classes, and server-side API proxying for secrets.'
    },
    {
        id: 'security',
        title: 'Privacy Mode',
        description: 'Enterprise-grade security. SOC2 compliant and optional local-only processing available.',
        icon: ShieldIcon,
        badge: 'Secure',
        accent: 'bg-cyan-600',
        capabilities: ['SOC2 Type II', 'Zero Data Retention', 'Private Mode'],
        shortcut: 'Settings -> Privacy Mode',
        docGuide: 'Enable Privacy Mode to guarantee zero prompt/code retention on inference providers with full SOC2 Type II controls.',
        snippet: '{"privacyMode": true, "telemetry": false}'
    }
];

export const CursorProductView: React.FC = () => {
    const [activeFeature, setActiveFeature] = useState<CursorFeature | null>(null);
    const [copiedSnippet, setCopiedSnippet] = useState(false);
    const [showPricingModal, setShowPricingModal] = useState(false);
    const [seatCount, setSeatCount] = useState(5);
    const [annualBilling, setAnnualBilling] = useState(true);
    const [downloadedRules, setDownloadedRules] = useState(false);

    const handleDownloadStarterPack = () => {
        const rulesContent = `# Bharatcloudai Enterprise .cursorrules\n\n` +
            `- Use TypeScript with strict typing and top-level imports.\n` +
            `- Use Tailwind CSS utility classes; avoid inline styles.\n` +
            `- Keep API keys strictly on the backend (/api/* routes).\n` +
            `- Ensure every UI control has persistent or API-backed behavior.\n`;
        const blob = new Blob([rulesContent], { type: 'text/plain;charset=utf-8' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = '.cursorrules';
        a.click();
        URL.revokeObjectURL(url);
        setDownloadedRules(true);
    };

    const handleDownloadQuote = () => {
        const unitPrice = annualBilling ? 1650 : 2050;
        const total = seatCount * unitPrice;
        const quote = `BHARATCLOUDAI x CURSOR PRO ENTERPRISE QUOTE\n` +
            `Seats: ${seatCount}\n` +
            `Billing Cycle: ${annualBilling ? 'Annual (20% Discount Applied)' : 'Monthly'}\n` +
            `Per-Seat Rate: INR ${unitPrice.toLocaleString('en-IN')}/month\n` +
            `Estimated Monthly Total: INR ${total.toLocaleString('en-IN')}\n` +
            `Included: SOC2 Privacy Mode, Unlimited Tab++, Priority Claude/Gemini Routing\n`;
        const blob = new Blob([quote], { type: 'text/plain;charset=utf-8' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `cursor-pro-quote-${seatCount}-seats.txt`;
        a.click();
        URL.revokeObjectURL(url);
    };

    return (
        <div className="flex-grow flex flex-col h-full bg-app overflow-hidden">
            <header className="flex-shrink-0 glossy-glass border-b border-white/50 p-8 md:p-10 relative overflow-hidden">
                <div className="absolute top-0 right-0 w-96 h-96 bg-indigo-500/10 blur-[130px] rounded-full"></div>
                <div className="absolute bottom-0 left-0 w-72 h-72 bg-emerald-500/5 blur-[110px] rounded-full"></div>

                <div className="max-w-7xl mx-auto relative z-10">
                    <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-8">
                        <div className="flex items-center space-x-6">
                            <div className="p-4 rounded-[2rem] bg-gradient-to-br from-indigo-600 via-slate-900 to-black shadow-2xl embossed-3d icon-box-3d hover:rotate-6 transition-transform">
                                <SparklesIcon className="w-10 h-10 text-white drop-shadow-md" />
                            </div>
                            <div>
                                <h1 className="text-4xl md:text-5xl font-black text-primary tracking-tighter uppercase italic drop-shadow-sm">
                                    CURSOR <span className="text-indigo-600 text-lg not-italic align-top ml-1">AI</span>
                                </h1>
                                <p className="text-secondary text-[11px] font-black uppercase tracking-[0.4em] mt-2 opacity-70">The World's Best AI Code Editor</p>
                            </div>
                        </div>

                        <div className="flex gap-4">
                            <div className="px-6 py-3 bg-white/90 backdrop-blur-md embossed-3d rounded-2xl border-white shadow-xl flex flex-col">
                                <span className="text-[10px] font-black uppercase text-slate-400 tracking-widest leading-none mb-1">Status</span>
                                <span className="text-lg font-black text-emerald-600 tracking-tight flex items-center gap-2">
                                    <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></div>
                                    Synchronized
                                </span>
                            </div>
                        </div>
                    </div>
                </div>
            </header>

            <main className="flex-grow overflow-y-auto p-8 md:p-12 custom-scrollbar">
                <div className="max-w-7xl mx-auto">
                    {/* Feature Highlight */}
                    <div className="mb-14 grid grid-cols-1 md:grid-cols-3 gap-8">
                        <div className="bg-white p-8 rounded-[2.5rem] embossed-heavy border border-white/50 relative overflow-hidden group">
                            <div className="absolute top-0 right-0 p-4 opacity-10">
                                <CpuIcon className="w-12 h-12 text-indigo-500" />
                            </div>
                            <h4 className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-2">Editor Engine</h4>
                            <p className="text-4xl font-black text-primary tracking-tighter">VS Code Fork</p>
                            <p className="text-xs font-bold text-accent mt-2 italic">Familiar Ecosystem</p>
                        </div>
                        <div className="bg-white p-8 rounded-[2.5rem] embossed-heavy border border-white/50 relative overflow-hidden group">
                            <div className="absolute top-0 right-0 p-4 opacity-10">
                                <StarIcon className="w-12 h-12 text-yellow-500" />
                            </div>
                            <h4 className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-2">Model Choice</h4>
                            <p className="text-4xl font-black text-primary tracking-tighter">GPT-4 / Claude / Gemini</p>
                            <p className="text-xs font-bold text-emerald-500 mt-2 italic">State of the Art AI</p>
                        </div>
                        <div className="bg-white p-8 rounded-[2.5rem] embossed-heavy border border-white/50 relative overflow-hidden group">
                            <div className="absolute top-0 right-0 p-4 opacity-10">
                                <ZapIcon className="w-12 h-12 text-orange-500" />
                            </div>
                            <h4 className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-2">Productivity</h4>
                            <p className="text-4xl font-black text-primary tracking-tighter">10X Boost</p>
                            <p className="text-xs font-bold text-indigo-500 mt-2 italic">Developer Velocity</p>
                        </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
                        {CURSOR_FEATURES.map((feature) => (
                            <div key={feature.id} className="group bg-white rounded-[2.5rem] embossed-heavy overflow-hidden hover:shadow-2xl transition-all duration-500 hover:-translate-y-3 flex flex-col h-full border border-white/40">
                                <div className={`p-8 ${feature.accent} bg-opacity-5 flex items-center justify-between relative`}>
                                    <div className="absolute inset-0 bg-gradient-to-br from-white/30 to-transparent pointer-events-none"></div>
                                    <div className={`p-4 rounded-2xl ${feature.accent} text-white shadow-xl embossed-3d relative z-10 icon-box-3d`}>
                                        <feature.icon className="w-6 h-6 drop-shadow-md" />
                                    </div>
                                    {feature.badge && (
                                        <span className="text-[8px] font-black uppercase px-3 py-1 bg-white shadow-md rounded-full text-primary tracking-widest relative z-10 border border-black/5">
                                            {feature.badge}
                                        </span>
                                    )}
                                </div>

                                <div className="p-8 flex-grow flex flex-col">
                                    <h3 className="text-xl font-black text-primary mb-3 group-hover:text-accent transition-colors tracking-tight leading-tight uppercase italic">{feature.title}</h3>
                                    <p className="text-xs font-semibold text-slate-400 mb-6 leading-relaxed italic opacity-80">{feature.description}</p>

                                    <div className="space-y-2 mb-8 bg-slate-50/50 p-5 rounded-2xl">
                                        {feature.capabilities.map((cap, idx) => (
                                            <div key={idx} className="flex items-center text-[9px] font-black text-slate-600 uppercase tracking-wide">
                                                <div className={`w-1.5 h-1.5 rounded-full ${feature.accent} mr-3 shadow-sm`} />
                                                {cap}
                                            </div>
                                        ))}
                                    </div>

                                    <button
                                        onClick={() => { setActiveFeature(feature); setCopiedSnippet(false); }}
                                        className="mt-auto w-full py-4 shiny-gradient-navy text-white rounded-2xl font-black uppercase text-[9px] tracking-[0.2em] transition-all hover:scale-[1.03] active:scale-95 shadow-xl"
                                    >
                                        View Documentation
                                    </button>
                                </div>
                            </div>
                        ))}
                    </div>

                    {/* Bottom CTA */}
                    <div className="mt-20 bg-gradient-to-br from-indigo-900 via-slate-900 to-black rounded-[4rem] p-12 md:p-20 text-white relative overflow-hidden shadow-2xl embossed-3d border border-white/10">
                        <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-indigo-500/5 rounded-full -translate-y-1/2 translate-x-1/2 blur-[120px]"></div>
                        <div className="relative z-10 flex flex-col lg:flex-row items-center gap-16">
                            <div className="flex-grow text-center lg:text-left">
                                <h2 className="text-4xl md:text-6xl font-black tracking-tighter mb-8 leading-none uppercase italic drop-shadow-lg">Coding at the speed of <span className="text-indigo-400 underline decoration-white/20">thought</span>.</h2>
                                <p className="text-white/40 mb-12 max-w-2xl text-lg font-medium leading-relaxed italic mx-auto lg:mx-0">Cursor is designed to be the pair programmer you always wanted. It knows your codebase, understands your intent, and writes code that works.</p>
                                <div className="flex flex-wrap justify-center lg:justify-start gap-6">
                                    <button
                                        onClick={handleDownloadStarterPack}
                                        className="px-10 py-6 bg-white text-indigo-900 rounded-3xl font-black uppercase tracking-[0.3em] hover:scale-105 active:scale-95 transition-all shadow-xl whitespace-nowrap text-xs border border-white flex items-center gap-2"
                                    >
                                        <DownloadIcon className="w-4 h-4" />
                                        {downloadedRules ? '.cursorrules Downloaded' : 'Download .cursorrules'}
                                    </button>
                                    <button
                                        onClick={() => setShowPricingModal(true)}
                                        className="px-10 py-6 bg-white/5 border border-white/20 backdrop-blur-xl text-white rounded-3xl font-black uppercase tracking-[0.3em] hover:bg-white/10 transition-all text-xs"
                                    >
                                        Check Pro Pricing
                                    </button>
                                </div>
                            </div>
                            <div className="flex-shrink-0 grid grid-cols-2 gap-4">
                                <div className="w-24 h-24 rounded-3xl bg-white/5 embossed-3d flex items-center justify-center opacity-20"><StarIcon className="w-8 h-8" /></div>
                                <div className="w-24 h-24 rounded-3xl bg-white/10 embossed-3d flex items-center justify-center opacity-40"><CodeIcon className="w-8 h-8" /></div>
                                <div className="w-24 h-24 rounded-3xl bg-white/40 embossed-3d flex items-center justify-center opacity-60"><SparklesIcon className="w-8 h-8" /></div>
                                <div className="w-24 h-24 rounded-3xl bg-white flex items-center justify-center shadow-lg"><MousePointerIcon className="w-8 h-8 text-indigo-900" /></div>
                            </div>
                        </div>
                    </div>
                </div>
            </main>

            {/* Documentation Modal */}
            {activeFeature && (
                <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4" onClick={() => setActiveFeature(null)}>
                    <div className="bg-white rounded-3xl max-w-xl w-full p-8 shadow-2xl border border-slate-100" onClick={e => e.stopPropagation()}>
                        <div className="flex items-start justify-between mb-6 gap-4">
                            <div>
                                <span className="text-[10px] font-black uppercase tracking-widest text-indigo-600">Shortcut: {activeFeature.shortcut}</span>
                                <h3 className="text-2xl font-black text-navy-royal uppercase italic">{activeFeature.title}</h3>
                            </div>
                            <button onClick={() => setActiveFeature(null)} className="p-2 rounded-xl hover:bg-slate-100">
                                <XIcon className="w-5 h-5 text-slate-500" />
                            </button>
                        </div>
                        <p className="text-sm text-slate-600 leading-relaxed mb-5">{activeFeature.docGuide}</p>
                        <div className="bg-slate-900 text-slate-100 rounded-2xl p-4 font-mono text-xs mb-5 relative">
                            <pre className="whitespace-pre-wrap pr-20">{activeFeature.snippet}</pre>
                            <button
                                onClick={() => {
                                    navigator.clipboard.writeText(activeFeature.snippet);
                                    setCopiedSnippet(true);
                                }}
                                className="absolute top-3 right-3 px-2.5 py-1 bg-white/10 hover:bg-white/20 rounded-lg text-[10px] font-bold flex items-center gap-1"
                            >
                                {copiedSnippet ? <CheckIcon className="w-3.5 h-3.5 text-emerald-400" /> : <CopyIcon className="w-3.5 h-3.5" />}
                                <span>{copiedSnippet ? 'Copied' : 'Copy'}</span>
                            </button>
                        </div>
                        <a
                            href="https://docs.cursor.com"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center justify-center w-full py-3.5 shiny-gradient-navy text-white rounded-xl font-black uppercase text-xs tracking-widest"
                        >
                            Open Official Cursor Docs
                        </a>
                    </div>
                </div>
            )}

            {/* Pricing Calculator Modal */}
            {showPricingModal && (
                <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4" onClick={() => setShowPricingModal(false)}>
                    <div className="bg-white rounded-3xl max-w-lg w-full p-8 shadow-2xl border border-slate-100" onClick={e => e.stopPropagation()}>
                        <div className="flex items-center justify-between mb-6">
                            <div>
                                <span className="text-[10px] font-black uppercase tracking-widest text-indigo-600">Team Seat Calculator</span>
                                <h3 className="text-2xl font-black text-navy-royal uppercase italic">Cursor Pro & Business</h3>
                            </div>
                            <button onClick={() => setShowPricingModal(false)} className="p-2 rounded-xl hover:bg-slate-100">
                                <XIcon className="w-5 h-5 text-slate-500" />
                            </button>
                        </div>
                        <div className="space-y-5">
                            <div className="flex items-center justify-between bg-slate-50 p-4 rounded-2xl">
                                <span className="text-xs font-black uppercase text-slate-600">Billing Cycle</span>
                                <button
                                    onClick={() => setAnnualBilling(!annualBilling)}
                                    className="px-4 py-2 rounded-xl bg-indigo-600 text-white text-xs font-black uppercase"
                                >
                                    {annualBilling ? 'Annual (Save 20%)' : 'Monthly'}
                                </button>
                            </div>
                            <div>
                                <div className="flex justify-between text-xs font-black uppercase text-slate-600 mb-2">
                                    <span>Developer Seats</span>
                                    <span>{seatCount} seats</span>
                                </div>
                                <input
                                    type="range"
                                    min="1"
                                    max="100"
                                    value={seatCount}
                                    onChange={e => setSeatCount(Number(e.target.value))}
                                    className="w-full accent-indigo-600"
                                />
                            </div>
                            <div className="p-5 bg-indigo-50 rounded-2xl border border-indigo-100 text-center">
                                <p className="text-[10px] font-black uppercase tracking-widest text-indigo-500">Estimated Monthly Total</p>
                                <p className="text-3xl font-black text-indigo-950 mt-1">
                                    ₹ {(seatCount * (annualBilling ? 1650 : 2050)).toLocaleString('en-IN')} / mo
                                </p>
                            </div>
                            <button
                                onClick={handleDownloadQuote}
                                className="w-full py-3.5 shiny-gradient-navy text-white rounded-xl font-black uppercase text-xs tracking-widest flex items-center justify-center gap-2"
                            >
                                <DownloadIcon className="w-4 h-4" />
                                Export Team Quote (.txt)
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};
