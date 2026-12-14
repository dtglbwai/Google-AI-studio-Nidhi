import React, { useState, useRef } from 'react';
import {
    UsersIcon,
    BriefcaseIcon,
    CalendarIcon,
    ClipboardListIcon,
    AnalyticsIcon,
    GlobeIcon,
    CheckCircleIcon,
    PhoneIcon,
    MailIcon,
    StarIcon,
    ChevronRightIcon,
    LayoutSidebarRightIcon,
    DatabaseIcon,
    KeyIcon,
    ShieldIcon,
    MegaphoneIcon,
    SearchIcon,
    CalculatorIcon,
    TrendingUpIcon,
    XIcon
} from './icons';

interface ServiceItem {
    id: string;
    title: string;
    description: string;
    icon: React.ElementType;
    features: string[];
    accent: string;
    badge?: string;
}

interface CandidateRow {
    id: string;
    name: string;
    position: string;
    rating: number;
    status: 'Screened' | 'Interviewing' | 'Offered' | 'Hired';
    source: string;
}

const INFOCRUIT_FEATURES: ServiceItem[] = [
    { id: 'ats', title: 'Cloud-Based ATS', description: 'Next-gen Applicant Tracking System with AI-powered resume parsing and scoring.', icon: UsersIcon, features: ['Resume Sourcing', 'Pipeline Tracking', 'Advanced Search', 'Mass Emailing'], accent: 'bg-orange-500', badge: 'Core' },
    { id: 'job-board', title: 'Job Board Engine', description: 'Build and manage your own job board or sync with global portals instantly.', icon: MegaphoneIcon, features: ['Multi-Post', 'SEO Enabled', 'Social Integration', 'White Label'], accent: 'bg-blue-600' },
    { id: 'client-portal', title: 'Client CRM Portal', description: 'Dedicated portal for your B2B clients to review and feedback on candidates.', icon: LayoutSidebarRightIcon, features: ['Real-time Progress', 'Feedback System', 'Interview Status', 'Invoice Tracking'], accent: 'bg-indigo-600', badge: 'Premium' },
    { id: 'interview', title: 'Interview Suite', description: 'Automated interview scheduling with integrated video conferencing and scoring.', icon: CalendarIcon, features: ['Google/Outlook Sync', 'Scoring Rubric', 'Automated Invites', 'Reminders'], accent: 'bg-rose-500' },
    { id: 'vendor', title: 'Vendor Management', description: 'Consolidate external recruitment partners into a single controlled platform.', icon: GlobeIcon, features: ['VMS Dashboard', 'SLA Tracking', 'Agency Portal', 'Duplicate Check'], accent: 'bg-emerald-600' },
    { id: 'onboarding', title: 'Digital Onboarding', description: 'Seamless transition from candidate to employee with paperless documentation.', icon: ClipboardListIcon, features: ['e-Signatures', 'Induction Portal', 'KYC Verification', 'Self-service'], accent: 'bg-amber-600' },
    { id: 'payroll', title: 'Payroll Sync', description: 'Direct integration with payroll software for instant salary disbursement.', icon: DatabaseIcon, features: ['Biometric Link', 'CTC Calculator', 'Tax Compliance', 'Single Click Pay'], accent: 'bg-slate-800' },
    { id: 'analytics', title: 'Hiring Analytics', description: 'Deep insights into your recruitment ROI and team performance metrics.', icon: AnalyticsIcon, features: ['ROI Dashboard', 'Lead Conversion', 'Cost Per Hire', 'Predictive Hiring'], accent: 'bg-cyan-600', badge: 'Enterprise' }
];

const INITIAL_CANDIDATES: CandidateRow[] = [
    { id: 'c1', name: 'Arjun Mehra', position: 'Lead React Developer', rating: 4.8, status: 'Interviewing', source: 'LinkedIn' },
    { id: 'c2', name: 'Sara Khan', position: 'UI/UX Designer', rating: 4.5, status: 'Screened', source: 'Direct' },
    { id: 'c3', name: 'Michael Chen', position: 'Backend Engineer', rating: 4.2, status: 'Offered', source: 'Indeed' },
    { id: 'c4', name: 'Elena Gilbert', position: 'Product Manager', rating: 4.9, status: 'Hired', source: 'Referral' },
];

export const InfocruitView: React.FC = () => {
    const enquiryRef = useRef<HTMLDivElement>(null);
    const [candidates, setCandidates] = useState<CandidateRow[]>(INITIAL_CANDIDATES);
    const [statusFilter, setStatusFilter] = useState<'All' | CandidateRow['status']>('All');
    const [activeModule, setActiveModule] = useState<ServiceItem | null>(null);
    const [toast, setToast] = useState<string | null>(null);

    const [firstName, setFirstName] = useState('');
    const [lastName, setLastName] = useState('');
    const [email, setEmail] = useState('');
    const [company, setCompany] = useState('');
    const [notes, setNotes] = useState('');
    const [submittedId, setSubmittedId] = useState<string | null>(null);

    const statusOrder: CandidateRow['status'][] = ['Screened', 'Interviewing', 'Offered', 'Hired'];
    const filteredCandidates = statusFilter === 'All' ? candidates : candidates.filter(c => c.status === statusFilter);

    const advanceCandidate = (id: string) => {
        setCandidates(prev => prev.map(c => {
            if (c.id !== id) return c;
            const next = statusOrder[Math.min(statusOrder.length - 1, statusOrder.indexOf(c.status) + 1)];
            return { ...c, status: next };
        }));
        setToast('Candidate stage updated.');
    };

    const handleBulkAdvance = () => {
        setCandidates(prev => prev.map(c => {
            if (statusFilter !== 'All' && c.status !== statusFilter) return c;
            const next = statusOrder[Math.min(statusOrder.length - 1, statusOrder.indexOf(c.status) + 1)];
            return { ...c, status: next };
        }));
        setToast(`Advanced ${filteredCandidates.length} filtered candidates.`);
    };

    const handleDownloadReport = () => {
        const csv = [
            'Candidate,Position,Source,Rating,Status',
            ...candidates.map(c => `"${c.name}","${c.position}",${c.source},${c.rating},${c.status}`)
        ].join('\n');
        const blob = new Blob([csv], { type: 'text/csv' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = 'infocruit-pipeline-report.csv';
        document.body.appendChild(a);
        a.click();
        a.remove();
        URL.revokeObjectURL(url);
        setToast('Exported infocruit-pipeline-report.csv');
    };

    const handleDemoSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (!firstName.trim() || !email.trim()) return;
        const refId = `INF-${Math.floor(100000 + Math.random() * 900000)}`;
        try {
            const existing = JSON.parse(localStorage.getItem('bharatcloud_infocruit_leads_v1') || '[]');
            localStorage.setItem('bharatcloud_infocruit_leads_v1', JSON.stringify([{ refId, firstName, lastName, email, company, notes, createdAt: new Date().toISOString() }, ...existing]));
        } catch { /* ignore */ }
        setSubmittedId(refId);
        setFirstName('');
        setLastName('');
        setEmail('');
        setCompany('');
        setNotes('');
        setToast(`Demo request saved (${refId}).`);
    };

    return (
        <div className="flex-grow flex flex-col h-full bg-app overflow-hidden relative">
            {toast && (
                <div className="fixed bottom-6 right-6 z-50 bg-slate-900 text-white px-5 py-3 rounded-2xl shadow-2xl flex items-center gap-2 text-xs font-bold">
                    <CheckCircleIcon className="w-4 h-4 text-emerald-400" />
                    <span>{toast}</span>
                    <button onClick={() => setToast(null)}><XIcon className="w-4 h-4 text-slate-400" /></button>
                </div>
            )}

            <header className="flex-shrink-0 glossy-glass border-b border-white/50 p-8 md:p-10 relative overflow-hidden">
                <div className="max-w-7xl mx-auto relative z-10 flex flex-col md:flex-row justify-between items-start md:items-center gap-8">
                    <div className="flex items-center space-x-6">
                        <div className="p-4 rounded-[2rem] bg-gradient-to-br from-blue-600 via-indigo-600 to-navy-royal shadow-2xl">
                            <BriefcaseIcon className="w-10 h-10 text-white" />
                        </div>
                        <div>
                            <h1 className="text-4xl md:text-5xl font-black text-primary tracking-tighter uppercase italic">
                                INFOCRUIT <span className="text-accent text-lg not-italic align-top ml-1">v3.0</span>
                            </h1>
                            <p className="text-secondary text-[11px] font-black uppercase tracking-[0.4em] mt-2 opacity-70">The World's Most Powerful Placement OS</p>
                        </div>
                    </div>

                    <div className="flex items-center gap-4">
                        <div className="flex items-center gap-3 px-6 py-3 bg-white/90 rounded-2xl border border-white shadow-xl">
                            <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></div>
                            <span className="text-xs font-black tracking-tight text-primary uppercase">Active Engine: Global</span>
                        </div>
                        <button
                            onClick={() => enquiryRef.current?.scrollIntoView({ behavior: 'smooth' })}
                            className="px-6 py-3 shiny-gradient-navy text-white rounded-2xl font-black text-[10px] uppercase tracking-widest shadow-lg hover:scale-105 transition-transform"
                        >
                            Control Panel
                        </button>
                    </div>
                </div>
            </header>

            <main className="flex-grow overflow-y-auto p-8 md:p-12 custom-scrollbar">
                <div className="max-w-7xl mx-auto">
                    <div className="mb-12 bg-white rounded-[3rem] p-10 md:p-14 border border-white/50 shadow-2xl relative overflow-hidden">
                        <div className="relative z-10 grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
                            <div>
                                <div className="inline-flex items-center gap-2 px-4 py-1.5 bg-blue-600 text-white rounded-full text-[9px] font-black uppercase tracking-widest mb-6">
                                    <StarIcon className="w-3 h-3 fill-white" />
                                    New Featured Software
                                </div>
                                <h2 className="text-4xl md:text-6xl font-black tracking-tighter text-navy-royal leading-none mb-6">Advanced Recruitment, <span className="text-blue-600">Simplified.</span></h2>
                                <p className="text-slate-500 font-medium italic text-lg leading-relaxed mb-8 max-w-md">Everything you need to run a high-performance recruitment business or corporate hiring department.</p>
                                <div className="flex items-center gap-6">
                                    <button
                                        onClick={() => enquiryRef.current?.scrollIntoView({ behavior: 'smooth' })}
                                        className="px-8 py-5 shiny-gradient-saffron text-white rounded-2xl font-black uppercase text-xs tracking-widest shadow-xl hover:scale-105 transition-all"
                                    >
                                        Start Free Trial
                                    </button>
                                    <div className="text-slate-400 font-black text-[10px] uppercase tracking-widest flex items-center gap-2">
                                        <ShieldIcon className="w-5 h-5 text-emerald-500" />
                                        ISO 27001 Certified
                                    </div>
                                </div>
                            </div>
                            <div className="grid grid-cols-2 gap-4">
                                {INFOCRUIT_FEATURES.slice(0, 4).map(item => (
                                    <button
                                        key={item.id}
                                        onClick={() => setActiveModule(item)}
                                        className="p-6 bg-slate-50 hover:bg-blue-50 rounded-3xl text-left transition-all border border-slate-100"
                                    >
                                        <item.icon className="w-6 h-6 text-blue-600 mb-3" />
                                        <div className="text-xs font-black text-navy-royal uppercase">{item.title}</div>
                                    </button>
                                ))}
                            </div>
                        </div>
                    </div>

                    <div className="mt-12">
                        <div className="flex items-center justify-between mb-10">
                            <div>
                                <h2 className="text-3xl font-black text-navy-royal uppercase italic tracking-tight">Recruitment Pipeline</h2>
                                <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest italic mt-1">Live Hiring Activity</p>
                            </div>
                            <button onClick={handleDownloadReport} className="px-6 py-3 bg-blue-50 text-blue-600 rounded-xl font-black uppercase text-[10px] tracking-widest border border-blue-100 flex items-center gap-2 hover:bg-blue-100">
                                <AnalyticsIcon className="w-4 h-4" />
                                Full Report (CSV)
                            </button>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6">
                            {[
                                { stage: 'Sourced', count: 124, color: 'text-orange-500', bg: 'bg-orange-50', icon: MegaphoneIcon, card: 'colourful-card-amber' },
                                { stage: 'Screened', count: 84 + candidates.filter(c => c.status === 'Screened').length, color: 'text-blue-500', bg: 'bg-blue-50', icon: SearchIcon, card: 'colourful-card-blue' },
                                { stage: 'Interview', count: 27 + candidates.filter(c => c.status === 'Interviewing').length, color: 'text-indigo-500', bg: 'bg-indigo-50', icon: CalendarIcon, card: 'colourful-card-indigo' },
                                { stage: 'Offered', count: 11 + candidates.filter(c => c.status === 'Offered').length, color: 'text-rose-500', bg: 'bg-rose-50', icon: CalculatorIcon, card: 'colourful-card-rose' },
                                { stage: 'Hired', count: 5 + candidates.filter(c => c.status === 'Hired').length, color: 'text-emerald-500', bg: 'bg-emerald-50', icon: CheckCircleIcon, card: 'colourful-card-emerald' },
                            ].map((p, i) => (
                                <div key={i} className={`tile-3d-front p-8 flex flex-col items-center text-center group ${p.card}`}>
                                    <div className={`w-14 h-14 rounded-2xl ${p.bg} ${p.color} flex items-center justify-center mb-4 shadow-xl border border-white`}>
                                        <p.icon className="w-6 h-6" />
                                    </div>
                                    <div className="text-3xl font-black text-navy-royal italic tracking-tighter mb-1">{p.count}</div>
                                    <div className="text-[10px] font-black uppercase tracking-widest text-slate-500">{p.stage}</div>
                                </div>
                            ))}
                        </div>

                        <div className="mt-12 grid grid-cols-1 lg:grid-cols-3 gap-8 mb-14">
                            <div className="lg:col-span-2 bg-white rounded-[3rem] p-10 border border-slate-100 shadow-xl">
                                <div className="flex flex-wrap items-center justify-between gap-4 mb-8">
                                    <h3 className="text-xl font-black text-navy-royal uppercase italic tracking-tight">Recent Applications</h3>
                                    <div className="flex flex-wrap gap-2">
                                        {(['All', 'Screened', 'Interviewing', 'Offered', 'Hired'] as const).map(st => (
                                            <button
                                                key={st}
                                                onClick={() => setStatusFilter(st)}
                                                className={`px-3 py-1 rounded-lg text-[9px] font-black uppercase tracking-widest ${statusFilter === st ? 'bg-blue-600 text-white' : 'bg-slate-100 text-slate-500'}`}
                                            >
                                                {st}
                                            </button>
                                        ))}
                                        <button onClick={handleBulkAdvance} className="px-3 py-1 bg-slate-900 text-white rounded-lg text-[9px] font-black uppercase tracking-widest hover:bg-slate-800">
                                            Bulk Advance
                                        </button>
                                    </div>
                                </div>
                                <div className="space-y-4">
                                    {filteredCandidates.map((c) => (
                                        <div key={c.id} className="flex items-center justify-between p-5 bg-slate-50 rounded-2xl hover:bg-white hover:shadow-md transition-all">
                                            <div className="flex items-center gap-4">
                                                <div className="w-12 h-12 rounded-full bg-slate-200 flex items-center justify-center font-black text-sm text-slate-600 uppercase">
                                                    {c.name.split(' ').map(n => n[0]).join('')}
                                                </div>
                                                <div>
                                                    <div className="text-[11px] font-black text-navy-royal uppercase">{c.name}</div>
                                                    <div className="text-[9px] font-bold text-slate-400 uppercase mt-1">{c.position} • {c.source}</div>
                                                </div>
                                            </div>
                                            <div className="flex items-center gap-4">
                                                <span className={`px-3 py-1 rounded-full text-[8px] font-black uppercase ${
                                                    c.status === 'Hired' ? 'bg-emerald-100 text-emerald-700' :
                                                    c.status === 'Offered' ? 'bg-rose-100 text-rose-700' : 'bg-blue-100 text-blue-700'
                                                }`}>{c.status}</span>
                                                <button onClick={() => advanceCandidate(c.id)} title="Advance stage" className="p-2 bg-white rounded-lg text-blue-600 hover:bg-blue-600 hover:text-white transition-colors">
                                                    <ChevronRightIcon className="w-4 h-4" />
                                                </button>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>

                            <div className="bg-slate-900 rounded-[3rem] p-10 text-white shadow-2xl">
                                <h3 className="text-[10px] font-black text-blue-400 uppercase tracking-widest mb-8 flex items-center gap-2">
                                    <TrendingUpIcon className="w-4 h-4" /> Hiring Health
                                </h3>
                                <div className="space-y-6">
                                    <div>
                                        <div className="flex justify-between text-[10px] font-black uppercase mb-2">
                                            <span className="text-white/50">Cost Per Hire</span>
                                            <span className="text-emerald-400">₹14,200</span>
                                        </div>
                                        <div className="h-1.5 w-full bg-white/10 rounded-full"><div className="h-full bg-emerald-500 w-[65%] rounded-full"></div></div>
                                    </div>
                                    <div>
                                        <div className="flex justify-between text-[10px] font-black uppercase mb-2">
                                            <span className="text-white/50">Time to Fill</span>
                                            <span className="text-orange-400">18.5 Days</span>
                                        </div>
                                        <div className="h-1.5 w-full bg-white/10 rounded-full"><div className="h-full bg-orange-500 w-[42%] rounded-full"></div></div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                        {INFOCRUIT_FEATURES.map((feature) => (
                            <div key={feature.id} className="group tile-3d-front overflow-hidden flex flex-col h-full bg-white p-8">
                                <div className={`w-12 h-12 rounded-2xl ${feature.accent} text-white flex items-center justify-center mb-6 shadow-lg`}>
                                    <feature.icon className="w-6 h-6" />
                                </div>
                                <h3 className="text-xl font-black text-primary mb-2 uppercase italic">{feature.title}</h3>
                                <p className="text-xs font-semibold text-slate-500 mb-6">{feature.description}</p>
                                <div className="space-y-2 mb-6 flex-grow">
                                    {feature.features.map((f, idx) => (
                                        <div key={idx} className="text-[10px] font-bold text-slate-600 uppercase">• {f}</div>
                                    ))}
                                </div>
                                <button
                                    onClick={() => setActiveModule(feature)}
                                    className="w-full py-3 shiny-gradient-navy text-white rounded-xl font-black uppercase text-[9px] tracking-widest hover:scale-[1.02] transition-all"
                                >
                                    Explore Module
                                </button>
                            </div>
                        ))}
                    </div>

                    <div ref={enquiryRef} className="mt-20 bg-white rounded-[4rem] p-12 md:p-16 shadow-2xl border border-slate-100 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                        <div>
                            <h2 className="text-4xl md:text-6xl font-black tracking-tighter text-navy-royal uppercase italic leading-none mb-6">Ready to <span className="text-blue-600">Scale?</span></h2>
                            <p className="text-slate-500 text-lg font-medium italic mb-8">Request a personalized enterprise walkthrough of Infocruit OS.</p>
                            <div className="space-y-4">
                                <a href="mailto:sales@infocruit.com" className="flex items-center gap-4 text-navy-royal font-black hover:text-blue-600">
                                    <MailIcon className="w-6 h-6 text-blue-600" /> sales@infocruit.com
                                </a>
                                <a href="tel:+18004636278" className="flex items-center gap-4 text-navy-royal font-black hover:text-emerald-600">
                                    <PhoneIcon className="w-6 h-6 text-emerald-600" /> +1 (800) INFOCRUIT
                                </a>
                            </div>
                        </div>

                        <div className="bg-slate-50 rounded-[3rem] p-8 border border-slate-100">
                            {submittedId ? (
                                <div className="p-8 text-center space-y-4">
                                    <CheckCircleIcon className="w-12 h-12 text-emerald-500 mx-auto" />
                                    <h3 className="text-xl font-black text-navy-royal uppercase">Demo Scheduled</h3>
                                    <p className="text-sm text-slate-600">Reference ID: <span className="font-mono font-bold">{submittedId}</span></p>
                                    <button onClick={() => setSubmittedId(null)} className="px-6 py-3 bg-navy-royal text-white rounded-xl text-xs font-black uppercase">Submit Another Request</button>
                                </div>
                            ) : (
                                <form className="space-y-4" onSubmit={handleDemoSubmit}>
                                    <div className="grid grid-cols-2 gap-4">
                                        <input required value={firstName} onChange={e => setFirstName(e.target.value)} type="text" placeholder="First Name" className="w-full bg-white border border-slate-200 rounded-2xl px-5 py-4 text-sm font-bold" />
                                        <input value={lastName} onChange={e => setLastName(e.target.value)} type="text" placeholder="Last Name" className="w-full bg-white border border-slate-200 rounded-2xl px-5 py-4 text-sm font-bold" />
                                    </div>
                                    <input required value={email} onChange={e => setEmail(e.target.value)} type="email" placeholder="Work Email" className="w-full bg-white border border-slate-200 rounded-2xl px-5 py-4 text-sm font-bold" />
                                    <input value={company} onChange={e => setCompany(e.target.value)} type="text" placeholder="Company Name" className="w-full bg-white border border-slate-200 rounded-2xl px-5 py-4 text-sm font-bold" />
                                    <textarea value={notes} onChange={e => setNotes(e.target.value)} placeholder="Tell us about your hiring volume..." rows={3} className="w-full bg-white border border-slate-200 rounded-2xl px-5 py-4 text-sm font-bold resize-none" />
                                    <button type="submit" className="w-full py-5 shiny-gradient-navy text-white rounded-2xl font-black uppercase tracking-widest text-xs shadow-xl">
                                        Request Demo
                                    </button>
                                </form>
                            )}
                        </div>
                    </div>
                </div>
            </main>

            {activeModule && (
                <div className="fixed inset-0 z-50 bg-slate-900/60 flex items-center justify-center p-4">
                    <div className="bg-white rounded-3xl max-w-lg w-full p-8 shadow-2xl">
                        <div className="flex justify-between items-center mb-4">
                            <h3 className="text-2xl font-black text-navy-royal uppercase italic">{activeModule.title}</h3>
                            <button onClick={() => setActiveModule(null)}><XIcon className="w-5 h-5 text-slate-400" /></button>
                        </div>
                        <p className="text-sm text-slate-600 mb-6">{activeModule.description}</p>
                        <div className="grid grid-cols-2 gap-3 mb-6">
                            {activeModule.features.map((f, idx) => (
                                <div key={idx} className="p-3 bg-slate-50 rounded-xl text-xs font-bold text-navy-royal flex items-center gap-2">
                                    <KeyIcon className="w-3.5 h-3.5 text-blue-600" /> {f}
                                </div>
                            ))}
                        </div>
                        <button
                            onClick={() => { setActiveModule(null); enquiryRef.current?.scrollIntoView({ behavior: 'smooth' }); }}
                            className="w-full py-3.5 shiny-gradient-navy text-white rounded-xl font-black uppercase text-xs"
                        >
                            Activate in Sandbox Demo
                        </button>
                    </div>
                </div>
            )}
        </div>
    );
};
