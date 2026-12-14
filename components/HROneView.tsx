import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
    UsersIcon, ClockIcon, WalletIcon, TrendingUpIcon,
    MessageSquareIcon, ReceiptIcon, SparklesIcon,
    SmartphoneIcon, BellIcon, SearchIcon, PlusIcon,
    ChevronRightIcon, SettingsIcon, HeadsetIcon,
    CalendarIcon, ShieldIcon, CheckCircleIcon,
    ZapIcon, ActivityIcon, BuildingIcon, XIcon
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

interface InboxItem {
    id: string;
    user: string;
    type: string;
    detail: string;
    time: string;
    status: 'Pending' | 'Approved' | 'Rejected';
}

const MODULES: HROneModule[] = [
    {
        id: 'core', title: 'Core HR', description: 'Manage employee lifecycle from join to retire.',
        icon: UsersIcon, color: 'text-blue-600', accent: 'bg-blue-50', stats: '1,240 Employees',
        features: ['Employee Directory', 'Document Management', 'Helpdesk Tickets', 'Policy Portal']
    },
    {
        id: 'attendance', title: 'Attendance', description: 'Track daily presence with precision.',
        icon: ClockIcon, color: 'text-indigo-600', accent: 'bg-indigo-50', stats: '95% Attendance',
        features: ['Geo-fencing & Selfie', 'Shift Management', 'Roster Planning', 'Biometric Sync']
    },
    {
        id: 'payroll', title: 'Payroll', description: 'Error-free salary processing & compliance.',
        icon: WalletIcon, color: 'text-emerald-600', accent: 'bg-emerald-50', stats: '₹42.5L Payout',
        features: ['TDS & Tax Planner', 'PF/ESIC/PT Compliance', 'Payslip Distribution', 'Variable Pay']
    },
    {
        id: 'performance', title: 'Performance', description: 'Drive growth with OKRs and feedback.',
        icon: TrendingUpIcon, color: 'text-amber-600', accent: 'bg-amber-50', stats: '4.2 Avg Rating',
        features: ['OKR & BSC Setting', 'Annual Appraisals', '360° Feedback', 'Continuous Check-ins']
    },
    {
        id: 'recruitment', title: 'Recruitment', description: 'Hire the best talent faster.',
        icon: MessageSquareIcon, color: 'text-purple-600', accent: 'bg-purple-50', stats: '12 Active Jobs',
        features: ['ATS Pipeline', 'Interview Scheduling', 'Onboarding', 'Offer Letters']
    },
    {
        id: 'expense', title: 'Expense', description: 'Control business spends effectively.',
        icon: ReceiptIcon, color: 'text-rose-600', accent: 'bg-rose-50', stats: '14 Pending Claims',
        features: ['Travel Requests', 'Reimbursements', 'Budget Tracking', 'Digital Receipts']
    },
    {
        id: 'engage', title: 'Engage', description: 'Foster a happy workplace culture.',
        icon: SparklesIcon, color: 'text-sky-600', accent: 'bg-sky-50', stats: '4 Birthdays Today',
        features: ['Social Feed', 'Recognition Badges', 'Events Calendar', 'Anniversaries']
    },
    {
        id: 'mobile', title: 'Mobile App', description: 'HR functionality on the go.',
        icon: SmartphoneIcon, color: 'text-slate-900', accent: 'bg-slate-100', stats: '1.1k Active Users',
        features: ['Face Recognition', 'Push Notifications', 'Self Service', 'Apply Leave']
    }
];

const INITIAL_INBOX: InboxItem[] = [
    { id: 'i1', user: 'Siddharth V.', type: 'Leave Request', detail: 'Sick Leave (3 days)', time: '2m ago', status: 'Pending' },
    { id: 'i2', user: 'Rahul Sharma', type: 'Expense Claim', detail: 'Travel Reimbursement - ₹12,400', time: '15m ago', status: 'Pending' },
    { id: 'i3', user: 'Priya Iyer', type: 'Profile Change', detail: 'Address Update Request', time: '1h ago', status: 'Pending' },
    { id: 'i4', user: 'Ankit Gupta', type: 'Attendance Reg.', detail: 'Missed Punch-in (June 07)', time: '2h ago', status: 'Pending' },
    { id: 'i5', user: 'Meenu K.', type: 'Reimbursement', detail: 'Internet Allowance - ₹1,500', time: '3h ago', status: 'Pending' },
];

export const HROneView: React.FC = () => {
    const [selectedModule, setSelectedModule] = useState<ModuleType | null>(null);
    const [searchQuery, setSearchQuery] = useState('');
    const [inboxItems, setInboxItems] = useState<InboxItem[]>(INITIAL_INBOX);
    const [compactLayout, setCompactLayout] = useState(false);
    const [activeBottomNav, setActiveBottomNav] = useState<'Dashboard' | 'Employees' | 'Applications' | 'Reporting'>('Dashboard');
    const [showConsultModal, setShowConsultModal] = useState(false);
    const [consultCompany, setConsultCompany] = useState('');
    const [consultEmail, setConsultEmail] = useState('');
    const [toast, setToast] = useState<string | null>(null);

    const filteredModules = MODULES.filter(m =>
        m.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        m.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
        m.features.some(f => f.toLowerCase().includes(searchQuery.toLowerCase()))
    );

    const pendingCount = inboxItems.filter(i => i.status === 'Pending').length;

    const handleInboxAction = (id: string, status: 'Approved' | 'Rejected') => {
        setInboxItems(prev => prev.map(i => i.id === id ? { ...i, status } : i));
        setToast(`Request ${status.toLowerCase()} successfully.`);
    };

    const handleGenerateRegister = () => {
        const csv = [
            'Employee,Request Type,Detail,Approval Status,Payroll Month',
            ...inboxItems.map(i => `"${i.user}","${i.type}","${i.detail}",${i.status},June 2024`),
            'Summary,Gross Salary Pool,INR 5280000,Verified,June 2024',
            'Summary,Total TDS Deducted,INR 420000,Verified,June 2024'
        ].join('\n');
        const blob = new Blob([csv], { type: 'text/csv' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = 'HROne_Payroll_Register_June2024.csv';
        document.body.appendChild(a);
        a.click();
        a.remove();
        URL.revokeObjectURL(url);
        setToast('Downloaded HROne_Payroll_Register_June2024.csv');
    };

    const selectedModuleObj = MODULES.find(m => m.id === selectedModule);

    return (
        <div className="flex flex-col h-full bg-slate-50 relative">
            {toast && (
                <div className="fixed bottom-6 right-6 z-50 bg-slate-900 text-white px-5 py-3 rounded-2xl shadow-2xl flex items-center gap-2 text-xs font-bold">
                    <CheckCircleIcon className="w-4 h-4 text-emerald-400" />
                    <span>{toast}</span>
                    <button onClick={() => setToast(null)}><XIcon className="w-4 h-4 text-slate-400" /></button>
                </div>
            )}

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
                        <p className="text-slate-500 font-medium mt-1 uppercase tracking-widest text-[9px]">Intelligent Workplace Platform</p>
                    </div>

                    <div className="flex items-center gap-4">
                        <div className="relative">
                            <SearchIcon className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                            <input
                                type="text"
                                value={searchQuery}
                                onChange={(e) => setSearchQuery(e.target.value)}
                                placeholder="Search modules..."
                                className="pl-12 pr-6 py-3 bg-slate-50 border border-slate-200 rounded-2xl text-sm font-bold focus:ring-2 focus:ring-slate-900/10 transition-all w-64 md:w-80"
                            />
                        </div>
                        <button
                            onClick={() => setToast(`${pendingCount} approvals awaiting review in HROne Inbox.`)}
                            className="relative flex items-center justify-center p-3 text-slate-400 hover:text-slate-900 transition-all bg-white rounded-2xl border border-slate-100 shadow-sm"
                        >
                            <BellIcon className="w-5 h-5" />
                            {pendingCount > 0 && <span className="absolute -top-1 -right-1 w-4 h-4 bg-rose-500 text-white text-[9px] font-black rounded-full flex items-center justify-center">{pendingCount}</span>}
                        </button>
                    </div>
                </div>
            </header>

            <main className="flex-grow overflow-y-auto custom-scrollbar p-8">
                <div className="max-w-[1400px] mx-auto">
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-10">
                        {[
                            { label: 'Active Employees', value: '1,248', icon: UsersIcon, color: 'text-blue-600' },
                            { label: 'Avg Attendance', value: '94.2%', icon: ClockIcon, color: 'text-indigo-600' },
                            { label: 'Recruitment Funnel', value: '142', icon: ActivityIcon, color: 'text-rose-600' },
                            { label: 'Pending Approvals', value: String(pendingCount), icon: ZapIcon, color: 'text-amber-600' },
                        ].map((stat, i) => (
                            <div key={i} className="bg-white p-6 rounded-[2rem] border border-slate-100 shadow-sm flex items-center justify-between">
                                <div>
                                    <div className="text-[8px] font-black uppercase text-slate-400 tracking-widest mb-1">{stat.label}</div>
                                    <div className={`text-2xl font-black italic tracking-tighter ${stat.color}`}>{stat.value}</div>
                                </div>
                                <stat.icon className={`w-10 h-10 ${stat.color} opacity-20`} />
                            </div>
                        ))}
                    </div>

                    <div className="mb-6 flex items-center justify-between">
                        <h2 className="text-sm font-black uppercase tracking-[0.2em] text-slate-400 italic">HRMS Modules ({filteredModules.length})</h2>
                        <button onClick={() => setCompactLayout(!compactLayout)} className="text-[10px] font-black text-navy-royal uppercase tracking-widest hover:text-blue-600 transition-colors">
                            {compactLayout ? 'Expanded Cards' : 'Compact Layout'}
                        </button>
                    </div>

                    <div className={`grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-10`}>
                        <AnimatePresence mode="popLayout">
                            {filteredModules.map((module) => (
                                <motion.button
                                    layout
                                    key={module.id}
                                    onClick={() => setSelectedModule(selectedModule === module.id ? null : module.id)}
                                    className={`relative group tile-3d-front p-8 overflow-hidden transition-all text-left flex flex-col ${compactLayout ? 'h-[240px]' : 'h-[340px]'} ${
                                        selectedModule === module.id ? 'ring-4 ring-blue-500/20 scale-[1.02]' : ''
                                    }`}
                                >
                                    <div className={`w-14 h-14 rounded-2xl ${module.accent} flex items-center justify-center ${module.color} mb-6 shadow-lg border border-white`}>
                                        <module.icon className="w-7 h-7" />
                                    </div>
                                    <div className="flex-grow">
                                        <h3 className="text-xl font-black text-navy-royal uppercase italic tracking-tight mb-2">{module.title}</h3>
                                        <p className="text-slate-400 text-xs font-bold leading-relaxed uppercase tracking-tight">{module.description}</p>
                                    </div>
                                    <div className="mt-4 pt-4 border-t border-slate-50 flex items-center justify-between w-full">
                                        <div className="text-[10px] font-black uppercase text-slate-400 tracking-widest">{module.stats}</div>
                                        <ChevronRightIcon className="w-4 h-4 text-slate-400" />
                                    </div>
                                </motion.button>
                            ))}
                        </AnimatePresence>
                    </div>

                    {selectedModuleObj && (
                        <div className="mb-10 bg-white rounded-[2.5rem] p-8 border border-blue-200 shadow-xl">
                            <div className="flex justify-between items-center mb-4">
                                <h3 className="text-2xl font-black text-navy-royal uppercase italic">{selectedModuleObj.title} Capabilities</h3>
                                <button onClick={() => setSelectedModule(null)}><XIcon className="w-5 h-5 text-slate-400" /></button>
                            </div>
                            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                                {selectedModuleObj.features.map((feat, idx) => (
                                    <button
                                        key={idx}
                                        onClick={() => setToast(`Launched ${selectedModuleObj.title} → ${feat}`)}
                                        className="p-4 bg-slate-50 hover:bg-blue-50 rounded-2xl border border-slate-100 text-left transition-colors"
                                    >
                                        <div className="text-xs font-black text-navy-royal uppercase">{feat}</div>
                                        <div className="text-[10px] text-blue-600 font-bold mt-1">Open Tool →</div>
                                    </button>
                                ))}
                            </div>
                        </div>
                    )}

                    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-12">
                        <div className="lg:col-span-2 bg-white rounded-[3rem] p-10 border border-slate-100 shadow-xl flex flex-col">
                            <div className="flex items-center justify-between mb-6">
                                <div>
                                    <h2 className="text-2xl font-black text-navy-royal uppercase italic tracking-tight">HROne Inbox</h2>
                                    <p className="text-[9px] font-black text-slate-400 uppercase tracking-widest italic mt-1">Pending approvals & actions</p>
                                </div>
                                <div className="px-4 py-2 bg-rose-50 text-rose-600 rounded-full text-[10px] font-black uppercase tracking-widest">{pendingCount} Pending</div>
                            </div>

                            <div className="space-y-4 overflow-y-auto max-h-[450px] pr-2">
                                {inboxItems.map((item) => (
                                    <div key={item.id} className="p-5 bg-slate-50 rounded-3xl border border-slate-100 hover:bg-white hover:shadow-lg transition-all">
                                        <div className="flex justify-between items-start mb-2">
                                            <div>
                                                <div className="text-sm font-black text-navy-royal uppercase">{item.user}</div>
                                                <div className="text-[10px] font-bold text-slate-400 uppercase tracking-widest italic">{item.type}</div>
                                            </div>
                                            <span className={`px-3 py-1 rounded-full text-[9px] font-black uppercase ${
                                                item.status === 'Approved' ? 'bg-emerald-100 text-emerald-700' :
                                                item.status === 'Rejected' ? 'bg-rose-100 text-rose-700' : 'bg-amber-100 text-amber-700'
                                            }`}>{item.status}</span>
                                        </div>
                                        <p className="text-xs font-medium text-slate-600 italic mb-4">{item.detail}</p>
                                        {item.status === 'Pending' && (
                                            <div className="flex gap-3">
                                                <button onClick={() => handleInboxAction(item.id, 'Approved')} className="flex-grow py-2.5 bg-emerald-500 text-white text-[9px] font-black uppercase tracking-widest rounded-xl hover:bg-emerald-600">Approve</button>
                                                <button onClick={() => handleInboxAction(item.id, 'Rejected')} className="flex-grow py-2.5 bg-white text-rose-600 border border-rose-200 text-[9px] font-black uppercase tracking-widest rounded-xl hover:bg-rose-50">Reject</button>
                                            </div>
                                        )}
                                    </div>
                                ))}
                            </div>
                        </div>

                        <div className="flex flex-col gap-8">
                            <div className="bg-indigo-600 rounded-[3rem] p-10 text-white shadow-2xl flex flex-col justify-between">
                                <div>
                                    <h3 className="text-xl font-black italic uppercase mb-6 flex items-center gap-3">
                                        <WalletIcon className="w-5 h-5 text-indigo-200" />
                                        Payroll Cycle
                                    </h3>
                                    <div className="grid grid-cols-2 gap-4 mb-8">
                                        <div className="bg-white/10 rounded-2xl p-4">
                                            <div className="text-[8px] font-black text-white/60 uppercase mb-1">Gross Salary</div>
                                            <div className="text-lg font-black italic">₹52.8L</div>
                                        </div>
                                        <div className="bg-white/10 rounded-2xl p-4">
                                            <div className="text-[8px] font-black text-white/60 uppercase mb-1">Total TDS</div>
                                            <div className="text-lg font-black italic">₹4.2L</div>
                                        </div>
                                    </div>
                                </div>
                                <button onClick={handleGenerateRegister} className="w-full py-4 bg-white text-indigo-600 rounded-2xl font-black uppercase text-[10px] tracking-widest shadow-xl hover:bg-indigo-50 transition-all">
                                    Generate Register (CSV)
                                </button>
                            </div>

                            <div className="bg-white rounded-[3rem] p-8 border border-slate-100 shadow-xl">
                                <h3 className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-4 italic">Compliance Tracker</h3>
                                <div className="space-y-3">
                                    {[
                                        { label: 'PF ECR June', status: 'Filed', color: 'text-emerald-500' },
                                        { label: 'PT (Maharashtra)', status: 'Pending', color: 'text-amber-500' },
                                        { label: 'ESIC Return', status: 'Review', color: 'text-blue-500' },
                                    ].map((c, i) => (
                                        <div key={i} className="flex items-center justify-between">
                                            <span className="text-xs font-black text-navy-royal uppercase">{c.label}</span>
                                            <span className={`text-[9px] font-black uppercase ${c.color}`}>{c.status}</span>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className="bg-slate-900 rounded-[4rem] p-12 text-white mb-8 shadow-2xl">
                        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 items-center">
                            <div>
                                <h2 className="text-3xl font-black italic tracking-tighter uppercase mb-4">Expert Solutions</h2>
                                <p className="text-blue-100/60 text-sm mb-6">Schedule statutory audits and workforce planning consultation.</p>
                                <button onClick={() => setShowConsultModal(true)} className="px-8 py-4 bg-white text-slate-900 rounded-2xl font-black uppercase text-[10px] tracking-widest hover:scale-105 transition-all">
                                    Book Consultation
                                </button>
                            </div>
                            <div className="lg:col-span-2 grid grid-cols-2 sm:grid-cols-4 gap-6">
                                {[
                                    { label: 'Helpdesk', icon: HeadsetIcon, mod: 'core' as ModuleType },
                                    { label: 'Directory', icon: UsersIcon, mod: 'core' as ModuleType },
                                    { label: 'Calendar', icon: CalendarIcon, mod: 'attendance' as ModuleType },
                                    { label: 'Compliance', icon: ShieldIcon, mod: 'payroll' as ModuleType },
                                    { label: 'Checklist', icon: CheckCircleIcon, mod: 'recruitment' as ModuleType },
                                    { label: 'OKRs', icon: ActivityIcon, mod: 'performance' as ModuleType },
                                    { label: 'Expenses', icon: SettingsIcon, mod: 'expense' as ModuleType },
                                    { label: 'Mobile', icon: PlusIcon, mod: 'mobile' as ModuleType },
                                ].map((item, i) => (
                                    <button key={i} onClick={() => setSelectedModule(item.mod)} className="flex flex-col items-center gap-3 group">
                                        <div className="w-14 h-14 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center text-white/60 group-hover:bg-blue-600/30 group-hover:text-white transition-all">
                                            <item.icon className="w-6 h-6" />
                                        </div>
                                        <span className="text-[9px] font-black uppercase tracking-widest text-white/50 group-hover:text-white">{item.label}</span>
                                    </button>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>
            </main>

            <div className="p-4 bg-white border-t border-slate-100 flex justify-center gap-8 flex-shrink-0">
                {(['Dashboard', 'Employees', 'Applications', 'Reporting'] as const).map((label) => (
                    <button
                        key={label}
                        onClick={() => {
                            setActiveBottomNav(label);
                            if (label === 'Employees') setSelectedModule('core');
                            else if (label === 'Applications') setSelectedModule('recruitment');
                            else if (label === 'Reporting') setSelectedModule('payroll');
                            else setSelectedModule(null);
                        }}
                        className={`text-[9px] font-black uppercase tracking-widest transition-all ${activeBottomNav === label ? 'text-blue-600 scale-105' : 'text-slate-400 hover:text-slate-700'}`}
                    >
                        {label}
                    </button>
                ))}
            </div>

            {showConsultModal && (
                <div className="fixed inset-0 z-50 bg-slate-900/60 flex items-center justify-center p-4">
                    <div className="bg-white rounded-3xl max-w-md w-full p-6 shadow-2xl">
                        <div className="flex justify-between items-center mb-4">
                            <h3 className="text-lg font-black text-navy-royal uppercase">Book HR Consultation</h3>
                            <button onClick={() => setShowConsultModal(false)}><XIcon className="w-5 h-5 text-slate-400" /></button>
                        </div>
                        <div className="space-y-3">
                            <input value={consultCompany} onChange={e => setConsultCompany(e.target.value)} placeholder="Organization Name" className="w-full px-4 py-2.5 border rounded-xl text-sm" />
                            <input type="email" value={consultEmail} onChange={e => setConsultEmail(e.target.value)} placeholder="Work Email" className="w-full px-4 py-2.5 border rounded-xl text-sm" />
                            <button
                                onClick={() => {
                                    if (!consultCompany.trim() || !consultEmail.trim()) return;
                                    try {
                                        const prev = JSON.parse(localStorage.getItem('bharatcloud_hrone_consultations_v1') || '[]');
                                        localStorage.setItem('bharatcloud_hrone_consultations_v1', JSON.stringify([{ company: consultCompany, email: consultEmail, date: new Date().toISOString() }, ...prev]));
                                    } catch { /* ignore */ }
                                    setShowConsultModal(false);
                                    setConsultCompany('');
                                    setConsultEmail('');
                                    setToast('Consultation request scheduled.');
                                }}
                                className="w-full py-3 bg-slate-900 text-white rounded-xl font-black text-xs uppercase"
                            >
                                Confirm Booking
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};
