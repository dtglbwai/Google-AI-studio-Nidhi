import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
    ClockIcon, StarIcon, FileCheckIcon, ArrowLeftIcon, ShieldIcon, ActivityIcon,
    PlusIcon, CheckCircleIcon, ZapIcon, BuildingIcon, WalletIcon, CpuIcon, LayersIcon
} from './icons';
import { generateContent } from '../services/geminiService';
import { GEMINI_MODEL_FLASH } from '../constants';

type HRModule = 'onboarding' | 'payroll' | 'attendance' | 'performance' | 'exit' | 'assets' | 'documents';

interface WorkflowRule {
    id: string;
    title: string;
    trigger: string;
    active: boolean;
}

const DEFAULT_RULES: Record<HRModule, WorkflowRule[]> = {
    onboarding: [
        { id: 'r1', title: 'Send Digital Offer & KYC Kit', trigger: 'On Candidate Offer Acceptance', active: true },
        { id: 'r2', title: 'Provision Email & Slack Workspace', trigger: 'On Joining Date - 2 Days', active: true },
        { id: 'r3', title: 'Assign Onboarding Buddy', trigger: 'On Day 1 Check-in', active: false },
    ],
    payroll: [
        { id: 'r1', title: 'Validate Attendance & LOP Cuts', trigger: 'Monthly on 25th', active: true },
        { id: 'r2', title: 'Compute Section 80C/TDS Deductions', trigger: 'Before Payout Batch', active: true },
        { id: 'r3', title: 'Dispatch Encrypted PDF Payslips', trigger: 'On Bank Settlement', active: true },
    ],
    attendance: [
        { id: 'r1', title: 'Flag Missing Punch-Out', trigger: 'Shift End + 2 Hours', active: true },
        { id: 'r2', title: 'Escalate Consecutive Absences', trigger: '3 Days Unplanned Leave', active: true },
        { id: 'r3', title: 'Sync Geo-fence Mobile Check-ins', trigger: 'Real-time', active: true },
    ],
    performance: [
        { id: 'r1', title: 'Open Quarterly OKR Check-in', trigger: 'Quarter End - 10 Days', active: true },
        { id: 'r2', title: 'Trigger 360 Peer Nominations', trigger: 'Mid-Year Review Window', active: false },
        { id: 'r3', title: 'Alert Manager on At-Risk Goals', trigger: 'Progress < 40%', active: true },
    ],
    assets: [
        { id: 'r1', title: 'Bind Laptop Serial to Asset Ledger', trigger: 'On IT Issue', active: true },
        { id: 'r2', title: 'Warranty Renewal Alert', trigger: '30 Days Before Expiry', active: true },
        { id: 'r3', title: 'Trigger Return Ticket on Separation', trigger: 'Exit Initiated', active: true },
    ],
    documents: [
        { id: 'r1', title: 'Verify PAN & Aadhaar Checksum', trigger: 'On Upload', active: true },
        { id: 'r2', title: 'Archive Signed NDA to Vault', trigger: 'eSign Completed', active: true },
        { id: 'r3', title: 'Compliance Audit Reminder', trigger: 'Quarterly', active: false },
    ],
    exit: [
        { id: 'r1', title: 'Initiate IT & Finance No-Dues', trigger: 'Notice Period Start', active: true },
        { id: 'r2', title: 'Compute Full & Final Settlement', trigger: 'Last Working Day - 3', active: true },
        { id: 'r3', title: 'Revoke SSO & VPN Access', trigger: 'LWD 18:00 IST', active: true },
    ]
};

export const ManVueHRMSView: React.FC<{ onBack: () => void }> = ({ onBack }) => {
    const [activeModule, setActiveModule] = useState<HRModule | null>(null);
    const [rulesByModule, setRulesByModule] = useState<Record<HRModule, WorkflowRule[]>>(DEFAULT_RULES);
    const [addingRule, setAddingRule] = useState(false);
    const [newRuleTitle, setNewRuleTitle] = useState('');
    const [insightsText, setInsightsText] = useState<string>('');
    const [insightsLoading, setInsightsLoading] = useState(false);

    const modules = [
        { id: 'onboarding', label: 'Onboarding', icon: ZapIcon, color: 'text-emerald-500', bg: 'bg-emerald-50', desc: 'Seamless new hire induction & workflow' },
        { id: 'payroll', label: 'Smart Payroll', icon: WalletIcon, color: 'text-indigo-600', bg: 'bg-indigo-50', desc: 'Automated salary dispersion & compliance' },
        { id: 'attendance', label: 'Attendance', icon: ClockIcon, color: 'text-blue-500', bg: 'bg-blue-50', desc: 'Biometric, Geo-fence & Leave tracking' },
        { id: 'performance', label: 'Performance', icon: ActivityIcon, color: 'text-rose-500', bg: 'bg-rose-50', desc: 'OKRs, 360 Feedback & Appraisals' },
        { id: 'assets', label: 'Asset Management', icon: CpuIcon, color: 'text-amber-600', bg: 'bg-amber-50', desc: 'IT Asset tracking & lifecycle' },
        { id: 'documents', label: 'E-Locker', icon: FileCheckIcon, color: 'text-teal-600', bg: 'bg-teal-50', desc: 'Secure document storage & compliance' },
        { id: 'exit', label: 'Exit Portal', icon: ShieldIcon, color: 'text-slate-500', bg: 'bg-slate-50', desc: 'Clearance workflow & FnF settlement' },
    ];

    const currentRules = activeModule ? rulesByModule[activeModule] : [];
    const activeRuleCount = currentRules.filter(r => r.active).length;

    const toggleRule = (ruleId: string) => {
        if (!activeModule) return;
        setRulesByModule(prev => ({
            ...prev,
            [activeModule]: prev[activeModule].map(r => r.id === ruleId ? { ...r, active: !r.active } : r)
        }));
    };

    const addCustomRule = (e: React.FormEvent) => {
        e.preventDefault();
        if (!activeModule || !newRuleTitle.trim()) return;
        setRulesByModule(prev => ({
            ...prev,
            [activeModule]: [...prev[activeModule], { id: `r-${Date.now()}`, title: newRuleTitle.trim(), trigger: 'Custom Event Trigger', active: true }]
        }));
        setNewRuleTitle('');
        setAddingRule(false);
    };

    const handleGenerateInsights = async () => {
        if (!activeModule) return;
        setInsightsLoading(true);
        setInsightsText('');
        try {
            const modLabel = modules.find(m => m.id === activeModule)?.label || activeModule;
            const res = await generateContent(
                `Provide 3 actionable enterprise HR operational insights and compliance recommendations for the "${modLabel}" module with ${activeRuleCount} active automation rules.`,
                [],
                { model: GEMINI_MODEL_FLASH, temperature: 0.3, maxOutputTokens: 450 }
            );
            setInsightsText(res.text);
        } catch {
            setInsightsText(`• Ensure audit logs are retained for all ${activeModule} rule triggers.\n• Review inactive workflow steps monthly to reduce manual HR SLA bottlenecks.`);
        } finally {
            setInsightsLoading(false);
        }
    };

    return (
        <div className="flex flex-col h-full bg-slate-50 relative overflow-hidden font-sans">
            <header className="bg-white border-b border-slate-100 p-8 md:p-10 sticky top-0 z-30 shadow-sm">
                <div className="max-w-7xl mx-auto flex flex-col md:flex-row md:items-center justify-between gap-6">
                    <div className="flex items-center gap-6">
                        <button
                            onClick={activeModule ? () => { setActiveModule(null); setInsightsText(''); } : onBack}
                            className="p-4 bg-white rounded-2xl shadow-lg border border-slate-100 hover:scale-110 active:scale-95 transition-all text-slate-400 hover:text-navy-royal"
                        >
                            <ArrowLeftIcon className="w-5 h-5" />
                        </button>
                        <div>
                            <div className="flex items-center gap-2 mb-1">
                                <BuildingIcon className="w-4 h-4 text-accent/60" />
                                <h1 className="text-[10px] font-black uppercase tracking-[0.3em] text-slate-400">Enterprise HR Suite</h1>
                            </div>
                            <h2 className="text-4xl font-black text-navy-royal tracking-tighter italic uppercase">ManVue HRMS</h2>
                        </div>
                    </div>

                    <div className="px-4 py-2 bg-emerald-50 border border-emerald-100 rounded-xl flex items-center gap-2">
                        <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></div>
                        <span className="text-sm font-black text-navy-royal uppercase italic">Live & Secure</span>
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
                                        onClick={() => { setActiveModule(m.id as HRModule); setInsightsText(''); }}
                                        className="tile-3d-front p-10 bg-white group hover:translate-y-[-6px] transition-all duration-300 text-left relative overflow-hidden flex flex-col h-64 shadow-xl border border-slate-100"
                                    >
                                        <div className="w-14 h-14 rounded-2xl bg-slate-50 flex items-center justify-center mb-6 shadow-md">
                                            <m.icon className={`w-7 h-7 ${m.color}`} />
                                        </div>
                                        <h3 className="text-2xl font-black text-navy-royal uppercase italic tracking-tight mb-2">{m.label}</h3>
                                        <p className="text-xs font-bold text-slate-400 uppercase tracking-widest leading-relaxed">{m.desc}</p>
                                        <div className="mt-auto flex justify-end">
                                            <div className="w-10 h-10 rounded-full bg-slate-50 border border-slate-100 flex items-center justify-center group-hover:bg-accent group-hover:text-white transition-all">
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
                                className="bg-white rounded-[3rem] p-10 border border-slate-200 shadow-2xl"
                            >
                                <div className="flex items-start justify-between mb-10">
                                    <div>
                                        <span className="text-[10px] font-black uppercase px-3 py-1 bg-navy-royal text-white rounded-lg tracking-widest">Module Active</span>
                                        <h2 className="text-4xl font-black text-navy-royal tracking-tighter italic uppercase mt-3">{modules.find(x => x.id === activeModule)?.label}</h2>
                                    </div>
                                    <div className="text-right">
                                        <div className="text-2xl font-black text-navy-royal">{activeRuleCount} / {currentRules.length} Rules Active</div>
                                    </div>
                                </div>

                                <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
                                    <div className="lg:col-span-2 space-y-6">
                                        <div className="flex items-center justify-between">
                                            <h3 className="text-lg font-black text-navy-royal uppercase italic tracking-tight flex items-center gap-3">
                                                <LayersIcon className="w-5 h-5 text-accent" />
                                                Dynamic Workflow Rules
                                            </h3>
                                            <button onClick={() => setAddingRule(!addingRule)} className="text-xs font-black text-accent uppercase tracking-widest hover:underline">
                                                {addingRule ? 'Cancel' : '+ Configure Rules'}
                                            </button>
                                        </div>

                                        {addingRule && (
                                            <form onSubmit={addCustomRule} className="flex gap-2 p-4 bg-slate-50 rounded-2xl">
                                                <input value={newRuleTitle} onChange={e => setNewRuleTitle(e.target.value)} placeholder="New automation rule..." className="flex-grow px-4 py-2 rounded-xl border border-slate-200 text-sm" required />
                                                <button type="submit" className="px-5 py-2 bg-navy-royal text-white rounded-xl text-xs font-black uppercase">Add Rule</button>
                                            </form>
                                        )}

                                        <div className="space-y-4">
                                            {currentRules.map((rule) => (
                                                <div
                                                    key={rule.id}
                                                    onClick={() => toggleRule(rule.id)}
                                                    className="p-6 bg-white border border-slate-200 rounded-3xl flex items-center justify-between hover:border-accent/60 shadow-sm transition-all cursor-pointer"
                                                >
                                                    <div className="flex items-center gap-4">
                                                        <div className={`w-12 h-12 rounded-2xl flex items-center justify-center ${rule.active ? 'bg-emerald-50 text-emerald-600' : 'bg-slate-100 text-slate-400'}`}>
                                                            <ZapIcon className="w-6 h-6" />
                                                        </div>
                                                        <div>
                                                            <div className="text-sm font-black text-navy-royal uppercase italic">{rule.title}</div>
                                                            <div className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mt-0.5">{rule.trigger}</div>
                                                        </div>
                                                    </div>
                                                    <span className={`px-3 py-1 rounded-full text-[9px] font-black uppercase ${rule.active ? 'bg-emerald-100 text-emerald-700' : 'bg-slate-100 text-slate-500'}`}>
                                                        {rule.active ? 'Active' : 'Paused'}
                                                    </span>
                                                </div>
                                            ))}
                                        </div>
                                    </div>

                                    <div className="space-y-6">
                                        <div className="p-8 bg-navy-royal rounded-[2.5rem] text-white shadow-2xl">
                                            <StarIcon className="w-8 h-8 text-accent mb-4" />
                                            <h4 className="text-xl font-black italic uppercase tracking-tight mb-2">AI Module Summary</h4>
                                            <p className="text-xs text-slate-300 leading-relaxed mb-6">Analyze active workflow rules and generate operational recommendations.</p>
                                            <button
                                                onClick={handleGenerateInsights}
                                                disabled={insightsLoading}
                                                className="w-full py-4 bg-white text-navy-royal rounded-2xl font-black uppercase tracking-widest text-[10px] hover:scale-[1.02] transition-all"
                                            >
                                                {insightsLoading ? 'Analyzing...' : 'Generate Insights'}
                                            </button>
                                            {insightsText && (
                                                <div className="mt-5 p-4 bg-white/10 rounded-2xl text-xs text-slate-100 whitespace-pre-wrap leading-relaxed">
                                                    {insightsText}
                                                </div>
                                            )}
                                        </div>
                                    </div>
                                </div>
                            </motion.div>
                        )}
                    </AnimatePresence>
                </div>
            </main>
        </div>
    );
};
