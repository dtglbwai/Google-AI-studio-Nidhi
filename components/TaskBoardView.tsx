
import React, { useState, useMemo, useEffect } from 'react';
import { 
    PlusIcon, ClockIcon, CheckCircleIcon, Trash2Icon, 
    BriefcaseIcon, LayersIcon, CalendarIcon, ChevronRightIcon 
} from './icons';
import type { Task, PlannerState, Project } from '../types';

// --- Constants & Mock Data ---

const PROJECT_COLORS = [
    { name: 'Saffron', hex: '#FF9933', bg: 'bg-orange-100', text: 'text-orange-700', border: 'border-orange-200' },
    { name: 'Emerald', hex: '#128807', bg: 'bg-green-100', text: 'text-green-700', border: 'border-green-200' },
    { name: 'Navy', hex: '#000080', bg: 'bg-indigo-100', text: 'text-indigo-700', border: 'border-indigo-200' },
    { name: 'Rose', hex: '#e11d48', bg: 'bg-rose-100', text: 'text-rose-700', border: 'border-rose-200' },
    { name: 'Amber', hex: '#d97706', bg: 'bg-amber-100', text: 'text-amber-700', border: 'border-amber-200' },
    { name: 'Sky', hex: '#0284c7', bg: 'bg-sky-100', text: 'text-sky-700', border: 'border-sky-200' },
];

const DEFAULT_PROJECTS: Project[] = [
    { id: 'p1', name: 'Strategy Q4', color: '#FF9933' },
    { id: 'p2', name: 'Website Revamp', color: '#000080' },
    { id: 'p3', name: 'Client Outreach', color: '#128807' },
];

const INITIAL_TASKS: PlannerState = {
    projects: DEFAULT_PROJECTS,
    waitingList: [
        { id: 'w1', title: 'Draft initial concept', estimatedMinutes: 60, completed: false, projectId: 'p1' },
        { id: 'w2', title: 'Competitor analysis', estimatedMinutes: 120, completed: false, projectId: 'p1' },
        { id: 'w3', title: 'Update homepage copy', estimatedMinutes: 45, completed: false, projectId: 'p2' },
        { id: 'w4', title: 'Fix mobile navbar bug', estimatedMinutes: 30, completed: false, projectId: 'p2' },
    ],
    dailyTasks: {
        // Today's date dynamic key injection would happen in state init usually, simplified here
        [new Date().toISOString().split('T')[0]]: [
            { id: 't1', title: 'Weekly Team Sync', estimatedMinutes: 60, completed: true, projectId: 'p1' },
            { id: 't2', title: 'Email new leads', estimatedMinutes: 90, completed: false, projectId: 'p3' },
        ]
    }
};

// --- Helper Functions ---

const formatDuration = (minutes: number) => {
    const h = Math.floor(minutes / 60);
    const m = minutes % 60;
    if (h > 0 && m > 0) return `${h}h ${m}m`;
    if (h > 0) return `${h}h`;
    return `${m}m`;
};

const getProjectStyle = (colorHex: string) => {
    const color = PROJECT_COLORS.find(c => c.hex === colorHex);
    return color || PROJECT_COLORS[0]; // Default fallback
};

// --- Components ---

const TaskCard: React.FC<{
    task: Task;
    projects: Project[];
    onToggle: () => void;
    onDelete: () => void;
    onDragStart: (e: React.DragEvent) => void;
    compact?: boolean;
}> = ({ task, projects, onToggle, onDelete, onDragStart, compact }) => {
    const project = projects.find(p => p.id === task.projectId);
    const style = getProjectStyle(project?.color || '#000000');

    return (
        <div
            draggable
            onDragStart={onDragStart}
            className={`
                bg-white border border-border-primary rounded-xl p-3 mb-2 
                shadow-sm hover:shadow-md transition-all cursor-grab active:cursor-grabbing 
                relative group overflow-hidden
                ${task.completed ? 'opacity-60' : ''}
            `}
        >
            {/* Color Strip */}
            <div className="absolute left-0 top-0 bottom-0 w-1" style={{ backgroundColor: project?.color }}></div>

            <div className="flex items-start gap-2 pl-2">
                <button
                    onClick={(e) => { e.stopPropagation(); onToggle(); }}
                    className={`flex-shrink-0 w-5 h-5 rounded-md border mt-0.5 flex items-center justify-center transition-colors ${task.completed ? 'bg-green-500 border-green-500 text-white' : 'border-border-secondary hover:border-accent'}`}
                >
                    {task.completed && <CheckCircleIcon className="w-3.5 h-3.5" />}
                </button>
                <div className="flex-grow min-w-0">
                    <p className={`text-sm font-semibold leading-tight truncate ${task.completed ? 'text-secondary line-through' : 'text-primary'}`}>
                        {task.title}
                    </p>
                    <div className="flex items-center gap-2 mt-1.5">
                        <span className={`text-[9px] font-bold px-1.5 py-0.5 rounded ${style.bg} ${style.text} uppercase tracking-wider truncate max-w-[80px]`}>
                            {project?.name || 'No Project'}
                        </span>
                        {!compact && (
                            <span className="text-[10px] font-bold text-secondary flex items-center bg-app px-1.5 py-0.5 rounded">
                                <ClockIcon className="w-2.5 h-2.5 mr-1" />
                                {formatDuration(task.estimatedMinutes)}
                            </span>
                        )}
                    </div>
                </div>
                <button 
                    onClick={(e) => { e.stopPropagation(); onDelete(); }}
                    className="text-secondary hover:text-red-500 opacity-0 group-hover:opacity-100 transition-opacity p-1 rounded hover:bg-app"
                >
                    <Trash2Icon className="w-3.5 h-3.5" />
                </button>
            </div>
        </div>
    );
};

const AddTaskModal: React.FC<{
    isOpen: boolean;
    onClose: () => void;
    projects: Project[];
    onSave: (title: string, minutes: number, projectId: string) => void;
    initialProjectId?: string;
}> = ({ isOpen, onClose, projects, onSave, initialProjectId }) => {
    const [title, setTitle] = useState('');
    const [minutes, setMinutes] = useState(30);
    const [projectId, setProjectId] = useState(initialProjectId || (projects[0]?.id || ''));

    useEffect(() => {
        if (isOpen) {
            setTitle('');
            setMinutes(30);
            setProjectId(initialProjectId || projects[0]?.id || '');
        }
    }, [isOpen, initialProjectId, projects]);

    if (!isOpen) return null;

    return (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4" onClick={onClose}>
            <div className="bg-surface w-full max-w-sm rounded-2xl shadow-2xl p-6 border border-border-primary" onClick={e => e.stopPropagation()}>
                <h3 className="text-lg font-bold text-primary mb-4">New Task</h3>
                <input 
                    autoFocus
                    className="w-full bg-app border border-border-secondary rounded-xl px-4 py-3 mb-4 focus:ring-2 focus:ring-accent outline-none"
                    placeholder="What needs to be done?"
                    value={title}
                    onChange={e => setTitle(e.target.value)}
                    onKeyDown={e => {
                        if (e.key === 'Enter' && title.trim()) {
                            onSave(title, minutes, projectId);
                        }
                    }}
                />
                
                <div className="grid grid-cols-2 gap-4 mb-6">
                    <div>
                        <label className="block text-xs font-bold text-secondary uppercase mb-1">Time Estimate</label>
                        <select 
                            value={minutes} 
                            onChange={e => setMinutes(Number(e.target.value))}
                            className="w-full bg-app border border-border-secondary rounded-lg px-3 py-2 text-sm"
                        >
                            <option value="15">15m</option>
                            <option value="30">30m</option>
                            <option value="45">45m</option>
                            <option value="60">1h</option>
                            <option value="90">1h 30m</option>
                            <option value="120">2h</option>
                            <option value="180">3h</option>
                            <option value="240">4h</option>
                        </select>
                    </div>
                    <div>
                        <label className="block text-xs font-bold text-secondary uppercase mb-1">Project</label>
                        <select 
                            value={projectId} 
                            onChange={e => setProjectId(e.target.value)}
                            className="w-full bg-app border border-border-secondary rounded-lg px-3 py-2 text-sm"
                        >
                            {projects.map(p => (
                                <option key={p.id} value={p.id}>{p.name}</option>
                            ))}
                        </select>
                    </div>
                </div>

                <div className="flex justify-end gap-2">
                    <button onClick={onClose} className="px-4 py-2 text-sm font-bold text-secondary hover:bg-app rounded-lg">Cancel</button>
                    <button 
                        disabled={!title.trim()}
                        onClick={() => onSave(title, minutes, projectId)}
                        className="px-6 py-2 text-sm font-bold text-white bg-accent hover:bg-accent-hover rounded-lg disabled:opacity-50"
                    >
                        Add Task
                    </button>
                </div>
            </div>
        </div>
    );
};

const AddProjectModal: React.FC<{
    isOpen: boolean;
    onClose: () => void;
    onSave: (name: string, color: string) => void;
}> = ({ isOpen, onClose, onSave }) => {
    const [name, setName] = useState('');
    const [selectedColor, setSelectedColor] = useState(PROJECT_COLORS[0].hex);

    if (!isOpen) return null;

    return (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4" onClick={onClose}>
            <div className="bg-surface w-full max-w-sm rounded-2xl shadow-2xl p-6 border border-border-primary" onClick={e => e.stopPropagation()}>
                <h3 className="text-lg font-bold text-primary mb-4">New Project</h3>
                <input 
                    autoFocus
                    className="w-full bg-app border border-border-secondary rounded-xl px-4 py-3 mb-4 focus:ring-2 focus:ring-accent outline-none"
                    placeholder="Project Name"
                    value={name}
                    onChange={e => setName(e.target.value)}
                />
                
                <div className="mb-6">
                    <label className="block text-xs font-bold text-secondary uppercase mb-2">Color Code</label>
                    <div className="flex gap-2 justify-between">
                        {PROJECT_COLORS.map(c => (
                            <button
                                key={c.hex}
                                onClick={() => setSelectedColor(c.hex)}
                                className={`w-8 h-8 rounded-full border-2 transition-all ${selectedColor === c.hex ? 'border-primary scale-110' : 'border-transparent hover:scale-105'}`}
                                style={{ backgroundColor: c.hex }}
                                title={c.name}
                            />
                        ))}
                    </div>
                </div>

                <div className="flex justify-end gap-2">
                    <button onClick={onClose} className="px-4 py-2 text-sm font-bold text-secondary hover:bg-app rounded-lg">Cancel</button>
                    <button 
                        disabled={!name.trim()}
                        onClick={() => { onSave(name, selectedColor); onClose(); setName(''); }}
                        className="px-6 py-2 text-sm font-bold text-white bg-accent hover:bg-accent-hover rounded-lg disabled:opacity-50"
                    >
                        Create Project
                    </button>
                </div>
            </div>
        </div>
    );
};

export const TaskBoardView: React.FC = () => {
    const [planner, setPlanner] = useState<PlannerState>(() => {
        try {
            const saved = localStorage.getItem('bharatcloud_taskboard_v1');
            if (saved) return JSON.parse(saved);
        } catch {
            // ignore
        }
        return INITIAL_TASKS;
    });
    const [isTaskModalOpen, setIsTaskModalOpen] = useState(false);
    const [isProjectModalOpen, setIsProjectModalOpen] = useState(false);
    const [activeModalContext, setActiveModalContext] = useState<{ type: 'waiting' | 'day', date?: string } | null>(null);
    const [dayOffset, setDayOffset] = useState(0);
    const [pendingDelete, setPendingDelete] = useState<{ taskId: string; listType: 'waiting' | 'day'; dateKey?: string } | null>(null);

    useEffect(() => {
        try {
            localStorage.setItem('bharatcloud_taskboard_v1', JSON.stringify(planner));
        } catch {
            // ignore
        }
    }, [planner]);

    const dates = useMemo(() => {
        const arr: string[] = [];
        const today = new Date();
        for (let i = 0; i < 5; i++) {
            const d = new Date(today);
            d.setDate(today.getDate() + dayOffset + i);
            arr.push(d.toISOString().split('T')[0]);
        }
        return arr;
    }, [dayOffset]);

    // --- Actions ---

    const handleAddTask = (title: string, minutes: number, projectId: string) => {
        const newTask: Task = {
            id: `t-${Date.now()}`,
            title,
            estimatedMinutes: minutes,
            projectId,
            completed: false,
        };

        setPlanner(prev => {
            const next = { ...prev };
            if (activeModalContext?.type === 'waiting') {
                next.waitingList = [newTask, ...next.waitingList];
            } else if (activeModalContext?.type === 'day' && activeModalContext.date) {
                const dateKey = activeModalContext.date;
                next.dailyTasks[dateKey] = [newTask, ...(next.dailyTasks[dateKey] || [])];
            }
            return next;
        });
        setIsTaskModalOpen(false);
    };

    const handleAddProject = (name: string, color: string) => {
        const newProject: Project = {
            id: `p-${Date.now()}`,
            name,
            color
        };
        setPlanner(prev => ({
            ...prev,
            projects: [...prev.projects, newProject]
        }));
    };

    const toggleTask = (taskId: string, listType: 'waiting' | 'day', dateKey?: string) => {
        setPlanner(prev => {
            const next = { ...prev };
            if (listType === 'waiting') {
                next.waitingList = next.waitingList.map(t => t.id === taskId ? { ...t, completed: !t.completed } : t);
            } else if (dateKey) {
                next.dailyTasks[dateKey] = next.dailyTasks[dateKey].map(t => t.id === taskId ? { ...t, completed: !t.completed } : t);
            }
            return next;
        });
    };

    const deleteTask = (taskId: string, listType: 'waiting' | 'day', dateKey?: string) => {
        setPendingDelete({ taskId, listType, dateKey });
    };

    const confirmDeleteTask = () => {
        if (!pendingDelete) return;
        const { taskId, listType, dateKey } = pendingDelete;
        setPlanner(prev => {
            const next = { ...prev };
            if (listType === 'waiting') {
                next.waitingList = next.waitingList.filter(t => t.id !== taskId);
            } else if (dateKey) {
                next.dailyTasks[dateKey] = (next.dailyTasks[dateKey] || []).filter(t => t.id !== taskId);
            }
            return next;
        });
        setPendingDelete(null);
    };

    // --- Drag and Drop Logic ---

    const handleDragStart = (e: React.DragEvent, taskId: string, source: string) => {
        e.dataTransfer.setData('taskId', taskId);
        e.dataTransfer.setData('source', source);
        e.dataTransfer.effectAllowed = 'move';
    };

    const handleDrop = (e: React.DragEvent, target: string) => {
        e.preventDefault();
        const taskId = e.dataTransfer.getData('taskId');
        const source = e.dataTransfer.getData('source');

        if (source === target) return;

        setPlanner(prev => {
            const next = { ...prev };
            let task: Task | undefined;

            // Remove from Source
            if (source === 'waiting') {
                task = next.waitingList.find(t => t.id === taskId);
                next.waitingList = next.waitingList.filter(t => t.id !== taskId);
            } else {
                task = next.dailyTasks[source]?.find(t => t.id === taskId);
                next.dailyTasks[source] = next.dailyTasks[source]?.filter(t => t.id !== taskId) || [];
            }

            if (!task) return prev;

            // Add to Target
            if (target === 'waiting') {
                next.waitingList = [task, ...next.waitingList];
            } else {
                next.dailyTasks[target] = [task, ...(next.dailyTasks[target] || [])];
            }

            return next;
        });
    };

    const getWorkload = (tasks: Task[]) => {
        const totalMinutes = tasks.filter(t => !t.completed).reduce((acc, t) => acc + t.estimatedMinutes, 0);
        const capacity = 8 * 60; // 8 hours
        const percentage = Math.min((totalMinutes / capacity) * 100, 100);
        
        // Bordio-style color coding for capacity
        let barColor = 'bg-green-500';
        if (percentage > 75) barColor = 'bg-orange-500';
        if (percentage > 100) barColor = 'bg-red-500';

        return {
            formatted: formatDuration(totalMinutes),
            percentage,
            barColor
        };
    };

    return (
        <div className="flex h-full bg-app font-sans overflow-hidden">
            {/* Left Sidebar: Projects & Waiting List */}
            <aside className="w-80 flex-shrink-0 bg-surface border-r border-border-primary flex flex-col z-20 shadow-xl">
                
                {/* Project List */}
                <div className="p-6 border-b border-border-primary max-h-1/3 overflow-y-auto custom-scrollbar">
                    <div className="flex justify-between items-center mb-4">
                        <h2 className="text-sm font-black text-secondary uppercase tracking-widest flex items-center gap-2">
                            <LayersIcon className="w-4 h-4" /> Projects
                        </h2>
                        <button onClick={() => setIsProjectModalOpen(true)} className="p-1.5 rounded-lg hover:bg-hover-subtle text-primary transition-colors">
                            <PlusIcon className="w-4 h-4" />
                        </button>
                    </div>
                    <div className="space-y-1">
                        {planner.projects.map(p => (
                            <div key={p.id} className="flex items-center gap-3 px-3 py-2 rounded-lg hover:bg-app transition-colors group cursor-pointer">
                                <div className="w-3 h-3 rounded-full flex-shrink-0" style={{ backgroundColor: p.color }}></div>
                                <span className="text-sm font-medium text-primary truncate flex-grow">{p.name}</span>
                                <span className="text-xs text-tertiary opacity-0 group-hover:opacity-100 transition-opacity">
                                    {planner.waitingList.filter(t => t.projectId === p.id).length + 
                                     Object.values(planner.dailyTasks).flat().filter((t: Task) => t.projectId === p.id).length}
                                </span>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Waiting List (Backlog) */}
                <div className="flex-grow flex flex-col overflow-hidden bg-slate-50/50">
                    <div className="p-6 pb-2">
                        <div className="flex justify-between items-center mb-4">
                            <h2 className="text-sm font-black text-secondary uppercase tracking-widest flex items-center gap-2">
                                <BriefcaseIcon className="w-4 h-4" /> Waiting List
                            </h2>
                            <button 
                                onClick={() => { setActiveModalContext({ type: 'waiting' }); setIsTaskModalOpen(true); }}
                                className="bg-white border border-border-secondary shadow-sm px-3 py-1.5 rounded-lg text-xs font-bold text-primary hover:border-accent transition-colors"
                            >
                                + Add Task
                            </button>
                        </div>
                    </div>
                    <div 
                        className="flex-grow overflow-y-auto px-6 pb-6 space-y-2 custom-scrollbar"
                        onDragOver={e => e.preventDefault()}
                        onDrop={e => handleDrop(e, 'waiting')}
                    >
                        {planner.waitingList.length === 0 ? (
                            <div className="text-center py-10 border-2 border-dashed border-border-secondary rounded-2xl">
                                <p className="text-xs text-tertiary font-medium">No unscheduled tasks</p>
                            </div>
                        ) : (
                            planner.waitingList.map(task => (
                                <TaskCard 
                                    key={task.id} 
                                    task={task} 
                                    projects={planner.projects} 
                                    onToggle={() => toggleTask(task.id, 'waiting')} 
                                    onDelete={() => deleteTask(task.id, 'waiting')}
                                    onDragStart={(e) => handleDragStart(e, task.id, 'waiting')}
                                    compact
                                />
                            ))
                        )}
                    </div>
                </div>
            </aside>

            {/* Main Content: Weekly Calendar */}
            <main className="flex-grow flex flex-col overflow-hidden">
                {/* Header */}
                <header className="flex-shrink-0 bg-surface border-b border-border-primary p-6 flex justify-between items-center">
                    <div>
                        <h1 className="text-2xl font-black text-primary tracking-tight flex items-center gap-3">
                            <CalendarIcon className="w-6 h-6 text-accent" />
                            KaryaPatal Planning
                        </h1>
                        <p className="text-xs text-secondary font-medium mt-1 ml-9">Drag tasks from the Waiting List to schedule them.</p>
                    </div>
                    <div className="flex items-center gap-4">
                        <div className="flex items-center gap-2 text-xs font-bold text-secondary bg-app px-3 py-1.5 rounded-lg border border-border-secondary">
                            <span className="w-2 h-2 rounded-full bg-green-500"></span> Available
                            <span className="w-2 h-2 rounded-full bg-orange-500 ml-2"></span> Busy
                            <span className="w-2 h-2 rounded-full bg-red-500 ml-2"></span> Overloaded
                        </div>
                    </div>
                </header>

                {/* Days Grid */}
                <div className="flex-grow overflow-x-auto overflow-y-hidden bg-app/50 p-6">
                    <div className="flex h-full gap-4 min-w-max">
                        {dates.map(date => {
                            const dayTasks = planner.dailyTasks[date] || [];
                            const workload = getWorkload(dayTasks);
                            const isToday = date === new Date().toISOString().split('T')[0];
                            const dateObj = new Date(date);

                            return (
                                <div 
                                    key={date} 
                                    className={`w-72 flex-shrink-0 flex flex-col h-full rounded-[1.5rem] border transition-colors ${isToday ? 'bg-white border-accent shadow-xl ring-4 ring-accent/5' : 'bg-surface border-border-primary shadow-sm'}`}
                                    onDragOver={e => { e.preventDefault(); e.currentTarget.classList.add('bg-slate-50'); }}
                                    onDragLeave={e => e.currentTarget.classList.remove('bg-slate-50')}
                                    onDrop={e => { e.currentTarget.classList.remove('bg-slate-50'); handleDrop(e, date); }}
                                >
                                    {/* Column Header */}
                                    <div className={`p-5 border-b ${isToday ? 'border-accent/20 bg-accent/5' : 'border-border-primary'}`}>
                                        <div className="flex justify-between items-start mb-3">
                                            <div>
                                                <h3 className={`text-lg font-black uppercase tracking-tight ${isToday ? 'text-accent' : 'text-primary'}`}>
                                                    {dateObj.toLocaleDateString('en-US', { weekday: 'short' })}
                                                </h3>
                                                <p className="text-xs font-bold text-tertiary">
                                                    {dateObj.toLocaleDateString('en-US', { day: 'numeric', month: 'long' })}
                                                </p>
                                            </div>
                                            <button 
                                                onClick={() => { setActiveModalContext({ type: 'day', date }); setIsTaskModalOpen(true); }}
                                                className="text-tertiary hover:text-primary hover:bg-hover-subtle p-1.5 rounded-lg transition-colors"
                                            >
                                                <PlusIcon className="w-5 h-5" />
                                            </button>
                                        </div>
                                        
                                        {/* Workload Bar */}
                                        <div className="space-y-1.5">
                                            <div className="flex justify-between text-[10px] font-black uppercase tracking-wider text-secondary">
                                                <span>Workload</span>
                                                <span>{workload.formatted} / 8h</span>
                                            </div>
                                            <div className="h-1.5 w-full bg-app rounded-full overflow-hidden">
                                                <div 
                                                    className={`h-full rounded-full transition-all duration-500 ${workload.barColor}`} 
                                                    style={{ width: `${workload.percentage}%` }}
                                                ></div>
                                            </div>
                                        </div>
                                    </div>

                                    {/* Tasks Container */}
                                    <div className="flex-grow overflow-y-auto p-3 space-y-2 custom-scrollbar">
                                        {dayTasks.map(task => (
                                            <TaskCard 
                                                key={task.id} 
                                                task={task} 
                                                projects={planner.projects}
                                                onToggle={() => toggleTask(task.id, 'day', date)}
                                                onDelete={() => deleteTask(task.id, 'day', date)}
                                                onDragStart={(e) => handleDragStart(e, task.id, date)}
                                            />
                                        ))}
                                        {dayTasks.length === 0 && (
                                            <div className="h-32 border-2 border-dashed border-border-secondary rounded-xl flex items-center justify-center text-center p-4 opacity-50">
                                                <p className="text-xs font-bold text-tertiary">Free Day</p>
                                            </div>
                                        )}
                                    </div>
                                </div>
                            );
                        })}
                        
                        {/* Add Next Days Hint */}
                        <button
                            onClick={() => setDayOffset(prev => prev + 5)}
                            title="Next 5 Days"
                            className="w-16 flex items-center justify-center opacity-60 hover:opacity-100 transition-opacity cursor-pointer"
                        >
                            <div className="w-10 h-10 rounded-full bg-surface border border-border-primary flex items-center justify-center shadow-md">
                                <ChevronRightIcon className="w-5 h-5 text-secondary" />
                            </div>
                        </button>
                    </div>
                </div>
            </main>

            {/* Modals */}
            <AddTaskModal 
                isOpen={isTaskModalOpen} 
                onClose={() => setIsTaskModalOpen(false)} 
                projects={planner.projects}
                onSave={handleAddTask}
                initialProjectId={planner.projects[0]?.id}
            />
            
            <AddProjectModal
                isOpen={isProjectModalOpen}
                onClose={() => setIsProjectModalOpen(false)}
                onSave={handleAddProject}
            />

            {pendingDelete && (
                <div className="fixed inset-0 z-50 bg-black/50 backdrop-blur-sm flex items-center justify-center p-4" onClick={() => setPendingDelete(null)}>
                    <div className="bg-surface border border-border-primary rounded-2xl p-6 max-w-sm w-full space-y-4 shadow-2xl" onClick={(e) => e.stopPropagation()}>
                        <h3 className="text-lg font-bold text-primary">Delete Task?</h3>
                        <p className="text-sm text-secondary">Are you sure you want to remove this task from your board?</p>
                        <div className="flex justify-end gap-2">
                            <button onClick={() => setPendingDelete(null)} className="px-4 py-2 text-sm font-semibold rounded-lg bg-app text-secondary">Cancel</button>
                            <button onClick={confirmDeleteTask} className="px-4 py-2 text-sm font-semibold rounded-lg bg-red-600 text-white hover:bg-red-700">Delete</button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};
