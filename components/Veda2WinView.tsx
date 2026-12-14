import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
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
    SettingsIcon,
    CheckCircleIcon,
    MessageSquareIcon,
    UsersIcon,
    CreditCardIcon,
    TrendingUpIcon,
    PlayIcon,
    BellIcon,
    PlusIcon,
    DownloadIcon,
    MailIcon,
    PhoneIcon,
    VideoIcon,
    CloudIcon,
    TerminalIcon,
    SparklesIcon,
    CalendarIcon,
    HeadsetIcon,
    PresentationIcon,
    BusIcon,
    BackpackIcon,
    AwardIcon,
    LibraryIcon,
    WalletIcon,
    BedIcon,
    UserCheckIcon,
    BoxIcon,
    BriefcaseIcon,
    ClockIcon,
    XIcon
} from './icons';
import { generateContent } from '../services/geminiService';
import { GEMINI_MODEL_FLASH } from '../constants';

type AppRole = 'student' | 'teacher' | 'counselor' | 'scheduler' | 'manager';
type TabType = 'lxp' | 'academic' | 'counseling' | 'scheduling' | 'admin' | 'marketing' | 'analytics' | 'financials' | 'transport' | 'library' | 'hostel' | 'inventory' | 'alumni' | 'placement' | 'hrms';

interface Student {
    id: string;
    name: string;
    email: string;
    phone: string;
    course: string;
    joined: string;
    status: 'Active' | 'Inactive' | 'Trial';
    progress: number;
    lastContact: string;
}

interface Campaign {
    id: string;
    name: string;
    type: 'WhatsApp' | 'Email' | 'SMS';
    sent: number;
    openRate: string;
    status: 'Running' | 'Completed' | 'Draft';
}

interface Notice {
    id: string;
    title: string;
    audience: string;
    date: string;
}

interface BatchItem {
    id: string;
    name: string;
    students: number;
    progress: string;
    status: 'In Progress' | 'Live Class' | 'Scheduled';
    presentCount: number;
}

interface InventoryAlert {
    id: string;
    item: string;
    stock: string;
    status: 'Low' | 'Critical' | 'Good';
}

interface AlumniPost {
    id: string;
    name: string;
    batch: string;
    status: string;
    quote: string;
}

const STORAGE_KEY = 'bharatcloud_veda2win_state_v1';

const DEFAULT_STUDENTS: Student[] = [
    { id: '1', name: 'Amit Sharma', email: 'amit.s@gmail.com', phone: '+91-98100-11223', course: 'UPSC Foundation', joined: '2024-05-12', status: 'Active', progress: 65, lastContact: '2 hours ago' },
    { id: '2', name: 'Priya Verma', email: 'priya.v@outlook.com', phone: '+91-98100-22334', course: 'SSC CGL Master', joined: '2024-05-15', status: 'Trial', progress: 20, lastContact: 'Yesterday' },
    { id: '3', name: 'Rahul Gupta', email: 'rahul.g@veda2win.in', phone: '+91-98100-33445', course: 'IBPS PO Batch', joined: '2024-05-18', status: 'Active', progress: 88, lastContact: '3 hours ago' },
    { id: '4', name: 'Sneha Reddy', email: 'sneha.r@gmail.com', phone: '+91-98100-44556', course: 'Railway RRB', joined: '2024-05-20', status: 'Inactive', progress: 45, lastContact: '4 days ago' },
    { id: '5', name: 'Vikram Singh', email: 'vikram.s@yahoo.com', phone: '+91-98100-55667', course: 'UPSC Mains', joined: '2024-05-22', status: 'Active', progress: 12, lastContact: '1 hour ago' },
];

const DEFAULT_CAMPAIGNS: Campaign[] = [
    { id: 'c1', name: 'UPSC New Batch Launch', type: 'WhatsApp', sent: 12500, openRate: '92%', status: 'Completed' },
    { id: 'c2', name: 'Weekly Quiz Reminder', type: 'Email', sent: 8400, openRate: '45%', status: 'Running' },
    { id: 'c3', name: 'Limited Discount SMS', type: 'SMS', sent: 5000, openRate: '12%', status: 'Draft' },
];

const DEFAULT_BATCHES: BatchItem[] = [
    { id: 'b1', name: 'UPSC Foundation B1', students: 42, progress: 'History Unit 2', status: 'In Progress', presentCount: 39 },
    { id: 'b2', name: 'SSC Advance Math', students: 120, progress: 'Algebra MCQ', status: 'Live Class', presentCount: 112 },
    { id: 'b3', name: 'IBPS PO Mock Rev', students: 85, progress: 'Quant Analysis', status: 'Scheduled', presentCount: 80 },
];

const QUIZ_QUESTIONS: Record<string, { q: string; options: string[]; answer: number }[]> = {
    default: [
        { q: 'Which Article of the Indian Constitution deals with Fundamental Rights enforcement via Supreme Court?', options: ['Article 14', 'Article 32', 'Article 51A', 'Article 226'], answer: 1 },
        { q: 'What is the time complexity of binary search on a sorted array of N items?', options: ['O(N)', 'O(log N)', 'O(N log N)', 'O(1)'], answer: 1 },
    ]
};

export const Veda2WinView: React.FC = () => {
    const [role, setRole] = useState<AppRole>('student');
    const [activeTab, setActiveTab] = useState<TabType>('lxp');
    const [activeStudents, setActiveStudents] = useState<Student[]>(() => {
        try {
            const raw = localStorage.getItem(STORAGE_KEY);
            if (raw) {
                const parsed = JSON.parse(raw);
                if (Array.isArray(parsed.students)) return parsed.students;
            }
        } catch { /* ignore */ }
        return DEFAULT_STUDENTS;
    });
    const [campaigns, setCampaigns] = useState<Campaign[]>(DEFAULT_CAMPAIGNS);
    const [batches, setBatches] = useState<BatchItem[]>(DEFAULT_BATCHES);
    const [notices, setNotices] = useState<Notice[]>([
        { id: 'n1', title: 'Summer Vacations Start', audience: 'All Students', date: 'Tomorrow' },
        { id: 'n2', title: 'UPSC Mock Test Schedule', audience: 'Batch A1', date: 'June 12' },
        { id: 'n3', title: 'Staff Meeting @ 4 PM', audience: 'All Teachers', date: 'Today' },
    ]);
    const [inventoryAlerts, setInventoryAlerts] = useState<InventoryAlert[]>([
        { id: 'inv1', item: 'A4 Printing Paper', stock: '12 Bundles', status: 'Low' },
        { id: 'inv2', item: 'UPSC Foundation Module 4', stock: '05 Copies', status: 'Critical' },
        { id: 'inv3', item: 'Fiber-Optic Cables', stock: '200m', status: 'Good' },
    ]);
    const [alumniList, setAlumniList] = useState<AlumniPost[]>([
        { id: 'al1', name: 'Dr. Manish K.', batch: '2018-19', status: 'IAS Officer', quote: 'The roadmap provided here was the key.' },
        { id: 'al2', name: 'Sameer Gupta', batch: '2020-22', status: 'Soft. Engineer', quote: 'Great mentorship and peer group.' },
        { id: 'al3', name: 'Ritu Singh', batch: '2019-21', status: 'Bank Manager', quote: 'The real-time test series was exactly like the exam.' },
    ]);
    const [notifications, setNotifications] = useState<string[]>([
        'Veda2Win App v2.4 successfully synced.',
        'New registration from Mumbai region.'
    ]);
    const [searchQuery, setSearchQuery] = useState('');
    const [librarySearch, setLibrarySearch] = useState('');
    const [walletBalance, setWalletBalance] = useState(212450);
    const [buildVersion, setBuildVersion] = useState('v2.4.2');
    const [timetableSlots, setTimetableSlots] = useState<Record<number, string>>({
        14: 'Live UPSC',
        3: 'SSC Math',
        9: 'IBPS Quant',
        21: 'Mock Review',
    });

    // Modal & Interactive Drawer States
    const [showNotifications, setShowNotifications] = useState(false);
    const [showSettingsModal, setShowSettingsModal] = useState(false);
    const [brandName, setBrandName] = useState('Veda2Win.in');
    const [quizTopic, setQuizTopic] = useState<string | null>(null);
    const [quizAnswers, setQuizAnswers] = useState<Record<number, number>>({});
    const [quizSubmitted, setQuizSubmitted] = useState(false);
    const [aiRevision, setAiRevision] = useState<string>('');
    const [aiLoading, setAiLoading] = useState(false);
    const [activeBook, setActiveBook] = useState<{ title: string; author: string; summary: string } | null>(null);
    const [activeModal, setActiveModal] = useState<null | 'lead' | 'lesson' | 'attendance' | 'evaluations' | 'notice' | 'po' | 'alumni' | 'campaign' | 'internship' | 'withdraw' | 'driver' | 'slot'>(null);
    const [selectedSlotDay, setSelectedSlotDay] = useState<number>(1);
    const [slotLabelInput, setSlotLabelInput] = useState('');
    const [toastMsg, setToastMsg] = useState<string | null>(null);

    // Form fields for modals
    const [formA, setFormA] = useState('');
    const [formB, setFormB] = useState('');
    const [formC, setFormC] = useState('');

    useEffect(() => {
        const roleTabs: Record<AppRole, TabType> = {
            student: 'lxp',
            teacher: 'academic',
            counselor: 'counseling',
            scheduler: 'scheduling',
            manager: 'admin'
        };
        setActiveTab(roleTabs[role]);
    }, [role]);

    useEffect(() => {
        try {
            localStorage.setItem(STORAGE_KEY, JSON.stringify({ students: activeStudents, buildVersion }));
        } catch { /* ignore */ }
    }, [activeStudents, buildVersion]);

    const showToast = (msg: string) => {
        setToastMsg(msg);
        setNotifications(prev => [msg, ...prev.slice(0, 14)]);
    };

    const downloadTextFile = (filename: string, content: string, mime = 'text/plain') => {
        const blob = new Blob([content], { type: mime });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = filename;
        document.body.appendChild(a);
        a.click();
        a.remove();
        URL.revokeObjectURL(url);
    };

    const handleDeploy = () => {
        const parts = buildVersion.replace('v', '').split('.').map(Number);
        const nextVer = `v${parts[0] || 2}.${parts[1] || 4}.${(parts[2] || 2) + 1}`;
        setBuildVersion(nextVer);
        showToast(`Brand configuration (${brandName}) pushed to production (${nextVer}).`);
    };

    const handleGenerateAiRevision = async (topic: string) => {
        setAiLoading(true);
        setAiRevision('');
        try {
            const res = await generateContent(
                `Provide a crisp, exam-focused 5-bullet revision brief and 2 high-yield facts for Indian competitive exam students on: ${topic}.`,
                [],
                { model: GEMINI_MODEL_FLASH, temperature: 0.4, maxOutputTokens: 700 }
            );
            setAiRevision(res.text);
        } catch {
            setAiRevision('Focus on core constitutional provisions, recent government schemes, and high-frequency PYQs for ' + topic + '.');
        } finally {
            setAiLoading(false);
        }
    };

    const handleAutoGenerateTimetable = () => {
        const subjects = ['UPSC GS-I', 'SSC Quant', 'IBPS Reasoning', 'Polity Live', 'CSAT Drill', 'Current Affairs', 'Mock Test'];
        const generated: Record<number, string> = {};
        [2, 5, 8, 11, 14, 17, 20, 23, 26, 29].forEach((dayIdx, idx) => {
            generated[dayIdx] = subjects[idx % subjects.length];
        });
        setTimetableSlots(generated);
        showToast('Auto-generated conflict-free timetable across 10 batch slots.');
    };

    const handleExportAnalyticsCsv = () => {
        const csv = [
            'Category,Metric,Veda2Win Score,Competitor Avg,Delta',
            'Classplus,Marketing Ops,95%,88%,+7%',
            'Graphy,Video Privacy,98%,92%,+6%',
            'Proctur,Lead Sync,99%,75%,+24%',
            `Summary,Active Students,${activeStudents.length},-,Live`,
            `Summary,Wallet Balance,INR ${walletBalance},-,Verified`
        ].join('\n');
        downloadTextFile('veda2win-benchmark-report.csv', csv, 'text/csv');
        showToast('Downloaded veda2win-benchmark-report.csv');
    };

    const handleDownloadStatement = () => {
        const csv = [
            'Date,Description,Type,Amount (INR),Status',
            `${new Date().toISOString().slice(0, 10)},Razorpay T+1 Batch Settlement,Credit,+84200,Settled`,
            `${new Date().toISOString().slice(0, 10)},Available Wallet Balance,Snapshot,${walletBalance},Verified`
        ].join('\n');
        downloadTextFile('veda2win-wallet-statement.csv', csv, 'text/csv');
        showToast('Downloaded wallet statement CSV.');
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

    const libraryBooks = [
        { title: 'Indian Constitution', author: 'P.M. Bakshi', color: 'bg-indigo-600', summary: 'Complete bare act commentary covering Preamble, Fundamental Rights (Art. 12–35), DPSPs, and Federal Amendments.' },
        { title: 'Brief History of Time', author: 'Stephen Hawking', color: 'bg-slate-900', summary: 'Foundational concepts of cosmology, space-time curvature, black holes, and quantum gravity.' },
        { title: 'Manorama Yearbook', author: 'Editorial Board', color: 'bg-rose-600', summary: 'Annual current affairs digest covering Indian Union ministries, national summits, awards, and economic indicators.' },
        { title: 'Art of War', author: 'Sun Tzu', color: 'bg-amber-600', summary: 'Classic strategic principles on positioning, intelligence, timing, and leadership ethics.' },
        { title: 'Economic Survey', author: 'Govt. of India', color: 'bg-emerald-600', summary: 'Fiscal deficit trends, DPI infrastructure metrics, agricultural growth, and capital expenditure outlook.' },
        { title: 'NCERT Geography', author: 'CBSE', color: 'bg-blue-600', summary: 'Indian physiography, monsoon mechanics, river basins, soil profiles, and mineral belts.' },
    ].filter(b => b.title.toLowerCase().includes(librarySearch.toLowerCase()) || b.author.toLowerCase().includes(librarySearch.toLowerCase()));

    return (
        <div className="flex-grow flex flex-col h-full bg-[#f8fafc] overflow-hidden font-sans selection:bg-amber-100 selection:text-amber-900 relative">
            {/* Toast Banner */}
            {toastMsg && (
                <div className="fixed bottom-6 right-6 z-[120] bg-slate-900 text-white px-5 py-3 rounded-2xl shadow-2xl border border-amber-500/30 flex items-center gap-3">
                    <CheckCircleIcon className="w-4 h-4 text-emerald-400" />
                    <span className="text-xs font-bold">{toastMsg}</span>
                    <button onClick={() => setToastMsg(null)} className="text-slate-400 hover:text-white"><XIcon className="w-4 h-4" /></button>
                </div>
            )}

            {/* Top Ticker */}
            <div className="bg-[#1e293b] border-b border-white/5 relative h-10 flex items-center overflow-hidden flex-shrink-0">
                <div className="absolute inset-x-0 bottom-0 h-[1px] bg-gradient-to-r from-transparent via-amber-500/50 to-transparent"></div>
                <div className="flex animate-marquee whitespace-nowrap px-6 items-center gap-12">
                    {[
                        `OPS SYNC: ${activeStudents.length} Active Student Profiles synced`,
                        `PAYOUT: ₹${walletBalance.toLocaleString('en-IN')} available in Veda2Win Wallet`,
                        `DISTRIBUTION: App ${buildVersion} active on store channels`,
                        "CONTENT: 12 New UPSC Mock Tests active",
                        "LIVE CLASSES: UPSC Masterclass session at 18:00 IST",
                    ].map((msg, i) => (
                        <div key={i} className="flex items-center gap-3">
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
                {/* Navigation Rail */}
                <div className="w-24 bg-white border-r border-slate-100 flex flex-col items-center py-6 gap-4 flex-shrink-0 relative overflow-y-auto custom-scrollbar">
                    <div className="mb-2 flex flex-col items-center gap-2">
                        <div className="relative group">
                            <div className="w-14 h-14 rounded-2xl bg-slate-900 flex items-center justify-center text-white shadow-xl cursor-pointer">
                                <UsersIcon className="w-7 h-7" />
                            </div>
                            <div className="absolute left-full ml-2 top-0 bg-white border border-slate-100 shadow-2xl rounded-3xl p-4 hidden group-hover:block z-[100] min-w-[180px]">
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

                    <div className="flex flex-col gap-3 flex-grow">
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
                                whileHover={{ x: 3, scale: 1.05 }}
                                onClick={() => setActiveTab(tab.id as TabType)}
                                className={`w-16 h-14 rounded-2xl flex flex-col items-center justify-center gap-1 transition-all relative group shadow-sm border border-white/50 flex-shrink-0 ${activeTab === tab.id ? `${tab.card || 'bg-slate-50'} text-navy-royal shadow-lg scale-105` : 'text-slate-400 hover:text-slate-600'}`}
                            >
                                <tab.icon className={`w-5 h-5 ${activeTab === tab.id ? tab.color : ''} icon-embossed`} />
                                <span className={`text-[7px] font-black uppercase tracking-widest ${activeTab === tab.id ? 'text-slate-900' : ''}`}>{tab.label}</span>
                                {activeTab === tab.id && <div className="absolute -right-2 top-1/4 bottom-1/4 w-1 bg-amber-500 rounded-full" />}
                            </motion.button>
                        ))}
                    </div>

                    <div className="mt-auto pt-2">
                        <button
                            onClick={() => setShowSettingsModal(true)}
                            title="Workspace Settings"
                            className="w-12 h-12 rounded-xl bg-slate-50 border border-slate-100 flex items-center justify-center text-slate-400 hover:text-navy-royal transition-all"
                        >
                            <SettingsIcon className="w-5 h-5" />
                        </button>
                    </div>
                </div>

                {/* Content Panel */}
                <div className="flex-grow flex flex-col overflow-hidden relative">
                    <div className="h-20 bg-white border-b border-slate-100 px-10 flex items-center justify-between flex-shrink-0">
                        <div className="flex items-center gap-6">
                            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-amber-500 to-orange-600 flex items-center justify-center shadow-lg">
                                <GlobeIcon className="w-6 h-6 text-white" />
                            </div>
                            <div>
                                <h1 className="text-xl font-black text-navy-royal tracking-tight uppercase italic leading-none">{brandName}</h1>
                                <p className="text-[8px] font-black uppercase text-slate-400 tracking-[0.2em] mt-1 italic">EduGorilla Gibbon Powered Engine ({buildVersion})</p>
                            </div>
                        </div>

                        <div className="flex items-center gap-6">
                            <div className="hidden md:flex gap-4 pr-6 border-r border-slate-100">
                                <div className="text-right">
                                    <div className="text-[8px] font-black text-slate-400 uppercase tracking-widest leading-none mb-1">Active Learners</div>
                                    <div className="text-xs font-black text-navy-royal">{(12477 + activeStudents.length).toLocaleString()}</div>
                                </div>
                                <div className="text-right">
                                    <div className="text-[8px] font-black text-slate-400 uppercase tracking-widest leading-none mb-1">Wallet</div>
                                    <div className="text-xs font-black text-emerald-600">₹ {(walletBalance / 1000).toFixed(1)}k</div>
                                </div>
                            </div>
                            <div className="flex items-center gap-3 relative">
                                <div className="flex gap-1 bg-slate-100 p-1 rounded-xl">
                                    {(['student', 'teacher', 'counselor', 'scheduler', 'manager'] as AppRole[]).map(r => (
                                        <button
                                            key={r}
                                            onClick={() => setRole(r)}
                                            className={`px-2.5 py-1 rounded-lg text-[9px] font-black uppercase transition-all ${role === r ? 'bg-white text-navy-royal shadow-sm' : 'text-slate-400 hover:text-slate-700'}`}
                                        >
                                            {r}
                                        </button>
                                    ))}
                                </div>
                                <button
                                    onClick={() => setShowNotifications(!showNotifications)}
                                    className="p-2 transition-all text-slate-400 hover:text-indigo-600 relative"
                                >
                                    <BellIcon className="w-5 h-5" />
                                    {notifications.length > 0 && <div className="absolute top-1.5 right-1.5 w-2 h-2 bg-rose-500 rounded-full border-2 border-white"></div>}
                                </button>
                                {showNotifications && (
                                    <div className="absolute right-0 top-12 w-80 bg-white rounded-2xl shadow-2xl border border-slate-100 p-4 z-50">
                                        <div className="flex justify-between items-center mb-3">
                                            <span className="text-xs font-black uppercase text-navy-royal">Activity Feed</span>
                                            <button onClick={() => setNotifications([])} className="text-[10px] font-bold text-rose-500">Clear</button>
                                        </div>
                                        <div className="space-y-2 max-h-56 overflow-y-auto">
                                            {notifications.length === 0 ? (
                                                <p className="text-xs text-slate-400">No new notifications.</p>
                                            ) : notifications.map((n, idx) => (
                                                <div key={idx} className="p-2.5 bg-slate-50 rounded-xl text-xs text-slate-700">{n}</div>
                                            ))}
                                        </div>
                                    </div>
                                )}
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

                                        <div className="flex-grow grid grid-cols-1 lg:grid-cols-4 gap-8 overflow-y-auto pr-2 custom-scrollbar pb-10">
                                            <div className="lg:col-span-3 space-y-8">
                                                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                                                    {[
                                                        { label: 'My Enrolled Tests', value: '42', icon: ShieldIcon, color: 'text-amber-500', card: 'colourful-card-amber' },
                                                        { label: 'Homework Pending', value: '05', icon: BackpackIcon, color: 'text-blue-500', card: 'colourful-card-blue' },
                                                        { label: 'Result Points', value: '2,450', icon: AwardIcon, color: 'text-indigo-500', card: 'colourful-card-indigo' },
                                                    ].map((item, i) => (
                                                        <div key={i} className={`p-6 tile-3d-front flex items-center justify-between group bg-white ${item.card}`}>
                                                            <div>
                                                                <div className="text-[8px] font-black text-slate-500 uppercase tracking-widest mb-1">{item.label}</div>
                                                                <div className={`text-2xl font-black italic tracking-tighter ${item.color}`}>{item.value}</div>
                                                            </div>
                                                            <div className="p-3 rounded-xl bg-white border border-white shadow-xl">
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
                                                            <div
                                                                key={i}
                                                                onClick={() => { setQuizTopic(exam.label); setQuizAnswers({}); setQuizSubmitted(false); }}
                                                                className="group p-5 bg-white border border-slate-100 rounded-3xl hover:border-amber-500 hover:shadow-xl transition-all flex items-center justify-between cursor-pointer"
                                                            >
                                                                <div className="flex items-center gap-4">
                                                                    <div className={`w-12 h-12 rounded-2xl ${exam.color} flex items-center justify-center text-white shadow-lg`}>
                                                                        {i % 2 === 0 ? <BookOpenIcon className="w-6 h-6" /> : <BackpackIcon className="w-6 h-6" />}
                                                                    </div>
                                                                    <div>
                                                                        <div className="text-[10px] font-black text-navy-royal uppercase tracking-tight italic leading-none">{exam.label}</div>
                                                                        {exam.badge && <span className="text-[7px] font-black uppercase text-amber-600 bg-amber-50 px-2 py-0.5 rounded mt-1 inline-block">{exam.badge}</span>}
                                                                        <div className="text-[8px] font-bold text-slate-400 uppercase tracking-widest mt-1">{exam.count}</div>
                                                                    </div>
                                                                </div>
                                                                <span className="p-3 bg-amber-50 text-amber-600 rounded-xl group-hover:bg-amber-500 group-hover:text-white transition-all inline-flex items-center justify-center">
                                                                    <PlayIcon className="w-3 h-3" />
                                                                </span>
                                                            </div>
                                                        ))}
                                                    </div>
                                                </div>

                                                <div className="p-8 bg-slate-900 rounded-[2.5rem] text-white relative overflow-hidden shadow-2xl">
                                                    <div className="relative z-10">
                                                        <div className="flex justify-between items-center mb-6">
                                                            <div>
                                                                <h4 className="text-xl font-black italic uppercase tracking-tight">AI Analysis: UPSC Mains</h4>
                                                                <p className="text-[9px] font-black text-white/40 uppercase tracking-[0.2em] mt-1">Recommended by Gibbon Engine</p>
                                                            </div>
                                                            <button
                                                                onClick={() => handleGenerateAiRevision('UPSC Mains Indian Polity & Modern History')}
                                                                disabled={aiLoading}
                                                                className="px-6 py-3 bg-amber-500 text-white rounded-xl font-black uppercase text-[10px] tracking-widest hover:scale-105 transition-all"
                                                            >
                                                                {aiLoading ? 'Synthesizing...' : 'Start Revision'}
                                                            </button>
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
                                                        {aiRevision && (
                                                            <div className="mt-6 p-5 bg-white/10 rounded-2xl text-xs text-slate-100 whitespace-pre-wrap leading-relaxed">
                                                                {aiRevision}
                                                            </div>
                                                        )}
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
                                                            <div key={i} onClick={() => { setQuizTopic(c.title); setQuizAnswers({}); setQuizSubmitted(false); }} className="relative group cursor-pointer">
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
                                        className="bg-white rounded-[3rem] p-10 shadow-2xl border border-slate-100 h-full flex flex-col overflow-y-auto custom-scrollbar"
                                    >
                                        <div className="flex flex-wrap justify-between items-center gap-4 mb-8">
                                            <div>
                                                <h3 className="text-3xl font-black text-navy-royal uppercase italic tracking-tight">Academic Hub (Faculty)</h3>
                                                <p className="text-[9px] font-black text-slate-400 uppercase tracking-widest italic mt-1">Managing {batches.length} Active Batches Today</p>
                                            </div>
                                            <div className="flex gap-3">
                                                <button onClick={() => setActiveModal('evaluations')} className="px-6 py-3 bg-amber-50 text-amber-600 rounded-xl font-black uppercase text-[10px] tracking-widest border border-amber-100 hover:bg-amber-100">Evaluations</button>
                                                <button onClick={() => setActiveModal('attendance')} className="px-6 py-3 bg-indigo-600 text-white rounded-xl font-black uppercase text-[10px] tracking-widest shadow-xl hover:bg-indigo-700">Mark Attendance</button>
                                                <button onClick={() => { setFormA(''); setFormB(''); setActiveModal('lesson'); }} className="px-6 py-3 bg-slate-900 text-white rounded-xl font-black uppercase text-[10px] tracking-widest shadow-xl flex items-center gap-2 hover:bg-slate-800">
                                                    <PlusIcon className="w-4 h-4" />
                                                    Lesson Plan
                                                </button>
                                            </div>
                                        </div>

                                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                                            {batches.map((batch) => (
                                                <div key={batch.id} onClick={() => setActiveModal('attendance')} className="p-8 bg-slate-50 border border-slate-100 rounded-[2.5rem] group hover:bg-white hover:shadow-2xl transition-all cursor-pointer">
                                                    <div className="flex justify-between items-start mb-6">
                                                        <div className="w-12 h-12 rounded-2xl bg-indigo-100 flex items-center justify-center text-indigo-600">
                                                            <PresentationIcon className="w-6 h-6" />
                                                        </div>
                                                        <div className={`px-2 py-1 rounded text-[8px] font-black uppercase ${batch.status === 'Live Class' ? 'bg-rose-500 text-white' : 'bg-slate-200 text-slate-600'}`}>
                                                            {batch.status}
                                                        </div>
                                                    </div>
                                                    <h4 className="text-xl font-black text-navy-royal italic uppercase mb-2">{batch.name}</h4>
                                                    <div className="text-[9px] font-black text-slate-400 uppercase tracking-widest mb-4">{batch.presentCount}/{batch.students} Present Today</div>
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
                                        className="bg-white rounded-[3rem] p-10 shadow-2xl border border-slate-100 h-full flex flex-col overflow-y-auto custom-scrollbar"
                                    >
                                        <div className="flex justify-between items-center mb-8">
                                            <div>
                                                <h3 className="text-3xl font-black text-navy-royal uppercase italic tracking-tight">Counselor CRM Suite</h3>
                                                <p className="text-[9px] font-black text-slate-400 uppercase tracking-widest italic mt-1">{activeStudents.length} Active Leads tracked</p>
                                            </div>
                                            <button onClick={() => { setFormA(''); setFormB(''); setFormC('UPSC Foundation'); setActiveModal('lead'); }} className="flex items-center gap-3 px-8 py-4 bg-rose-600 text-white rounded-2xl font-black uppercase text-[10px] tracking-widest shadow-xl hover:bg-rose-700">
                                                <PlusIcon className="w-5 h-5" />
                                                New CRM Lead
                                            </button>
                                        </div>

                                        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
                                            {[
                                                { label: 'Active Leads', val: String(activeStudents.length), color: 'text-rose-500' },
                                                { label: 'Trial Enrollments', val: String(activeStudents.filter(s => s.status === 'Trial').length), color: 'text-amber-500' },
                                                { label: 'Conversions', val: String(activeStudents.filter(s => s.status === 'Active').length), color: 'text-emerald-500' },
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
                                                    {activeStudents.map((s) => (
                                                        <tr key={s.id} className="border-b border-slate-50 group hover:bg-slate-50/50 transition-all">
                                                            <td className="py-4">
                                                                <div className="text-[10px] font-black text-navy-royal uppercase italic">{s.name}</div>
                                                                <div className="text-[8px] font-bold text-slate-400">{s.email} • {s.phone}</div>
                                                            </td>
                                                            <td className="py-4 text-[9px] font-bold text-indigo-600 uppercase">{s.course}</td>
                                                            <td className="py-4 text-[9px] font-medium text-slate-500 italic">{s.lastContact}</td>
                                                            <td className="py-4 flex items-center gap-2">
                                                                <a
                                                                    href={`tel:${s.phone}`}
                                                                    onClick={() => {
                                                                        setActiveStudents(prev => prev.map(st => st.id === s.id ? { ...st, lastContact: 'Called just now', status: 'Active' } : st));
                                                                        showToast(`Logged follow-up call with ${s.name}`);
                                                                    }}
                                                                    className="p-2 bg-indigo-50 rounded-lg text-indigo-600 hover:bg-indigo-600 hover:text-white transition-all inline-flex"
                                                                    title={`Call ${s.phone}`}
                                                                >
                                                                    <PhoneIcon className="w-4 h-4" />
                                                                </a>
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
                                        className="bg-white rounded-[3rem] p-10 shadow-2xl border border-slate-100 h-full flex flex-col overflow-y-auto custom-scrollbar"
                                    >
                                        <div className="flex justify-between items-center mb-8">
                                            <div>
                                                <h3 className="text-3xl font-black text-navy-royal uppercase italic tracking-tight">Operational Scheduler</h3>
                                                <p className="text-[9px] font-black text-slate-400 uppercase tracking-widest italic mt-1">Click any date cell to edit or add a batch session</p>
                                            </div>
                                            <button onClick={handleAutoGenerateTimetable} className="flex items-center gap-3 px-8 py-4 bg-emerald-600 text-white rounded-2xl font-black uppercase text-[10px] tracking-widest shadow-xl hover:bg-emerald-700">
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
                                                <div
                                                    key={i}
                                                    onClick={() => {
                                                        setSelectedSlotDay(i);
                                                        setSlotLabelInput(timetableSlots[i] || '');
                                                        setActiveModal('slot');
                                                    }}
                                                    className="aspect-square bg-slate-50 border border-slate-100 rounded-2xl p-2 relative group hover:border-emerald-500 transition-all cursor-pointer"
                                                >
                                                    <span className="text-[9px] font-black text-slate-400">{(i % 31) + 1}</span>
                                                    {timetableSlots[i] && (
                                                        <div className="absolute inset-2 bg-emerald-500 rounded-xl flex items-center justify-center text-white p-1 text-center leading-none">
                                                            <div className="text-[8px] font-black uppercase">{timetableSlots[i]}</div>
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
                                            <div className="lg:col-span-2 bg-slate-100 rounded-[2.5rem] relative overflow-hidden border border-slate-200 min-h-[320px]">
                                                <div className="absolute inset-0 flex items-center justify-center p-10">
                                                    <div className="relative">
                                                        <motion.div
                                                            animate={{ x: [0, 80, 0], y: [0, -35, 0] }}
                                                            transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
                                                            className="w-10 h-10 bg-orange-500 rounded-2xl flex items-center justify-center text-white shadow-2xl z-10"
                                                        >
                                                            <BusIcon className="w-6 h-6" />
                                                        </motion.div>
                                                        <div className="mt-3 bg-white px-3 py-1 rounded-full shadow-lg border border-slate-100 text-[8px] font-black uppercase whitespace-nowrap">Route-42 (On Time)</div>
                                                    </div>
                                                </div>
                                                <div className="absolute bottom-6 left-6 right-6 p-5 bg-white/90 backdrop-blur-md rounded-3xl border border-white shadow-2xl flex justify-between items-center">
                                                    <div>
                                                        <div className="text-[10px] font-black text-navy-royal uppercase italic">Driver: Rajesh Kumar • DL-01-PC-4210</div>
                                                        <div className="text-[8px] font-bold text-slate-400 uppercase tracking-widest">Speed: 42 km/h • Sector 15 Corridor</div>
                                                    </div>
                                                    <button onClick={() => setActiveModal('driver')} className="px-6 py-2.5 bg-slate-900 text-white rounded-xl text-[9px] font-black uppercase tracking-widest hover:bg-slate-800">Call Driver</button>
                                                </div>
                                            </div>
                                            <div className="space-y-6">
                                                <div className="p-6 bg-white shadow-xl rounded-[2rem] border border-slate-50">
                                                    <h4 className="text-[10px] font-black text-navy-royal uppercase italic tracking-tight mb-4">Route Details</h4>
                                                    <div className="space-y-4">
                                                        {[
                                                            { stop: 'Sector 15 Main Gate', time: '07:15', status: 'Reached' },
                                                            { stop: 'Imperial Heights', time: '07:25', status: 'Reached' },
                                                            { stop: 'Veda2Win Campus', time: '08:00', status: 'Upcoming' },
                                                        ].map((s, i) => (
                                                            <div key={i} className="flex items-start gap-3">
                                                                <div className={`w-3 h-3 rounded-full mt-1 ${s.status === 'Reached' ? 'bg-emerald-500' : 'bg-slate-300'}`} />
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
                                        initial={{ opacity: 0, scale: 1.02 }}
                                        animate={{ opacity: 1, scale: 1 }}
                                        exit={{ opacity: 0, scale: 1.02 }}
                                        className="bg-white rounded-[3rem] p-10 shadow-2xl border border-slate-100 h-full flex flex-col"
                                    >
                                        <div className="flex justify-between items-center mb-8">
                                            <div>
                                                <h3 className="text-3xl font-black text-navy-royal uppercase italic tracking-tight">Digital Library</h3>
                                                <p className="text-[9px] font-black text-slate-400 uppercase tracking-widest italic mt-1">Click any book to open the encrypted reader</p>
                                            </div>
                                            <div className="flex items-center gap-4 bg-slate-50 px-6 py-3 rounded-2xl border border-slate-100 shadow-inner w-72">
                                                <SearchIcon className="w-4 h-4 text-slate-300" />
                                                <input
                                                    value={librarySearch}
                                                    onChange={(e) => setLibrarySearch(e.target.value)}
                                                    placeholder="Search library..."
                                                    className="bg-transparent border-none outline-none font-black text-navy-royal flex-grow uppercase text-[10px] placeholder:text-slate-300"
                                                />
                                            </div>
                                        </div>

                                        <div className="flex-grow grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-6 overflow-y-auto custom-scrollbar pb-10">
                                            {libraryBooks.map((book, i) => (
                                                <div key={i} onClick={() => setActiveBook(book)} className="group cursor-pointer">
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
                                        className="bg-white rounded-[3rem] p-10 shadow-2xl border border-slate-100 h-full flex flex-col overflow-y-auto custom-scrollbar"
                                    >
                                        <div className="flex justify-between items-center mb-8">
                                            <div>
                                                <h3 className="text-3xl font-black text-navy-royal uppercase italic tracking-tight">University Admin Control</h3>
                                                <p className="text-[9px] font-black text-slate-400 uppercase tracking-widest italic mt-1">Configuring {brandName} ({buildVersion})</p>
                                            </div>
                                            <button
                                                onClick={handleDeploy}
                                                className="px-8 py-4 rounded-2xl font-black uppercase text-[10px] tracking-widest shadow-xl bg-amber-500 text-white hover:scale-105 transition-all"
                                            >
                                                Push Final Build
                                            </button>
                                        </div>

                                        <div className="flex-grow grid grid-cols-1 lg:grid-cols-2 gap-10">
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
                                                <button
                                                    onClick={() => {
                                                        const text = activeStudents.filter(s => s.status !== 'Active').map(s => `${s.name} (${s.course}) - Payment Reminder`).join('\n') || 'All enrolled students cleared.';
                                                        downloadTextFile('fee-reminders-batch.txt', text);
                                                        showToast('Fee reminders generated and exported.');
                                                    }}
                                                    className="mt-auto w-full py-4 bg-indigo-600 text-white rounded-2xl font-black uppercase text-[10px] tracking-widest shadow-xl hover:bg-indigo-700"
                                                >
                                                    Generate Reminders
                                                </button>
                                            </div>

                                            <div className="bg-white rounded-[3rem] p-10 border border-slate-100 shadow-xl flex flex-col">
                                                <div className="flex items-center justify-between mb-8">
                                                    <h4 className="text-xl font-black text-navy-royal uppercase italic tracking-tight flex items-center gap-3">
                                                        <BellIcon className="w-6 h-6 text-amber-500" />
                                                        Communication Hub
                                                    </h4>
                                                    <button
                                                        onClick={() => { setFormA(''); setFormB('All Students'); setActiveModal('notice'); }}
                                                        className="w-8 h-8 rounded-full bg-slate-900 text-white flex items-center justify-center hover:bg-amber-500"
                                                    >
                                                        <PlusIcon className="w-4 h-4" />
                                                    </button>
                                                </div>
                                                <div className="space-y-4 flex-grow overflow-y-auto max-h-60">
                                                    {notices.map((notice) => (
                                                        <div key={notice.id} className="p-5 bg-slate-50 rounded-2xl border border-transparent hover:border-slate-200 transition-all flex items-center justify-between">
                                                            <div>
                                                                <div className="text-[11px] font-black text-navy-royal uppercase">{notice.title}</div>
                                                                <div className="text-[8px] font-bold text-slate-400 uppercase tracking-widest mt-1 italic">{notice.audience}</div>
                                                            </div>
                                                            <span className="text-[8px] font-black text-amber-600 bg-amber-50 px-2 py-1 rounded uppercase tracking-widest">{notice.date}</span>
                                                        </div>
                                                    ))}
                                                </div>
                                            </div>

                                            <div className="lg:col-span-2 bg-slate-900 rounded-[3rem] p-8 text-white shadow-2xl">
                                                <div className="flex items-center justify-between mb-4">
                                                    <h4 className="text-sm font-black uppercase tracking-widest text-amber-500 flex items-center gap-3">
                                                        <TerminalIcon className="w-5 h-5" />
                                                        Deployment Registry ({buildVersion})
                                                    </h4>
                                                </div>
                                                <div className="font-mono text-[10px] space-y-2 opacity-80 max-h-36 overflow-y-auto custom-scrollbar">
                                                    {notifications.map((n, i) => (
                                                        <div key={i} className="flex gap-4">
                                                            <span className="text-amber-500/70">[{new Date().toLocaleTimeString()}]</span>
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
                                                <div key={i} onClick={() => showToast(`Allotment desk opened for ${b.block} (${b.rooms} occupied)`)} className="p-8 bg-slate-50 border border-slate-100 rounded-[2.5rem] hover:bg-white hover:shadow-2xl transition-all cursor-pointer">
                                                    <div className="flex justify-between items-start mb-6">
                                                        <div className={`w-12 h-12 rounded-2xl bg-white flex items-center justify-center ${b.color}`}>
                                                            <b.icon className="w-6 h-6" />
                                                        </div>
                                                        <div className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Active</div>
                                                    </div>
                                                    <h4 className="text-xl font-black text-navy-royal italic uppercase mb-2">{b.block}</h4>
                                                    <div className="text-xs font-bold text-slate-500">Occupancy: {b.rooms} • Mess: {b.mess}</div>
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
                                        className="bg-white rounded-[3rem] p-10 shadow-2xl border border-slate-100 h-full flex flex-col overflow-y-auto custom-scrollbar"
                                    >
                                        <div className="flex justify-between items-center mb-8">
                                            <div>
                                                <h3 className="text-3xl font-black text-navy-royal uppercase italic tracking-tight">Inventory & Asset Tracking</h3>
                                                <p className="text-[9px] font-black text-slate-400 uppercase tracking-widest italic mt-1">Smart Stock Management System</p>
                                            </div>
                                            <button onClick={() => { setFormA(''); setFormB(''); setActiveModal('po'); }} className="flex items-center gap-3 px-6 py-3 bg-slate-900 text-white rounded-xl font-black uppercase text-[10px] tracking-widest shadow-xl hover:bg-slate-800">
                                                <PlusIcon className="w-4 h-4" />
                                                New Purchase Order
                                            </button>
                                        </div>
                                        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                                            <div className="space-y-4">
                                                <h4 className="text-[11px] font-black text-navy-royal uppercase italic tracking-tight">Stock Alerts</h4>
                                                {inventoryAlerts.map((item) => (
                                                    <div key={item.id} className="p-6 rounded-3xl bg-slate-50 border border-slate-100 flex justify-between items-center">
                                                        <div>
                                                            <div className="text-[10px] font-black text-navy-royal uppercase">{item.item}</div>
                                                            <div className="text-[8px] font-bold text-slate-400 uppercase mt-1">Remaining: {item.stock}</div>
                                                        </div>
                                                        <span className={`text-[8px] font-black uppercase tracking-widest px-3 py-1 rounded-full ${item.status === 'Critical' ? 'bg-rose-100 text-rose-600' : item.status === 'Low' ? 'bg-amber-100 text-amber-600' : 'bg-emerald-100 text-emerald-600'}`}>
                                                            {item.status}
                                                        </span>
                                                    </div>
                                                ))}
                                            </div>
                                            <div className="p-8 bg-slate-50 rounded-[2.5rem] border border-slate-100">
                                                <h4 className="text-[11px] font-black text-navy-royal uppercase italic tracking-tight mb-6">Asset Distribution</h4>
                                                <div className="space-y-4">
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
                                        className="bg-white rounded-[3rem] p-10 shadow-2xl border border-slate-100 h-full flex flex-col overflow-y-auto custom-scrollbar"
                                    >
                                        <div className="flex justify-between items-center mb-8">
                                            <div>
                                                <h3 className="text-3xl font-black text-navy-royal uppercase italic tracking-tight">Alumni Network</h3>
                                                <p className="text-[9px] font-black text-slate-400 uppercase tracking-widest italic mt-1">Success Stories & Career Connect</p>
                                            </div>
                                            <button onClick={() => { setFormA(''); setFormB(''); setFormC(''); setActiveModal('alumni'); }} className="px-6 py-3 bg-cyan-600 text-white rounded-xl font-black uppercase text-[10px] tracking-widest shadow-xl hover:bg-cyan-700">Post Opportunity</button>
                                        </div>
                                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                                            {alumniList.map((a) => (
                                                <div key={a.id} className="p-8 bg-slate-50 border border-slate-100 rounded-[2.5rem] hover:bg-white hover:shadow-2xl transition-all">
                                                    <div className="w-14 h-14 rounded-full bg-cyan-100 flex items-center justify-center text-cyan-600 mb-6 font-black text-xl italic uppercase">{a.name[0]}</div>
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
                                        className="bg-white rounded-[3.5rem] p-10 embossed-heavy border border-white/50 h-full flex flex-col overflow-y-auto custom-scrollbar"
                                    >
                                        <div className="flex justify-between items-center mb-10">
                                            <div>
                                                <h3 className="text-3xl font-black text-navy-royal uppercase italic tracking-tight">Marketing Growth Hub</h3>
                                                <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mt-1">WhatsApp | Email | SMS Campaigns</p>
                                            </div>
                                            <button onClick={() => { setFormA(''); setFormB('WhatsApp'); setActiveModal('campaign'); }} className="flex items-center gap-3 px-8 py-4 bg-rose-600 text-white rounded-2xl font-black uppercase text-[10px] tracking-widest shadow-xl hover:scale-105 transition-all">
                                                <PlusIcon className="w-5 h-5" />
                                                New Campaign
                                            </button>
                                        </div>

                                        <div className="bg-slate-50 rounded-[3rem] p-10 border border-slate-100 flex-grow">
                                            <h4 className="text-sm font-black text-navy-royal uppercase italic tracking-tight mb-8">Campaign Performance</h4>
                                            <div className="space-y-4">
                                                {campaigns.map((camp) => (
                                                    <div key={camp.id} className="flex items-center justify-between p-6 bg-white rounded-3xl border border-slate-100 shadow-sm">
                                                        <div className="flex items-center gap-6">
                                                            <div className="p-4 bg-slate-50 rounded-2xl">
                                                                {camp.type === 'WhatsApp' ? <MessageSquareIcon className="w-5 h-5 text-emerald-500" /> : camp.type === 'Email' ? <MailIcon className="w-5 h-5 text-indigo-500" /> : <PhoneIcon className="w-5 h-5 text-rose-500" />}
                                                            </div>
                                                            <div>
                                                                <div className="text-sm font-black text-navy-royal tracking-tight uppercase italic">{camp.name}</div>
                                                                <div className="text-[9px] font-bold text-slate-400 uppercase tracking-widest">{camp.type} • {camp.sent.toLocaleString()} Units</div>
                                                            </div>
                                                        </div>
                                                        <div className="flex items-center gap-6">
                                                            <div className="text-lg font-black text-navy-royal">{camp.openRate}</div>
                                                            <span className={`px-4 py-1.5 rounded-full text-[8px] font-black uppercase tracking-widest ${camp.status === 'Completed' ? 'bg-emerald-100 text-emerald-600' : 'bg-indigo-100 text-indigo-600'}`}>{camp.status}</span>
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
                                        className="bg-white rounded-[3.5rem] p-10 embossed-heavy border border-white/50 h-full flex flex-col overflow-y-auto custom-scrollbar"
                                    >
                                        <div className="flex justify-between items-center mb-10">
                                            <div>
                                                <h3 className="text-3xl font-black text-navy-royal uppercase italic tracking-tight">Competitor Benchmarking</h3>
                                                <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mt-1">Growth & Ops Insights vs Top EdTechs</p>
                                            </div>
                                            <button onClick={handleExportAnalyticsCsv} className="flex items-center gap-3 px-8 py-4 bg-slate-900 text-white rounded-2xl font-black uppercase text-[10px] tracking-widest shadow-xl hover:bg-slate-800">
                                                <DownloadIcon className="w-5 h-5" />
                                                Full Report (CSV)
                                            </button>
                                        </div>
                                        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 mb-10">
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
                                                            </div>
                                                            <div className="text-[9px] font-black text-amber-500">+{item.v2w - item.comp}%</div>
                                                        </div>
                                                    </div>
                                                ))}
                                            </div>
                                            <div className="bg-indigo-950 rounded-[3rem] p-10 text-white shadow-2xl">
                                                <h4 className="text-[10px] font-black text-indigo-300 uppercase tracking-widest mb-4">AI CRM Forecast</h4>
                                                <div className="text-5xl font-black italic tracking-tighter mb-2">₹1.2M</div>
                                                <div className="text-[9px] font-black uppercase text-indigo-300/60 tracking-widest">Projected Monthly Payout</div>
                                            </div>
                                        </div>
                                    </motion.div>
                                )}

                                {activeTab === 'placement' && (
                                    <motion.div
                                        key="placement"
                                        initial={{ opacity: 0, scale: 0.95 }}
                                        animate={{ opacity: 1, scale: 1 }}
                                        className="bg-white rounded-[3.5rem] p-10 border border-slate-100 shadow-2xl h-full flex flex-col overflow-y-auto custom-scrollbar"
                                    >
                                        <div className="flex justify-between items-center mb-10">
                                            <div>
                                                <h3 className="text-3xl font-black text-navy-royal uppercase italic tracking-tight">Placement & Career Hub</h3>
                                                <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mt-1">Job-Guaranteed Programs & Hiring Network</p>
                                            </div>
                                            <button onClick={() => { setFormA(''); setFormB('Full Stack Pro'); setActiveModal('internship'); }} className="px-6 py-3 bg-indigo-600 text-white rounded-xl font-black uppercase text-[10px] tracking-widest shadow-xl hover:bg-indigo-700">Apply for Internship</button>
                                        </div>
                                        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
                                            <div className="grid grid-cols-2 gap-4">
                                                {['Google India', 'Amazon AWS', 'Microsoft RCE', 'TCS Prime', 'Wipro Next', 'Infosys Plus'].map((company, i) => (
                                                    <div key={i} className="p-6 bg-slate-50 border border-slate-100 rounded-3xl text-center font-black text-xs text-navy-royal uppercase">{company}</div>
                                                ))}
                                            </div>
                                            <div className="space-y-4">
                                                {[
                                                    { role: 'Full Stack Pro', status: 'Ready to Apply', color: 'bg-blue-500' },
                                                    { role: 'Data Scientist', status: '65% Progress', color: 'bg-emerald-500' },
                                                    { role: 'DevOps & AWS', status: 'Upcoming Prep', color: 'bg-rose-500' },
                                                ].map((track, i) => (
                                                    <div key={i} className="p-6 bg-slate-50 border border-slate-100 rounded-3xl flex items-center justify-between">
                                                        <div>
                                                            <div className="text-[10px] font-black text-navy-royal uppercase italic">{track.role}</div>
                                                            <div className="text-[8px] font-bold text-slate-400 uppercase mt-1">{track.status}</div>
                                                        </div>
                                                        <button
                                                            onClick={() => { setQuizTopic(track.role); setQuizAnswers({}); setQuizSubmitted(false); }}
                                                            className="px-4 py-2 bg-white rounded-xl text-[8px] font-black uppercase text-indigo-600 shadow-sm hover:bg-indigo-600 hover:text-white transition-all"
                                                        >
                                                            Start Prep
                                                        </button>
                                                    </div>
                                                ))}
                                            </div>
                                        </div>
                                    </motion.div>
                                )}

                                {activeTab === 'financials' && (
                                    <motion.div
                                        key="financials"
                                        initial={{ opacity: 0, scale: 1.02 }}
                                        animate={{ opacity: 1, scale: 1 }}
                                        className="bg-white rounded-[3.5rem] p-10 embossed-heavy border border-white/50 h-full flex flex-col overflow-y-auto custom-scrollbar"
                                    >
                                        <div className="flex justify-between items-center mb-10">
                                            <div>
                                                <h3 className="text-3xl font-black text-navy-royal uppercase italic tracking-tight">Economic Terminal</h3>
                                                <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mt-1">Earnings, Settlement & Gateway</p>
                                            </div>
                                            <div className="px-6 py-3 bg-emerald-50 rounded-2xl border border-emerald-100 text-[10px] font-black text-emerald-600 uppercase">Payouts: Daily Sync On</div>
                                        </div>

                                        <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
                                            <div className="bg-gradient-to-br from-indigo-700 via-indigo-800 to-navy-royal rounded-[3rem] p-12 text-white shadow-2xl">
                                                <CreditCardIcon className="w-10 h-10 text-white/40 mb-8" />
                                                <div className="text-[11px] font-black uppercase tracking-[0.3em] text-white/50 mb-3">Available Balance</div>
                                                <div className="text-5xl font-black tracking-tighter mb-10 italic">₹ {walletBalance.toLocaleString('en-IN')}</div>
                                                <div className="flex gap-4">
                                                    <button onClick={() => { setFormA('10000'); setActiveModal('withdraw'); }} className="px-8 py-4 bg-white text-indigo-900 rounded-2xl font-black uppercase text-[10px] tracking-widest shadow-xl hover:scale-105 transition-all">Withdraw Funds</button>
                                                    <button onClick={handleDownloadStatement} className="px-8 py-4 bg-white/10 border border-white/20 rounded-2xl font-black uppercase text-[10px] tracking-widest hover:bg-white/20">Statement</button>
                                                </div>
                                            </div>
                                            <div className="space-y-6">
                                                <div className="p-8 bg-slate-50 rounded-[2.5rem] border border-slate-100">
                                                    <div className="text-[9px] font-black uppercase text-slate-400 tracking-widest mb-2">Conversion Rate</div>
                                                    <div className="text-4xl font-black text-navy-royal tracking-tighter">18.2%</div>
                                                </div>
                                                <div className="p-8 bg-slate-50 rounded-[2.5rem] border border-slate-100">
                                                    <div className="text-[9px] font-black uppercase text-slate-400 tracking-widest mb-2">Settlement Gateway</div>
                                                    <div className="text-lg font-black text-navy-royal">Razorpay • T+1 Active</div>
                                                </div>
                                            </div>
                                        </div>
                                    </motion.div>
                                )}

                                {activeTab === 'hrms' && (
                                    <motion.div
                                        key="hrms"
                                        initial={{ opacity: 0, x: 20 }}
                                        animate={{ opacity: 1, x: 0 }}
                                        className="bg-white rounded-[3rem] p-10 shadow-2xl border border-slate-100 h-full flex flex-col overflow-y-auto custom-scrollbar"
                                    >
                                        <div className="flex justify-between items-center mb-8">
                                            <div>
                                                <h3 className="text-3xl font-black text-navy-royal uppercase italic tracking-tight">ManVue HRMS Suite</h3>
                                                <p className="text-[9px] font-black text-slate-400 uppercase tracking-widest italic mt-1">Personnel Management & Administrative Ops</p>
                                            </div>
                                        </div>
                                        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                                            {[
                                                { label: 'Onboarding', icon: ZapIcon, color: 'text-emerald-500', desc: 'Seamless new hire induction', count: '14 Pending' },
                                                { label: 'Payroll', icon: WalletIcon, color: 'text-indigo-600', desc: 'Auto-salary & compliance', count: '₹ 12.4L Hub' },
                                                { label: 'Attendance', icon: ClockIcon, color: 'text-blue-500', desc: 'Biometric & Leave sync', count: '94% Today' },
                                            ].map((m, i) => (
                                                <div key={i} onClick={() => showToast(`Opened ManVue ${m.label} workflow (${m.count})`)} className="p-8 bg-slate-50 border border-slate-100 rounded-[2.5rem] hover:bg-white hover:shadow-xl transition-all cursor-pointer">
                                                    <m.icon className={`w-8 h-8 ${m.color} mb-4`} />
                                                    <h4 className="text-xl font-black text-navy-royal uppercase italic">{m.label}</h4>
                                                    <p className="text-xs text-slate-500 mt-1">{m.desc}</p>
                                                    <div className="text-[10px] font-black text-navy-royal uppercase mt-4">{m.count}</div>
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

            {/* Interactive Quiz / Prep Modal */}
            {quizTopic && (
                <div className="fixed inset-0 z-[110] bg-slate-900/60 backdrop-blur-sm flex items-center justify-center p-4">
                    <div className="bg-white rounded-3xl max-w-lg w-full p-6 shadow-2xl">
                        <div className="flex justify-between items-center mb-4">
                            <h3 className="text-lg font-black text-navy-royal uppercase">{quizTopic} Assessment</h3>
                            <button onClick={() => setQuizTopic(null)}><XIcon className="w-5 h-5 text-slate-400" /></button>
                        </div>
                        <div className="space-y-4">
                            {QUIZ_QUESTIONS.default.map((item, qIdx) => (
                                <div key={qIdx} className="p-4 bg-slate-50 rounded-2xl">
                                    <p className="text-sm font-bold text-navy-royal mb-3">{qIdx + 1}. {item.q}</p>
                                    <div className="space-y-2">
                                        {item.options.map((opt, oIdx) => (
                                            <button
                                                key={oIdx}
                                                onClick={() => setQuizAnswers(prev => ({ ...prev, [qIdx]: oIdx }))}
                                                className={`w-full text-left px-3 py-2 rounded-xl text-xs font-semibold border transition-all ${
                                                    quizSubmitted
                                                        ? oIdx === item.answer
                                                            ? 'bg-emerald-100 border-emerald-500 text-emerald-800'
                                                            : quizAnswers[qIdx] === oIdx
                                                                ? 'bg-rose-100 border-rose-400 text-rose-800'
                                                                : 'bg-white border-slate-200'
                                                        : quizAnswers[qIdx] === oIdx
                                                            ? 'bg-amber-500 text-white border-amber-500'
                                                            : 'bg-white border-slate-200 hover:bg-slate-100'
                                                }`}
                                            >
                                                {opt}
                                            </button>
                                        ))}
                                    </div>
                                </div>
                            ))}
                        </div>
                        <div className="mt-5 flex justify-between items-center">
                            {quizSubmitted ? (
                                <span className="text-sm font-black text-emerald-600">
                                    Score: {QUIZ_QUESTIONS.default.filter((q, idx) => quizAnswers[idx] === q.answer).length} / {QUIZ_QUESTIONS.default.length}
                                </span>
                            ) : <span className="text-xs text-slate-400">Select an option for each question</span>}
                            <button
                                onClick={() => setQuizSubmitted(true)}
                                className="px-5 py-2.5 bg-navy-royal text-white rounded-xl text-xs font-black uppercase"
                            >
                                Submit Answers
                            </button>
                        </div>
                    </div>
                </div>
            )}

            {/* Digital Library Reader Modal */}
            {activeBook && (
                <div className="fixed inset-0 z-[110] bg-slate-900/60 backdrop-blur-sm flex items-center justify-center p-4">
                    <div className="bg-white rounded-3xl max-w-lg w-full p-6 shadow-2xl">
                        <div className="flex justify-between items-center mb-3">
                            <div>
                                <h3 className="text-xl font-black text-navy-royal">{activeBook.title}</h3>
                                <p className="text-xs text-slate-500">{activeBook.author}</p>
                            </div>
                            <button onClick={() => setActiveBook(null)}><XIcon className="w-5 h-5 text-slate-400" /></button>
                        </div>
                        <p className="text-sm text-slate-700 leading-relaxed bg-slate-50 p-4 rounded-2xl mb-4">{activeBook.summary}</p>
                        <div className="flex justify-end gap-2">
                            <button
                                onClick={() => {
                                    downloadTextFile(`${activeBook.title.toLowerCase().replace(/\s+/g, '-')}-notes.txt`, `${activeBook.title} (${activeBook.author})\n\n${activeBook.summary}`);
                                    showToast(`Downloaded notes for ${activeBook.title}`);
                                }}
                                className="px-4 py-2 bg-indigo-600 text-white rounded-xl text-xs font-bold"
                            >
                                Export Study Notes
                            </button>
                        </div>
                    </div>
                </div>
            )}

            {/* Workspace Brand Settings Modal */}
            {showSettingsModal && (
                <div className="fixed inset-0 z-[110] bg-slate-900/60 backdrop-blur-sm flex items-center justify-center p-4">
                    <div className="bg-white rounded-3xl max-w-md w-full p-6 shadow-2xl">
                        <div className="flex justify-between items-center mb-4">
                            <h3 className="text-lg font-black text-navy-royal uppercase">Portal Configuration</h3>
                            <button onClick={() => setShowSettingsModal(false)}><XIcon className="w-5 h-5 text-slate-400" /></button>
                        </div>
                        <label className="block text-xs font-bold text-slate-500 mb-1">Portal Brand Name</label>
                        <input
                            value={brandName}
                            onChange={(e) => setBrandName(e.target.value)}
                            className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-sm font-bold mb-4"
                        />
                        <button
                            onClick={() => { setShowSettingsModal(false); showToast(`Saved portal brand: ${brandName}`); }}
                            className="w-full py-3 bg-amber-500 text-white rounded-xl font-black text-xs uppercase"
                        >
                            Save Configuration
                        </button>
                    </div>
                </div>
            )}

            {/* Contextual Action Modals */}
            {activeModal && (
                <div className="fixed inset-0 z-[110] bg-slate-900/60 backdrop-blur-sm flex items-center justify-center p-4">
                    <div className="bg-white rounded-3xl max-w-md w-full p-6 shadow-2xl">
                        <div className="flex justify-between items-center mb-4">
                            <h3 className="text-lg font-black text-navy-royal uppercase">
                                {activeModal === 'lead' && 'Add CRM Lead'}
                                {activeModal === 'lesson' && 'Add Batch Lesson Plan'}
                                {activeModal === 'attendance' && 'Faculty Attendance Register'}
                                {activeModal === 'evaluations' && 'Pending Student Evaluations'}
                                {activeModal === 'notice' && 'Broadcast Notice'}
                                {activeModal === 'po' && 'New Purchase Order'}
                                {activeModal === 'alumni' && 'Post Alumni Story'}
                                {activeModal === 'campaign' && 'Launch Growth Campaign'}
                                {activeModal === 'internship' && 'Apply for Internship Track'}
                                {activeModal === 'withdraw' && 'Withdraw Settlement Funds'}
                                {activeModal === 'driver' && 'Route-42 Driver Dispatch'}
                                {activeModal === 'slot' && `Schedule Day ${(selectedSlotDay % 31) + 1}`}
                            </h3>
                            <button onClick={() => setActiveModal(null)}><XIcon className="w-5 h-5 text-slate-400" /></button>
                        </div>

                        {activeModal === 'lead' && (
                            <div className="space-y-3">
                                <input placeholder="Student Name" value={formA} onChange={e => setFormA(e.target.value)} className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-sm" />
                                <input placeholder="Email Address" value={formB} onChange={e => setFormB(e.target.value)} className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-sm" />
                                <input placeholder="Target Course" value={formC} onChange={e => setFormC(e.target.value)} className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-sm" />
                                <button
                                    onClick={() => {
                                        if (!formA.trim()) return;
                                        setActiveStudents(prev => [{ id: String(Date.now()), name: formA.trim(), email: formB.trim() || 'lead@veda2win.in', phone: '+91-98100-99001', course: formC || 'UPSC Foundation', joined: new Date().toISOString().slice(0, 10), status: 'Trial', progress: 5, lastContact: 'Just added' }, ...prev]);
                                        setActiveModal(null);
                                        showToast(`Added CRM lead: ${formA}`);
                                    }}
                                    className="w-full py-3 bg-rose-600 text-white rounded-xl font-black text-xs uppercase"
                                >
                                    Save Lead
                                </button>
                            </div>
                        )}

                        {activeModal === 'lesson' && (
                            <div className="space-y-3">
                                <input placeholder="Batch Name (e.g. UPSC GS-II)" value={formA} onChange={e => setFormA(e.target.value)} className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-sm" />
                                <input placeholder="Unit / Module Topic" value={formB} onChange={e => setFormB(e.target.value)} className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-sm" />
                                <button
                                    onClick={() => {
                                        if (!formA.trim()) return;
                                        setBatches(prev => [{ id: String(Date.now()), name: formA.trim(), students: 45, progress: formB.trim() || 'Unit 1 Intro', status: 'Scheduled', presentCount: 45 }, ...prev]);
                                        setActiveModal(null);
                                        showToast(`Created lesson plan for ${formA}`);
                                    }}
                                    className="w-full py-3 bg-slate-900 text-white rounded-xl font-black text-xs uppercase"
                                >
                                    Add Lesson Plan
                                </button>
                            </div>
                        )}

                        {activeModal === 'attendance' && (
                            <div className="space-y-3">
                                {batches.map(b => (
                                    <div key={b.id} className="flex items-center justify-between p-3 bg-slate-50 rounded-xl">
                                        <div>
                                            <div className="text-xs font-black text-navy-royal">{b.name}</div>
                                            <div className="text-[10px] text-slate-500">{b.presentCount} / {b.students} present</div>
                                        </div>
                                        <div className="flex gap-2">
                                            <button onClick={() => setBatches(prev => prev.map(x => x.id === b.id ? { ...x, presentCount: Math.max(0, x.presentCount - 1) } : x))} className="px-2.5 py-1 bg-white rounded-lg border text-xs font-bold">-</button>
                                            <button onClick={() => setBatches(prev => prev.map(x => x.id === b.id ? { ...x, presentCount: Math.min(x.students, x.presentCount + 1) } : x))} className="px-2.5 py-1 bg-indigo-600 text-white rounded-lg text-xs font-bold">+</button>
                                        </div>
                                    </div>
                                ))}
                                <button onClick={() => { setActiveModal(null); showToast('Attendance register saved.'); }} className="w-full py-3 bg-indigo-600 text-white rounded-xl font-black text-xs uppercase">Save Attendance</button>
                            </div>
                        )}

                        {activeModal === 'evaluations' && (
                            <div className="space-y-3">
                                {activeStudents.slice(0, 3).map(s => (
                                    <div key={s.id} className="flex items-center justify-between p-3 bg-slate-50 rounded-xl">
                                        <div>
                                            <div className="text-xs font-black text-navy-royal">{s.name}</div>
                                            <div className="text-[10px] text-slate-500">{s.course} • Progress {s.progress}%</div>
                                        </div>
                                        <button
                                            onClick={() => {
                                                setActiveStudents(prev => prev.map(st => st.id === s.id ? { ...st, progress: Math.min(100, st.progress + 10) } : st));
                                                showToast(`Evaluated & boosted ${s.name}`);
                                            }}
                                            className="px-3 py-1.5 bg-amber-500 text-white rounded-lg text-[10px] font-black uppercase"
                                        >
                                            Approve +10%
                                        </button>
                                    </div>
                                ))}
                            </div>
                        )}

                        {activeModal === 'notice' && (
                            <div className="space-y-3">
                                <input placeholder="Notice Headline" value={formA} onChange={e => setFormA(e.target.value)} className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-sm" />
                                <input placeholder="Target Audience" value={formB} onChange={e => setFormB(e.target.value)} className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-sm" />
                                <button
                                    onClick={() => {
                                        if (!formA.trim()) return;
                                        setNotices(prev => [{ id: String(Date.now()), title: formA.trim(), audience: formB.trim() || 'All Students', date: 'Today' }, ...prev]);
                                        setActiveModal(null);
                                        showToast(`Notice posted: ${formA}`);
                                    }}
                                    className="w-full py-3 bg-amber-500 text-white rounded-xl font-black text-xs uppercase"
                                >
                                    Publish Notice
                                </button>
                            </div>
                        )}

                        {activeModal === 'po' && (
                            <div className="space-y-3">
                                <input placeholder="Item Name" value={formA} onChange={e => setFormA(e.target.value)} className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-sm" />
                                <input placeholder="Quantity (e.g. 50 Bundles)" value={formB} onChange={e => setFormB(e.target.value)} className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-sm" />
                                <button
                                    onClick={() => {
                                        if (!formA.trim()) return;
                                        setInventoryAlerts(prev => [{ id: String(Date.now()), item: formA.trim(), stock: formB.trim() || '25 Units', status: 'Good' }, ...prev]);
                                        setActiveModal(null);
                                        showToast(`Purchase order logged for ${formA}`);
                                    }}
                                    className="w-full py-3 bg-slate-900 text-white rounded-xl font-black text-xs uppercase"
                                >
                                    Submit PO
                                </button>
                            </div>
                        )}

                        {activeModal === 'alumni' && (
                            <div className="space-y-3">
                                <input placeholder="Alumni Name" value={formA} onChange={e => setFormA(e.target.value)} className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-sm" />
                                <input placeholder="Role / Opportunity" value={formB} onChange={e => setFormB(e.target.value)} className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-sm" />
                                <textarea placeholder="Message or hiring link details..." value={formC} onChange={e => setFormC(e.target.value)} className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-sm" rows={3} />
                                <button
                                    onClick={() => {
                                        if (!formA.trim()) return;
                                        setAlumniList(prev => [{ id: String(Date.now()), name: formA.trim(), batch: '2024', status: formB.trim() || 'Mentor', quote: formC.trim() || 'Open for referrals.' }, ...prev]);
                                        setActiveModal(null);
                                        showToast(`Posted alumni update from ${formA}`);
                                    }}
                                    className="w-full py-3 bg-cyan-600 text-white rounded-xl font-black text-xs uppercase"
                                >
                                    Post to Network
                                </button>
                            </div>
                        )}

                        {activeModal === 'campaign' && (
                            <div className="space-y-3">
                                <input placeholder="Campaign Name" value={formA} onChange={e => setFormA(e.target.value)} className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-sm" />
                                <select value={formB} onChange={e => setFormB(e.target.value)} className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-sm">
                                    <option value="WhatsApp">WhatsApp</option>
                                    <option value="Email">Email</option>
                                    <option value="SMS">SMS</option>
                                </select>
                                <button
                                    onClick={() => {
                                        if (!formA.trim()) return;
                                        setCampaigns(prev => [{ id: String(Date.now()), name: formA.trim(), type: (formB as Campaign['type']) || 'WhatsApp', sent: 1500, openRate: '68%', status: 'Running' }, ...prev]);
                                        setActiveModal(null);
                                        showToast(`Campaign launched: ${formA}`);
                                    }}
                                    className="w-full py-3 bg-rose-600 text-white rounded-xl font-black text-xs uppercase"
                                >
                                    Launch Campaign
                                </button>
                            </div>
                        )}

                        {activeModal === 'internship' && (
                            <div className="space-y-3">
                                <input placeholder="Candidate Full Name" value={formA} onChange={e => setFormA(e.target.value)} className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-sm" />
                                <input placeholder="Preferred Track" value={formB} onChange={e => setFormB(e.target.value)} className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-sm" />
                                <button
                                    onClick={() => {
                                        if (!formA.trim()) return;
                                        setActiveModal(null);
                                        showToast(`Internship application received for ${formA} (${formB})`);
                                    }}
                                    className="w-full py-3 bg-indigo-600 text-white rounded-xl font-black text-xs uppercase"
                                >
                                    Submit Application
                                </button>
                            </div>
                        )}

                        {activeModal === 'withdraw' && (
                            <div className="space-y-3">
                                <p className="text-xs text-slate-500">Available balance: ₹ {walletBalance.toLocaleString('en-IN')}</p>
                                <input type="number" value={formA} onChange={e => setFormA(e.target.value)} className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-sm font-bold" />
                                <button
                                    onClick={() => {
                                        const amt = Math.min(walletBalance, Math.max(0, Number(formA) || 0));
                                        if (amt <= 0) return;
                                        setWalletBalance(prev => prev - amt);
                                        setActiveModal(null);
                                        showToast(`Initiated IMPS payout of ₹${amt.toLocaleString('en-IN')}.`);
                                    }}
                                    className="w-full py-3 bg-indigo-600 text-white rounded-xl font-black text-xs uppercase"
                                >
                                    Confirm Withdrawal
                                </button>
                            </div>
                        )}

                        {activeModal === 'driver' && (
                            <div className="space-y-4">
                                <div className="p-4 bg-slate-50 rounded-2xl">
                                    <div className="font-black text-navy-royal text-sm">Rajesh Kumar (Route-42)</div>
                                    <div className="text-xs text-slate-500 mt-1">Phone: +91-98111-42042 • Bus: DL-01-PC-4210</div>
                                </div>
                                <a href="tel:+919811142042" onClick={() => { setActiveModal(null); showToast('Dialing Route-42 Driver...'); }} className="block text-center w-full py-3 bg-emerald-600 text-white rounded-xl font-black text-xs uppercase">
                                    Place Voice Call
                                </a>
                            </div>
                        )}

                        {activeModal === 'slot' && (
                            <div className="space-y-3">
                                <input placeholder="Session title (leave blank to clear)" value={slotLabelInput} onChange={e => setSlotLabelInput(e.target.value)} className="w-full px-4 py-2.5 rounded-xl border border-slate-200 text-sm" />
                                <button
                                    onClick={() => {
                                        setTimetableSlots(prev => {
                                            const next = { ...prev };
                                            if (slotLabelInput.trim()) next[selectedSlotDay] = slotLabelInput.trim();
                                            else delete next[selectedSlotDay];
                                            return next;
                                        });
                                        setActiveModal(null);
                                        showToast('Timetable slot updated.');
                                    }}
                                    className="w-full py-3 bg-emerald-600 text-white rounded-xl font-black text-xs uppercase"
                                >
                                    Save Slot
                                </button>
                            </div>
                        )}
                    </div>
                </div>
            )}
        </div>
    );
};
