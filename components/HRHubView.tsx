
import React, { useState, useEffect, useCallback } from 'react';
import { 
    ClockIcon, CalendarIcon, UsersIcon, UserCircleIcon, MegaphoneIcon,
    UserPlusIcon, TrendingUpIcon, MoneyIcon, BriefcaseIcon, FileTextIcon,
    CheckCircleIcon, SparklesIcon, ChatIcon, SearchIcon, ReceiptIcon,
    MonitorIcon, LayersIcon, MapPinIcon, PlusIcon, Trash2Icon
} from './icons';
import { LeaveRequestModal } from './LeaveRequestModal';
import { TeamMemberDetailModal } from './TeamMemberDetailModal';
import type { TeamMember, Candidate, PerformanceGoal, PayrollEntry } from '../types';

// --- Types for New Modules ---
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

// --- Mock Data ---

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
  { id: 1, title: 'Annual Appraisal Cycle Open', date: '2024-07-20', snippet: 'Self-assessments are now live. Please complete by EOD Friday...' },
  { id: 2, title: 'New Work From Home Policy', date: '2024-07-18', snippet: 'We have updated our remote work guidelines to offer more flexibility...' },
  { id: 3, title: 'Townhall Meeting', date: '2024-07-15', snippet: 'Join us for the quarterly townhall this Wednesday at 4 PM...' },
];

const candidates: Candidate[] = [
    { id: 'c1', name: 'Sarah Connor', role: 'Senior React Dev', stage: 'Interview', rating: 4.5, appliedDate: '2024-07-10' },
    { id: 'c2', name: 'John Doe', role: 'Product Designer', stage: 'Applied', rating: 0, appliedDate: '2024-07-22' },
    { id: 'c3', name: 'Emily Blunt', role: 'Marketing Manager', stage: 'Offer', rating: 5, appliedDate: '2024-06-28' },
    { id: 'c4', name: 'Michael Scott', role: 'Sales Lead', stage: 'Screening', rating: 3, appliedDate: '2024-07-15' },
];

const performanceGoals: PerformanceGoal[] = [
    { id: 'g1', title: 'Launch Mobile App v2.0', progress: 85, dueDate: '2024-08-30', status: 'On Track' },
    { id: 'g2', title: 'Hire 3 Backend Engineers', progress: 33, dueDate: '2024-09-15', status: 'At Risk' },
    { id: 'g3', title: 'Complete Leadership Training', progress: 100, dueDate: '2024-07-01', status: 'Completed' },
];

const payrollHistory: PayrollEntry[] = [
    { id: 'p1', month: 'June', year: 2024, netPay: '₹ 85,400', status: 'Paid', downloadUrl: '#' },
    { id: 'p2', month: 'May', year: 2024, netPay: '₹ 85,400', status: 'Paid', downloadUrl: '#' },
    { id: 'p3', month: 'April', year: 2024, netPay: '₹ 82,000', status: 'Paid', downloadUrl: '#' },
];

// New Mock Data for OfficePortal features
const expensesMock: ExpenseClaim[] = [
    { id: 'e1', date: '2024-07-20', category: 'Travel', amount: '₹ 4,500', status: 'Approved', description: 'Client visit to Mumbai' },
    { id: 'e2', date: '2024-07-22', category: 'Meals', amount: '₹ 1,200', status: 'Pending', description: 'Team lunch' },
];

const assetsMock: Asset[] = [
    { id: 'a1', name: 'MacBook Pro 16"', type: 'Laptop', serialNumber: 'FVFX1234', assignedTo: 'Sandeep', status: 'In Use' },
    { id: 'a2', name: 'Dell 27" 4K Monitor', type: 'Monitor', serialNumber: 'DL98765', assignedTo: 'Sandeep', status: 'In Use' },
];

const ticketsMock: Ticket[] = [
    { id: 't1', subject: 'VPN Access Issue', priority: 'High', status: 'Open', created: '2024-07-24' },
    { id: 't2', subject: 'New Mouse Request', priority: 'Low', status: 'Closed', created: '2024-07-10' },
];

const timesheetsMock: TimesheetEntry[] = [
    { id: 'ts1', project: 'Website Redesign', task: 'Homepage UI', hours: 4.5, date: '2024-07-24' },
    { id: 'ts2', project: 'API Integration', task: 'Stripe Setup', hours: 3.0, date: '2024-07-24' },
];

// --- Sub-Components ---

const AttendanceWidget: React.FC = () => {
    const [isClockedIn, setIsClockedIn] = useState(false);
    const [clockInTime, setClockInTime] = useState<Date | null>(null);
    const [elapsedTime, setElapsedTime] = useState('00:00:00');

    const formatElapsedTime = useCallback(() => {
        if (!clockInTime) return '00:00:00';
        const now = new Date();
        const diff = now.getTime() - clockInTime.getTime();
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
            <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
                <ClockIcon className="w-24 h-24 text-indigo-600" />
            </div>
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
                        <p className="text-xs text-secondary">Office Location (Simulated)</p>
                    </div>
                )}
            </div>
            <button 
                onClick={handleClockToggle}
                className={`w-full mt-6 py-4 font-bold text-white rounded-xl transition-all shadow-lg hover:shadow-xl transform active:scale-95 ${isClockedIn ? 'bg-red-500 hover:bg-red-600 shadow-red-200' : 'bg-indigo-600 hover:bg-indigo-700 shadow-indigo-200'}`}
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

const EmployeeDirectory: React.FC<{ onSelect: (m: TeamMember) => void }> = ({ onSelect }) => (
    <div className="animate-in fade-in slide-in-from-bottom-4 duration-500">
        <div className="flex justify-between items-center mb-8">
            <div>
                <h2 className="text-2xl font-bold text-primary">Employee Directory</h2>
                <p className="text-secondary text-sm">View and manage your team members.</p>
            </div>
            <div className="relative">
                <SearchIcon className="w-4 h-4 text-tertiary absolute left-3 top-1/2 -translate-y-1/2" />
                <input type="text" placeholder="Search employees..." className="pl-9 pr-4 py-2.5 bg-white border border-border-primary rounded-xl text-sm font-medium w-64 shadow-sm" />
            </div>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {teamMembers.map(member => (
                <button 
                    key={member.id} 
                    onClick={() => onSelect(member)}
                    className="flex flex-col items-center p-6 tile-3d-front bg-white transition-all group relative overflow-hidden colourful-card-indigo"
                >
                    <div className="absolute top-0 left-0 w-full h-24 bg-gradient-to-br from-indigo-50 to-white z-0 opacity-50"></div>
                    <div className="w-20 h-20 bg-white rounded-full flex items-center justify-center mb-4 shadow-xl group-hover:scale-110 transition-transform z-10 border-4 border-white">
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

const ExpensesView: React.FC = () => (
    <div className="animate-in fade-in slide-in-from-bottom-4 duration-500">
        <div className="flex justify-between items-center mb-8">
            <div>
                <h2 className="text-2xl font-bold text-primary">Expense Claims</h2>
                <p className="text-secondary text-sm">Manage reimbursements and travel expenses.</p>
            </div>
            <button className="bg-primary text-white px-5 py-2.5 rounded-xl text-sm font-bold shadow-lg flex items-center">
                <PlusIcon className="w-4 h-4 mr-2" /> New Claim
            </button>
        </div>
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
                    {expensesMock.map(exp => (
                        <tr key={exp.id} className="hover:bg-hover-subtle">
                            <td className="px-6 py-4 text-primary font-medium">{new Date(exp.date).toLocaleDateString()}</td>
                            <td className="px-6 py-4 text-secondary">{exp.category}</td>
                            <td className="px-6 py-4 text-secondary">{exp.description}</td>
                            <td className="px-6 py-4 text-primary font-bold">{exp.amount}</td>
                            <td className="px-6 py-4">
                                <span className={`px-2 py-1 rounded-full text-[10px] font-bold uppercase ${
                                    exp.status === 'Approved' ? 'bg-green-100 text-green-700' : 'bg-amber-100 text-amber-700'
                                }`}>
                                    {exp.status}
                                </span>
                            </td>
                            <td className="px-6 py-4 text-right">
                                <button className="text-secondary hover:text-red-500"><Trash2Icon className="w-4 h-4" /></button>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    </div>
);

const AssetAndHelpdeskView: React.FC = () => (
    <div className="animate-in fade-in slide-in-from-bottom-4 duration-500 grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div>
            <h3 className="text-xl font-bold text-primary mb-4 flex items-center"><MonitorIcon className="w-5 h-5 mr-2 text-indigo-600" /> My Assets</h3>
            <div className="space-y-4">
                {assetsMock.map(asset => (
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
                <button className="text-xs bg-primary text-white px-3 py-1.5 rounded-lg font-bold">Raise Ticket</button>
            </div>
            <div className="space-y-4">
                {ticketsMock.map(ticket => (
                    <div key={ticket.id} className="bg-white p-5 rounded-2xl border border-border-primary shadow-sm">
                        <div className="flex justify-between items-start mb-2">
                            <h4 className="font-bold text-primary text-sm">{ticket.subject}</h4>
                            <span className={`px-2 py-0.5 rounded text-[10px] font-bold uppercase ${ticket.status === 'Open' ? 'bg-blue-100 text-blue-700' : 'bg-slate-100 text-slate-600'}`}>{ticket.status}</span>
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

const TimesheetView: React.FC = () => (
    <div className="animate-in fade-in slide-in-from-bottom-4 duration-500">
        <div className="flex justify-between items-center mb-8">
            <div>
                <h2 className="text-2xl font-bold text-primary">Project Timesheets</h2>
                <p className="text-secondary text-sm">Log your work hours for active projects.</p>
            </div>
            <button className="bg-primary text-white px-5 py-2.5 rounded-xl text-sm font-bold shadow-lg flex items-center">
                <PlusIcon className="w-4 h-4 mr-2" /> Log Time
            </button>
        </div>
        <div className="bg-white rounded-2xl border border-border-primary p-6 shadow-sm">
            <h3 className="font-bold text-lg text-primary mb-4">This Week</h3>
            <div className="space-y-3">
                {timesheetsMock.map(ts => (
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
                    <span className="font-black text-xl text-indigo-700">{timesheetsMock.reduce((acc, curr) => acc + curr.hours, 0)} Hrs</span>
                </div>
            </div>
        </div>
    </div>
);

const RecruitmentDashboard: React.FC = () => (
    <div className="animate-in fade-in slide-in-from-bottom-4 duration-500">
        <div className="flex justify-between items-center mb-8">
            <div>
                <h2 className="text-2xl font-bold text-primary">Talent Acquisition</h2>
                <p className="text-secondary text-sm">Manage your hiring pipeline and candidates.</p>
            </div>
            <button className="bg-primary text-white px-5 py-2.5 rounded-xl text-sm font-bold shadow-lg hover:bg-slate-800 transition-colors flex items-center">
                <UserPlusIcon className="w-4 h-4 mr-2" /> Add Candidate
            </button>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 overflow-x-auto pb-4">
            {['Applied', 'Screening', 'Interview', 'Offer'].map(stage => {
                const stageCandidates = candidates.filter(c => c.stage === stage);
                return (
                    <div key={stage} className="bg-slate-50 rounded-2xl p-4 min-w-[250px] border border-slate-100 h-full">
                        <div className="flex justify-between items-center mb-4 px-1">
                            <h4 className="font-bold text-sm text-secondary uppercase tracking-wider">{stage}</h4>
                            <span className="bg-white text-xs font-bold px-2 py-1 rounded-md border border-slate-200">{stageCandidates.length}</span>
                        </div>
                        <div className="space-y-3">
                            {stageCandidates.map(c => (
                                <div key={c.id} className="bg-white p-4 rounded-xl shadow-sm border border-slate-100 hover:shadow-md transition-shadow cursor-pointer group">
                                    <div className="flex justify-between items-start mb-2">
                                        <h5 className="font-bold text-primary text-sm group-hover:text-indigo-600 transition-colors">{c.name}</h5>
                                        <span className="text-[10px] font-bold bg-indigo-50 text-indigo-600 px-2 py-0.5 rounded">{c.rating} ★</span>
                                    </div>
                                    <p className="text-xs text-secondary mb-3">{c.role}</p>
                                    <div className="text-[10px] text-tertiary flex justify-between items-center pt-2 border-t border-slate-50">
                                        <span>Applied: {new Date(c.appliedDate).toLocaleDateString()}</span>
                                    </div>
                                </div>
                            ))}
                            {stageCandidates.length === 0 && (
                                <div className="text-center py-8 text-xs text-tertiary border-2 border-dashed border-slate-200 rounded-xl">No candidates</div>
                            )}
                        </div>
                    </div>
                );
            })}
        </div>
    </div>
);

const PerformanceDashboard: React.FC = () => (
    <div className="animate-in fade-in slide-in-from-bottom-4 duration-500">
        <div className="flex justify-between items-center mb-8">
            <div>
                <h2 className="text-2xl font-bold text-primary">Performance & Goals</h2>
                <p className="text-secondary text-sm">Track OKRs and continuous feedback.</p>
            </div>
            <button className="bg-white border border-border-secondary text-primary px-5 py-2.5 rounded-xl text-sm font-bold shadow-sm hover:bg-slate-50 transition-colors">
                New Goal
            </button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Goals Section */}
            <div className="lg:col-span-2 space-y-6">
                {performanceGoals.map(goal => (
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
                        <div className="relative pt-1">
                            <div className="flex mb-2 items-center justify-between">
                                <div className="text-right">
                                    <span className="text-xs font-semibold inline-block text-primary">
                                        {goal.progress}%
                                    </span>
                                </div>
                            </div>
                            <div className="overflow-hidden h-2 mb-4 text-xs flex rounded bg-slate-100">
                                <div style={{ width: `${goal.progress}%` }} className={`shadow-none flex flex-col text-center whitespace-nowrap text-white justify-center ${
                                    goal.status === 'At Risk' ? 'bg-red-500' : goal.status === 'Completed' ? 'bg-green-500' : 'bg-blue-500'
                                }`}></div>
                            </div>
                        </div>
                    </div>
                ))}
            </div>

            {/* Review Cycle Widget */}
            <div className="bg-gradient-to-br from-indigo-600 to-purple-700 rounded-3xl p-8 text-white shadow-xl relative overflow-hidden">
                <TrendingUpIcon className="absolute -right-6 -bottom-6 w-40 h-40 opacity-10" />
                <h3 className="font-bold text-xl mb-2">Q3 Review Cycle</h3>
                <p className="text-indigo-100 text-sm mb-6">Self-assessments are due in 5 days. Ensure all goals are updated.</p>
                <button className="bg-white text-indigo-600 w-full py-3 rounded-xl font-bold hover:bg-indigo-50 transition-colors">Start Assessment</button>
            </div>
        </div>
    </div>
);

const PayrollDashboard: React.FC = () => (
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
                <p className="text-xs text-green-600 mt-2 font-bold">+2% vs last month</p>
            </div>
            <div className="bg-white p-6 rounded-2xl border border-border-primary shadow-sm">
                <p className="text-xs font-bold text-secondary uppercase tracking-widest mb-2">Projected Tax</p>
                <h3 className="text-3xl font-black text-primary">₹ 12,500</h3>
                <p className="text-xs text-secondary mt-2 font-medium">FY 2024-25</p>
            </div>
            <div className="bg-white p-6 rounded-2xl border border-border-primary shadow-sm">
                <p className="text-xs font-bold text-secondary uppercase tracking-widest mb-2">Next Pay Date</p>
                <h3 className="text-3xl font-black text-primary">July 31</h3>
                <p className="text-xs text-indigo-600 mt-2 font-bold">12 days to go</p>
            </div>
        </div>

        <div className="bg-white rounded-2xl border border-border-primary overflow-hidden">
            <div className="p-6 border-b border-border-primary flex justify-between items-center">
                <h3 className="font-bold text-lg text-primary">Payslip History</h3>
                <button className="text-sm font-bold text-indigo-600 hover:text-indigo-700">View All</button>
            </div>
            <div className="divide-y divide-border-primary">
                {payrollHistory.map(entry => (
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
                            <button className="text-xs font-bold text-indigo-600 hover:underline">Download</button>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    </div>
);

const ZippiWidget: React.FC = () => (
    <div className="bg-white p-6 rounded-2xl border border-border-primary shadow-sm h-full flex flex-col">
        <div className="flex justify-between items-center mb-6">
            <h3 className="font-bold text-primary flex items-center"><ChatIcon className="w-5 h-5 mr-2 text-pink-500" /> Zippi Collaboration</h3>
            <span className="w-2 h-2 bg-green-500 rounded-full"></span>
        </div>
        <div className="flex-grow space-y-4 overflow-y-auto pr-2 custom-scrollbar max-h-[300px]">
            <div className="flex items-start space-x-3">
                <div className="w-8 h-8 rounded-full bg-slate-200 flex-shrink-0"></div>
                <div className="bg-slate-100 p-3 rounded-2xl rounded-tl-none">
                    <p className="text-xs font-bold text-primary mb-1">Sarah (HR)</p>
                    <p className="text-xs text-secondary">Don't forget to submit your investment proofs by Friday!</p>
                </div>
            </div>
            <div className="flex items-start space-x-3 flex-row-reverse space-x-reverse">
                <div className="w-8 h-8 rounded-full bg-indigo-100 flex-shrink-0"></div>
                <div className="bg-indigo-50 p-3 rounded-2xl rounded-tr-none">
                    <p className="text-xs font-bold text-primary mb-1 text-right">You</p>
                    <p className="text-xs text-secondary">Thanks Sarah, uploading them now.</p>
                </div>
            </div>
        </div>
        <div className="mt-4 pt-4 border-t border-border-primary">
            <div className="flex gap-2">
                <input type="text" placeholder="Type a message..." className="flex-grow text-xs bg-slate-50 border-none rounded-lg px-3 py-2" />
                <button className="bg-pink-500 text-white p-2 rounded-lg hover:bg-pink-600 transition-colors"><SparklesIcon className="w-4 h-4" /></button>
            </div>
        </div>
    </div>
);

type HRTab = 'dashboard' | 'employees' | 'recruitment' | 'performance' | 'payroll' | 'expenses' | 'assets' | 'timesheets' | 'zippi';

export const HRHubView: React.FC = () => {
    const [activeTab, setActiveTab] = useState<HRTab>('dashboard');
    const [isLeaveModalOpen, setIsLeaveModalOpen] = useState(false);
    const [selectedMember, setSelectedMember] = useState<TeamMember | null>(null);

    return (
        <div className="flex h-full bg-app overflow-hidden">
            {/* Sidebar Navigation */}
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
                            className={`w-full flex items-center px-4 py-3 rounded-xl text-sm font-bold transition-all relative group ${
                                activeTab === item.id 
                                ? `${item.card || 'bg-indigo-50'} text-navy-royal shadow-lg scale-105` 
                                : 'text-secondary hover:bg-hover-subtle hover:text-primary'
                            }`}
                        >
                            <item.icon className={`w-5 h-5 mr-3 icon-embossed ${activeTab === item.id ? 'text-indigo-600' : 'text-tertiary'}`} />
                            {item.label}
                            {activeTab === item.id && <div className="absolute right-2 top-2 bottom-2 w-1 bg-indigo-600 rounded-full" />}
                        </button>
                    ))}
                </nav>
                <div className="p-4">
                    <div className="bg-slate-900 rounded-2xl p-4 text-center">
                        <div className="w-12 h-12 bg-white/10 rounded-full flex items-center justify-center mx-auto mb-3 backdrop-blur-sm">
                            <SparklesIcon className="w-6 h-6 text-yellow-400" />
                        </div>
                        <h4 className="text-white font-bold text-sm">Ask Genie</h4>
                        <p className="text-slate-400 text-xs mt-1 mb-3">Your HR AI Assistant</p>
                        <button className="w-full bg-white text-slate-900 py-2 rounded-lg text-xs font-bold hover:bg-slate-100 transition-colors">Start Chat</button>
                    </div>
                </div>
            </aside>

            {/* Main Content Area */}
            <main className="flex-grow flex flex-col h-full overflow-hidden">
                {/* Mobile Header */}
                <header className="lg:hidden flex-shrink-0 bg-surface border-b border-border-primary p-4 flex items-center justify-between">
                    <h1 className="font-bold text-primary">PeopleOS</h1>
                    <select 
                        value={activeTab} 
                        onChange={(e) => setActiveTab(e.target.value as HRTab)}
                        className="bg-app border-none text-sm font-bold rounded-lg px-3 py-2"
                    >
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
                                    {/* Announcements Marquee */}
                                    <div className="bg-gradient-to-r from-orange-500 to-amber-500 rounded-2xl p-1 shadow-lg">
                                        <div className="bg-white rounded-xl p-4 flex items-center justify-between">
                                            <div className="flex items-center overflow-hidden">
                                                <MegaphoneIcon className="w-5 h-5 text-orange-500 mr-3 flex-shrink-0" />
                                                <p className="text-sm font-medium text-primary truncate">
                                                    <span className="font-bold mr-2">New:</span> {announcements[0].title}
                                                </p>
                                            </div>
                                            <button className="text-xs font-bold text-orange-600 ml-4 whitespace-nowrap hover:underline">View All</button>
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
                                                <div key={member.id} className="min-w-[120px] flex flex-col items-center p-3 bg-slate-50 rounded-xl border border-slate-100">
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
                                            <button className="w-full text-left px-4 py-3 bg-slate-50 hover:bg-slate-100 rounded-xl text-sm font-medium text-secondary transition-colors">📄 Request Letter</button>
                                            <button className="w-full text-left px-4 py-3 bg-slate-50 hover:bg-slate-100 rounded-xl text-sm font-medium text-secondary transition-colors">🏥 Insurance Card</button>
                                            <button className="w-full text-left px-4 py-3 bg-slate-50 hover:bg-slate-100 rounded-xl text-sm font-medium text-secondary transition-colors">✈️ Travel Request</button>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        )}

                        {activeTab === 'employees' && <EmployeeDirectory onSelect={setSelectedMember} />}
                        {activeTab === 'recruitment' && <RecruitmentDashboard />}
                        {activeTab === 'performance' && <PerformanceDashboard />}
                        {activeTab === 'payroll' && <PayrollDashboard />}
                        {activeTab === 'expenses' && <ExpensesView />}
                        {activeTab === 'assets' && <AssetAndHelpdeskView />}
                        {activeTab === 'timesheets' && <TimesheetView />}
                        
                        {activeTab === 'zippi' && (
                            <div className="h-[600px] animate-in fade-in">
                                <ZippiWidget />
                            </div>
                        )}
                    </div>
                </div>
            </main>

            <LeaveRequestModal
                isOpen={isLeaveModalOpen}
                onClose={() => setIsLeaveModalOpen(false)}
            />
            <TeamMemberDetailModal
                isOpen={!!selectedMember}
                onClose={() => setSelectedMember(null)}
                member={selectedMember}
            />
        </div>
    );
};
