import React, { useState, useEffect, useCallback } from 'react';
import {
    ClockIcon, CalendarIcon, UsersIcon, UserCircleIcon, MegaphoneIcon,
    UserPlusIcon, TrendingUpIcon, MoneyIcon, BriefcaseIcon, FileTextIcon,
    SparklesIcon, ChatIcon, SearchIcon, ReceiptIcon,
    MonitorIcon, LayersIcon, MapPinIcon, PlusIcon, Trash2Icon, XIcon, CheckCircleIcon
} from './icons';
import { LeaveRequestModal } from './LeaveRequestModal';
import { TeamMemberDetailModal } from './TeamMemberDetailModal';
import { generateContent } from '../services/geminiService';
import { GEMINI_MODEL_FLASH } from '../constants';
import type { TeamMember, Candidate, PerformanceGoal, PayrollEntry } from '../types';

interface ExpenseClaim {
    id: string;
    date: string;
    category: string;
    amount: string;
    status: 'Pending' | 'Approved' | 'Rejected';
    description: string;
}

interface Asset {
    id: string;
    name: string;
    type: string;
    serialNumber: string;
    assignedTo: string;
    status: 'In Use' | 'Available' | 'Maintenance';
}

interface TimesheetEntry {
    id: string;
    project: string;
    task: string;
    hours: number;
    date: string;
}

interface Ticket {
    id: string;
    subject: string;
    priority: 'High' | 'Medium' | 'Low';
    status: 'Open' | 'Closed';
    created: string;
}

interface ZippiMessage {
    id: string;
    sender: 'Sarah (HR)' | 'Genie AI' | 'You';
    text: string;
}

const leaveBalances = [
    { type: 'Annual Leave', balance: 15, unit: 'days' },
    { type: 'Sick Leave', balance: 10, unit: 'days' },
    { type: 'Privilege Leave', balance: 18, unit: 'days' },
];

const teamMembers: TeamMember[] = [
    { id: 1, name: 'Alex Johnson', role: 'Frontend Developer', avatar: '', email: 'alex.j@example.com', joinDate: '2022-08-15', status: 'working' },
    { id: 2, name: 'Brenda Smith', role: 'Backend Developer', avatar: '', email: 'brenda.s@example.com', joinDate: '2021-05-20', status: 'available' },
    { id: 3, name: 'Charlie Brown', role: 'UI/UX Designer', avatar: '', email: 'charlie.b@example.com', joinDate: '2023-01-10', status: 'on_leave' },
    { id: 4, name: 'Diana Prince', role: 'Product Manager', avatar: '', email: 'diana.p@example.com', joinDate: '2020-11-01', status: 'available' },
    { id: 5, name: 'Ethan Hunt', role: 'QA Engineer', avatar: '', email: 'ethan.h@example.com', joinDate: '2022-10-03', status: 'working' },
];

const announcements = [
    { id: 1, title: 'Annual Appraisal Cycle Open', date: '2024-07-20', snippet: 'Self-assessments are now live. Please complete by EOD Friday.' },
    { id: 2, title: 'New Work From Home Policy', date: '2024-07-18', snippet: 'We have updated our remote work guidelines to offer more flexibility.' },
    { id: 3, title: 'Townhall Meeting', date: '2024-07-15', snippet: 'Join us for the quarterly townhall this Wednesday at 4 PM.' },
];

const INITIAL_CANDIDATES: Candidate[] = [
    { id: 'c1', name: 'Sarah Connor', role: 'Senior React Dev', stage: 'Interview', rating: 4.5, appliedDate: '2024-07-10' },
    { id: 'c2', name: 'John Doe', role: 'Product Designer', stage: 'Applied', rating: 4.0, appliedDate: '2024-07-22' },
    { id: 'c3', name: 'Emily Blunt', role: 'Marketing Manager', stage: 'Offer', rating: 5, appliedDate: '2024-06-28' },
    { id: 'c4', name: 'Michael Scott', role: 'Sales Lead', stage: 'Screening', rating: 3, appliedDate: '2024-07-15' },
];

const INITIAL_GOALS: PerformanceGoal[] = [
    { id: 'g1', title: 'Launch Mobile App v2.0', progress: 85, dueDate: '2024-08-30', status: 'On Track' },
    { id: 'g2', title: 'Hire 3 Backend Engineers', progress: 33, dueDate: '2024-09-15', status: 'At Risk' },
    { id: 'g3', title: 'Complete Leadership Training', progress: 100, dueDate: '2024-07-01', status: 'Completed' },
];

const PAYROLL_HISTORY: PayrollEntry[] = [
    { id: 'p1', month: 'June', year: 2024, netPay: '₹ 85,400', status: 'Paid', downloadUrl: 'payslip-june-2024' },
    { id: 'p2', month: 'May', year: 2024, netPay: '₹ 85,400', status: 'Paid', downloadUrl: 'payslip-may-2024' },
    { id: 'p3', month: 'April', year: 2024, netPay: '₹ 82,000', status: 'Paid', downloadUrl: 'payslip-april-2024' },
    { id: 'p4', month: 'March', year: 2024, netPay: '₹ 82,000', status: 'Paid', downloadUrl: 'payslip-march-2024' },
];

const INITIAL_EXPENSES: ExpenseClaim[] = [
    { id: 'e1', date: '2024-07-20', category: 'Travel', amount: '₹ 4,500', status: 'Approved', description: 'Client visit to Mumbai' },
    { id: 'e2', date: '2024-07-22', category: 'Meals', amount: '₹ 1,200', status: 'Pending', description: 'Team lunch' },
];

const assetsList: Asset[] = [
    { id: 'a1', name: 'MacBook Pro 16"', type: 'Laptop', serialNumber: 'FVFX1234', assignedTo: 'Sandeep', status: 'In Use' },
    { id: 'a2', name: 'Dell 27" 4K Monitor', type: 'Monitor', serialNumber: 'DL98765', assignedTo: 'Sandeep', status: 'In Use' },
];

const INITIAL_TICKETS: Ticket[] = [
    { id: 't1', subject: 'VPN Access Issue', priority: 'High', status: 'Open', created: '2024-07-24' },
    { id: 't2', subject: 'New Mouse Request', priority: 'Low', status: 'Closed', created: '2024-07-10' },
];

const INITIAL_TIMESHEETS: TimesheetEntry[] = [
    { id: 'ts1', project: 'Website Redesign', task: 'Homepage UI', hours: 4.5, date: '2024-07-24' },
    { id: 'ts2', project: 'API Integration', task: 'Gateway Setup', hours: 3.0, date: '2024-07-24' },
];

const downloadText = (filename: string, body: string) => {
    const blob = new Blob([body], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
};

const AttendanceWidget: React.FC = () => {
    const [isClockedIn, setIsClockedIn] = useState(false);
    const [clockInTime, setClockInTime] = useState<Date | null>(null);
    const [elapsedTime, setElapsedTime] = useState('00:00:00');

    const formatElapsedTime = useCallback(() => {
        if (!clockInTime) return '00:00:00';
        const diff = Date.now() - clockInTime.getTime();
        const hours = Math.floor(diff / (1000 * 60 * 60));
        const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
        const seconds = Math.floor((diff % (1000 * 60)) / 1000);
        return `${String(hours).padStart(2, '0')}:${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`;
    }, [clockInTime]);

    useEffect(() => {
        let interval: ReturnType<typeof setInterval> | null = null;
        if (isClockedIn) {
            interval = setInterval(() => setElapsedTime(formatElapsedTime()), 1000);
        }
        return () => { if (interval) clearInterval(interval); };
    }, [isClockedIn, formatElapsedTime]);

    const handleClockToggle = () => {
        if (isClockedIn) {
            setIsClockedIn(false);
            setClockInTime(null);
            setElapsedTime('00:00:00');
        } else {
            setIsClockedIn(true);
            setClockInTime(new Date());
        }
    };

    return (
        <div className="bg-white rounded-2xl p-6 shadow-lg border border-border-primary relative overflow-hidden group">
            <h3 className="font-bold text-primary mb-6 flex items-center text-lg">
                <ClockIcon className="w-5 h-5 mr-2 text-indigo-600" /> Time & Attendance
            </h3>
            <div className="text-center p-6 bg-slate-50 rounded-2xl border border-slate-100">
                <p className="text-xs font-bold text-secondary uppercase tracking-widest mb-2">Current Session</p>
                <div className={`text-4xl font-black font-mono my-2 ${isClockedIn ? 'text-green-600' : 'text-slate-400'}`}>
                    {elapsedTime}
                </div>
                {isClockedIn && clockInTime && (
                    <div className="flex items-center justify-center gap-1 mt-2">
                        <MapPinIcon className="w-3 h-3 text-secondary" />
                        <p className="text-xs text-secondary">Punched in at {clockInTime.toLocaleTimeString()}</p>
                    </div>
                )}
            </div>
            <button
                onClick={handleClockToggle}
                className={`w-full mt-6 py-4 font-bold text-white rounded-xl transition-all shadow-lg active:scale-95 ${isClockedIn ? 'bg-red-500 hover:bg-red-600 shadow-red-200' : 'bg-indigo-600 hover:bg-indigo-700 shadow-indigo-200'}`}
            >
                {isClockedIn ? 'Punch Out' : 'Punch In'}
            </button>
        </div>
    );
};

const LeaveWidget: React.FC<{ onModalOpen: () => void }> = ({ onModalOpen }) => (
    <div className="bg-white rounded-2xl p-6 shadow-lg border border-border-primary">
        <div className="flex justify-between items-center mb-6">
            <h3 className="font-bold text-primary flex items-center text-lg"><CalendarIcon className="w-5 h-5 mr-2 text-orange-500" /> Leave Balance</h3>
            <button onClick={onModalOpen} className="text-xs font-bold text-orange-600 bg-orange-50 px-3 py-1.5 rounded-lg hover:bg-orange-100 transition-colors">Apply Leave</button>
        </div>
        <div className="space-y-3">
            {leaveBalances.map(leave => (
                <div key={leave.type} className="flex justify-between items-center bg-slate-50 p-4 rounded-xl border border-slate-100">
                    <span className="text-sm font-medium text-primary">{leave.type}</span>
                    <span className="font-black text-lg text-primary">{leave.balance} <span className="text-[10px] font-bold text-secondary uppercase">Days</span></span>
                </div>
            ))}
        </div>
    </div>
);

const EmployeeDirectory: React.FC<{ onSelect: (m: TeamMember) => void }> = ({ onSelect }) => {
    const [search, setSearch] = useState('');
    const filtered = teamMembers.filter(m =>
        m.name.toLowerCase().includes(search.toLowerCase()) ||
        m.role.toLowerCase().includes(search.toLowerCase())
    );

    return (
        <div className="animate-in fade-in slide-in-from-bottom-4 duration-500">
            <div className="flex flex-wrap justify-between items-center gap-4 mb-8">
                <div>
                    <h2 className="text-2xl font-bold text-primary">Employee Directory</h2>
                    <p className="text-secondary text-sm">View and manage your team members.</p>
                </div>
                <div className="relative">
                    <SearchIcon className="w-4 h-4 text-tertiary absolute left-3 top-1/2 -translate-y-1/2" />
                    <input
                        type="text"
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                        placeholder="Search employees..."
                        className="pl-9 pr-4 py-2.5 bg-white border border-border-primary rounded-xl text-sm font-medium w-64 shadow-sm"
                    />
                </div>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
                {filtered.map(member => (
                    <button
                        key={member.id}
                        onClick={() => onSelect(member)}
                        className="flex flex-col items-center p-6 tile-3d-front bg-white transition-all group relative overflow-hidden colourful-card-indigo"
                    >
                        <div className="w-20 h-20 bg-white rounded-full flex items-center justify-center mb-4 shadow-xl z-10 border-4 border-white">
                            <span className="text-2xl font-bold text-indigo-600 icon-embossed">{member.name.charAt(0)}</span>
                        </div>
                        <p className="font-bold text-base text-primary group-hover:text-indigo-700 z-10 uppercase italic">{member.name}</p>
                        <p className="text-[10px] font-black text-secondary uppercase tracking-widest mt-1 z-10 opacity-70 italic">{member.role}</p>
                        <span className={`mt-4 px-3 py-1 rounded-full text-[9px] font-black uppercase tracking-widest z-10 shadow-sm border border-white ${
                            member.status === 'working' ? 'bg-green-100 text-green-700' :
                            member.status === 'on_leave' ? 'bg-amber-100 text-amber-700' : 'bg-slate-100 text-slate-600'
                        }`}>
                            {member.status.replace('_', ' ')}
                        </span>
                    </button>
                ))}
            </div>
        </div>
    );
};

const ExpensesView: React.FC<{ onToast: (m: string) => void }> = ({ onToast }) => {
    const [claims, setClaims] = useState<ExpenseClaim[]>(INITIAL_EXPENSES);
    const [showForm, setShowForm] = useState(false);
    const [category, setCategory] = useState('Travel');
    const [amount, setAmount] = useState('');
    const [desc, setDesc] = useState('');

    const addClaim = (e: React.FormEvent) => {
        e.preventDefault();
        if (!amount.trim() || !desc.trim()) return;
        setClaims(prev => [{
            id: `e-${Date.now()}`,
            date: new Date().toISOString().slice(0, 10),
            category,
            amount: amount.startsWith('₹') ? amount : `₹ ${amount}`,
            status: 'Pending',
            description: desc.trim()
        }, ...prev]);
        setAmount('');
        setDesc('');
        setShowForm(false);
        onToast('Expense claim submitted.');
    };

    return (
        <div className="animate-in fade-in slide-in-from-bottom-4 duration-500">
            <div className="flex justify-between items-center mb-6">
                <div>
                    <h2 className="text-2xl font-bold text-primary">Expense Claims</h2>
                    <p className="text-secondary text-sm">Manage reimbursements and travel expenses.</p>
                </div>
                <button onClick={() => setShowForm(!showForm)} className="bg-primary text-white px-5 py-2.5 rounded-xl text-sm font-bold shadow-lg flex items-center">
                    <PlusIcon className="w-4 h-4 mr-2" /> New Claim
                </button>
            </div>
            {showForm && (
                <form onSubmit={addClaim} className="bg-white p-5 rounded-2xl border border-border-primary mb-6 grid grid-cols-1 md:grid-cols-4 gap-3">
                    <select value={category} onChange={e => setCategory(e.target.value)} className="px-3 py-2 rounded-xl border border-slate-200 text-sm">
                        <option value="Travel">Travel</option>
                        <option value="Meals">Meals</option>
                        <option value="Software">Software</option>
                    </select>
                    <input value={amount} onChange={e => setAmount(e.target.value)} placeholder="Amount (e.g. 2400)" className="px-3 py-2 rounded-xl border border-slate-200 text-sm" required />
                    <input value={desc} onChange={e => setDesc(e.target.value)} placeholder="Description" className="px-3 py-2 rounded-xl border border-slate-200 text-sm" required />
                    <button type="submit" className="bg-indigo-600 text-white rounded-xl font-bold text-sm px-4 py-2">Submit Claim</button>
                </form>
            )}
            <div className="bg-white rounded-2xl border border-border-primary overflow-hidden shadow-sm">
                <table className="w-full text-sm text-left">
                    <thead className="bg-slate-50 text-secondary font-bold uppercase text-xs">
                        <tr>
                            <th className="px-6 py-4">Date</th>
                            <th className="px-6 py-4">Category</th>
                            <th className="px-6 py-4">Description</th>
                            <th className="px-6 py-4">Amount</th>
                            <th className="px-6 py-4">Status</th>
                            <th className="px-6 py-4 text-right">Actions</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-border-primary">
                        {claims.map(exp => (
                            <tr key={exp.id} className="hover:bg-hover-subtle">
                                <td className="px-6 py-4 text-primary font-medium">{new Date(exp.date).toLocaleDateString()}</td>
                                <td className="px-6 py-4 text-secondary">{exp.category}</td>
                                <td className="px-6 py-4 text-secondary">{exp.description}</td>
                                <td className="px-6 py-4 text-primary font-bold">{exp.amount}</td>
                                <td className="px-6 py-4">
                                    <span className={`px-2 py-1 rounded-full text-[10px] font-bold uppercase ${exp.status === 'Approved' ? 'bg-green-100 text-green-700' : 'bg-amber-100 text-amber-700'}`}>
                                        {exp.status}
                                    </span>
                                </td>
                                <td className="px-6 py-4 text-right">
                                    <button onClick={() => setClaims(prev => prev.filter(c => c.id !== exp.id))} className="text-secondary hover:text-red-500">
                                        <Trash2Icon className="w-4 h-4" />
                                    </button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
};

const AssetAndHelpdeskView: React.FC<{ onToast: (m: string) => void }> = ({ onToast }) => {
    const [tickets, setTickets] = useState<Ticket[]>(INITIAL_TICKETS);
    const [showTicketForm, setShowTicketForm] = useState(false);
    const [subject, setSubject] = useState('');
    const [priority, setPriority] = useState<'High' | 'Medium' | 'Low'>('Medium');

    const submitTicket = (e: React.FormEvent) => {
        e.preventDefault();
        if (!subject.trim()) return;
        setTickets(prev => [{ id: `t-${Date.now()}`, subject: subject.trim(), priority, status: 'Open', created: new Date().toISOString().slice(0, 10) }, ...prev]);
        setSubject('');
        setShowTicketForm(false);
        onToast('IT Support ticket raised.');
    };

    return (
        <div className="animate-in fade-in slide-in-from-bottom-4 duration-500 grid grid-cols-1 lg:grid-cols-2 gap-8">
            <div>
                <h3 className="text-xl font-bold text-primary mb-4 flex items-center"><MonitorIcon className="w-5 h-5 mr-2 text-indigo-600" /> My Assets</h3>
                <div className="space-y-4">
                    {assetsList.map(asset => (
                        <div key={asset.id} className="bg-white p-5 rounded-2xl border border-border-primary shadow-sm flex justify-between items-center">
                            <div>
                                <h4 className="font-bold text-primary">{asset.name}</h4>
                                <p className="text-xs text-secondary mt-1">SN: {asset.serialNumber} • {asset.type}</p>
                            </div>
                            <span className="bg-green-100 text-green-700 px-3 py-1 rounded-full text-[10px] font-bold uppercase">{asset.status}</span>
                        </div>
                    ))}
                </div>
            </div>
            <div>
                <div className="flex justify-between items-center mb-4">
                    <h3 className="text-xl font-bold text-primary flex items-center"><BriefcaseIcon className="w-5 h-5 mr-2 text-orange-600" /> IT Tickets</h3>
                    <button onClick={() => setShowTicketForm(!showTicketForm)} className="text-xs bg-primary text-white px-3 py-1.5 rounded-lg font-bold">Raise Ticket</button>
                </div>
                {showTicketForm && (
                    <form onSubmit={submitTicket} className="bg-white p-4 rounded-2xl border border-border-primary mb-4 flex gap-2">
                        <input value={subject} onChange={e => setSubject(e.target.value)} placeholder="Describe issue..." className="flex-grow px-3 py-2 rounded-xl border border-slate-200 text-xs" required />
                        <select value={priority} onChange={e => setPriority(e.target.value as Ticket['priority'])} className="px-2 py-2 rounded-xl border border-slate-200 text-xs">
                            <option value="High">High</option>
                            <option value="Medium">Medium</option>
                            <option value="Low">Low</option>
                        </select>
                        <button type="submit" className="bg-indigo-600 text-white px-4 py-2 rounded-xl text-xs font-bold">Create</button>
                    </form>
                )}
                <div className="space-y-4">
                    {tickets.map(ticket => (
                        <div key={ticket.id} className="bg-white p-5 rounded-2xl border border-border-primary shadow-sm">
                            <div className="flex justify-between items-start mb-2">
                                <h4 className="font-bold text-primary text-sm">{ticket.subject}</h4>
                                <button
                                    onClick={() => setTickets(prev => prev.map(t => t.id === ticket.id ? { ...t, status: t.status === 'Open' ? 'Closed' : 'Open' } : t))}
                                    className={`px-2 py-0.5 rounded text-[10px] font-bold uppercase ${ticket.status === 'Open' ? 'bg-blue-100 text-blue-700' : 'bg-slate-100 text-slate-600'}`}
                                    title="Click to toggle status"
                                >
                                    {ticket.status}
                                </button>
                            </div>
                            <div className="flex justify-between items-center text-xs text-secondary mt-2">
                                <span>Priority: <span className={ticket.priority === 'High' ? 'text-red-500 font-bold' : 'text-primary'}>{ticket.priority}</span></span>
                                <span>{new Date(ticket.created).toLocaleDateString()}</span>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
};

const TimesheetView: React.FC<{ onToast: (m: string) => void }> = ({ onToast }) => {
    const [entries, setEntries] = useState<TimesheetEntry[]>(INITIAL_TIMESHEETS);
    const [showForm, setShowForm] = useState(false);
    const [project, setProject] = useState('');
    const [task, setTask] = useState('');
    const [hours, setHours] = useState('2.0');

    const logEntry = (e: React.FormEvent) => {
        e.preventDefault();
        if (!project.trim() || !task.trim()) return;
        setEntries(prev => [{ id: `ts-${Date.now()}`, project: project.trim(), task: task.trim(), hours: parseFloat(hours) || 1, date: new Date().toISOString().slice(0, 10) }, ...prev]);
        setProject('');
        setTask('');
        setShowForm(false);
        onToast('Timesheet hours logged.');
    };

    return (
        <div className="animate-in fade-in slide-in-from-bottom-4 duration-500">
            <div className="flex justify-between items-center mb-8">
                <div>
                    <h2 className="text-2xl font-bold text-primary">Project Timesheets</h2>
                    <p className="text-secondary text-sm">Log your work hours for active projects.</p>
                </div>
                <button onClick={() => setShowForm(!showForm)} className="bg-primary text-white px-5 py-2.5 rounded-xl text-sm font-bold shadow-lg flex items-center">
                    <PlusIcon className="w-4 h-4 mr-2" /> Log Time
                </button>
            </div>
            {showForm && (
                <form onSubmit={logEntry} className="bg-white p-5 rounded-2xl border border-border-primary mb-6 grid grid-cols-1 md:grid-cols-4 gap-3">
                    <input value={project} onChange={e => setProject(e.target.value)} placeholder="Project Name" className="px-3 py-2 rounded-xl border border-slate-200 text-sm" required />
                    <input value={task} onChange={e => setTask(e.target.value)} placeholder="Task Summary" className="px-3 py-2 rounded-xl border border-slate-200 text-sm" required />
                    <input type="number" step="0.5" min="0.5" value={hours} onChange={e => setHours(e.target.value)} className="px-3 py-2 rounded-xl border border-slate-200 text-sm" required />
                    <button type="submit" className="bg-indigo-600 text-white rounded-xl font-bold text-sm">Save Entry</button>
                </form>
            )}
            <div className="bg-white rounded-2xl border border-border-primary p-6 shadow-sm">
                <h3 className="font-bold text-lg text-primary mb-4">This Week</h3>
                <div className="space-y-3">
                    {entries.map(ts => (
                        <div key={ts.id} className="flex justify-between items-center p-4 bg-slate-50 rounded-xl border border-slate-100">
                            <div>
                                <h4 className="font-bold text-sm text-primary">{ts.project}</h4>
                                <p className="text-xs text-secondary">{ts.task}</p>
                            </div>
                            <div className="flex items-center">
                                <span className="font-black text-lg text-primary mr-2">{ts.hours}</span>
                                <span className="text-xs text-secondary uppercase font-bold">Hrs</span>
                            </div>
                        </div>
                    ))}
                    <div className="flex justify-between items-center p-4 bg-indigo-50 rounded-xl border border-indigo-100 mt-4">
                        <span className="font-bold text-indigo-700">Total Hours</span>
                        <span className="font-black text-xl text-indigo-700">{entries.reduce((acc, curr) => acc + curr.hours, 0)} Hrs</span>
                    </div>
                </div>
            </div>
        </div>
    );
};

const RecruitmentDashboard: React.FC<{ onToast: (m: string) => void }> = ({ onToast }) => {
    const [candidateList, setCandidateList] = useState<Candidate[]>(INITIAL_CANDIDATES);
    const [showAdd, setShowAdd] = useState(false);
    const [name, setName] = useState('');
    const [role, setRole] = useState('');

    const stages: Candidate['stage'][] = ['Applied', 'Screening', 'Interview', 'Offer'];

    const advanceStage = (id: string) => {
        setCandidateList(prev => prev.map(c => {
            if (c.id !== id) return c;
            const idx = stages.indexOf(c.stage);
            const nextStage = stages[(idx + 1) % stages.length];
            onToast(`${c.name} moved to ${nextStage}`);
            return { ...c, stage: nextStage };
        }));
    };

    const addCandidate = (e: React.FormEvent) => {
        e.preventDefault();
        if (!name.trim() || !role.trim()) return;
        setCandidateList(prev => [{ id: `c-${Date.now()}`, name: name.trim(), role: role.trim(), stage: 'Applied', rating: 4.2, appliedDate: new Date().toISOString().slice(0, 10) }, ...prev]);
        setName('');
        setRole('');
        setShowAdd(false);
        onToast('Candidate added to pipeline.');
    };

    return (
        <div className="animate-in fade-in slide-in-from-bottom-4 duration-500">
            <div className="flex justify-between items-center mb-6">
                <div>
                    <h2 className="text-2xl font-bold text-primary">Talent Acquisition</h2>
                    <p className="text-secondary text-sm">Click any candidate card to advance them to the next stage.</p>
                </div>
                <button onClick={() => setShowAdd(!showAdd)} className="bg-primary text-white px-5 py-2.5 rounded-xl text-sm font-bold shadow-lg hover:bg-slate-800 transition-colors flex items-center">
                    <UserPlusIcon className="w-4 h-4 mr-2" /> Add Candidate
                </button>
            </div>
            {showAdd && (
                <form onSubmit={addCandidate} className="bg-white p-4 rounded-2xl border border-border-primary mb-6 flex gap-3">
                    <input value={name} onChange={e => setName(e.target.value)} placeholder="Candidate Name" className="flex-grow px-3 py-2 rounded-xl border border-slate-200 text-sm" required />
                    <input value={role} onChange={e => setRole(e.target.value)} placeholder="Target Role" className="flex-grow px-3 py-2 rounded-xl border border-slate-200 text-sm" required />
                    <button type="submit" className="bg-indigo-600 text-white px-5 py-2 rounded-xl text-sm font-bold">Add</button>
                </form>
            )}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4 overflow-x-auto pb-4">
                {stages.map(stage => {
                    const stageCandidates = candidateList.filter(c => c.stage === stage);
                    return (
                        <div key={stage} className="bg-slate-50 rounded-2xl p-4 min-w-[230px] border border-slate-100 h-full">
                            <div className="flex justify-between items-center mb-4 px-1">
                                <h4 className="font-bold text-sm text-secondary uppercase tracking-wider">{stage}</h4>
                                <span className="bg-white text-xs font-bold px-2 py-1 rounded-md border border-slate-200">{stageCandidates.length}</span>
                            </div>
                            <div className="space-y-3">
                                {stageCandidates.map(c => (
                                    <div key={c.id} onClick={() => advanceStage(c.id)} className="bg-white p-4 rounded-xl shadow-sm border border-slate-100 hover:shadow-md transition-shadow cursor-pointer group">
                                        <div className="flex justify-between items-start mb-2">
                                            <h5 className="font-bold text-primary text-sm group-hover:text-indigo-600 transition-colors">{c.name}</h5>
                                            <span className="text-[10px] font-bold bg-indigo-50 text-indigo-600 px-2 py-0.5 rounded">{c.rating} ★</span>
                                        </div>
                                        <p className="text-xs text-secondary mb-3">{c.role}</p>
                                        <div className="text-[10px] text-tertiary flex justify-between items-center pt-2 border-t border-slate-50">
                                            <span>Click to advance →</span>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    );
                })}
            </div>
        </div>
    );
};

const PerformanceDashboard: React.FC<{ onToast: (m: string) => void }> = ({ onToast }) => {
    const [goals, setGoals] = useState<PerformanceGoal[]>(INITIAL_GOALS);
    const [showGoalForm, setShowGoalForm] = useState(false);
    const [title, setTitle] = useState('');
    const [showAssessment, setShowAssessment] = useState(false);
    const [selfNote, setSelfNote] = useState('');

    const addGoal = (e: React.FormEvent) => {
        e.preventDefault();
        if (!title.trim()) return;
        setGoals(prev => [{ id: `g-${Date.now()}`, title: title.trim(), progress: 15, dueDate: '2024-12-15', status: 'On Track' }, ...prev]);
        setTitle('');
        setShowGoalForm(false);
        onToast('OKR Goal created.');
    };

    return (
        <div className="animate-in fade-in slide-in-from-bottom-4 duration-500">
            <div className="flex justify-between items-center mb-6">
                <div>
                    <h2 className="text-2xl font-bold text-primary">Performance & Goals</h2>
                    <p className="text-secondary text-sm">Track OKRs and continuous feedback.</p>
                </div>
                <button onClick={() => setShowGoalForm(!showGoalForm)} className="bg-white border border-border-secondary text-primary px-5 py-2.5 rounded-xl text-sm font-bold shadow-sm hover:bg-slate-50 transition-colors">
                    New Goal
                </button>
            </div>
            {showGoalForm && (
                <form onSubmit={addGoal} className="bg-white p-4 rounded-2xl border border-border-primary mb-6 flex gap-3">
                    <input value={title} onChange={e => setTitle(e.target.value)} placeholder="New OKR objective..." className="flex-grow px-4 py-2 rounded-xl border border-slate-200 text-sm" required />
                    <button type="submit" className="bg-indigo-600 text-white px-5 py-2 rounded-xl text-sm font-bold">Add Goal</button>
                </form>
            )}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                <div className="lg:col-span-2 space-y-6">
                    {goals.map(goal => (
                        <div key={goal.id} className="bg-white p-6 rounded-2xl border border-border-primary shadow-sm">
                            <div className="flex justify-between items-start mb-4">
                                <div>
                                    <h4 className="font-bold text-lg text-primary">{goal.title}</h4>
                                    <p className="text-xs text-secondary mt-1">Due {new Date(goal.dueDate).toLocaleDateString()}</p>
                                </div>
                                <span className={`px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wide ${
                                    goal.status === 'Completed' ? 'bg-green-100 text-green-700' :
                                    goal.status === 'At Risk' ? 'bg-red-100 text-red-700' : 'bg-blue-100 text-blue-700'
                                }`}>
                                    {goal.status}
                                </span>
                            </div>
                            <input
                                type="range"
                                min={0}
                                max={100}
                                value={goal.progress}
                                onChange={(e) => {
                                    const val = Number(e.target.value);
                                    setGoals(prev => prev.map(g => g.id === goal.id ? { ...g, progress: val, status: val === 100 ? 'Completed' : val < 40 ? 'At Risk' : 'On Track' } : g));
                                }}
                                className="w-full accent-indigo-600"
                            />
                            <div className="text-xs font-semibold text-primary mt-1">{goal.progress}% Complete</div>
                        </div>
                    ))}
                </div>

                <div className="bg-gradient-to-br from-indigo-600 to-purple-700 rounded-3xl p-8 text-white shadow-xl relative overflow-hidden">
                    <h3 className="font-bold text-xl mb-2">Q3 Review Cycle</h3>
                    <p className="text-indigo-100 text-sm mb-6">Self-assessments are open. Submit your reflection directly below.</p>
                    {showAssessment ? (
                        <div className="space-y-3">
                            <textarea
                                value={selfNote}
                                onChange={e => setSelfNote(e.target.value)}
                                placeholder="Summarize key wins & learnings..."
                                className="w-full p-3 rounded-xl text-slate-900 text-xs"
                                rows={3}
                            />
                            <button
                                onClick={() => {
                                    setShowAssessment(false);
                                    setSelfNote('');
                                    onToast('Q3 Self-Assessment submitted.');
                                }}
                                className="bg-white text-indigo-600 w-full py-2.5 rounded-xl font-bold"
                            >
                                Submit Review
                            </button>
                        </div>
                    ) : (
                        <button onClick={() => setShowAssessment(true)} className="bg-white text-indigo-600 w-full py-3 rounded-xl font-bold hover:bg-indigo-50 transition-colors">Start Assessment</button>
                    )}
                </div>
            </div>
        </div>
    );
};

const PayrollDashboard: React.FC<{ onToast: (m: string) => void }> = ({ onToast }) => {
    const [showAll, setShowAll] = useState(false);
    const visibleEntries = showAll ? PAYROLL_HISTORY : PAYROLL_HISTORY.slice(0, 3);

    return (
        <div className="animate-in fade-in slide-in-from-bottom-4 duration-500">
            <div className="flex justify-between items-center mb-8">
                <div>
                    <h2 className="text-2xl font-bold text-primary">Payroll & Finance</h2>
                    <p className="text-secondary text-sm">View payslips, tax projections, and salary structure.</p>
                </div>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
                <div className="bg-white p-6 rounded-2xl border border-border-primary shadow-sm">
                    <p className="text-xs font-bold text-secondary uppercase tracking-widest mb-2">Last Take Home</p>
                    <h3 className="text-3xl font-black text-primary">₹ 85,400</h3>
                </div>
                <div className="bg-white p-6 rounded-2xl border border-border-primary shadow-sm">
                    <p className="text-xs font-bold text-secondary uppercase tracking-widest mb-2">Projected Tax</p>
                    <h3 className="text-3xl font-black text-primary">₹ 12,500</h3>
                </div>
                <div className="bg-white p-6 rounded-2xl border border-border-primary shadow-sm">
                    <p className="text-xs font-bold text-secondary uppercase tracking-widest mb-2">Next Pay Date</p>
                    <h3 className="text-3xl font-black text-primary">July 31</h3>
                </div>
            </div>

            <div className="bg-white rounded-2xl border border-border-primary overflow-hidden">
                <div className="p-6 border-b border-border-primary flex justify-between items-center">
                    <h3 className="font-bold text-lg text-primary">Payslip History</h3>
                    <button onClick={() => setShowAll(!showAll)} className="text-sm font-bold text-indigo-600 hover:text-indigo-700">
                        {showAll ? 'Show Recent' : 'View All'}
                    </button>
                </div>
                <div className="divide-y divide-border-primary">
                    {visibleEntries.map(entry => (
                        <div key={entry.id} className="p-4 flex items-center justify-between hover:bg-slate-50 transition-colors">
                            <div className="flex items-center space-x-4">
                                <div className="w-10 h-10 bg-green-50 rounded-full flex items-center justify-center text-green-600">
                                    <FileTextIcon className="w-5 h-5" />
                                </div>
                                <div>
                                    <p className="font-bold text-sm text-primary">{entry.month} {entry.year}</p>
                                    <p className="text-xs text-secondary">{entry.status}</p>
                                </div>
                            </div>
                            <div className="flex items-center space-x-6">
                                <span className="font-bold text-sm text-primary">{entry.netPay}</span>
                                <button
                                    onClick={() => {
                                        downloadText(`payslip-${entry.month.toLowerCase()}-${entry.year}.txt`, `PEOPLEOS PAYSLIP\nPeriod: ${entry.month} ${entry.year}\nNet Credited: ${entry.netPay}\nStatus: ${entry.status}\nGenerated: ${new Date().toISOString()}`);
                                        onToast(`Downloaded payslip for ${entry.month} ${entry.year}`);
                                    }}
                                    className="text-xs font-bold text-indigo-600 hover:underline"
                                >
                                    Download
                                </button>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
};

const ZippiWidget: React.FC = () => {
    const [messages, setMessages] = useState<ZippiMessage[]>([
        { id: '1', sender: 'Sarah (HR)', text: "Don't forget to submit your investment proofs by Friday!" },
        { id: '2', sender: 'You', text: 'Thanks Sarah, uploading them now.' }
    ]);
    const [draft, setDraft] = useState('');
    const [loading, setLoading] = useState(false);

    const sendMessage = async (e?: React.FormEvent) => {
        if (e) e.preventDefault();
        const text = draft.trim();
        if (!text || loading) return;
        setMessages(prev => [...prev, { id: String(Date.now()), sender: 'You', text }]);
        setDraft('');
        setLoading(true);
        try {
            const res = await generateContent(
                `You are Genie AI, the helpful PeopleOS HR assistant inside Zippi Collaboration. Reply concisely in 2 sentences to this employee question: "${text}"`,
                [],
                { model: GEMINI_MODEL_FLASH, temperature: 0.4, maxOutputTokens: 250 }
            );
            setMessages(prev => [...prev, { id: String(Date.now() + 1), sender: 'Genie AI', text: res.text }]);
        } catch {
            setMessages(prev => [...prev, { id: String(Date.now() + 1), sender: 'Sarah (HR)', text: 'Noted! Your request has been logged with HR Operations.' }]);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="bg-white p-6 rounded-2xl border border-border-primary shadow-sm h-full flex flex-col">
            <div className="flex justify-between items-center mb-4">
                <h3 className="font-bold text-primary flex items-center"><ChatIcon className="w-5 h-5 mr-2 text-pink-500" /> Zippi & Genie AI</h3>
                <span className="w-2 h-2 bg-green-500 rounded-full"></span>
            </div>
            <div className="flex-grow space-y-4 overflow-y-auto pr-2 custom-scrollbar max-h-[340px]">
                {messages.map(m => (
                    <div key={m.id} className={`flex items-start space-x-3 ${m.sender === 'You' ? 'flex-row-reverse space-x-reverse' : ''}`}>
                        <div className={`p-3 rounded-2xl max-w-[85%] ${m.sender === 'You' ? 'bg-indigo-50 rounded-tr-none' : 'bg-slate-100 rounded-tl-none'}`}>
                            <p className="text-xs font-bold text-primary mb-1">{m.sender}</p>
                            <p className="text-xs text-secondary whitespace-pre-wrap">{m.text}</p>
                        </div>
                    </div>
                ))}
            </div>
            <form onSubmit={sendMessage} className="mt-4 pt-4 border-t border-border-primary flex gap-2">
                <input
                    type="text"
                    value={draft}
                    onChange={e => setDraft(e.target.value)}
                    placeholder="Ask HR or Genie AI..."
                    className="flex-grow text-xs bg-slate-50 border border-slate-200 rounded-lg px-3 py-2"
                />
                <button type="submit" disabled={loading} className="bg-pink-500 text-white p-2 rounded-lg hover:bg-pink-600 transition-colors">
                    <SparklesIcon className="w-4 h-4" />
                </button>
            </form>
        </div>
    );
};

type HRTab = 'dashboard' | 'employees' | 'recruitment' | 'performance' | 'payroll' | 'expenses' | 'assets' | 'timesheets' | 'zippi';

export const HRHubView: React.FC = () => {
    const [activeTab, setActiveTab] = useState<HRTab>('dashboard');
    const [isLeaveModalOpen, setIsLeaveModalOpen] = useState(false);
    const [selectedMember, setSelectedMember] = useState<TeamMember | null>(null);
    const [showAnnouncements, setShowAnnouncements] = useState(false);
    const [quickModal, setQuickModal] = useState<'travel' | 'insurance' | null>(null);
    const [travelDest, setTravelDest] = useState('');
    const [toast, setToast] = useState<string | null>(null);

    return (
        <div className="flex h-full bg-app overflow-hidden relative">
            {toast && (
                <div className="fixed bottom-6 right-6 z-50 bg-slate-900 text-white px-4 py-2.5 rounded-xl shadow-xl flex items-center gap-2 text-xs font-bold">
                    <CheckCircleIcon className="w-4 h-4 text-emerald-400" />
                    <span>{toast}</span>
                    <button onClick={() => setToast(null)}><XIcon className="w-4 h-4 text-slate-400" /></button>
                </div>
            )}

            <aside className="w-64 bg-surface border-r border-border-primary flex-col hidden lg:flex">
                <div className="p-6 border-b border-border-primary">
                    <div className="flex items-center space-x-3">
                        <div className="w-10 h-10 bg-gradient-to-br from-indigo-600 to-violet-600 rounded-xl flex items-center justify-center shadow-lg">
                            <UsersIcon className="w-6 h-6 text-white" />
                        </div>
                        <div>
                            <h1 className="text-lg font-black text-primary tracking-tight">PeopleOS</h1>
                            <p className="text-[10px] font-bold text-secondary uppercase tracking-widest">Enterprise HR</p>
                        </div>
                    </div>
                </div>
                <nav className="p-4 space-y-1 flex-grow overflow-y-auto custom-scrollbar">
                    {[
                        { id: 'dashboard', label: 'My Space', icon: UserCircleIcon, card: 'colourful-card-indigo' },
                        { id: 'employees', label: 'Directory', icon: UsersIcon, card: 'colourful-card-blue' },
                        { id: 'timesheets', label: 'Timesheets', icon: LayersIcon, card: 'colourful-card-amber' },
                        { id: 'expenses', label: 'Expenses', icon: ReceiptIcon, card: 'colourful-card-emerald' },
                        { id: 'assets', label: 'Helpdesk & Assets', icon: MonitorIcon, card: 'colourful-card-indigo' },
                        { id: 'recruitment', label: 'Talent Acquisition', icon: UserPlusIcon, card: 'colourful-card-rose' },
                        { id: 'performance', label: 'Performance (PMS)', icon: TrendingUpIcon, card: 'colourful-card-amber' },
                        { id: 'payroll', label: 'Payroll & Finance', icon: MoneyIcon, card: 'colourful-card-emerald' },
                        { id: 'zippi', label: 'Zippi Collab', icon: ChatIcon, card: 'colourful-card-violet' },
                    ].map(item => (
                        <button
                            key={item.id}
                            onClick={() => setActiveTab(item.id as HRTab)}
                            className={`w-full flex items-center px-4 py-3 rounded-xl text-sm font-bold transition-all relative ${
                                activeTab === item.id
                                ? `${item.card || 'bg-indigo-50'} text-navy-royal shadow-lg scale-105`
                                : 'text-secondary hover:bg-hover-subtle hover:text-primary'
                            }`}
                        >
                            <item.icon className={`w-5 h-5 mr-3 icon-embossed ${activeTab === item.id ? 'text-indigo-600' : 'text-tertiary'}`} />
                            {item.label}
                        </button>
                    ))}
                </nav>
                <div className="p-4">
                    <div className="bg-slate-900 rounded-2xl p-4 text-center">
                        <h4 className="text-white font-bold text-sm">Ask Genie</h4>
                        <p className="text-slate-400 text-xs mt-1 mb-3">Your HR AI Assistant</p>
                        <button onClick={() => setActiveTab('zippi')} className="w-full bg-white text-slate-900 py-2 rounded-lg text-xs font-bold hover:bg-slate-100 transition-colors">Start Chat</button>
                    </div>
                </div>
            </aside>

            <main className="flex-grow flex flex-col h-full overflow-hidden">
                <header className="lg:hidden flex-shrink-0 bg-surface border-b border-border-primary p-4 flex items-center justify-between">
                    <h1 className="font-bold text-primary">PeopleOS</h1>
                    <select value={activeTab} onChange={(e) => setActiveTab(e.target.value as HRTab)} className="bg-app border-none text-sm font-bold rounded-lg px-3 py-2">
                        <option value="dashboard">My Space</option>
                        <option value="employees">Directory</option>
                        <option value="timesheets">Timesheets</option>
                        <option value="expenses">Expenses</option>
                        <option value="assets">Helpdesk</option>
                        <option value="recruitment">Recruitment</option>
                        <option value="performance">Performance</option>
                        <option value="payroll">Payroll</option>
                        <option value="zippi">Zippi</option>
                    </select>
                </header>

                <div className="flex-grow overflow-y-auto p-6 md:p-10 custom-scrollbar">
                    <div className="max-w-7xl mx-auto">
                        {activeTab === 'dashboard' && (
                            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 animate-in fade-in duration-500">
                                <div className="lg:col-span-2 space-y-8">
                                    <div className="bg-gradient-to-r from-orange-500 to-amber-500 rounded-2xl p-1 shadow-lg">
                                        <div className="bg-white rounded-xl p-4 flex items-center justify-between">
                                            <div className="flex items-center overflow-hidden">
                                                <MegaphoneIcon className="w-5 h-5 text-orange-500 mr-3 flex-shrink-0" />
                                                <p className="text-sm font-medium text-primary truncate">
                                                    <span className="font-bold mr-2">New:</span> {announcements[0].title}
                                                </p>
                                            </div>
                                            <button onClick={() => setShowAnnouncements(true)} className="text-xs font-bold text-orange-600 ml-4 whitespace-nowrap hover:underline">View All</button>
                                        </div>
                                    </div>

                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                        <AttendanceWidget />
                                        <LeaveWidget onModalOpen={() => setIsLeaveModalOpen(true)} />
                                    </div>

                                    <div className="bg-white rounded-2xl p-6 shadow-lg border border-border-primary">
                                        <div className="flex justify-between items-center mb-6">
                                            <h3 className="font-bold text-primary flex items-center text-lg"><UsersIcon className="w-5 h-5 mr-2 text-indigo-600" /> Recent Hires</h3>
                                            <button onClick={() => setActiveTab('employees')} className="text-xs text-indigo-600 font-bold hover:underline">View All</button>
                                        </div>
                                        <div className="flex gap-4 overflow-x-auto pb-2">
                                            {teamMembers.slice(0, 3).map(member => (
                                                <div key={member.id} onClick={() => setSelectedMember(member)} className="min-w-[120px] flex flex-col items-center p-3 bg-slate-50 rounded-xl border border-slate-100 cursor-pointer hover:bg-indigo-50">
                                                    <div className="w-10 h-10 bg-white rounded-full flex items-center justify-center mb-2 shadow-sm">
                                                        <span className="font-bold text-indigo-600">{member.name.charAt(0)}</span>
                                                    </div>
                                                    <p className="text-xs font-bold text-primary text-center truncate w-full">{member.name}</p>
                                                    <p className="text-[9px] text-secondary">{member.role}</p>
                                                </div>
                                            ))}
                                        </div>
                                    </div>
                                </div>

                                <div className="space-y-8">
                                    <ZippiWidget />

                                    <div className="bg-white p-6 rounded-2xl border border-border-primary shadow-sm">
                                        <h3 className="font-bold text-primary mb-4 flex items-center"><BriefcaseIcon className="w-5 h-5 mr-2 text-slate-600" /> Quick Actions</h3>
                                        <div className="space-y-2">
                                            <button
                                                onClick={() => {
                                                    downloadText('employment-verification-letter.txt', `BONAFIDE EMPLOYMENT CERTIFICATE\n\nDate: ${new Date().toLocaleDateString()}\nThis is to certify that the bearer is a full-time employee in good standing with PeopleOS Enterprise HR.`);
                                                    setToast('Downloaded Bonafide Employment Letter.');
                                                }}
                                                className="w-full text-left px-4 py-3 bg-slate-50 hover:bg-slate-100 rounded-xl text-sm font-medium text-secondary transition-colors"
                                            >
                                                📄 Request Letter
                                            </button>
                                            <button onClick={() => setQuickModal('insurance')} className="w-full text-left px-4 py-3 bg-slate-50 hover:bg-slate-100 rounded-xl text-sm font-medium text-secondary transition-colors">🏥 Insurance Card</button>
                                            <button onClick={() => setQuickModal('travel')} className="w-full text-left px-4 py-3 bg-slate-50 hover:bg-slate-100 rounded-xl text-sm font-medium text-secondary transition-colors">✈️ Travel Request</button>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        )}

                        {activeTab === 'employees' && <EmployeeDirectory onSelect={setSelectedMember} />}
                        {activeTab === 'recruitment' && <RecruitmentDashboard onToast={setToast} />}
                        {activeTab === 'performance' && <PerformanceDashboard onToast={setToast} />}
                        {activeTab === 'payroll' && <PayrollDashboard onToast={setToast} />}
                        {activeTab === 'expenses' && <ExpensesView onToast={setToast} />}
                        {activeTab === 'assets' && <AssetAndHelpdeskView onToast={setToast} />}
                        {activeTab === 'timesheets' && <TimesheetView onToast={setToast} />}
                        {activeTab === 'zippi' && <div className="h-[600px]"><ZippiWidget /></div>}
                    </div>
                </div>
            </main>

            {showAnnouncements && (
                <div className="fixed inset-0 z-50 bg-slate-900/50 flex items-center justify-center p-4">
                    <div className="bg-white rounded-2xl max-w-md w-full p-6 shadow-2xl">
                        <div className="flex justify-between items-center mb-4">
                            <h3 className="font-bold text-lg">Company Announcements</h3>
                            <button onClick={() => setShowAnnouncements(false)}><XIcon className="w-5 h-5 text-slate-400" /></button>
                        </div>
                        <div className="space-y-3">
                            {announcements.map(a => (
                                <div key={a.id} className="p-3 bg-slate-50 rounded-xl">
                                    <div className="font-bold text-sm">{a.title}</div>
                                    <div className="text-[11px] text-slate-500 mt-0.5">{a.date} — {a.snippet}</div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            )}

            {quickModal && (
                <div className="fixed inset-0 z-50 bg-slate-900/50 flex items-center justify-center p-4">
                    <div className="bg-white rounded-2xl max-w-sm w-full p-6 shadow-2xl">
                        <div className="flex justify-between items-center mb-4">
                            <h3 className="font-bold text-lg">{quickModal === 'insurance' ? 'Digital Health Insurance E-Card' : 'New Travel Request'}</h3>
                            <button onClick={() => setQuickModal(null)}><XIcon className="w-5 h-5 text-slate-400" /></button>
                        </div>
                        {quickModal === 'insurance' ? (
                            <div className="p-4 bg-gradient-to-br from-indigo-600 to-blue-700 text-white rounded-2xl space-y-2">
                                <div className="text-xs uppercase opacity-70">Group Mediclaim Policy #IN-88412</div>
                                <div className="text-lg font-black">Sum Insured: ₹ 10,00,000</div>
                                <div className="text-xs">TPA Network: Cashless Active</div>
                            </div>
                        ) : (
                            <div className="space-y-3">
                                <input value={travelDest} onChange={e => setTravelDest(e.target.value)} placeholder="Destination City & Dates" className="w-full px-3 py-2 border rounded-xl text-sm" />
                                <button
                                    onClick={() => {
                                        if (!travelDest.trim()) return;
                                        setQuickModal(null);
                                        setToast(`Travel approval request logged for ${travelDest}`);
                                        setTravelDest('');
                                    }}
                                    className="w-full py-2.5 bg-indigo-600 text-white rounded-xl font-bold text-sm"
                                >
                                    Submit Request
                                </button>
                            </div>
                        )}
                    </div>
                </div>
            )}

            <LeaveRequestModal isOpen={isLeaveModalOpen} onClose={() => setIsLeaveModalOpen(false)} />
            <TeamMemberDetailModal isOpen={!!selectedMember} onClose={() => setSelectedMember(null)} member={selectedMember} />
        </div>
    );
};
