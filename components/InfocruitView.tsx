
import React from 'react';
import { 
    UsersIcon, 
    BriefcaseIcon, 
    CalendarIcon, 
    ClipboardListIcon, 
    AnalyticsIcon, 
    GlobeIcon, 
    CheckCircleIcon,
    ArrowUpIcon,
    PhoneIcon,
    MailIcon,
    MapPinIcon,
    StarIcon,
    ChevronRightIcon,
    LayoutSidebarRightIcon,
    DatabaseIcon,
    KeyIcon,
    ShieldIcon,
    MegaphoneIcon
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

const INFOCRUIT_FEATURES: ServiceItem[] = [
    {
        id: 'ats',
        title: 'Cloud-Based ATS',
        description: 'Next-gen Applicant Tracking System with Al-powered resume parsing and scoring.',
        icon: UsersIcon,
        features: ['Resume Sourcing', 'Pipeline Tracking', 'Advanced Search', 'Mass Emailing'],
        accent: 'bg-orange-500',
        badge: 'Core'
    },
    {
        id: 'job-board',
        title: 'Job Board Engine',
        description: 'Build and manage your own job board or sync with global portals instantly.',
        icon: MegaphoneIcon,
        features: ['Multi-Post', 'SEO Enabled', 'Social Integration', 'White Label'],
        accent: 'bg-blue-600'
    },
    {
        id: 'client-portal',
        title: 'Client CRM Portal',
        description: 'Dedicated portal for your B2B clients to review and feedback on candidates.',
        icon: LayoutSidebarRightIcon,
        features: ['Real-time Progress', 'Feedback System', 'Interview Status', 'Invoice Tracking'],
        accent: 'bg-indigo-600',
        badge: 'Premium'
    },
    {
        id: 'interview',
        title: 'Interview Suite',
        description: 'Automated interview scheduling with integrated video conferencing and scoring.',
        icon: CalendarIcon,
        features: ['Google/Outlook Sync', 'Scoring Rubric', 'Automated Invites', 'Reminders'],
        accent: 'bg-rose-500'
    },
    {
        id: 'vendor',
        title: 'Vendor Management',
        description: 'Consolidate external recruitment partners into a single controlled platform.',
        icon: GlobeIcon,
        features: ['VMS Dashboard', 'SLA Tracking', 'Agency Portal', 'Duplicate Check'],
        accent: 'bg-emerald-600'
    },
    {
        id: 'onboarding',
        title: 'Digital Onboarding',
        description: 'Seamless transition from candidate to employee with paperless documentation.',
        icon: ClipboardListIcon,
        features: ['e-Signatures', ' Induction Portal', 'KYC Verification', 'Self-service'],
        accent: 'bg-amber-600'
    },
    {
        id: 'payroll',
        title: 'Payroll Sync',
        description: 'Direct integration with payroll software for instant salary disbursement.',
        icon: DatabaseIcon,
        features: ['Biometric Link', 'CTC Calculator', 'Tax Compliance', 'Single Click Pay'],
        accent: 'bg-slate-800'
    },
    {
        id: 'analytics',
        title: 'Hiring Analytics',
        description: 'Deep insights into your recruitment ROI and team performance metrics.',
        icon: AnalyticsIcon,
        features: ['ROI Dashboard', 'Lead Conversion', 'Cost Per Hire', 'Predictive Hiring'],
        accent: 'bg-cyan-600',
        badge: 'Enterprise'
    }
];

export const InfocruitView: React.FC = () => {
    return (
        <div className="flex-grow flex flex-col h-full bg-app overflow-hidden">
            <header className="flex-shrink-0 glossy-glass border-b border-white/50 p-8 md:p-10 relative overflow-hidden">
                <div className="absolute top-0 right-0 w-80 h-80 bg-blue-500/10 blur-[120px] rounded-full"></div>
                <div className="absolute bottom-0 left-0 w-64 h-64 bg-emerald-500/5 blur-[100px] rounded-full"></div>
                
                <div className="max-w-7xl mx-auto relative z-10">
                    <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-8">
                        <div className="flex items-center space-x-6">
                            <div className="p-4 rounded-[2rem] bg-gradient-to-br from-blue-600 via-indigo-600 to-navy-royal shadow-2xl embossed-3d icon-box-3d hover:rotate-6 transition-transform">
                                <BriefcaseIcon className="w-10 h-10 text-white drop-shadow-md" />
                            </div>
                            <div>
                                <h1 className="text-4xl md:text-5xl font-black text-primary tracking-tighter uppercase italic drop-shadow-sm">
                                    INFOCRUIT <span className="text-accent text-lg not-italic align-top ml-1">v3.0</span>
                                </h1>
                                <p className="text-secondary text-[11px] font-black uppercase tracking-[0.4em] mt-2 opacity-70">The World's Most Powerful Placement OS</p>
                            </div>
                        </div>
                        
                        <div className="flex flex-col md:flex-row items-center gap-4">
                            <div className="flex items-center gap-3 px-6 py-3 bg-white/90 backdrop-blur-md embossed-3d rounded-2xl border border-white shadow-xl">
                                <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></div>
                                <span className="text-xs font-black tracking-tight text-primary uppercase">Active Engine: Global</span>
                            </div>
                            <button className="px-6 py-3 shiny-gradient-navy text-white rounded-2xl font-black text-[10px] uppercase tracking-widest shadow-lg hover:scale-105 transition-transform">
                                Control Panel
                            </button>
                        </div>
                    </div>
                </div>
            </header>

            <main className="flex-grow overflow-y-auto p-8 md:p-12 custom-scrollbar">
                <div className="max-w-7xl mx-auto">
                    {/* Big Banner */}
                    <div className="mb-12 bg-white rounded-[3rem] p-10 md:p-14 border border-white/50 shadow-2xl embossed-3d relative overflow-hidden group">
                        <div className="absolute inset-0 bg-gradient-to-r from-blue-50 to-transparent pointer-events-none"></div>
                        <div className="relative z-10 grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
                            <div>
                                <div className="inline-flex items-center gap-2 px-4 py-1.5 bg-blue-600 text-white rounded-full text-[9px] font-black uppercase tracking-widest mb-6">
                                    <StarIcon className="w-3 h-3 fill-white" />
                                    New Featured Software
                                </div>
                                <h2 className="text-4xl md:text-6xl font-black tracking-tighter text-navy-royal leading-none mb-6">Advanced Recruitment, <span className="text-blue-600">Simplified.</span></h2>
                                <p className="text-slate-500 font-medium italic text-lg leading-relaxed mb-8 max-w-md">Everything you need to run a high-performance recruitment business or corporate hiring department in one glossy ecosystem.</p>
                                <div className="flex items-center gap-6">
                                    <button className="px-8 py-5 shiny-gradient-saffron text-white rounded-2xl font-black uppercase text-xs tracking-widest shadow-xl hover:scale-105 transition-all">Start Free Trial</button>
                                    <div className="text-slate-400 font-black text-[10px] uppercase tracking-widest flex items-center gap-2">
                                        <ShieldIcon className="w-5 h-5 text-emerald-500" />
                                        ISO 27001 Certified
                                    </div>
                                </div>
                            </div>
                            <div className="relative">
                                <div className="aspect-square bg-slate-50 rounded-[4rem] embossed-heavy flex items-center justify-center relative overflow-hidden group-hover:rotate-2 transition-transform duration-700">
                                    <div className="absolute inset-0 bg-gradient-to-br from-blue-500/10 to-transparent"></div>
                                    <UsersIcon className="w-32 h-32 text-blue-600/20 absolute -bottom-4 -right-4" />
                                    <div className="grid grid-cols-2 gap-6 p-8 relative z-10 w-full">
                                        {[1, 2, 3, 4].map(i => (
                                            <div key={i} className="h-32 bg-white rounded-3xl shadow-lg border border-slate-50 flex flex-col items-center justify-center p-4">
                                                <div className={`w-10 h-10 rounded-xl mb-3 flex items-center justify-center shadow-lg embossed-3d ${
                                                    i === 1 ? 'bg-orange-100 text-orange-600' : 
                                                    i === 2 ? 'bg-blue-100 text-blue-600' : 
                                                    i === 3 ? 'bg-emerald-100 text-emerald-600' : 
                                                    'bg-indigo-100 text-indigo-600'
                                                }`}>
                                                    <StarIcon className="w-5 h-5" />
                                                </div>
                                                <div className="w-12 h-1.5 bg-slate-100 rounded-full"></div>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Operational Pipeline Dashboard */}
                    <div className="mt-20">
                        <div className="flex items-center justify-between mb-10">
                            <div>
                                <h2 className="text-3xl font-black text-navy-royal uppercase italic tracking-tight">Recruitment Pipeline</h2>
                                <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest italic mt-1 font-sans">Live Hiring Activity across all modules</p>
                            </div>
                            <button className="px-6 py-3 bg-blue-50 text-blue-600 rounded-xl font-black uppercase text-[10px] tracking-widest border border-blue-100 flex items-center gap-2">
                                <AnalyticsIcon className="w-4 h-4" />
                                Full Report
                            </button>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6">
                            {[
                                { stage: 'Sourced', count: 124, color: 'text-orange-500', bg: 'bg-orange-50', icon: MegaphoneIcon, card: 'colourful-card-amber' },
                                { stage: 'Screened', count: 85, color: 'text-blue-500', bg: 'bg-blue-50', icon: SearchIcon, card: 'colourful-card-blue' },
                                { stage: 'Interview', count: 28, color: 'text-indigo-500', bg: 'bg-indigo-50', icon: CalendarIcon, card: 'colourful-card-indigo' },
                                { stage: 'Offered', count: 12, color: 'text-rose-500', bg: 'bg-rose-50', icon: CalculatorIcon, card: 'colourful-card-rose' }, // Fixed icon name
                                { stage: 'Hired', count: 6, color: 'text-emerald-500', bg: 'bg-emerald-50', icon: CheckCircleIcon, card: 'colourful-card-emerald' },
                            ].map((p, i) => (
                                <div key={i} className={`tile-3d-front p-8 flex flex-col items-center text-center group ${p.card}`}>
                                    <div className={`w-14 h-14 rounded-2xl ${p.bg} ${p.color} flex items-center justify-center mb-6 shadow-xl border border-white relative overflow-hidden transition-all duration-500 group-hover:rotate-12`}>
                                        <p.icon className="w-6 h-6 icon-embossed" />
                                    </div>
                                    <div className="text-3xl font-black text-navy-royal italic tracking-tighter mb-1">{p.count}</div>
                                    <div className="text-[10px] font-black uppercase tracking-widest text-slate-500 group-hover:text-primary transition-colors">{p.stage}</div>
                                </div>
                            ))}
                        </div>

                        <div className="mt-12 grid grid-cols-1 lg:grid-cols-3 gap-8">
                            {/* Candidate Table Preview */}
                            <div className="lg:col-span-2 bg-white rounded-[3rem] p-10 border border-slate-100 shadow-2.5xl overflow-hidden shadow-slate-200/50">
                                <div className="flex items-center justify-between mb-8">
                                    <h3 className="text-xl font-black text-navy-royal uppercase italic tracking-tight">Recent Applications</h3>
                                    <div className="flex gap-2">
                                        <button className="px-3 py-1 bg-slate-50 text-slate-400 rounded-lg text-[9px] font-black uppercase tracking-widest hover:bg-slate-100">Filter</button>
                                        <button className="px-3 py-1 bg-slate-900 text-white rounded-lg text-[9px] font-black uppercase tracking-widest">Bulk Action</button>
                                    </div>
                                </div>
                                <div className="space-y-4">
                                    {[
                                        { name: 'Arjun Mehra', position: 'Lead React Developer', rating: 4.8, status: 'Interviewing', source: 'LinkedIn' },
                                        { name: 'Sara Khan', position: 'UI/UX Designer', rating: 4.5, status: 'Screened', source: 'Direct' },
                                        { name: 'Michael Chen', position: 'Backend Engineer', rating: 4.2, status: 'Offered', source: 'Indeed' },
                                        { name: 'Elena Gilbert', position: 'Product Manager', rating: 4.9, status: 'Hired', source: 'Referral' },
                                    ].map((c, i) => (
                                        <div key={i} className="flex items-center justify-between p-5 bg-slate-50 rounded-2xl border border-transparent hover:border-slate-200 hover:bg-white transition-all shadow-hover-md group">
                                            <div className="flex items-center gap-4">
                                                <div className="w-12 h-12 rounded-full bg-slate-200 border-2 border-white flex items-center justify-center font-black text-sm text-slate-500 uppercase italic">
                                                    {c.name.split(' ').map(n => n[0]).join('')}
                                                </div>
                                                <div>
                                                    <div className="text-[11px] font-black text-navy-royal uppercase leading-none">{c.name}</div>
                                                    <div className="text-[8px] font-bold text-slate-400 uppercase tracking-widest mt-1 italic">{c.position}</div>
                                                </div>
                                            </div>
                                            <div className="flex items-center gap-6">
                                                <div className="hidden md:block">
                                                    <div className="text-[8px] font-black text-slate-300 uppercase tracking-widest text-right mb-1">Source</div>
                                                    <div className="text-[9px] font-bold text-slate-500 uppercase">{c.source}</div>
                                                </div>
                                                <div className="text-right">
                                                    <div className={`px-3 py-1 rounded-full text-[8px] font-black uppercase tracking-widest ${
                                                        c.status === 'Hired' ? 'bg-emerald-100 text-emerald-600' : 
                                                        c.status === 'Offered' ? 'bg-rose-100 text-rose-600' :
                                                        'bg-blue-100 text-blue-600'
                                                    }`}>
                                                        {c.status}
                                                    </div>
                                                </div>
                                                <button className="p-2 text-slate-300 group-hover:text-blue-600 transition-colors">
                                                    <ChevronRightIcon className="w-5 h-5" />
                                                </button>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>

                            {/* Hiring Health Stats */}
                            <div className="flex flex-col gap-8">
                                <div className="bg-slate-900 rounded-[3rem] p-10 text-white shadow-2xl relative overflow-hidden flex-grow">
                                    <div className="absolute top-0 right-0 w-32 h-32 bg-blue-600/20 blur-[40px] rounded-full"></div>
                                    <h3 className="text-[10px] font-black text-blue-400 uppercase tracking-widest mb-8 flex items-center gap-2">
                                        <TrendingUpIcon className="w-4 h-4" />
                                        Hiring Health
                                    </h3>
                                    <div className="space-y-8">
                                        <div>
                                            <div className="flex justify-between text-[10px] font-black uppercase mb-3">
                                                <span className="text-white/40">Cost Per Hire</span>
                                                <span className="text-emerald-400">₹14,200</span>
                                            </div>
                                            <div className="h-1.5 w-full bg-white/10 rounded-full">
                                                <div className="h-full bg-emerald-500 w-[65%] rounded-full shadow-[0_0_10px_rgba(16,185,129,0.5)]"></div>
                                            </div>
                                        </div>
                                        <div>
                                            <div className="flex justify-between text-[10px] font-black uppercase mb-3">
                                                <span className="text-white/40">Time to Fill</span>
                                                <span className="text-orange-400">18.5 Days</span>
                                            </div>
                                            <div className="h-1.5 w-full bg-white/10 rounded-full">
                                                <div className="h-full bg-orange-500 w-[42%] rounded-full shadow-[0_0_10px_rgba(249,115,22,0.5)]"></div>
                                            </div>
                                        </div>
                                        <div className="pt-4 grid grid-cols-2 gap-4">
                                            <div className="bg-white/5 rounded-2xl p-4 border border-white/5">
                                                <div className="text-[8px] font-black text-white/30 uppercase tracking-widest mb-1 italic">Interviews Today</div>
                                                <div className="text-2xl font-black italic">08</div>
                                            </div>
                                            <div className="bg-white/5 rounded-2xl p-4 border border-white/5">
                                                <div className="text-[8px] font-black text-white/30 uppercase tracking-widest mb-1 italic">Active Jobs</div>
                                                <div className="text-2xl font-black italic">14</div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
                        {INFOCRUIT_FEATURES.map((feature) => (
                            <div key={feature.id} className="group tile-3d-front overflow-hidden transition-all duration-500 flex flex-col h-full bg-white">
                                <div className={`p-8 ${feature.accent} bg-opacity-5 flex items-center justify-between relative`}>
                                    <div className="absolute inset-0 bg-gradient-to-br from-white/30 to-transparent pointer-events-none"></div>
                                    <div className={`p-4 rounded-2xl ${feature.accent} text-white shadow-2xl border border-white relative z-10 transition-all duration-500 group-hover:rotate-12`}>
                                        <feature.icon className="w-6 h-6 icon-embossed" />
                                    </div>
                                    {feature.badge && (
                                        <span className="absolute top-8 right-8 px-3 py-1 bg-white/90 backdrop-blur-md rounded-full text-[8px] font-black uppercase tracking-widest text-primary shadow-lg border border-white">
                                            {feature.badge}
                                        </span>
                                    )}
                                </div>
                                
                                <div className="p-8 flex-grow flex flex-col">
                                    <h3 className="text-xl font-black text-primary mb-3 group-hover:text-accent transition-colors tracking-tight leading-tight uppercase italic">{feature.title}</h3>
                                    <p className="text-xs font-semibold text-slate-500 mb-6 leading-relaxed italic opacity-80">{feature.description}</p>
                                    
                                    <div className="space-y-2 mb-8 bg-slate-50/50 p-5 rounded-2xl border border-slate-100 shadow-inner">
                                        {feature.features.map((featureItem, idx) => (
                                            <div key={idx} className="flex items-center text-[9.5px] font-black text-slate-600 uppercase tracking-wide">
                                                <div className={`w-1.5 h-1.5 rounded-full ${feature.accent} mr-3 shadow-sm`} />
                                                {featureItem}
                                            </div>
                                        ))}
                                    </div>
                                    
                                    <button className="mt-auto w-full py-4 shiny-gradient-navy text-white rounded-2xl font-black uppercase text-[9px] tracking-[0.2em] transition-all hover:scale-[1.03] active:scale-95 shadow-xl">
                                        Explore Module
                                    </button>
                                </div>
                            </div>
                        ))}
                    </div>

                    {/* Infrastructure Section */}
                    <div className="mt-20 grid grid-cols-1 lg:grid-cols-2 gap-12">
                        <div className="bg-slate-900 rounded-[3.5rem] p-12 text-white relative overflow-hidden shadow-2xl embossed-3d border border-white/10 group">
                            <div className="absolute top-0 right-0 w-96 h-96 bg-blue-600/10 blur-[100px] rounded-full"></div>
                            <h2 className="text-4xl font-black tracking-tighter mb-6 uppercase italic">Built for <span className="text-blue-500">Security</span>.</h2>
                            <p className="text-white/40 font-medium italic mb-10 max-w-md">Our enterprise infrastructure ensures your candidate data remains private, encrypted, and compliant with global laws.</p>
                            <div className="grid grid-cols-2 gap-6">
                                <div className="p-6 bg-white/5 rounded-3xl border border-white/5 hover:bg-white/10 transition-colors">
                                    <ShieldIcon className="w-10 h-10 text-emerald-400 mb-4" />
                                    <h4 className="font-black uppercase text-[10px] tracking-widest mb-1 text-white/50">Standards</h4>
                                    <p className="font-black text-sm">GDPR / PDPA</p>
                                </div>
                                <div className="p-6 bg-white/5 rounded-3xl border border-white/5 hover:bg-white/10 transition-colors">
                                    <KeyIcon className="w-10 h-10 text-blue-400 mb-4" />
                                    <h4 className="font-black uppercase text-[10px] tracking-widest mb-1 text-white/50">Encryption</h4>
                                    <p className="font-black text-sm">AES-256 Bit</p>
                                </div>
                            </div>
                        </div>

                        <div className="bg-gradient-to-br from-blue-600 to-indigo-700 rounded-[3.5rem] p-12 text-white relative overflow-hidden shadow-2xl embossed-3d border border-white/20">
                            <div className="absolute top-0 right-0 w-96 h-96 bg-white/10 blur-[100px] rounded-full"></div>
                            <h2 className="text-4xl font-black tracking-tighter mb-6 uppercase italic">Global <span className="text-orange-400">Reach</span>.</h2>
                            <p className="text-white/70 font-medium italic mb-10 max-w-md">Over 500+ recruitment agencies worldwide trust Infocruit for their daily operations. Join the network today.</p>
                            <div className="space-y-4">
                                <div className="flex items-center gap-4 bg-white/10 p-4 rounded-2xl border border-white/10">
                                    <div className="w-10 h-10 rounded-xl bg-orange-400 flex items-center justify-center font-black">5M+</div>
                                    <div className="text-xs font-black uppercase tracking-widest">Profiles Scanned Daily</div>
                                </div>
                                <div className="flex items-center gap-4 bg-white/10 p-4 rounded-2xl border border-white/10">
                                    <div className="w-10 h-10 rounded-xl bg-emerald-400 flex items-center justify-center font-black">20K</div>
                                    <div className="text-xs font-black uppercase tracking-widest">Active Jobs Hosted</div>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Enquiry Section */}
                    <div className="mt-20 bg-white rounded-[4rem] p-12 md:p-20 shadow-2xl embossed-heavy relative overflow-hidden border border-white/50">
                        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-blue-500/5 rounded-full blur-[100px] -translate-y-1/2 translate-x-1/2"></div>
                        <div className="relative z-10 grid grid-cols-1 lg:grid-cols-2 gap-20">
                            <div>
                                <h2 className="text-4xl md:text-7xl font-black tracking-tighter text-navy-royal uppercase italic leading-none mb-8">Ready to <br/><span className="text-blue-600">Scale?</span></h2>
                                <p className="text-slate-500 text-xl font-medium italic mb-12 max-w-lg">Get started with a personalized demo of the Infocruit OS. One of our specialists will guide you through the setup process.</p>
                                
                                <div className="space-y-10">
                                    <div className="flex items-center gap-6 group cursor-pointer">
                                        <div className="p-5 bg-blue-50 rounded-3xl group-hover:bg-blue-100 transition-colors shadow-lg embossed-3d">
                                            <MailIcon className="w-8 h-8 text-blue-600" />
                                        </div>
                                        <div>
                                            <p className="text-[10px] font-black uppercase text-slate-400 tracking-[0.3em] mb-1">Sales HQ</p>
                                            <p className="text-2xl font-black tracking-tight text-navy-royal">sales@infocruit.com</p>
                                        </div>
                                    </div>
                                    <div className="flex items-center gap-6 group cursor-pointer">
                                        <div className="p-5 bg-emerald-50 rounded-3xl group-hover:bg-emerald-100 transition-colors shadow-lg embossed-3d">
                                            <PhoneIcon className="w-8 h-8 text-emerald-600" />
                                        </div>
                                        <div>
                                            <p className="text-[10px] font-black uppercase text-slate-400 tracking-[0.3em] mb-1">Expert Support</p>
                                            <p className="text-2xl font-black tracking-tight text-navy-royal">+1 (800) INFOCRUIT</p>
                                        </div>
                                    </div>
                                </div>
                            </div>
                            
                            <div className="bg-slate-50 rounded-[3.5rem] p-10 border border-white shadow-2xl embossed-3d">
                                <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
                                    <div className="space-y-4">
                                        <div className="grid grid-cols-2 gap-4">
                                            <input type="text" placeholder="First Name" className="w-full bg-white border border-slate-100 rounded-3xl px-8 py-5 text-base font-black focus:ring-4 focus:ring-blue-100 placeholder:text-slate-300 transition-all" />
                                            <input type="text" placeholder="Last Name" className="w-full bg-white border border-slate-100 rounded-3xl px-8 py-5 text-base font-black focus:ring-4 focus:ring-blue-100 placeholder:text-slate-300 transition-all" />
                                        </div>
                                        <input type="email" placeholder="Work Email" className="w-full bg-white border border-slate-100 rounded-3xl px-8 py-5 text-base font-black focus:ring-4 focus:ring-blue-100 placeholder:text-slate-300 transition-all" />
                                        <input type="text" placeholder="Company Name" className="w-full bg-white border border-slate-100 rounded-3xl px-8 py-5 text-base font-black focus:ring-4 focus:ring-blue-100 placeholder:text-slate-300 transition-all" />
                                        <textarea placeholder="Tell us about your hiring volume..." rows={3} className="w-full bg-white border border-slate-100 rounded-3xl px-8 py-5 text-base font-black focus:ring-4 focus:ring-blue-100 placeholder:text-slate-300 transition-all resize-none"></textarea>
                                    </div>
                                    <button className="w-full py-6 shiny-gradient-navy text-white rounded-3xl font-black uppercase tracking-[0.3em] text-xs transition-all hover:scale-[1.02] active:scale-95 shadow-2xl">
                                        Request Demo
                                    </button>
                                </form>
                            </div>
                        </div>
                    </div>
                </div>
            </main>
        </div>
    );
};
