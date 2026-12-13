
import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
    SmartphoneIcon, 
    GlobeIcon, 
    MonitorIcon, 
    ZapIcon, 
    ActivityIcon, 
    BookOpenIcon, 
    SearchIcon,
    StarIcon,
    ShieldIcon,
    ChevronRightIcon,
    LayersIcon,
    PaintBrushIcon,
    SettingsIcon,
    ExternalLinkIcon,
    CheckCircleIcon,
    MessageSquareIcon,
    UsersIcon,
    CreditCardIcon,
    TrendingUpIcon,
    PlayIcon,
    ClockIcon,
    BellIcon,
    PlusIcon,
    DownloadIcon,
    MailIcon,
    PhoneIcon,
    VideoIcon,
    SendIcon,
    CloudIcon,
    TerminalIcon,
    SparklesIcon,
    CalendarIcon,
    HeadsetIcon,
    PresentationIcon,
    GraduationCapIcon,
    LayoutDashboardIcon,
    BusIcon,
    BackpackIcon,
    AwardIcon,
    LibraryIcon,
    WalletIcon,
    FileCheckIcon,
    BedIcon,
    UserCheckIcon,
    BoxIcon,
    BriefcaseIcon
} from './icons';

type AppRole = 'student' | 'teacher' | 'counselor' | 'scheduler' | 'manager';
type TabType = 'lxp' | 'academic' | 'counseling' | 'scheduling' | 'admin' | 'marketing' | 'analytics' | 'financials' | 'transport' | 'library' | 'hostel' | 'inventory' | 'alumni' | 'placement' | 'hrms';

interface Student {
    id: string;
    name: string;
    email: string;
    course: string;
    joined: string;
    status: 'Active' | 'Inactive' | 'Trial';
    progress: number;
}

interface Campaign {
    id: string;
    name: string;
    type: 'WhatsApp' | 'Email' | 'SMS';
    sent: number;
    openRate: string;
    status: 'Running' | 'Completed' | 'Draft';
}

const MOCK_STUDENTS: Student[] = [
    { id: '1', name: 'Amit Sharma', email: 'amit.s@gmail.com', course: 'UPSC Foundation', joined: '2024-05-12', status: 'Active', progress: 65 },
    { id: '2', name: 'Priya Verma', email: 'priya.v@outlook.com', course: 'SSC CGL Master', joined: '2024-05-15', status: 'Trial', progress: 20 },
    { id: '3', name: 'Rahul Gupta', email: 'rahul.g@veda2win.in', course: 'IBPS PO Batch', joined: '2024-05-18', status: 'Active', progress: 88 },
    { id: '4', name: 'Sneha Reddy', email: 'sneha.r@gmail.com', course: 'Railway RRB', joined: '2024-05-20', status: 'Inactive', progress: 45 },
    { id: '5', name: 'Vikram Singh', email: 'vikram.s@yahoo.com', course: 'UPSC Mains', joined: '2024-05-22', status: 'Active', progress: 12 },
];

const MOCK_CAMPAIGNS: Campaign[] = [
    { id: 'c1', name: 'UPSC New Batch Launch', type: 'WhatsApp', sent: 12500, openRate: '92%', status: 'Completed' },
    { id: 'c2', name: 'Weekly Quiz Reminder', type: 'Email', sent: 8400, openRate: '45%', status: 'Running' },
    { id: 'c3', name: 'Limited Discount SMS', type: 'SMS', sent: 5000, openRate: '12%', status: 'Draft' },
];

export const Veda2WinView: React.FC = () => {
    const [role, setRole] = useState<AppRole>('student');
    const [activeTab, setActiveTab] = useState<TabType>('lxp');
    const [deploying, setDeploying] = useState(false);
    const [activeStudents, setActiveStudents] = useState(MOCK_STUDENTS);
    const [notifications, setNotifications] = useState<string[]>(['Veda2Win App v2.4 successfully synced.', 'New registration from Mumbai region.']);
    const [searchQuery, setSearchQuery] = useState('');
    const [stats, setStats] = useState({ users: 12482, revenue: 846200 });

    useEffect(() => {
        // Auto-switch tab based on role
        const roleTabs: Record<AppRole, TabType> = {
            student: 'lxp',
            teacher: 'academic',
            counselor: 'counseling',
            scheduler: 'scheduling',
            manager: 'admin'
        };
        setActiveTab(roleTabs[role]);
    }, [role]);

    // Simulate Real-time data pulse
    useEffect(() => {
        const interval = setInterval(() => {
            setStats(prev => ({
                users: prev.users + Math.floor(Math.random() * 3),
                revenue: prev.revenue + Math.floor(Math.random() * 500)
            }));
        }, 10000);
        return () => clearInterval(interval);
    }, []);

    const handleDeploy = () => {
        setDeploying(true);
        setTimeout(() => {
            setDeploying(false);
            setNotifications(prev => ['Brand configuration updated and pushed to production.', ...prev]);
        }, 2000);
    };

    const filteredExams = [
        { label: 'UPSC Civil Services', count: '450+ Tests', color: 'bg-amber-500' },
        { label: 'Full Stack Master', count: 'Arbor IT Pro', color: 'bg-indigo-600', badge: 'Job Guaranteed' },
        { label: 'Data Science & AI', count: 'Arbor Industry', color: 'bg-emerald-600', badge: 'Hiring Now' },
        { label: 'Python Automation', count: 'Arbor Spec', color: 'bg-blue-600' },
        { label: 'DevOps & Cloud', count: 'Cloud Experts', color: 'bg-sky-500', badge: 'Internship' },
        { label: 'Salesforce Admin', count: 'CRM Pro', color: 'bg-cyan-500' },
        { label: 'Cyber Security', count: 'Sec Ops', color: 'bg-red-500' },
        { label: 'SSC CGL Tier I & II', count: '1.2K+ Tests', color: 'bg-blue-500' },
        { label: 'Banking & IBPS', count: '800+ Tests', color: 'bg-emerald-500' },
        { label: 'State PSCs', count: '900+ Tests', color: 'bg-indigo-500' },
    ].filter(e => e.label.toLowerCase().includes(searchQuery.toLowerCase()));

    return (
        <div className="flex-grow flex flex-col h-full bg-[#f8fafc] overflow-hidden font-sans selection:bg-amber-100 selection:text-amber-900">
            {/* Real-time Ticker / Alert Bar */}
            <div className="bg-[#1e293b] border-b border-white/5 relative h-10 flex items-center overflow-hidden flex-shrink-0">
                <div className="absolute inset-x-0 bottom-0 h-[1px] bg-gradient-to-r from-transparent via-amber-500/50 to-transparent"></div>
                <div className="flex animate-marquee whitespace-nowrap px-6 items-center gap-12">
                    {[
                        "OPS SYNC: 14 New Leads synced from Gibbon Hub",
                        "PAYOUT: ₹1,42,850 processed to Veda2Win Wallet",
                        "DISTRIBUTION: App v2.4.2 pushed to stores",
                        "CONTENT: 12 New UPSC Mock Tests active",
                        "LIVE CLASSES: UPSC Masterclass session at 18:00 IST",
                        "AI DIAGNOSTICS: 1,248 student reports updated",
                    ].map((msg, i) => (
                        <div key={i} className="flex items-center gap-3">
                            <div className="w-1.5 h-1.5 rounded-full bg-emerald-500 shadow-[0_0_8px_#10b981]" />
                            <span className="text-[9px] font-black text-white/40 uppercase tracking-[0.2em] italic">{msg}</span>
                        </div>
                    ))}
                    {/* Duplicate */}
                    {[
                        "OPS SYNC: 14 New Leads synced from Gibbon Hub",
                        "PAYOUT: ₹1,42,850 processed to Veda2Win Wallet",
                        "DISTRIBUTION: App v2.4.2 pushed to stores",
                        "CONTENT: 12 New UPSC Mock Tests active",
                        "LIVE CLASSES: UPSC Masterclass session at 18:00 IST",
                        "AI DIAGNOSTICS: 1,248 student reports updated",
                    ].map((msg, i) => (
                        <div key={`dup-${i}`} className="flex items-center gap-3">
                            <div className="w-1.5 h-1.5 rounded-full bg-emerald-500 shadow-[0_0_8px_#10b981]" />
                            <span className="text-[9px] font-black text-white/40 uppercase tracking-[0.2em] italic">{msg}</span>
                        </div>
                    ))}
                </div>
                <div className="absolute right-0 top-0 bottom-0 px-4 bg-[#1e293b] border-l border-white/10 z-10 flex items-center">
                    <span className="text-[8px] font-black text-amber-500 uppercase tracking-widest flex items-center gap-2">
                        <TerminalIcon className="w-3 h-3" />
                        GIBBON OPS LIVE
                    </span>
                </div>
            </div>

            <div className="flex-grow flex overflow-hidden">
                {/* Navigation Rail - Multi-Role Gibbon Style */}
                <div className="w-24 bg-white border-r border-slate-100 flex flex-col items-center py-8 gap-6 flex-shrink-0 relative overflow-visible">
                    <div className="mb-6 flex flex-col items-center gap-2">
                        <div className="relative group">
                            <motion.div 
                                className="w-14 h-14 rounded-2xl bg-slate-900 flex items-center justify-center text-white shadow-xl cursor-pointer"
                            >
                                <UsersIcon className="w-7 h-7" />
                            </motion.div>
                            
                            {/* Role Switcher Popup */}
                            <div className="absolute left-full ml-4 top-0 bg-white border border-slate-100 shadow-2xl rounded-3xl p-4 hidden group-hover:block z-[100] min-w-[180px]">
                                <div className="text-[9px] font-black text-slate-400 uppercase tracking-widest mb-3 px-2">Switch Workspace</div>
                                <div className="space-y-1">
                                    {(['student', 'teacher', 'counselor', 'scheduler', 'manager'] as AppRole[]).map((r) => (
                                        <button 
                                            key={r}
                                            onClick={() => setRole(r)}
                                            className={`w-full text-left px-3 py-2 rounded-xl text-[10px] font-black uppercase tracking-tight transition-all ${role === r ? 'bg-amber-500 text-white shadow-lg shadow-amber-200' : 'text-slate-500 hover:bg-slate-50'}`}
                                        >
                                            {r}
                                        </button>
                                    ))}
                                </div>
                            </div>
                        </div>
                        <span className="text-[7px] font-black text-amber-600 uppercase tracking-[0.2em] italic">{role} mode</span>
                    </div>

                        <div className="flex flex-col gap-4 flex-grow">
                        {[
                            { id: 'lxp', label: 'Learn', icon: BookOpenIcon, color: 'text-amber-500', roles: ['student', 'manager'], card: 'colourful-card-amber' },
                            { id: 'academic', label: 'Acad', icon: PresentationIcon, color: 'text-indigo-500', roles: ['teacher', 'manager'], card: 'colourful-card-indigo' },
                            { id: 'counseling', label: 'CRM', icon: HeadsetIcon, color: 'text-rose-500', roles: ['counselor', 'manager'], card: 'colourful-card-rose' },
                            { id: 'scheduling', label: 'Ops', icon: CalendarIcon, color: 'text-emerald-500', roles: ['scheduler', 'manager'], card: 'colourful-card-emerald' },
                            { id: 'transport', label: 'Bus', icon: BusIcon, color: 'text-orange-500', roles: ['student', 'manager'], card: 'colourful-card-amber' },
                            { id: 'hostel', label: 'Stay', icon: BedIcon, color: 'text-pink-500', roles: ['student', 'manager'], card: 'colourful-card-rose' },
                            { id: 'library', label: 'Lib', icon: LibraryIcon, color: 'text-violet-500', roles: ['student', 'manager'], card: 'colourful-card-indigo' },
                            { id: 'alumni', label: 'Alum', icon: UserCheckIcon, color: 'text-cyan-500', roles: ['manager'], card: 'colourful-card-blue' },
                            { id: 'inventory', label: 'Stock', icon: BoxIcon, color: 'text-slate-500', roles: ['manager'], card: '' },
                            { id: 'marketing', label: 'Growth', icon: MessageSquareIcon, color: 'text-rose-500', roles: ['manager'], card: 'colourful-card-rose' },
                            { id: 'analytics', label: 'Stats', icon: ActivityIcon, color: 'text-amber-600', roles: ['manager'], card: 'colourful-card-amber' },
                            { id: 'admin', label: 'Brand', icon: ShieldIcon, color: 'text-blue-500', roles: ['manager'], card: 'colourful-card-blue' },
                            { id: 'placement', label: 'Jobs', icon: BriefcaseIcon, color: 'text-indigo-600', roles: ['student', 'manager'], card: 'colourful-card-indigo' },
                            { id: 'hrms', label: 'HRMS', icon: UsersIcon, color: 'text-teal-600', roles: ['manager'], card: 'colourful-card-emerald' },
                            { id: 'financials', label: 'Wallet', icon: WalletIcon, color: 'text-indigo-600', roles: ['manager'], card: 'colourful-card-indigo' },
                        ].filter(tab => tab.roles.includes(role)).map((tab) => (
                            <motion.button 
                                key={tab.id}
                                whileHover={{ x: 5, scale: 1.1 }}
                                onClick={() => setActiveTab(tab.id as TabType)}
                                className={`w-16 h-16 rounded-2xl flex flex-col items-center justify-center gap-1 transition-all relative group shadow-sm border border-white/50 ${activeTab === tab.id ? `${tab.card || 'bg-slate-50'} text-navy-royal shadow-lg scale-105` : 'text-slate-400 hover:text-slate-600'}`}
                            >
                                <tab.icon className={`w-5 h-5 ${activeTab === tab.id ? tab.color : ''} icon-embossed`} />
                                <span className={`text-[7px] font-black uppercase tracking-widest ${activeTab === tab.id ? 'text-slate-900' : ''}`}>{tab.label}</span>
                                {activeTab === tab.id && <div className="absolute -right-2 top-1/4 bottom-1/4 w-1 bg-amber-500 rounded-full" />}
                            </motion.button>
                        ))}
                    </div>

                    <div className="mt-auto">
                        <button className="w-12 h-12 rounded-xl bg-slate-50 border border-slate-100 flex items-center justify-center text-slate-400 hover:text-navy-royal transition-all">
                            <SettingsIcon className="w-5 h-5" />
                        </button>
                    </div>
                </div>

                {/* Content Panel */}
                <div className="flex-grow flex flex-col overflow-hidden relative">
                    {/* Compact Header for LXP Context */}
                    <div className="h-20 bg-white border-b border-slate-100 px-10 flex items-center justify-between flex-shrink-0">
                        <div className="flex items-center gap-6">
                            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-amber-500 to-orange-600 flex items-center justify-center shadow-lg">
                                <GlobeIcon className="w-6 h-6 text-white" />
                            </div>
                            <div>
                                <h1 className="text-xl font-black text-navy-royal tracking-tight uppercase italic leading-none">Veda2Win.in</h1>
                                <p className="text-[8px] font-black uppercase text-slate-400 tracking-[0.2em] mt-1 italic">EduGorilla Gibbon Powered Engine</p>
                            </div>
                        </div>

                        <div className="flex items-center gap-6">
                            <div className="hidden md:flex gap-4 pr-6 border-r border-slate-100">
                                <div className="text-right">
                                    <div className="text-[8px] font-black text-slate-400 uppercase tracking-widest leading-none mb-1">Users Sync</div>
                                    <div className="text-xs font-black text-navy-royal">{stats.users.toLocaleString()}</div>
                                </div>
                                <div className="text-right">
                                    <div className="text-[8px] font-black text-slate-400 uppercase tracking-widest leading-none mb-1">M-Payout</div>
                                    <div className="text-xs font-black text-emerald-600">₹ {(stats.revenue / 1000).toFixed(1)}k</div>
                                </div>
                            </div>
                            <div className="flex items-center gap-3">
                                <button className="p-2 transition-all text-slate-400 hover:text-indigo-600 relative">
                                    <BellIcon className="w-5 h-5" />
                                    <div className="absolute top-1.5 right-1.5 w-2 h-2 bg-rose-500 rounded-full border-2 border-white"></div>
                                </button>
                                <div className="w-10 h-10 rounded-full bg-slate-100 border border-slate-200 flex items-center justify-center font-black text-xs text-navy-royal italic">AD</div>
                            </div>
                        </div>
                    </div>

                    <div className="flex-grow overflow-hidden p-8">
                        <div className="max-w-7xl mx-auto h-full flex flex-col">
                            <AnimatePresence mode="wait">
                                {activeTab === 'lxp' && (
                                    <motion.div 
                                        key="lxp"
                                        initial={{ opacity: 0, x: 20 }}
                                        animate={{ opacity: 1, x: 0 }}
                                        exit={{ opacity: 0, x: -20 }}
                                        className="bg-white rounded-[3rem] p-10 shadow-2xl shadow-slate-200/50 border border-slate-100 h-full flex flex-col overflow-hidden"
                                    >
                                        <div className="flex justify-between items-center mb-8 flex-shrink-0">
                                            <div>
                                                <h3 className="text-3xl font-black text-navy-royal uppercase italic tracking-tight">Student Learning Journey</h3>
                                                <p className="text-[9px] font-black text-slate-400 uppercase tracking-widest italic mt-1">Accessing Gibbon Asset Library Items</p>
                                            </div>
                                            
                                            <div className="flex gap-4">
                                                <div className="flex items-center gap-4 bg-slate-50 px-4 py-2.5 rounded-2xl border border-slate-100 shadow-inner w-72">
                                                    <SearchIcon className="w-4 h-4 text-slate-300" />
                                                    <input 
                                                        placeholder="Search my courses..." 
                                                        value={searchQuery}
                                                        onChange={(e) => setSearchQuery(e.target.value)}
                                                        className="bg-transparent border-none outline-none font-black text-navy-royal flex-grow uppercase text-[10px] placeholder:text-slate-300" 
                                                    />
                                                </div>
                                            </div>
                                        </div>

                                        <div className="flex-grow grid grid-cols-1 lg:grid-cols-4 gap-8 overflow-y-auto pr-2 custom-scrollbar pb-10">
                                            <div className="lg:col-span-3 space-y-8">
                                                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                                                    {[
                                                        { label: 'My Enrolled Tests', value: '42', icon: ShieldIcon, color: 'text-amber-500', card: 'colourful-card-amber' },
                                                        { label: 'Homework Pending', value: '05', icon: BackpackIcon, color: 'text-blue-500', card: 'colourful-card-blue' },
                                                        { label: 'Result Points', value: '2,450', icon: AwardIcon, color: 'text-indigo-500', card: 'colourful-card-indigo' },
                                                    ].map((item, i) => (
                                                        <div key={i} className={`p-6 tile-3d-front flex items-center justify-between group cursor-pointer bg-white ${item.card}`}>
                                                            <div>
                                                                <div className="text-[8px] font-black text-slate-500 uppercase tracking-widest mb-1">{item.label}</div>
                                                                <div className={`text-2xl font-black italic tracking-tighter ${item.color}`}>{item.value}</div>
                                                            </div>
                                                            <div className={`p-3 rounded-xl bg-white border border-white shadow-xl transition-all duration-500 group-hover:rotate-12`}>
                                                                <item.icon className={`w-8 h-8 ${item.color} icon-embossed`} />
                                                            </div>
                                                        </div>
                                                    ))}
                                                </div>

                                                <div className="space-y-6">
                                                    <h4 className="text-[11px] font-black text-navy-royal uppercase italic tracking-tight flex items-center gap-2">
                                                        <ActivityIcon className="w-4 h-4 text-rose-500" />
                                                        Pending Test Series & Homework
                                                    </h4>
                                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                                        {filteredExams.slice(0, 6).map((exam, i) => (
                                                            <div key={i} className="group p-5 bg-white border border-slate-100 rounded-3xl hover:border-amber-500 hover:shadow-xl transition-all flex items-center justify-between cursor-pointer">
                                                                <div className="flex items-center gap-4">
                                                                    <div className={`w-12 h-12 rounded-2xl ${exam.color} flex items-center justify-center text-white shadow-lg`}>
                                                                        {i % 2 === 0 ? <BookOpenIcon className="w-6 h-6" /> : <BackpackIcon className="w-6 h-6" />}
                                                                    </div>
                                                                    <div>
                                                                        <div className="text-[10px] font-black text-navy-royal uppercase tracking-tight italic leading-none">{exam.label}</div>
                                                                        {exam.badge && <span className="text-[7px] font-black uppercase text-amber-600 bg-amber-50 px-2 py-0.5 rounded mt-1 inline-block">{exam.badge}</span>}
                                                                        <div className="text-[8px] font-bold text-slate-400 uppercase tracking-widest mt-1">{(i % 2 === 0 && !exam.badge) ? '45% Progress' : (exam.badge ? 'Enrolling Now' : 'Due tomorrow')}</div>
                                                                    </div>
                                                                </div>
                                                                <button className="p-3 bg-amber-50 text-amber-600 rounded-xl group-hover:bg-amber-500 group-hover:text-white transition-all">
                                                                    <PlayIcon className="w-3 h-3" />
                                                                </button>
                                                            </div>
                                                        ))}
                                                    </div>
                                                </div>

                                                <div className="p-8 bg-slate-900 rounded-[2.5rem] text-white relative overflow-hidden shadow-2xl">
                                                    <div className="absolute top-0 right-0 w-48 h-48 bg-amber-500/20 blur-[60px] rounded-full"></div>
                                                    <div className="relative z-10">
                                                        <div className="flex justify-between items-center mb-8">
                                                            <div>
                                                                <h4 className="text-xl font-black italic uppercase tracking-tight">AI Analysis: UPSC Mains</h4>
                                                                <p className="text-[9px] font-black text-white/40 uppercase tracking-[0.2em] mt-1">Recommended by Gibbon Engine</p>
                                                            </div>
                                                            <button className="px-6 py-3 bg-amber-500 text-white rounded-xl font-black uppercase text-[10px] tracking-widest hover:scale-105 transition-all">Start Revision</button>
                                                        </div>
                                                        <div className="grid grid-cols-3 gap-6">
                                                            {[
                                                                { label: 'Accuracy', val: '84%' },
                                                                { label: 'Speed', val: '42s' },
                                                                { label: 'Strength', val: 'History' },
                                                            ].map((s, i) => (
                                                                <div key={i} className="text-center p-4 bg-white/5 rounded-2xl border border-white/5">
                                                                    <div className="text-lg font-black text-amber-500 italic">{s.val}</div>
                                                                    <div className="text-[7px] font-black uppercase text-white/40 tracking-widest">{s.label}</div>
                                                                </div>
                                                            ))}
                                                        </div>
                                                    </div>
                                                </div>
                                            </div>

                                            <div className="space-y-8">
                                                <div className="bg-slate-50 border border-slate-100 rounded-[2.5rem] p-8">
                                                    <h4 className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-6 italic">Enrolled Sessions</h4>
                                                    <div className="space-y-6">
                                                        {[
                                                            { title: 'Current Affairs', time: 'LIVE', icon: VideoIcon, color: 'bg-rose-500' },
                                                            { title: 'Budget 2024 Prep', time: '18:00 IST', icon: MonitorIcon, color: 'bg-indigo-500' }
                                                        ].map((c, i) => (
                                                            <div key={i} className="relative group cursor-pointer">
                                                                <div className={`w-full h-24 rounded-2xl mb-3 overflow-hidden relative ${c.color} flex items-center justify-center`}>
                                                                    <c.icon className="w-8 h-8 text-white/50" />
                                                                    {c.time === 'LIVE' && <div className="absolute top-2 right-2 px-2 py-0.5 bg-rose-600 text-white text-[7px] font-black uppercase rounded animate-pulse">Live</div>}
                                                                </div>
                                                                <div className="text-[10px] font-black text-navy-royal uppercase leading-none">{c.title}</div>
                                                                <div className="text-[8px] font-bold text-slate-400 uppercase tracking-widest mt-1 italic">{c.time}</div>
                                                            </div>
                                                        ))}
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    </motion.div>
                                )}

                                {activeTab === 'academic' && (
                                    <motion.div 
                                        key="academic"
                                        initial={{ opacity: 0, y: 20 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        exit={{ opacity: 0, y: -20 }}
                                        className="bg-white rounded-[3rem] p-10 shadow-2xl border border-slate-100 h-full flex flex-col"
                                    >
                                        <div className="flex justify-between items-center mb-8">
                                            <div>
                                                <h3 className="text-3xl font-black text-navy-royal uppercase italic tracking-tight">Academic Hub (Faculty)</h3>
                                                <p className="text-[9px] font-black text-slate-400 uppercase tracking-widest italic mt-1">Managing 14 Active Batches Today</p>
                                            </div>
                                            <div className="flex gap-3">
                                                <button className="px-6 py-3 bg-amber-50 text-amber-600 rounded-xl font-black uppercase text-[10px] tracking-widest border border-amber-100">Evaluations</button>
                                                <button className="px-6 py-3 bg-indigo-600 text-white rounded-xl font-black uppercase text-[10px] tracking-widest shadow-xl">Mark Attendance</button>
                                                <button className="px-6 py-3 bg-slate-900 text-white rounded-xl font-black uppercase text-[10px] tracking-widest shadow-xl flex items-center gap-2">
                                                    <PlusIcon className="w-4 h-4" />
                                                    Lesson Plan
                                                </button>
                                            </div>
                                        </div>

                                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                                            {[
                                                { name: 'UPSC Foundation B1', students: 42, progress: 'History Unit 2', status: 'In Progress' },
                                                { name: 'SSC Advance Math', students: 120, progress: 'Algebra MCQ', status: 'Live Class' },
                                                { name: 'IBPS PO Mock Rev', students: 85, progress: 'Quant Analysis', status: 'Scheduled' },
                                            ].map((batch, i) => (
                                                <div key={i} className="p-8 bg-slate-50 border border-slate-100 rounded-[2.5rem] group hover:bg-white hover:shadow-2xl transition-all cursor-pointer">
                                                    <div className="flex justify-between items-start mb-6">
                                                        <div className="w-12 h-12 rounded-2xl bg-indigo-100 flex items-center justify-center text-indigo-600">
                                                            <PresentationIcon className="w-6 h-6" />
                                                        </div>
                                                        <div className={`px-2 py-1 rounded text-[8px] font-black uppercase ${batch.status === 'Live Class' ? 'bg-rose-500 text-white' : 'bg-slate-200 text-slate-500'}`}>
                                                            {batch.status}
                                                        </div>
                                                    </div>
                                                    <h4 className="text-xl font-black text-navy-royal italic uppercase mb-2">{batch.name}</h4>
                                                    <div className="text-[9px] font-black text-slate-400 uppercase tracking-widest mb-4">{batch.students} Registered Students</div>
                                                    <div className="p-4 bg-white rounded-2xl border border-slate-100 flex items-center justify-between">
                                                        <span className="text-[9px] font-bold text-slate-500 uppercase">{batch.progress}</span>
                                                        <ChevronRightIcon className="w-4 h-4 text-slate-300" />
                                                    </div>
                                                </div>
                                            ))}
                                        </div>
                                    </motion.div>
                                )}

                                {activeTab === 'counseling' && (
                                    <motion.div 
                                        key="counseling"
                                        initial={{ opacity: 0, scale: 0.98 }}
                                        animate={{ opacity: 1, scale: 1 }}
                                        exit={{ opacity: 0, scale: 0.98 }}
                                        className="bg-white rounded-[3rem] p-10 shadow-2xl border border-slate-100 h-full flex flex-col"
                                    >
                                        <div className="flex justify-between items-center mb-8">
                                            <div>
                                                <h3 className="text-3xl font-black text-navy-royal uppercase italic tracking-tight">Counselor CRM Suite</h3>
                                                <p className="text-[9px] font-black text-slate-400 uppercase tracking-widest italic mt-1">42 Follow-ups Due for Veda2Win</p>
                                            </div>
                                            <button className="flex items-center gap-3 px-8 py-4 bg-rose-600 text-white rounded-2xl font-black uppercase text-[10px] tracking-widest shadow-xl">
                                                <PlusIcon className="w-5 h-5" />
                                                New CRM Lead
                                            </button>
                                        </div>

                                        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
                                            {[
                                                { label: 'Hot Leads', val: '12', color: 'text-rose-500' },
                                                { label: 'Today Followups', val: '42', color: 'text-amber-500' },
                                                { label: 'Conversions', val: '8', color: 'text-emerald-500' },
                                                { label: 'Admissions', val: '₹1.4L', color: 'text-indigo-500' },
                                            ].map((s, i) => (
                                                <div key={i} className="p-6 bg-slate-50 rounded-3xl border border-slate-100 flex flex-col items-center">
                                                    <div className={`text-2xl font-black italic ${s.color}`}>{s.val}</div>
                                                    <div className="text-[8px] font-black text-slate-400 uppercase tracking-widest mt-1">{s.label}</div>
                                                </div>
                                            ))}
                                        </div>

                                        <div className="flex-grow overflow-x-auto">
                                            <table className="w-full text-left">
                                                <thead>
                                                    <tr className="border-b border-slate-100">
                                                        <th className="py-4 text-[10px] font-black text-slate-400 uppercase">Lead Identity</th>
                                                        <th className="py-4 text-[10px] font-black text-slate-400 uppercase">Query Type</th>
                                                        <th className="py-4 text-[10px] font-black text-slate-400 uppercase">Last Contact</th>
                                                        <th className="py-4 text-[10px] font-black text-slate-400 uppercase">Action</th>
                                                    </tr>
                                                </thead>
                                                <tbody>
                                                    {activeStudents.slice(0, 5).map((s, i) => (
                                                        <tr key={i} className="border-b border-slate-50 group hover:bg-slate-50/50 transition-all">
                                                            <td className="py-5">
                                                                <div className="text-[10px] font-black text-navy-royal uppercase italic">{s.name}</div>
                                                                <div className="text-[8px] font-bold text-slate-400">{s.email}</div>
                                                            </td>
                                                            <td className="py-5 text-[9px] font-bold text-indigo-600 uppercase">{s.course}</td>
                                                            <td className="py-5 text-[9px] font-medium text-slate-500 italic">2 hours ago</td>
                                                            <td className="py-5">
                                                                <button className="p-2 bg-indigo-50 rounded-lg text-indigo-600 hover:bg-indigo-600 hover:text-white transition-all">
                                                                    <PhoneIcon className="w-4 h-4" />
                                                                </button>
                                                            </td>
                                                        </tr>
                                                    ))}
                                                </tbody>
                                            </table>
                                        </div>
                                    </motion.div>
                                )}

                                {activeTab === 'scheduling' && (
                                    <motion.div 
                                        key="scheduling"
                                        initial={{ opacity: 0, x: -20 }}
                                        animate={{ opacity: 1, x: 0 }}
                                        exit={{ opacity: 0, x: 20 }}
                                        className="bg-white rounded-[3rem] p-10 shadow-2xl border border-slate-100 h-full flex flex-col"
                                    >
                                        <div className="flex justify-between items-center mb-8">
                                            <div>
                                                <h3 className="text-3xl font-black text-navy-royal uppercase italic tracking-tight">Operational Scheduler</h3>
                                                <p className="text-[9px] font-black text-slate-400 uppercase tracking-widest italic mt-1">Batch Timetable & Room Sync</p>
                                            </div>
                                            <button className="flex items-center gap-3 px-8 py-4 bg-emerald-600 text-white rounded-2xl font-black uppercase text-[10px] tracking-widest shadow-xl">
                                                <CalendarIcon className="w-5 h-5" />
                                                Auto-Generate Timetable
                                            </button>
                                        </div>

                                        <div className="grid grid-cols-7 gap-4 mb-4">
                                            {['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'].map(day => (
                                                <div key={day} className="text-center text-[9px] font-black text-slate-400 uppercase tracking-widest">{day}</div>
                                            ))}
                                        </div>
                                        <div className="grid grid-cols-7 gap-4 flex-grow">
                                            {Array.from({ length: 35 }).map((_, i) => (
                                                <div key={i} className="aspect-square bg-slate-50 border border-slate-100 rounded-2xl p-2 relative group hover:border-emerald-500 transition-all cursor-pointer">
                                                    <span className="text-[9px] font-black text-slate-300">{(i % 31) + 1}</span>
                                                    {i === 14 && (
                                                        <div className="absolute inset-2 bg-emerald-500 rounded-xl flex items-center justify-center text-white p-1 text-center leading-none">
                                                            <div className="text-[7px] font-black uppercase">Live UPSC</div>
                                                        </div>
                                                    )}
                                                </div>
                                            ))}
                                        </div>
                                    </motion.div>
                                )}

                                {activeTab === 'transport' && (
                                    <motion.div 
                                        key="transport"
                                        initial={{ opacity: 0, x: 20 }}
                                        animate={{ opacity: 1, x: 0 }}
                                        exit={{ opacity: 0, x: -20 }}
                                        className="bg-white rounded-[3rem] p-10 shadow-2xl border border-slate-100 h-full flex flex-col"
                                    >
                                        <div className="flex justify-between items-center mb-8">
                                            <div>
                                                <h3 className="text-3xl font-black text-navy-royal uppercase italic tracking-tight">Transport Management</h3>
                                                <p className="text-[9px] font-black text-slate-400 uppercase tracking-widest italic mt-1">Live Tracking Enabled via Veda2Win Connect</p>
                                            </div>
                                            <div className="px-6 py-3 bg-emerald-50 text-emerald-600 rounded-xl font-black uppercase text-[10px] tracking-widest border border-emerald-100">System Online</div>
                                        </div>

                                        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 flex-grow">
                                            <div className="lg:col-span-2 bg-slate-100 rounded-[2.5rem] relative overflow-hidden border border-slate-200 group">
                                                <div className="absolute inset-0 opacity-40">
                                                    <div className="w-full h-full bg-[radial-gradient(#CBD5E1_1px,transparent_1px)] [background-size:20px_20px]"></div>
                                                </div>
                                                
                                                <div className="absolute inset-0 flex items-center justify-center p-10">
                                                    <div className="relative">
                                                        <motion.div 
                                                            animate={{ x: [0, 100, 0], y: [0, -50, 0] }}
                                                            transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
                                                            className="w-10 h-10 bg-orange-500 rounded-2xl flex items-center justify-center text-white shadow-2xl z-10"
                                                        >
                                                            <BusIcon className="w-6 h-6" />
                                                            <div className="absolute -top-1 -right-1 w-3 h-3 bg-emerald-500 rounded-full border-2 border-white"></div>
                                                        </motion.div>
                                                        <div className="absolute top-12 left-1/2 -translate-x-1/2 bg-white px-3 py-1 rounded-full shadow-lg border border-slate-100 text-[8px] font-black uppercase whitespace-nowrap">Route-42 (On Time)</div>
                                                    </div>
                                                </div>
                                                
                                                <div className="absolute bottom-8 left-8 right-8 p-6 bg-white/90 backdrop-blur-md rounded-3xl border border-white shadow-2xl">
                                                    <div className="flex justify-between items-center">
                                                        <div className="flex items-center gap-4">
                                                            <div className="w-10 h-10 rounded-xl bg-orange-100 flex items-center justify-center text-orange-600">
                                                                <MonitorIcon className="w-5 h-5" />
                                                            </div>
                                                            <div>
                                                                <div className="text-[10px] font-black text-navy-royal uppercase italic">Live Positioning</div>
                                                                <div className="text-[8px] font-bold text-slate-400 uppercase tracking-widest">Speed: 42 km/h • Last Sync: 2s ago</div>
                                                            </div>
                                                        </div>
                                                        <button className="px-6 py-2 bg-slate-900 text-white rounded-xl text-[9px] font-black uppercase tracking-widest">Call Driver</button>
                                                    </div>
                                                </div>
                                            </div>

                                            <div className="space-y-6 overflow-y-auto custom-scrollbar pr-2 pb-10">
                                                <div className="p-6 bg-white shadow-xl rounded-[2rem] border border-slate-50">
                                                    <h4 className="text-[10px] font-black text-navy-royal uppercase italic tracking-tight mb-4">Route Details</h4>
                                                    <div className="space-y-4">
                                                        {[
                                                            { stop: 'Sector 15 Main Gate', time: '07:15', status: 'Reached' },
                                                            { stop: 'Imperial Heights', time: '07:25', status: 'Reached' },
                                                            { stop: 'Veda2Win Campus', time: '08:00', status: 'Upcoming' },
                                                        ].map((s, i) => (
                                                            <div key={i} className="flex items-start gap-3 relative">
                                                                <div className="flex flex-col items-center">
                                                                    <div className={`w-3 h-3 rounded-full border-2 ${s.status === 'Reached' ? 'bg-emerald-500 border-emerald-100' : 'bg-slate-200 border-slate-50'}`} />
                                                                    {i < 2 && <div className="w-[1px] h-10 bg-slate-100" />}
                                                                </div>
                                                                <div>
                                                                    <div className="text-[9px] font-black text-navy-royal uppercase">{s.stop}</div>
                                                                    <div className="text-[8px] font-bold text-slate-400">{s.time} • {s.status}</div>
                                                                </div>
                                                            </div>
                                                        ))}
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    </motion.div>
                                )}

                                {activeTab === 'library' && (
                                    <motion.div 
                                        key="library"
                                        initial={{ opacity: 0, scale: 1.05 }}
                                        animate={{ opacity: 1, scale: 1 }}
                                        exit={{ opacity: 0, scale: 1.05 }}
                                        className="bg-white rounded-[3rem] p-10 shadow-2xl border border-slate-100 h-full flex flex-col"
                                    >
                                        <div className="flex justify-between items-center mb-8">
                                            <div>
                                                <h3 className="text-3xl font-black text-navy-royal uppercase italic tracking-tight">Digital Library</h3>
                                                <p className="text-[9px] font-black text-slate-400 uppercase tracking-widest italic mt-1">Accessing 120,480 Virtual Books & Journals</p>
                                            </div>
                                            <div className="flex items-center gap-4 bg-slate-50 px-6 py-3 rounded-2xl border border-slate-100 shadow-inner w-72">
                                                <SearchIcon className="w-4 h-4 text-slate-300" />
                                                <input placeholder="Search library..." className="bg-transparent border-none outline-none font-black text-navy-royal flex-grow uppercase text-[10px] placeholder:text-slate-300" />
                                            </div>
                                        </div>

                                        <div className="flex-grow grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-6 overflow-y-auto custom-scrollbar pb-10">
                                            {[
                                                { title: 'Indian Constitution', author: 'P.M. Bakshi', color: 'bg-indigo-600' },
                                                { title: 'Brief History of Time', author: 'Stephen Hawking', color: 'bg-slate-900' },
                                                { title: 'Manorama Yearbook', author: 'Editorial Board', color: 'bg-rose-600' },
                                                { title: 'Art of War', author: 'Sun Tzu', color: 'bg-amber-600' },
                                                { title: 'Economic Survey', author: 'Govt. of India', color: 'bg-emerald-600' },
                                                { title: 'NCERT Geography', author: 'CBSE', color: 'bg-blue-600' },
                                            ].map((book, i) => (
                                                <div key={i} className="group cursor-pointer">
                                                    <div className={`w-full aspect-[2/3] rounded-2xl ${book.color} shadow-lg mb-3 flex flex-col justify-end p-4 group-hover:-translate-y-2 transition-all relative overflow-hidden`}>
                                                        <div className="text-[10px] font-black text-white leading-tight mb-1">{book.title}</div>
                                                        <div className="text-[7px] font-black text-white/60 uppercase tracking-widest">{book.author}</div>
                                                    </div>
                                                </div>
                                            ))}
                                        </div>
                                    </motion.div>
                                )}

                                {activeTab === 'admin' && (
                                    <motion.div 
                                        key="admin"
                                        initial={{ opacity: 0, y: 20 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        exit={{ opacity: 0, y: -20 }}
                                        className="bg-white rounded-[3rem] p-10 shadow-2xl border border-slate-100 h-full flex flex-col"
                                    >
                                        <div className="flex justify-between items-center mb-8">
                                            <div>
                                                <h3 className="text-3xl font-black text-navy-royal uppercase italic tracking-tight">University Admin Control</h3>
                                                <p className="text-[9px] font-black text-slate-400 uppercase tracking-widest italic mt-1">Configuring Veda2Win Ecosystem v2.4</p>
                                            </div>
                                            <div className="flex gap-4">
                                                <button 
                                                    disabled={deploying}
                                                    onClick={handleDeploy}
                                                    className={`px-8 py-4 rounded-2xl font-black uppercase text-[10px] tracking-widest shadow-xl transition-all ${deploying ? 'bg-slate-100 text-slate-400' : 'bg-amber-500 text-white hover:scale-105'}`}
                                                >
                                                    {deploying ? 'Engine Syncing...' : 'Push Final Build'}
                                                </button>
                                            </div>
                                        </div>

                                        <div className="flex-grow grid grid-cols-1 lg:grid-cols-2 gap-10 overflow-y-auto pr-2 custom-scrollbar">
                                            {/* Fee Collection Module */}
                                            <div className="bg-slate-50 rounded-[3rem] p-10 border border-slate-100 shadow-xl flex flex-col">
                                                <div className="flex items-center justify-between mb-8">
                                                    <h4 className="text-xl font-black text-navy-royal uppercase italic tracking-tight flex items-center gap-3">
                                                        <WalletIcon className="w-6 h-6 text-indigo-600" />
                                                        Fee Collection
                                                    </h4>
                                                    <span className="text-[9px] font-black uppercase text-indigo-600 bg-indigo-50 px-3 py-1 rounded-full">Automated</span>
                                                </div>
                                                <div className="grid grid-cols-2 gap-6 mb-8">
                                                    <div className="bg-white p-6 rounded-3xl border border-slate-100">
                                                        <div className="text-[8px] font-black text-slate-400 uppercase tracking-widest mb-1">Received (June)</div>
                                                        <div className="text-2xl font-black text-emerald-600 italic">₹ 4.8L</div>
                                                    </div>
                                                    <div className="bg-white p-6 rounded-3xl border border-slate-100">
                                                        <div className="text-[8px] font-black text-slate-400 uppercase tracking-widest mb-1">Outstanding</div>
                                                        <div className="text-2xl font-black text-rose-500 italic">₹ 1.2L</div>
                                                    </div>
                                                </div>
                                                <div className="space-y-4">
                                                    <div className="flex justify-between text-[10px] font-black uppercase">
                                                        <span className="text-slate-500">Collection Progress</span>
                                                        <span className="text-navy-royal">80%</span>
                                                    </div>
                                                    <div className="h-2 w-full bg-slate-200 rounded-full overflow-hidden">
                                                        <div className="h-full bg-emerald-500 w-[80%] rounded-full"></div>
                                                    </div>
                                                </div>
                                                <button className="mt-8 w-full py-4 bg-indigo-600 text-white rounded-2xl font-black uppercase text-[10px] tracking-widest shadow-xl">Generate Reminders</button>
                                            </div>

                                            {/* Notice Board / Communication Hub */}
                                            <div className="bg-white rounded-[3rem] p-10 border border-slate-100 shadow-xl flex flex-col">
                                                <div className="flex items-center justify-between mb-8">
                                                    <h4 className="text-xl font-black text-navy-royal uppercase italic tracking-tight flex items-center gap-3">
                                                        <BellIcon className="w-6 h-6 text-amber-500" />
                                                        Communication Hub
                                                     </h4>
                                                     <button className="w-8 h-8 rounded-full bg-slate-900 text-white flex items-center justify-center">
                                                         <PlusIcon className="w-4 h-4" />
                                                     </button>
                                                 </div>
                                                 <div className="space-y-4 flex-grow overflow-y-auto">
                                                     {[
                                                         { title: 'Summer Vacations Start', audience: 'All Students', date: 'Tomorrow' },
                                                         { title: 'UPSC Mock Test Schedule', audience: 'Batch A1', date: 'June 12' },
                                                         { title: 'Staff Meeting @ 4 PM', audience: 'All Teachers', date: 'Today' },
                                                     ].map((notice, i) => (
                                                         <div key={i} className="p-5 bg-slate-50 rounded-2xl border border-transparent hover:border-slate-200 transition-all flex items-center justify-between group">
                                                             <div>
                                                                 <div className="text-[11px] font-black text-navy-royal uppercase">{notice.title}</div>
                                                                 <div className="text-[8px] font-bold text-slate-400 uppercase tracking-widest mt-1 italic">{notice.audience}</div>
                                                             </div>
                                                             <span className="text-[8px] font-black text-amber-600 bg-amber-50 px-2 py-1 rounded uppercase tracking-widest">{notice.date}</span>
                                                         </div>
                                                     ))}
                                                 </div>
                                                 <div className="mt-8 p-4 bg-amber-50 rounded-2xl border border-amber-100 flex items-center gap-4">
                                                     <div className="w-3 h-3 bg-amber-500 rounded-full animate-pulse flex-shrink-0"></div>
                                                     <p className="text-[9px] font-black text-amber-800 uppercase tracking-tight">WhatsApp / SMS Automation is active.</p>
                                                 </div>
                                             </div>

                                             {/* Deploy Logs */}
                                             <div className="lg:col-span-2 bg-slate-900 rounded-[3rem] p-10 text-white shadow-2xl relative overflow-hidden">
                                                 <div className="absolute top-0 right-0 w-64 h-64 bg-amber-500/10 blur-[80px] rounded-full"></div>
                                                 <div className="flex items-center justify-between mb-8">
                                                     <h4 className="text-sm font-black uppercase tracking-widest text-amber-500 flex items-center gap-3">
                                                         <TerminalIcon className="w-5 h-5" />
                                                         Deployment Registry
                                                     </h4>
                                                     <div className="flex items-center gap-2">
                                                         <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></div>
                                                         <span className="text-[8px] font-black uppercase tracking-widest text-emerald-500">Live: App v2.4.2</span>
                                                     </div>
                                                 </div>
                                                 <div className="font-mono text-[9px] space-y-2 opacity-60 overflow-y-auto custom-scrollbar">
                                                     {notifications.map((n, i) => (
                                                         <div key={i} className="flex gap-4">
                                                             <span className="text-amber-500/50">[{new Date().toLocaleTimeString()}]</span>
                                                             <span className="text-emerald-400">&gt;</span>
                                                             <span>{n}</span>
                                                         </div>
                                                     ))}
                                                 </div>
                                             </div>
                                         </div>
                                     </motion.div>
                                 )}

                                {activeTab === 'hostel' && (
                                    <motion.div 
                                        key="hostel"
                                        initial={{ opacity: 0, y: 20 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        exit={{ opacity: 0, y: -20 }}
                                        className="bg-white rounded-[3rem] p-10 shadow-2xl border border-slate-100 h-full flex flex-col"
                                    >
                                        <div className="flex justify-between items-center mb-8">
                                            <div>
                                                <h3 className="text-3xl font-black text-navy-royal uppercase italic tracking-tight">Hostel & Mess Management</h3>
                                                <p className="text-[9px] font-black text-slate-400 uppercase tracking-widest italic mt-1">Room Allotment & Dining Services</p>
                                            </div>
                                            <div className="px-6 py-3 bg-pink-50 text-pink-600 rounded-xl font-black uppercase text-[10px] tracking-widest border border-pink-100">92% Occupied</div>
                                        </div>

                                        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                                            {[
                                                { block: 'Block A (Boys)', rooms: '42/45', mess: 'Standard North', icon: UsersIcon, color: 'text-blue-500' },
                                                { block: 'Block B (Girls)', rooms: '38/40', mess: 'Standard South', icon: UsersIcon, color: 'text-pink-500' },
                                                { block: 'Faculty Guesthouse', rooms: '08/12', mess: 'Premium', icon: ShieldIcon, color: 'text-emerald-500' },
                                            ].map((b, i) => (
                                                <div key={i} className="p-8 bg-slate-50 border border-slate-100 rounded-[2.5rem] group hover:bg-white hover:shadow-2xl transition-all cursor-pointer">
                                                    <div className="flex justify-between items-start mb-6">
                                                        <div className={`w-12 h-12 rounded-2xl ${b.color} bg-opacity-10 flex items-center justify-center ${b.color}`}>
                                                            <b.icon className="w-6 h-6" />
                                                        </div>
                                                        <div className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Active</div>
                                                    </div>
                                                    <h4 className="text-xl font-black text-navy-royal italic uppercase mb-2">{b.block}</h4>
                                                    <div className="space-y-2">
                                                        <div className="flex justify-between text-[9px] font-black uppercase text-slate-500">
                                                            <span>Occupancy</span>
                                                            <span>{b.rooms}</span>
                                                        </div>
                                                        <div className="h-1.5 w-full bg-slate-200 rounded-full overflow-hidden">
                                                            <div className="h-full bg-indigo-500 w-[90%]"></div>
                                                        </div>
                                                        <div className="text-[9px] font-bold text-slate-400 mt-2">Mess: {b.mess}</div>
                                                    </div>
                                                </div>
                                            ))}
                                        </div>
                                    </motion.div>
                                )}

                                {activeTab === 'inventory' && (
                                    <motion.div 
                                        key="inventory"
                                        initial={{ opacity: 0, scale: 0.95 }}
                                        animate={{ opacity: 1, scale: 1 }}
                                        exit={{ opacity: 0, scale: 0.95 }}
                                        className="bg-white rounded-[3rem] p-10 shadow-2xl border border-slate-100 h-full flex flex-col"
                                    >
                                        <div className="flex justify-between items-center mb-8">
                                            <div>
                                                <h3 className="text-3xl font-black text-navy-royal uppercase italic tracking-tight">Inventory & Asset Tracking</h3>
                                                <p className="text-[9px] font-black text-slate-400 uppercase tracking-widest italic mt-1">Smart Stock Management System</p>
                                            </div>
                                            <button className="flex items-center gap-3 px-6 py-3 bg-slate-900 text-white rounded-xl font-black uppercase text-[10px] tracking-widest shadow-xl">
                                                <PlusIcon className="w-4 h-4" />
                                                New Purchase Order
                                            </button>
                                        </div>

                                        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                                            <div className="space-y-6">
                                                <h4 className="text-[11px] font-black text-navy-royal uppercase italic tracking-tight">Stock Alerts</h4>
                                                <div className="space-y-4">
                                                    {[
                                                        { item: 'A4 Printing Paper', stock: '12 Bundles', status: 'Low', color: 'text-amber-600', bg: 'bg-amber-50' },
                                                        { item: 'UPSC Foundation Module 4', stock: '05 Copies', status: 'Critical', color: 'text-rose-600', bg: 'bg-rose-50' },
                                                        { item: 'Fiber-Optic Cables', stock: '200m', status: 'Good', color: 'text-emerald-600', bg: 'bg-emerald-50' },
                                                    ].map((item, i) => (
                                                        <div key={i} className={`p-6 rounded-3xl ${item.bg} border border-white flex justify-between items-center`}>
                                                            <div>
                                                                <div className="text-[10px] font-black text-navy-royal uppercase">{item.item}</div>
                                                                <div className="text-[8px] font-bold text-slate-400 uppercase mt-1">Remaining: {item.stock}</div>
                                                            </div>
                                                            <div className={`text-[8px] font-black uppercase tracking-widest px-3 py-1 rounded-full bg-white/50 ${item.color}`}>{item.status}</div>
                                                        </div>
                                                    ))}
                                                </div>
                                            </div>
                                            
                                            <div className="p-8 bg-slate-50 rounded-[2.5rem] border border-slate-100">
                                                <h4 className="text-[11px] font-black text-navy-royal uppercase italic tracking-tight mb-6">Asset Distribution</h4>
                                                <div className="space-y-6">
                                                    {[
                                                        { category: 'IT Infrastructure', val: '₹4.2L', count: '142 units' },
                                                        { category: 'Furniture & Fixtures', val: '₹12.8L', count: '840 units' },
                                                        { category: 'Lab Equipment', val: '₹2.4L', count: '12 units' },
                                                    ].map((a, i) => (
                                                        <div key={i} className="flex justify-between items-center p-4 bg-white rounded-2xl shadow-sm">
                                                            <div>
                                                                <div className="text-[10px] font-black text-navy-royal uppercase">{a.category}</div>
                                                                <div className="text-[8px] font-bold text-slate-400 uppercase mt-1">{a.count}</div>
                                                            </div>
                                                            <div className="text-sm font-black text-slate-900">{a.val}</div>
                                                        </div>
                                                    ))}
                                                </div>
                                            </div>
                                        </div>
                                    </motion.div>
                                )}

                                {activeTab === 'alumni' && (
                                    <motion.div 
                                        key="alumni"
                                        initial={{ opacity: 0, x: -20 }}
                                        animate={{ opacity: 1, x: 0 }}
                                        exit={{ opacity: 0, x: 20 }}
                                        className="bg-white rounded-[3rem] p-10 shadow-2xl border border-slate-100 h-full flex flex-col"
                                    >
                                        <div className="flex justify-between items-center mb-8">
                                            <div>
                                                <h3 className="text-3xl font-black text-navy-royal uppercase italic tracking-tight">Alumni Network</h3>
                                                <p className="text-[9px] font-black text-slate-400 uppercase tracking-widest italic mt-1">Success Stories & Career Connect</p>
                                            </div>
                                            <div className="flex gap-4">
                                                <button className="px-6 py-3 bg-cyan-600 text-white rounded-xl font-black uppercase text-[10px] tracking-widest shadow-xl">Post Opportunity</button>
                                            </div>
                                        </div>

                                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                                            {[
                                                { name: 'Dr. Manish K.', batch: '2018-19', status: 'IAS Officer', quote: 'The roadmap provided here was the key.' },
                                                { name: 'Sameer Gupta', batch: '2020-22', status: 'Soft. Engineer', quote: 'Great mentorship and peer group.' },
                                                { name: 'Ritu Singh', batch: '2019-21', status: 'Bank Manager', quote: 'The real-time test series was exactly like the exam.' },
                                            ].map((a, i) => (
                                                <div key={i} className="p-8 bg-slate-50 border border-slate-100 rounded-[2.5rem] relative group hover:bg-white hover:shadow-2xl transition-all">
                                                    <div className="w-14 h-14 rounded-full bg-cyan-100 flex items-center justify-center text-cyan-600 mb-6 font-black text-xl italic uppercase shadow-inner">
                                                        {a.name[0]}
                                                    </div>
                                                    <h4 className="text-lg font-black text-navy-royal italic uppercase leading-none">{a.name}</h4>
                                                    <div className="text-[9px] font-bold text-cyan-600 uppercase tracking-widest mt-2">{a.status}</div>
                                                    <div className="text-[8px] font-bold text-slate-400 uppercase tracking-widest mt-1">Batch: {a.batch}</div>
                                                    <p className="text-[10px] font-medium text-slate-500 italic mt-4 leading-relaxed">"{a.quote}"</p>
                                                </div>
                                            ))}
                                        </div>
                                    </motion.div>
                                )}

                                {activeTab === 'marketing' && (
                                    <motion.div 
                                        key="marketing"
                                        initial={{ opacity: 0, y: 20 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        exit={{ opacity: 0, y: -20 }}
                                        className="bg-white rounded-[3.5rem] p-10 embossed-heavy border border-white/50 h-full flex flex-col"
                                    >
                                        <div className="flex justify-between items-center mb-10">
                                            <div>
                                                <h3 className="text-3xl font-black text-navy-royal uppercase italic tracking-tight">Marketing Growth Hub</h3>
                                                <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mt-1">WhatsApp | Email | SMS Campaigns</p>
                                            </div>
                                            <button className="flex items-center gap-3 px-8 py-4 bg-rose-600 text-white rounded-2xl font-black uppercase text-[10px] tracking-widest shadow-xl hover:scale-105 transition-all">
                                                <PlusIcon className="w-5 h-5" />
                                                New Campaign
                                            </button>
                                        </div>

                                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-10">
                                            <div className="p-8 bg-emerald-600 rounded-[2.5rem] text-white shadow-2xl relative overflow-hidden group">
                                                <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 blur-[40px] rounded-full translate-x-10 -translate-y-10 group-hover:scale-150 transition-transform"></div>
                                                <MessageSquareIcon className="w-8 h-8 mb-6" />
                                                <h4 className="text-xl font-black italic mb-1 uppercase tracking-tight">WhatsApp Bot</h4>
                                                <div className="text-[10px] font-black uppercase tracking-widest opacity-60 mb-8">AI-Powered Conversational CRM</div>
                                                <div className="flex items-center justify-between">
                                                    <span className="text-[9px] font-black uppercase tracking-widest bg-white/20 px-3 py-1 rounded-full">Operational</span>
                                                    <div className="flex items-center gap-2">
                                                        <div className="w-2 h-2 bg-white rounded-full animate-pulse"></div>
                                                        <span className="text-[9px] font-bold uppercase italic">Sync Live</span>
                                                    </div>
                                                </div>
                                            </div>
                                            <div className="p-8 bg-slate-900 rounded-[2.5rem] text-white embossed-3d border border-white/5">
                                                <ZapIcon className="w-8 h-8 text-amber-500 mb-6" />
                                                <h4 className="text-xl font-black italic mb-1 uppercase tracking-tight">Lead Magnet</h4>
                                                <div className="text-[10px] font-black uppercase tracking-widest opacity-60 mb-8">Click 2 WhatsApp T&C Active</div>
                                                <div className="flex items-center justify-between">
                                                    <span className="text-[9px] font-black uppercase tracking-widest text-slate-400">Conversion Boost</span>
                                                    <div className="text-xl font-black text-amber-500 italic">+32%</div>
                                                </div>
                                            </div>
                                            <div className="p-8 bg-white border border-slate-100 rounded-[2.5rem] shadow-xl embossed-heavy group hover:bg-indigo-600 hover:text-white transition-all">
                                                <CloudIcon className="w-8 h-8 text-indigo-500 group-hover:text-white mb-6" />
                                                <h4 className="text-xl font-black italic mb-1 uppercase tracking-tight group-hover:text-white">Email Engine</h4>
                                                <div className="text-[10px] font-black uppercase tracking-widest text-slate-400 group-hover:text-white/60 mb-8">Bulk Transactional SMTP</div>
                                                <div className="flex justify-between items-center">
                                                    <span className="text-[9px] font-black uppercase tracking-widest opacity-60">Status</span>
                                                    <span className="text-[9px] font-black uppercase tracking-widest group-hover:text-emerald-400">Connected</span>
                                                </div>
                                            </div>
                                        </div>

                                        <div className="bg-slate-50 rounded-[3rem] p-10 border border-slate-100 flex-grow">
                                            <h4 className="text-sm font-black text-navy-royal uppercase italic tracking-tight mb-8">Recent Campaign Performance</h4>
                                            <div className="space-y-4">
                                                {MOCK_CAMPAIGNS.map((camp) => (
                                                    <div key={camp.id} className="flex items-center justify-between p-6 bg-white rounded-3xl border border-slate-100 shadow-sm">
                                                        <div className="flex items-center gap-6">
                                                            <div className="p-4 bg-slate-50 rounded-2xl">
                                                                {camp.type === 'WhatsApp' ? <MessageSquareIcon className="w-5 h-5 text-emerald-500" /> : 
                                                                 camp.type === 'Email' ? <MailIcon className="w-5 h-5 text-indigo-500" /> : 
                                                                 <PhoneIcon className="w-5 h-5 text-rose-500" />}
                                                            </div>
                                                            <div>
                                                                <div className="text-sm font-black text-navy-royal tracking-tight uppercase italic">{camp.name}</div>
                                                                <div className="text-[9px] font-bold text-slate-400 uppercase tracking-widest">{camp.type} • {camp.sent.toLocaleString()} Units</div>
                                                            </div>
                                                        </div>
                                                        <div className="flex items-center gap-10">
                                                            <div className="text-right">
                                                                <div className="text-lg font-black text-navy-royal">{camp.openRate}</div>
                                                                <div className="text-[8px] font-bold text-slate-400 uppercase">Interaction</div>
                                                            </div>
                                                            <span className={`px-4 py-1.5 rounded-full text-[8px] font-black uppercase tracking-widest ${
                                                                camp.status === 'Completed' ? 'bg-emerald-100 text-emerald-600' :
                                                                camp.status === 'Running' ? 'bg-indigo-100 text-indigo-600' : 'bg-slate-100 text-slate-400'
                                                            }`}>
                                                                {camp.status}
                                                            </span>
                                                        </div>
                                                    </div>
                                                ))}
                                            </div>
                                        </div>
                                    </motion.div>
                                )}

                                {activeTab === 'analytics' && (
                                    <motion.div 
                                        key="analytics"
                                        initial={{ opacity: 0, scale: 0.98 }}
                                        animate={{ opacity: 1, scale: 1 }}
                                        exit={{ opacity: 0, scale: 0.98 }}
                                        className="bg-white rounded-[3.5rem] p-10 embossed-heavy border border-white/50 h-full flex flex-col"
                                    >
                                        <div className="flex justify-between items-center mb-10">
                                            <div>
                                                <h3 className="text-3xl font-black text-navy-royal uppercase italic tracking-tight">Competitor Benchmarking</h3>
                                                <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mt-1">Growth & Ops Insights vs Top EdTechs</p>
                                            </div>
                                            <button className="flex items-center gap-3 px-8 py-4 bg-slate-900 text-white rounded-2xl font-black uppercase text-[10px] tracking-widest shadow-xl">
                                                <DownloadIcon className="w-5 h-5" />
                                                Full Report
                                            </button>
                                        </div>

                                        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 mb-10">
                                            <div className="space-y-6">
                                                <h4 className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Market Comparison (India)</h4>
                                                <div className="space-y-4">
                                                    {[
                                                        { competitor: 'Classplus', feature: 'Marketing Ops', v2w: 95, comp: 88 },
                                                        { competitor: 'Graphy', feature: 'Video Privacy', v2w: 98, comp: 92 },
                                                        { competitor: 'Proctur', feature: 'Lead Sync', v2w: 99, comp: 75 },
                                                    ].map((item, i) => (
                                                        <div key={i} className="bg-slate-50 p-5 rounded-3xl border border-slate-100 flex flex-col gap-3">
                                                            <div className="flex justify-between items-center text-[10px] font-black uppercase italic">
                                                                <span className="text-navy-royal">{item.feature}</span>
                                                                <span className="text-slate-400">vs {item.competitor}</span>
                                                            </div>
                                                            <div className="flex items-center gap-4">
                                                                <div className="flex-grow h-2 bg-slate-200 rounded-full overflow-hidden relative">
                                                                    <div className="absolute left-0 top-0 h-full bg-amber-500 z-10" style={{ width: `${item.v2w}%` }}></div>
                                                                    <div className="absolute left-0 top-0 h-full bg-slate-300" style={{ width: `${item.comp}%` }}></div>
                                                                </div>
                                                                <div className="text-[9px] font-black text-amber-500">+{item.v2w - item.comp}%</div>
                                                            </div>
                                                        </div>
                                                    ))}
                                                </div>
                                            </div>

                                            <div className="bg-indigo-950 rounded-[3rem] p-10 text-white relative overflow-hidden shadow-2xl">
                                                <div className="absolute top-0 right-0 w-48 h-48 bg-indigo-500/20 blur-[60px] rounded-full"></div>
                                                <h4 className="text-[10px] font-black text-indigo-300 uppercase tracking-widest mb-8">AI CRM Forecast</h4>
                                                <div className="space-y-8">
                                                    <div>
                                                        <div className="text-5xl font-black italic tracking-tighter mb-2">₹1.2M</div>
                                                        <div className="text-[9px] font-black uppercase text-indigo-300/60 tracking-widest leading-none">Projected Monthly Payout</div>
                                                    </div>
                                                    <div className="flex items-center gap-6">
                                                        <div className="flex-grow">
                                                            <div className="flex justify-between text-[8px] font-black uppercase mb-2">
                                                                <span>Lead Conversion Confidence</span>
                                                                <span className="text-emerald-400">High (84%)</span>
                                                            </div>
                                                            <div className="h-1.5 w-full bg-white/10 rounded-full overflow-hidden">
                                                                <motion.div initial={{ width: 0 }} animate={{ width: '84%' }} className="h-full bg-emerald-500 animate-pulse"></motion.div>
                                                            </div>
                                                        </div>
                                                        <div className="w-12 h-12 rounded-full border-2 border-indigo-400/30 flex items-center justify-center text-[10px] font-black">
                                                            +12%
                                                        </div>
                                                    </div>
                                                </div>
                                                <div className="mt-12 p-5 bg-white/5 rounded-2xl border border-white/10 flex items-center gap-4">
                                                    <SparklesIcon className="w-5 h-5 text-amber-400" />
                                                    <p className="text-[9px] font-bold text-indigo-100 italic leading-snug">Veda2Win Lead Sync is 4.2x faster than Proctur ERP integration for your current traffic.</p>
                                                </div>
                                            </div>
                                        </div>

                                        <div className="mt-auto grid grid-cols-1 md:grid-cols-4 gap-6">
                                            {[
                                                { label: 'Market Visibility', value: 'High', icon: GlobeIcon, color: 'text-blue-500' },
                                                { label: 'Churn Risk', value: '2.4%', icon: ActivityIcon, color: 'text-amber-500' },
                                                { label: 'Lead Velocity', value: '↑ 14/hr', icon: TrendingUpIcon, color: 'text-emerald-500' },
                                                { label: 'Brand Equity', value: 'Tier 1', icon: StarIcon, color: 'text-rose-500' },
                                            ].map((stat, i) => (
                                                <div key={stat.label} className="p-6 bg-slate-50 border border-slate-100 rounded-[2rem] flex flex-col items-center">
                                                    <stat.icon className={`w-5 h-5 ${stat.color} mb-3`} />
                                                    <div className="text-[9px] font-black uppercase text-slate-400 tracking-widest mb-1">{stat.label}</div>
                                                    <div className="text-lg font-black text-navy-royal uppercase italic leading-none">{stat.value}</div>
                                                </div>
                                            ))}
                                        </div>
                                    </motion.div>
                                )}

                                 {activeTab === 'placement' && (
                                    <motion.div 
                                        key="placement"
                                        initial={{ opacity: 0, scale: 0.95 }}
                                        animate={{ opacity: 1, scale: 1 }}
                                        className="bg-white rounded-[3.5rem] p-10 border border-slate-100 shadow-2xl h-full flex flex-col overflow-hidden"
                                    >
                                        <div className="flex justify-between items-center mb-10">
                                            <div>
                                                <h3 className="text-3xl font-black text-navy-royal uppercase italic tracking-tight">Placement & Career Hub</h3>
                                                <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mt-1">Job-Guaranteed Programs & Hiring Network</p>
                                            </div>
                                            <div className="flex items-center gap-4">
                                                <div className="px-4 py-2 bg-indigo-50 border border-indigo-100 rounded-xl text-[9px] font-black uppercase text-indigo-600">100% Support Active</div>
                                                <button className="px-6 py-3 bg-indigo-600 text-white rounded-xl font-black uppercase text-[10px] tracking-widest shadow-xl">Apply for Internship</button>
                                            </div>
                                        </div>

                                        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-10">
                                            {[
                                                { label: 'Hiring Partners', val: '450+', icon: UsersIcon, color: 'text-blue-500' },
                                                { label: 'Highest Package', val: '₹ 28 LPA', icon: StarIcon, color: 'text-amber-500' },
                                                { label: 'Internships', val: '120+', icon: BriefcaseIcon, color: 'text-emerald-500' },
                                                { label: 'Interviews Prep', val: '42 Slots', icon: HeadsetIcon, color: 'text-rose-500' },
                                            ].map((s, i) => (
                                                <div key={i} className="p-8 bg-slate-50 border border-slate-100 rounded-[2.5rem] flex flex-col items-center group hover:bg-white hover:shadow-xl transition-all">
                                                    <div className={`p-4 rounded-2xl bg-white shadow-inner mb-4 transition-transform group-hover:rotate-12`}>
                                                        <s.icon className={`w-6 h-6 ${s.color}`} />
                                                    </div>
                                                    <div className="text-2xl font-black italic tracking-tighter text-navy-royal">{s.val}</div>
                                                    <div className="text-[8px] font-black text-slate-400 uppercase tracking-widest mt-1">{s.label}</div>
                                                </div>
                                            ))}
                                        </div>

                                        <div className="flex-grow grid grid-cols-1 lg:grid-cols-2 gap-10 overflow-y-auto pr-2 custom-scrollbar pb-10">
                                            <div className="space-y-6">
                                                <h4 className="text-[11px] font-black text-navy-royal uppercase italic tracking-tight flex items-center gap-2">
                                                    <LayersIcon className="w-4 h-4 text-indigo-500" />
                                                    Top Hiring Companies
                                                </h4>
                                                <div className="grid grid-cols-2 gap-4">
                                                    {['Google India', 'Amazon AWS', 'Microsoft RCE', 'TCS Prime', 'Wipro Next', 'Infosys Plus', 'Salesforce Hub', 'Cognizant Pro'].map((company, i) => (
                                                        <div key={i} className="p-6 bg-white border border-slate-100 rounded-3xl flex flex-col items-center justify-center text-center group hover:border-indigo-500 transition-all">
                                                            <div className="w-10 h-10 rounded-full bg-slate-50 flex items-center justify-center mb-3 grayscale group-hover:grayscale-0 transition-all">
                                                                <GlobeIcon className="w-5 h-5 text-indigo-600" />
                                                            </div>
                                                            <div className="text-[10px] font-black text-navy-royal uppercase tracking-tight italic">{company}</div>
                                                        </div>
                                                    ))}
                                                </div>
                                            </div>

                                            <div className="space-y-6">
                                                <h4 className="text-[11px] font-black text-navy-royal uppercase italic tracking-tight flex items-center gap-2">
                                                    <ZapIcon className="w-4 h-4 text-amber-500" />
                                                    Career Prep Tracks
                                                </h4>
                                                <div className="space-y-4">
                                                    {[
                                                        { role: 'Full Stack Pro', status: 'Ready to Apply', color: 'bg-blue-500' },
                                                        { role: 'Data Scientist', status: '65% Progress', color: 'bg-emerald-500' },
                                                        { role: 'DevOps & AWS', status: 'Upcoming Prep', color: 'bg-rose-500' },
                                                        { role: 'Power BI Analyst', status: 'Awaiting Demo', color: 'bg-amber-600' },
                                                        { role: 'UI/UX React', status: 'Design Lab', color: 'bg-indigo-600' },
                                                    ].map((track, i) => (
                                                        <div key={i} className="p-6 bg-slate-50 border border-slate-100 rounded-3xl flex items-center justify-between group hover:bg-white hover:shadow-lg transition-all">
                                                            <div className="flex items-center gap-4">
                                                                <div className={`w-12 h-12 rounded-2xl ${track.color} flex items-center justify-center text-white shadow-lg`}>
                                                                    <BookOpenIcon className="w-6 h-6" />
                                                                </div>
                                                                <div>
                                                                    <div className="text-[10px] font-black text-navy-royal uppercase tracking-tight italic">{track.role}</div>
                                                                    <div className="text-[8px] font-bold text-slate-400 uppercase tracking-widest mt-1">{track.status}</div>
                                                                </div>
                                                            </div>
                                                            <button className="px-4 py-2 bg-white rounded-xl text-[8px] font-black uppercase text-indigo-600 shadow-sm transition-all group-hover:bg-indigo-600 group-hover:text-white">Start Prep</button>
                                                        </div>
                                                    ))}
                                                </div>
                                            </div>
                                        </div>
                                    </motion.div>
                                )}

                                {activeTab === 'financials' && (
                                    <motion.div 
                                        key="financials"
                                        initial={{ opacity: 0, scale: 1.1 }}
                                        animate={{ opacity: 1, scale: 1 }}
                                        className="bg-white rounded-[3.5rem] p-10 embossed-heavy border border-white/50 h-full flex flex-col"
                                    >
                                        <div className="flex justify-between items-center mb-10">
                                            <div>
                                                <h3 className="text-3xl font-black text-navy-royal uppercase italic tracking-tight">Economic Terminal</h3>
                                                <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mt-1">Earnings, Settlement & Gateway</p>
                                            </div>
                                            <div className="flex items-center gap-4 px-6 py-3 bg-emerald-50 rounded-2xl border border-emerald-100">
                                               <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></div>
                                               <span className="text-[10px] font-black text-emerald-600 uppercase tracking-widest italic">Payouts: Daily Sync On</span>
                                            </div>
                                        </div>

                                        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 mb-10">
                                            <div className="bg-gradient-to-br from-indigo-700 via-indigo-800 to-navy-royal rounded-[3rem] p-12 text-white shadow-2xl embossed-3d relative overflow-hidden">
                                                <div className="absolute -top-10 -right-10 w-40 h-40 bg-white/10 blur-[60px] rounded-full"></div>
                                                <CreditCardIcon className="w-10 h-10 text-white/40 mb-8" />
                                                <div className="text-[11px] font-black uppercase tracking-[0.3em] text-white/50 mb-3">Available Balance</div>
                                                <div className="text-6xl font-black tracking-tighter mb-12 italic">₹ 2,12,450</div>
                                                <div className="flex gap-4">
                                                    <button className="px-8 py-4 bg-white text-indigo-900 rounded-2xl font-black uppercase text-[10px] tracking-widest shadow-xl hover:scale-105 transition-all">Withdraw Funds</button>
                                                    <button className="px-8 py-4 bg-white/10 border border-white/20 rounded-2xl font-black uppercase text-[10px] tracking-widest">Statement</button>
                                                </div>
                                            </div>
                                            
                                            <div className="space-y-6">
                                                <div className="p-8 bg-slate-50 rounded-[2.5rem] border border-slate-100 transition-all hover:bg-white hover:shadow-xl">
                                                    <div className="flex justify-between items-center mb-6">
                                                        <TrendingUpIcon className="w-6 h-6 text-emerald-500" />
                                                        <span className="text-[9px] font-black uppercase text-slate-400 tracking-widest italic">Conversion Rate</span>
                                                    </div>
                                                    <div className="text-4xl font-black text-navy-royal tracking-tighter">18.2% <span className="text-xs text-emerald-500 font-bold ml-2">↑ 4.1%</span></div>
                                                    <p className="text-[9px] font-bold text-slate-400 uppercase italic mt-2 leading-relaxed">Visitor to paid student ratio vs last 30 days</p>
                                                </div>
                                                <div className="p-8 bg-slate-50 rounded-[2.5rem] border border-slate-100 transition-all hover:bg-white hover:shadow-xl">
                                                    <div className="flex justify-between items-center mb-6">
                                                        <StarIcon className="w-6 h-6 text-amber-500" />
                                                        <span className="text-[9px] font-black uppercase text-slate-400 tracking-widest italic">Gateway Status</span>
                                                    </div>
                                                    <div className="flex items-center gap-4">
                                                        <div className="px-4 py-2 bg-white rounded-xl border border-slate-100 text-xs font-black uppercase tracking-widest text-navy-royal">Razorpay</div>
                                                        <CheckCircleIcon className="w-5 h-5 text-emerald-500" />
                                                        <span className="text-[9px] font-black text-slate-400 uppercase italic">T+1 Settlement active</span>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>

                                        <div className="bg-slate-900 rounded-[3rem] p-10 text-white flex-grow flex items-center justify-between border border-white/5 relative overflow-hidden">
                                           <div className="absolute inset-0 bg-indigo-500/5 pointer-events-none"></div>
                                           <div className="relative z-10 flex items-center gap-10">
                                               <div className="p-6 bg-white/5 rounded-[2.5rem] border border-white/10 shadow-2xl">
                                                    <ActivityIcon className="w-12 h-12 text-indigo-400 drop-shadow-[0_0_15px_rgba(129,140,248,0.5)]" />
                                               </div>
                                               <div>
                                                   <div className="text-3xl font-black tracking-tight italic">Financial AI Prediction</div>
                                                   <p className="text-[10px] font-bold text-white/30 uppercase tracking-widest mt-2">Projected end-of-month revenue: <span className="text-emerald-400">₹ 14,20,000</span></p>
                                               </div>
                                           </div>
                                           <button className="relative z-10 p-5 rounded-full bg-white/10 hover:bg-white text-white hover:text-navy-royal transition-all shadow-2xl embossed-3d">
                                                <ChevronRightIcon className="w-6 h-6" />
                                           </button>
                                        </div>
                                    </motion.div>
                                )}

                                {activeTab === 'hrms' && (
                                    <motion.div 
                                        key="hrms"
                                        initial={{ opacity: 0, x: 20 }}
                                        animate={{ opacity: 1, x: 0 }}
                                        exit={{ opacity: 0, x: -20 }}
                                        className="bg-white rounded-[3rem] p-10 shadow-2xl border border-slate-100 h-full flex flex-col overflow-hidden"
                                    >
                                        <div className="flex justify-between items-center mb-8 flex-shrink-0">
                                            <div>
                                                <h3 className="text-3xl font-black text-navy-royal uppercase italic tracking-tight">ManVue HRMS Suite</h3>
                                                <p className="text-[9px] font-black text-slate-400 uppercase tracking-widest italic mt-1">Personnel Management & Administrative Ops</p>
                                            </div>
                                            <div className="flex items-center gap-4">
                                                <div className="px-4 py-2 bg-emerald-50 border border-emerald-100 rounded-xl">
                                                    <div className="text-[8px] font-black text-emerald-600 uppercase tracking-widest leading-none mb-1">System Load</div>
                                                    <div className="text-xs font-black text-navy-royal">Optimal (12ms)</div>
                                                </div>
                                            </div>
                                        </div>

                                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 overflow-y-auto pr-2 custom-scrollbar pb-10">
                                            {[
                                                { label: 'Onboarding', icon: ZapIcon, color: 'text-emerald-500', desc: 'Seamless new hire induction', count: '14 Pending' },
                                                { label: 'Payroll', icon: WalletIcon, color: 'text-indigo-600', desc: 'Auto-salary & compliance', count: '₹ 12.4L Hub' },
                                                { label: 'Attendance', icon: ClockIcon, color: 'text-blue-500', desc: 'Biometric & Leave sync', count: '94% Today' },
                                                { label: 'Performance', icon: ActivityIcon, color: 'text-rose-500', desc: 'KRA/OKR tracking system', count: '4.2 Avg Skor' },
                                                { label: 'Asset Hub', icon: BoxIcon, color: 'text-amber-600', desc: 'Hardware & IT inventory', count: '142 Items' },
                                                { label: 'Exit Portal', icon: ShieldIcon, color: 'text-slate-500', desc: 'Clearance & FnF workflow', count: '02 In Progress' },
                                            ].map((m, i) => (
                                                <div key={i} className="group p-8 bg-slate-50 border border-slate-100 rounded-[2.5rem] hover:bg-white hover:shadow-2xl transition-all cursor-pointer relative overflow-hidden h-64 flex flex-col justify-between">
                                                    <div className="absolute top-0 right-0 w-24 h-24 bg-white/50 rounded-bl-[4rem] group-hover:scale-150 transition-all duration-700"></div>
                                                    <div>
                                                        <div className={`w-14 h-14 rounded-2xl bg-white flex items-center justify-center mb-6 shadow-xl border border-slate-50 transition-all duration-500 group-hover:rotate-12`}>
                                                            <m.icon className={`w-8 h-8 ${m.color} icon-embossed`} />
                                                        </div>
                                                        <h4 className="text-xl font-black text-navy-royal uppercase italic tracking-tight">{m.label}</h4>
                                                        <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mt-1">{m.desc}</p>
                                                    </div>
                                                    <div className="text-[10px] font-black text-navy-royal uppercase tracking-widest">{m.count}</div>
                                                </div>
                                            ))}
                                        </div>
                                    </motion.div>
                                )}
                            </AnimatePresence>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};
