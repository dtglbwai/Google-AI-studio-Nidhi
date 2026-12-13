
import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
    UsersIcon, ClockIcon, WalletIcon, TrendingUpIcon, 
    MessageSquareIcon, ReceiptIcon, SparklesIcon, 
    SmartphoneIcon, BellIcon, SearchIcon, PlusIcon,
    ChevronRightIcon, SettingsIcon, HeadsetIcon,
    CalendarIcon, ShieldIcon, CheckCircleIcon,
    ZapIcon, ActivityIcon, BuildingIcon
} from './icons';

type ModuleType = 'core' | 'attendance' | 'payroll' | 'performance' | 'recruitment' | 'expense' | 'engage' | 'mobile';

interface HROneModule {
    id: ModuleType;
    title: string;
    description: string;
    icon: React.ElementType;
    color: string;
    accent: string;
    stats: string;
    features: string[];
}

const MODULES: HROneModule[] = [
    {
        id: 'core',
        title: 'Core HR',
        description: 'Manage employee lifecycle from join to retire.',
        icon: UsersIcon,
        color: 'text-blue-600',
        accent: 'bg-blue-50',
        stats: '1,240 Employees',
        features: ['Employee Directory', 'Document Management', 'Helpdesk Tickets', 'Policy Portal']
    },
    {
        id: 'attendance',
        title: 'Attendance',
        description: 'Track daily presence with precision.',
        icon: ClockIcon,
        color: 'text-indigo-600',
        accent: 'bg-indigo-50',
        stats: '95% Attendance',
        features: ['Geo-fencing & Selfie', 'Shift Management', 'Roster Planning', 'Biometric Sync']
    },
    {
        id: 'payroll',
        title: 'Payroll',
        description: 'Error-free salary processing & compliance.',
        icon: WalletIcon,
        color: 'text-emerald-600',
        accent: 'bg-emerald-50',
        stats: '₹42.5L Payout',
        features: ['TDS & Tax Planner', 'PF/ESIC/PT Compliance', 'Payslip Distribution', 'Variable Pay']
    },
    {
        id: 'performance',
        title: 'Performance',
        description: 'Drive growth with OKRs and feedback.',
        icon: TrendingUpIcon,
        color: 'text-amber-600',
        accent: 'bg-amber-50',
        stats: '4.2 Avg Rating',
        features: ['OKR & BSC Setting', 'Annual Appraisals', '360° Feedback', 'Continuous Check-ins']
    },
    {
        id: 'recruitment',
        title: 'Recruitment',
        description: 'Hire the best talent faster.',
        icon: MessageSquareIcon,
        color: 'text-purple-600',
        accent: 'bg-purple-50',
        stats: '12 Active Jobs',
        features: ['ATS Pipeline', 'Interview Scheduling', 'Onboarding', 'Offer Letters']
    },
    {
        id: 'expense',
        title: 'Expense',
        description: 'Control business spends effectively.',
        icon: ReceiptIcon,
        color: 'text-rose-600',
        accent: 'bg-rose-50',
        stats: '14 Pending Claims',
        features: ['Travel Requests', 'Reimbursements', 'Budget Tracking', 'Digital Receipts']
    },
    {
        id: 'engage',
        title: 'Engage',
        description: 'Foster a happy workplace culture.',
        icon: SparklesIcon,
        color: 'text-sky-600',
        accent: 'bg-sky-50',
        stats: '4 Birthdays Today',
        features: ['Social Feed', 'Recognition Badges', 'Events Calendar', 'Anniversaries']
    },
    {
        id: 'mobile',
        title: 'Mobile App',
        description: 'HR functionality on the go.',
        icon: SmartphoneIcon,
        color: 'text-slate-900',
        accent: 'bg-slate-100',
        stats: '1.1k Active Users',
        features: ['Face Recognition', 'Push Notifications', 'Self Service', 'Apply Leave']
    }
];

export const HROneView: React.FC = () => {
    const [selectedModule, setSelectedModule] = useState<ModuleType | null>(null);

    return (
        <div className="flex flex-col h-full bg-slate-50">
            {/* Header */}
            <header className="bg-white border-b border-slate-100 p-8 flex-shrink-0 relative z-20">
                <div className="max-w-[1400px] mx-auto flex flex-col md:flex-row md:items-center justify-between gap-6">
                    <div>
                        <div className="inline-flex items-center gap-2 mb-3">
                            <div className="w-8 h-8 rounded-lg bg-slate-900 flex items-center justify-center text-white">
                                <BuildingIcon className="w-5 h-5" />
                            </div>
                            <span className="text-[10px] font-black uppercase tracking-[0.3em] text-slate-400">Enterprise HRMS Suite</span>
                        </div>
                        <h1 className="text-4xl font-black text-navy-royal uppercase italic tracking-tighter">HROne Cloud</h1>
                        <p className="text-slate-500 font-medium text-sm mt-1 uppercase tracking-widest text-[9px]">Intelligent Workplace Platform • Features Extracted from hrone.cloud</p>
                    </div>
                    
                    <div className="flex items-center gap-4">
                        <div className="relative">
                            <SearchIcon className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                            <input 
                                type="text" 
                                placeholder="Search modules..." 
                                className="pl-12 pr-6 py-3 bg-slate-50 border-none rounded-2xl text-sm font-bold focus:ring-2 focus:ring-slate-900/5 transition-all w-64 md:w-80"
                            />
                        </div>
                        <button className="flex items-center justify-center p-3 text-slate-400 hover:text-slate-900 transition-all bg-white rounded-2xl border border-slate-100 shadow-sm">
                            <BellIcon className="w-5 h-5" />
                        </button>
                    </div>
                </div>
            </header>

            {/* Content Area */}
            <main className="flex-grow overflow-y-auto custom-scrollbar p-8">
                <div className="max-w-[1400px] mx-auto">
                    
                    {/* Insights Bar */}
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-12">
                        {[
                            { label: 'Active Employees', value: '1,248', icon: UsersIcon, color: 'text-blue-600' },
                            { label: 'Avg Attendance', value: '94.2%', icon: ClockIcon, color: 'text-indigo-600' },
                            { label: 'Recruitment Funnel', value: '142', icon: ActivityIcon, color: 'text-rose-600' },
                            { label: 'Pending Approvals', value: '28', icon: ZapIcon, color: 'text-amber-600' },
                        ].map((stat, i) => (
                            <motion.div 
                                key={i}
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: i * 0.1 }}
                                className="bg-white p-6 rounded-[2rem] border border-slate-100 shadow-sm flex items-center justify-between group hover:shadow-xl transition-all"
                            >
                                <div>
                                    <div className="text-[8px] font-black uppercase text-slate-400 tracking-widest mb-1">{stat.label}</div>
                                    <div className={`text-2xl font-black italic tracking-tighter ${stat.color}`}>{stat.value}</div>
                                </div>
                                <stat.icon className={`w-10 h-10 ${stat.color} opacity-20 group-hover:opacity-40 transition-opacity`} />
                            </motion.div>
                        ))}
                    </div>

                    {/* Module Tiles Section */}
                    <div className="mb-8 flex items-center justify-between">
                        <h2 className="text-sm font-black uppercase tracking-[0.2em] text-slate-400 italic">Module Tiles of Icons</h2>
                        <button className="text-[10px] font-black text-navy-royal uppercase tracking-widest hover:text-blue-600 transition-colors">Configure Layout</button>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
                        <AnimatePresence mode="popLayout">
                            {MODULES.map((module) => (
                                <motion.button
                                    layout
                                    key={module.id}
                                    initial={{ opacity: 0, scale: 0.9 }}
                                    animate={{ opacity: 1, scale: 1 }}
                                    onClick={() => setSelectedModule(selectedModule === module.id ? null : module.id)}
                                    className={`relative group tile-3d-front p-10 overflow-hidden transition-all text-left flex flex-col h-[380px] ${
                                        module.id === 'payroll' ? 'colourful-card-emerald' : 
                                        module.id === 'attendance' ? 'colourful-card-indigo' : 
                                        module.id === 'performance' ? 'colourful-card-amber' : 
                                        module.id === 'expense' ? 'colourful-card-rose' : ''
                                    } ${selectedModule === module.id ? 'ring-4 ring-navy-royal/5 scale-102 z-10' : ''}`}
                                >
                                    {/* Accent Background */}
                                    <div className={`absolute top-0 right-0 w-40 h-40 ${module.accent} rounded-bl-[10rem] opacity-30 group-hover:scale-150 transition-transform duration-700`}></div>
                                    
                                    <div className={`w-16 h-16 rounded-2xl ${module.accent} flex items-center justify-center ${module.color} mb-8 shadow-xl border border-white relative z-10 transition-all duration-500 group-hover:rotate-12`}>
                                        <module.icon className="w-8 h-8 icon-embossed" />
                                    </div>

                                    <div className="flex-grow relative z-10">
                                        <h3 className="text-2xl font-black text-navy-royal uppercase italic tracking-tight mb-2">{module.title}</h3>
                                        <p className="text-slate-400 text-xs font-bold leading-relaxed mb-4 uppercase tracking-tight">{module.description}</p>
                                        
                                        <div className="h-px bg-slate-100 w-full my-6"></div>

                                        <div className="space-y-3">
                                            {module.features.slice(0, 3).map((f, i) => (
                                                <div key={i} className="flex items-center gap-2 text-[10px] font-black text-slate-500 uppercase tracking-widest group-hover:text-navy-royal transition-colors">
                                                    <div className={`w-1.5 h-1.5 rounded-full ${module.color} opacity-40`}></div>
                                                    {f}
                                                </div>
                                            ))}
                                            {module.features.length > 3 && (
                                                <div className="text-[8px] font-black text-slate-300 uppercase tracking-widest ml-4">+ more features</div>
                                            )}
                                        </div>
                                    </div>

                                    <div className="mt-8 pt-6 border-t border-slate-50 flex items-center justify-between relative z-10">
                                        <div className="text-[10px] font-black uppercase text-slate-400 tracking-widest">{module.stats}</div>
                                        <div className={`p-3 rounded-xl ${module.accent} ${module.color} group-hover:translate-x-2 transition-transform`}>
                                            <ChevronRightIcon className="w-4 h-4" />
                                        </div>
                                    </div>
                                </motion.button>
                            ))}
                        </AnimatePresence>
                    </div>

                    {/* Operational Dashboard Section */}
                    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-12">
                        {/* Inbox / Pending Actions */}
                        <div className="lg:col-span-2 bg-white rounded-[3rem] p-10 border border-slate-100 shadow-xl overflow-hidden flex flex-col h-[600px]">
                            <div className="flex items-center justify-between mb-8">
                                <div>
                                    <h2 className="text-2xl font-black text-navy-royal uppercase italic tracking-tight">HROne Inbox</h2>
                                    <p className="text-[9px] font-black text-slate-400 uppercase tracking-widest italic mt-1">Pending approvals & actions</p>
                                </div>
                                <div className="px-4 py-2 bg-rose-50 text-rose-600 rounded-full text-[10px] font-black uppercase tracking-widest">12 New</div>
                            </div>
                            
                            <div className="space-y-4 overflow-y-auto custom-scrollbar flex-grow pr-2">
                                {[
                                    { user: 'Siddharth V.', type: 'Leave Request', detail: 'Sick Leave (3 days)', time: '2m ago' },
                                    { user: 'Rahul Sharma', type: 'Expense Claim', detail: 'Travel Reimbursement - ₹12,400', time: '15m ago' },
                                    { user: 'Priya Iyer', type: 'Profile Change', detail: 'Address Update Request', time: '1h ago' },
                                    { user: 'Ankit Gupta', type: 'Attendance Reg.', detail: 'Missed Punch-in (June 07)', time: '2h ago' },
                                    { user: 'Meenu K.', type: 'Reimbursement', detail: 'Internet Allowance - ₹1,500', time: '3h ago' },
                                ].map((item, i) => (
                                    <div key={i} className="group p-6 bg-slate-50 rounded-3xl border border-transparent hover:border-slate-200 hover:bg-white hover:shadow-xl transition-all">
                                        <div className="flex justify-between items-start mb-2">
                                            <div className="flex items-center gap-3">
                                                <div className="w-10 h-10 rounded-full bg-slate-200 flex items-center justify-center font-black text-xs text-slate-500 uppercase">
                                                    {item.user.split(' ').map(n => n[0]).join('')}
                                                </div>
                                                <div>
                                                    <div className="text-sm font-black text-navy-royal uppercase">{item.user}</div>
                                                    <div className="text-[10px] font-bold text-slate-400 uppercase tracking-widest italic">{item.type}</div>
                                                </div>
                                            </div>
                                            <span className="text-[8px] font-black text-slate-300 uppercase">{item.time}</span>
                                        </div>
                                        <p className="text-[11px] font-medium text-slate-500 ml-13 mt-1 italic">{item.detail}</p>
                                        <div className="flex gap-3 ml-13 mt-4">
                                            <button className="flex-grow py-3 bg-emerald-500 text-white text-[9px] font-black uppercase tracking-widest rounded-xl shadow-lg shadow-emerald-200 hover:scale-105 active:scale-95 transition-all">Approve</button>
                                            <button className="flex-grow py-3 bg-white text-rose-600 border border-rose-100 text-[9px] font-black uppercase tracking-widest rounded-xl hover:bg-rose-50 transition-all">Reject</button>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>

                        {/* Payroll Drilldown & Stats */}
                        <div className="flex flex-col gap-8 h-[600px]">
                            <div className="bg-indigo-600 rounded-[3rem] p-10 text-white shadow-2xl relative overflow-hidden flex-grow flex flex-col justify-between">
                                <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 blur-[40px] rounded-full"></div>
                                <div>
                                    <h3 className="text-xl font-black italic uppercase mb-6 relative z-10 flex items-center gap-3">
                                        <WalletIcon className="w-5 h-5 text-indigo-200" />
                                        Payroll Cycle
                                    </h3>
                                    <div className="space-y-6 relative z-10">
                                        <div>
                                            <div className="flex justify-between text-[10px] font-black uppercase mb-2">
                                                <span className="text-white/60">Processing Status</span>
                                                <span>82%</span>
                                            </div>
                                            <div className="h-3 w-full bg-white/20 rounded-full overflow-hidden">
                                                <div className="h-full bg-amber-400 w-[82%]"></div>
                                            </div>
                                        </div>
                                        <div className="grid grid-cols-2 gap-4">
                                            <div className="bg-white/10 rounded-2xl p-4 border border-white/10">
                                                <div className="text-[8px] font-black text-white/50 uppercase tracking-widest mb-1">Gross Salary</div>
                                                <div className="text-lg font-black italic">₹52.8L</div>
                                            </div>
                                            <div className="bg-white/10 rounded-2xl p-4 border border-white/10">
                                                <div className="text-[8px] font-black text-white/50 uppercase tracking-widest mb-1">Total TDS</div>
                                                <div className="text-lg font-black italic">₹4.2L</div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                                <button className="w-full py-4 bg-white text-indigo-600 rounded-2xl font-black uppercase text-[10px] tracking-widest shadow-xl hover:shadow-2xl hover:-translate-y-1 transition-all relative z-10">Generate Register</button>
                            </div>

                            <div className="bg-white rounded-[3rem] p-10 border border-slate-100 shadow-xl">
                                <h3 className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-6 italic">Compliance Tracker</h3>
                                <div className="space-y-5">
                                    {[
                                        { label: 'PF ECR June', status: 'Filed', color: 'text-emerald-500' },
                                        { label: 'PT (Maharashtra)', status: 'Pending', color: 'text-amber-500' },
                                        { label: 'ESIC Return', status: 'Review', color: 'text-blue-500' },
                                        { label: 'Labour Welfare Fund', status: 'Upcoming', color: 'text-slate-400' },
                                    ].map((c, i) => (
                                        <div key={i} className="flex items-center justify-between group">
                                            <span className="text-[11px] font-black text-navy-royal uppercase">{c.label}</span>
                                            <div className="flex items-center gap-2">
                                                <div className={`w-1.5 h-1.5 rounded-full ${c.color.replace('text-', 'bg-')} ${c.status !== 'Upcoming' ? 'animate-pulse' : ''}`}></div>
                                                <span className={`text-[9px] font-black uppercase ${c.color}`}>{c.status}</span>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Quick Access Grid (Additional HR Services) */}
                    <div className="bg-slate-900 rounded-[4rem] p-14 text-white overflow-hidden relative mb-12 shadow-2xl">
                        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-blue-500/10 blur-[120px] rounded-full"></div>
                        <div className="relative z-10 grid grid-cols-1 lg:grid-cols-3 gap-16 items-center">
                            <div className="lg:col-span-1">
                                <h2 className="text-4xl font-black italic tracking-tighter uppercase mb-6">Expert Solutions</h2>
                                <p className="text-blue-100/60 font-medium leading-relaxed mb-8">
                                    HROne provides expert consultation and implementation for complex HR scenarios including statutory audits and workforce planning.
                                </p>
                                <button className="px-10 py-5 bg-white text-slate-900 rounded-[1.5rem] font-black uppercase text-[10px] tracking-[0.2em] shadow-2xl hover:scale-105 active:scale-95 transition-all">
                                    Book Consultation
                                </button>
                            </div>
                            <div className="lg:col-span-2 grid grid-cols-2 sm:grid-cols-4 gap-8">
                                {[
                                    { label: 'Helpdesk', icon: HeadsetIcon },
                                    { label: 'Directory', icon: UsersIcon },
                                    { label: 'Calendar', icon: CalendarIcon },
                                    { label: 'Compliance', icon: ShieldIcon },
                                    { label: 'Checklist', icon: CheckCircleIcon },
                                    { label: 'OKRs', icon: ActivityIcon },
                                    { label: 'Settings', icon: SettingsIcon },
                                    { label: 'More', icon: PlusIcon },
                                ].map((item, i) => (
                                    <div key={i} className="flex flex-col items-center gap-4 group cursor-pointer">
                                        <div className="w-14 h-14 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center text-white/40 group-hover:bg-blue-600/20 group-hover:text-blue-400 group-hover:scale-110 transition-all shadow-lg">
                                            <item.icon className="w-6 h-6" />
                                        </div>
                                        <span className="text-[8px] font-black uppercase tracking-[0.2em] text-white/30 group-hover:text-white transition-colors">{item.label}</span>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>
            </main>

            {/* Bottom Nav Helper */}
            <div className="p-4 bg-white border-t border-slate-100 flex justify-center gap-8 flex-shrink-0">
                {[
                    { label: 'Dashboard', active: true },
                    { label: 'Employees', active: false },
                    { label: 'Applications', active: false },
                    { label: 'Reporting', active: false },
                ].map((nav, i) => (
                    <button key={i} className={`text-[9px] font-black uppercase tracking-widest transition-all ${nav.active ? 'text-blue-600 scale-105' : 'text-slate-300 hover:text-slate-500'}`}>
                        {nav.label}
                    </button>
                ))}
            </div>
        </div>
    );
};
