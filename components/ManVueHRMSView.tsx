
import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
    UsersIcon, CreditCardIcon, ClockIcon, StarIcon, 
    FileCheckIcon, BriefcaseIcon,
    ArrowLeftIcon, DatabaseIcon, ShieldIcon, ActivityIcon,
    PlusIcon, CheckCircleIcon, ZapIcon,
    BuildingIcon, WalletIcon, MessageSquareIcon, GlobeIcon,
    SmartphoneIcon, CpuIcon, LayersIcon
} from './icons';

type HRModule = 'onboarding' | 'payroll' | 'attendance' | 'performance' | 'exit' | 'assets' | 'documents';

export const ManVueHRMSView: React.FC<{ onBack: () => void }> = ({ onBack }) => {
    const [activeModule, setActiveModule] = useState<HRModule | null>(null);

    const modules = [
        { id: 'onboarding', label: 'Onboarding', icon: ZapIcon, color: 'text-emerald-500', bg: 'bg-emerald-50', desc: 'Seamless new hire induction & workflow' },
        { id: 'payroll', label: 'Smart Payroll', icon: WalletIcon, color: 'text-indigo-600', bg: 'bg-indigo-50', desc: 'Automated salary dispersion & compliance' },
        { id: 'attendance', label: 'Attendance', icon: ClockIcon, color: 'text-blue-500', bg: 'bg-blue-50', desc: 'Biometric, Geo-fence & Leave tracking' },
        { id: 'performance', label: 'Performance', icon: ActivityIcon, color: 'text-rose-500', bg: 'bg-rose-50', desc: 'OKRs, 360 Feedback & Appraisals' },
        { id: 'assets', label: 'Asset Management', icon: CpuIcon, color: 'text-amber-600', bg: 'bg-amber-50', desc: 'IT Asset tracking & lifecycle' },
        { id: 'documents', label: 'E-Locker', icon: FileCheckIcon, color: 'text-teal-600', bg: 'bg-teal-50', desc: 'Secure document storage & compliance' },
        { id: 'exit', label: 'Exit Portal', icon: ShieldIcon, color: 'text-slate-500', bg: 'bg-slate-50', desc: 'Clerance workflow & FnF settlement' },
    ];

    return (
        <div className="flex flex-col h-full bg-slate-50 relative overflow-hidden font-sans">
            {/* Header */}
            <header className="bg-white border-b border-slate-100 p-8 md:p-12 sticky top-0 z-30 shadow-sm">
                <div className="max-w-7xl mx-auto flex flex-col md:flex-row md:items-center justify-between gap-6">
                    <div className="flex items-center gap-6">
                        <button 
                            onClick={activeModule ? () => setActiveModule(null) : onBack}
                            className="p-4 bg-white rounded-2xl shadow-lg border border-slate-100 hover:scale-110 active:scale-95 transition-all text-slate-400 hover:text-navy-royal"
                        >
                            <ArrowLeftIcon className="w-5 h-5" />
                        </button>
                        <div>
                            <div className="flex items-center gap-2 mb-1">
                                <BuildingIcon className="w-4 h-4 text-accent/60" />
                                <h1 className="text-[10px] font-black uppercase tracking-[0.3em] text-slate-400">Enterprise HR Suite</h1>
                            </div>
                            <h2 className="text-4xl font-black text-navy-royal tracking-tighter italic uppercase underline decoration-accent/20 decoration-8 underline-offset-4">ManVue HRMS</h2>
                        </div>
                    </div>

                    <div className="flex items-center gap-4">
                        <div className="px-4 py-2 bg-emerald-50 border border-emerald-100 rounded-xl">
                            <div className="text-[9px] font-black text-emerald-600 uppercase tracking-widest">System Health</div>
                            <div className="flex items-center gap-2 mt-0.5">
                                <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></div>
                                <span className="text-sm font-black text-navy-royal uppercase italic">Live & Secure</span>
                            </div>
                        </div>
                    </div>
                </div>
            </header>

            <main className="flex-grow p-6 md:p-12 overflow-y-auto custom-scrollbar">
                <div className="max-w-7xl mx-auto h-full">
                    <AnimatePresence mode="wait">
                        {!activeModule ? (
                            <motion.div 
                                key="grid"
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                exit={{ opacity: 0, scale: 0.95 }}
                                className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
                            >
                                {modules.map((m) => (
                                    <button
                                        key={m.id}
                                        onClick={() => setActiveModule(m.id as HRModule)}
                                        className="tile-3d-front p-10 bg-white group hover:translate-y-[-8px] transition-all duration-500 text-left relative overflow-hidden flex flex-col h-64 shadow-xl border border-slate-100"
                                    >
                                        <div className={`absolute top-0 right-0 w-32 h-32 ${m.bg} rounded-bl-full group-hover:scale-125 transition-transform duration-700`}></div>
                                        
                                        <div className={`w-16 h-16 rounded-2xl bg-white flex items-center justify-center mb-6 shadow-xl border border-slate-50 transition-all duration-500 group-hover:rotate-12`}>
                                            <m.icon className={`w-8 h-8 ${m.color}`} />
                                        </div>

                                        <h3 className="text-2xl font-black text-navy-royal uppercase italic tracking-tight mb-2 group-hover:text-accent transition-colors">{m.label}</h3>
                                        <p className="text-xs font-bold text-slate-400 uppercase tracking-widest leading-relaxed opacity-80">{m.desc}</p>
                                        
                                        <div className="mt-auto flex justify-end">
                                            <div className="w-10 h-10 rounded-full bg-slate-50 border border-slate-100 flex items-center justify-center group-hover:bg-accent group-hover:text-white transition-all shadow-sm">
                                                <PlusIcon className="w-5 h-5" />
                                            </div>
                                        </div>
                                    </button>
                                ))}
                            </motion.div>
                        ) : (
                            <motion.div 
                                key="module-view"
                                initial={{ opacity: 0, x: 20 }}
                                animate={{ opacity: 1, x: 0 }}
                                exit={{ opacity: 0, x: -20 }}
                                className="h-full flex flex-col"
                            >
                                <div className="bg-white rounded-[3rem] p-10 md:p-14 border border-slate-200 shadow-2xl relative overflow-hidden flex-grow flex flex-col">
                                    <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-accent/5 blur-[100px] rounded-full -translate-y-1/2 translate-x-1/2 pointer-events-none"></div>

                                    <div className="flex items-start justify-between mb-12 relative z-10">
                                        <div className="flex items-center gap-8">
                                            <div className="w-24 h-24 rounded-3xl bg-slate-50 flex items-center justify-center shadow-inner border border-slate-100 p-2">
                                                {(() => {
                                                    const m = modules.find(x => x.id === activeModule);
                                                    const Icon = m?.icon || ZapIcon;
                                                    return <Icon className={`w-12 h-12 ${m?.color || 'text-accent'}`} />;
                                                })()}
                                            </div>
                                            <div>
                                                <div className="flex items-center gap-3 mb-2">
                                                    <span className="text-[10px] font-black uppercase px-3 py-1 bg-navy-royal text-white rounded-lg tracking-widest">Module Active</span>
                                                    <span className="text-[10px] font-black uppercase text-accent tracking-widest flex items-center gap-1">
                                                        <ShieldIcon className="w-3 h-3" />
                                                        End-to-End Encrypted
                                                    </span>
                                                </div>
                                                <h2 className="text-5xl font-black text-navy-royal tracking-tighter italic uppercase">{modules.find(x => x.id === activeModule)?.label}</h2>
                                            </div>
                                        </div>
                                        <div className="hidden md:flex flex-col items-end">
                                            <div className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1 italic">Last Synced</div>
                                            <div className="text-lg font-black text-navy-royal">LIVE (Seconds ago)</div>
                                        </div>
                                    </div>

                                    <div className="flex-grow grid grid-cols-1 lg:grid-cols-3 gap-12 overflow-y-auto custom-scrollbar pr-4">
                                        <div className="lg:col-span-2 space-y-10">
                                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                                {/* Stat Cards */}
                                                <div className="p-8 bg-slate-50 border border-slate-100 rounded-[2.5rem] flex items-center gap-6">
                                                    <div className="w-14 h-14 rounded-2xl bg-white shadow-xl flex items-center justify-center">
                                                        <ActivityIcon className="w-8 h-8 text-blue-500" />
                                                    </div>
                                                    <div>
                                                        <div className="text-3xl font-black text-navy-royal italic tracking-tighter">04 Active</div>
                                                        <div className="text-[9px] font-black text-slate-400 uppercase tracking-widest mt-1">Pending Actions</div>
                                                    </div>
                                                </div>
                                                <div className="p-8 bg-slate-50 border border-slate-100 rounded-[2.5rem] flex items-center gap-6">
                                                    <div className="w-14 h-14 rounded-2xl bg-white shadow-xl flex items-center justify-center">
                                                        <CheckCircleIcon className="w-8 h-8 text-emerald-500" />
                                                    </div>
                                                    <div>
                                                        <div className="text-3xl font-black text-navy-royal italic tracking-tighter">98% Done</div>
                                                        <div className="text-[9px] font-black text-slate-400 uppercase tracking-widest mt-1">Compliance Rate</div>
                                                    </div>
                                                </div>
                                            </div>

                                            <div className="space-y-6">
                                                <div className="flex items-center justify-between">
                                                    <h3 className="text-lg font-black text-navy-royal uppercase italic tracking-tight flex items-center gap-3">
                                                        <LayersIcon className="w-5 h-5 text-accent" />
                                                        Dynamic Workflow
                                                    </h3>
                                                    <button className="text-[10px] font-black text-accent uppercase tracking-widest hover:underline italic">Configure Rules</button>
                                                </div>
                                                
                                                <div className="space-y-4">
                                                    {[1, 2, 3].map((i) => (
                                                        <div key={i} className="group p-6 bg-white border border-slate-100 rounded-3xl flex items-center justify-between hover:border-accent/40 shadow-sm hover:shadow-xl transition-all cursor-pointer">
                                                            <div className="flex items-center gap-4">
                                                                <div className="w-12 h-12 rounded-2xl bg-slate-50 flex items-center justify-center text-slate-400 group-hover:bg-accent/10 group-hover:text-accent transition-colors">
                                                                    <ZapIcon className="w-6 h-6" />
                                                                </div>
                                                                <div>
                                                                    <div className="text-sm font-black text-navy-royal uppercase italic">Automated Action {i}</div>
                                                                    <div className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mt-0.5">Triggered by system events</div>
                                                                </div>
                                                            </div>
                                                            <div className="flex items-center gap-3">
                                                                <span className="text-[9px] font-black uppercase text-slate-300 tracking-widest">Active</span>
                                                                <div className="w-8 h-8 rounded-full border border-slate-100 flex items-center justify-center text-slate-300 group-hover:text-accent group-hover:border-accent transition-all">
                                                                    <CheckCircleIcon className="w-4 h-4" />
                                                                </div>
                                                            </div>
                                                        </div>
                                                    ))}
                                                </div>
                                            </div>
                                        </div>

                                        <div className="space-y-8">
                                            <div className="p-8 bg-navy-royal rounded-[2.5rem] text-white shadow-2xl relative overflow-hidden group">
                                                <div className="absolute top-0 right-0 w-32 h-32 bg-white/5 blur-3xl rounded-full"></div>
                                                <div className="relative z-10">
                                                    <div className="w-12 h-12 rounded-2xl bg-white/10 backdrop-blur-md flex items-center justify-center border border-white/20 mb-6">
                                                        <StarIcon className="w-7 h-7 text-accent shadow-glow" />
                                                    </div>
                                                    <h4 className="text-xl font-black italic uppercase tracking-tight mb-2">Module Summary</h4>
                                                    <p className="text-xs font-medium text-slate-300 leading-relaxed italic opacity-80 mb-6">Experience the future of HR operations with ManVue intelligence. Precision, automation, and compliance baked into every click.</p>
                                                    <button className="w-full py-4 bg-white text-navy-royal rounded-2xl font-black uppercase tracking-widest text-[10px] hover:scale-[1.02] active:scale-95 transition-all shadow-xl">Generate Insights</button>
                                                </div>
                                            </div>

                                            <div className="bg-white border border-slate-100 rounded-[2.5rem] p-8 shadow-inner">
                                                <h4 className="text-[11px] font-black text-navy-royal uppercase italic tracking-tight mb-6">Global Sync Status</h4>
                                                <div className="space-y-6">
                                                    {['Payroll Gateway', 'Biometric Hub', 'E-Auth Node'].map((node, i) => (
                                                        <div key={i} className="flex items-center justify-between">
                                                            <div className="flex items-center gap-3">
                                                                <div className={`w-2 h-2 rounded-full ${i === 2 ? 'bg-amber-500 animate-pulse' : 'bg-emerald-500'}`}></div>
                                                                <span className="text-[10px] font-black text-slate-500 uppercase tracking-widest">{node}</span>
                                                            </div>
                                                            <span className="text-[9px] font-black text-navy-royal uppercase italic tracking-tight">{i === 2 ? 'Connecting' : 'Operational'}</span>
                                                        </div>
                                                    ))}
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </motion.div>
                        )}
                    </AnimatePresence>
                </div>
            </main>

            {/* Background Branding */}
            <div className="absolute -bottom-20 -left-20 w-[600px] h-[600px] bg-accent/5 blur-[150px] rounded-full pointer-events-none"></div>
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 opacity-[0.02] pointer-events-none select-none">
                <span className="text-[300px] font-black uppercase italic tracking-tighter">MANVUE</span>
            </div>
        </div>
    );
};
