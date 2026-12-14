import React, { useState, useEffect } from 'react';
import {
    CreditCardIcon, SmartphoneIcon, ReceiptIcon,
    ShieldIcon, GlobeIcon, BriefcaseIcon,
    WalletIcon, TrendingUpIcon, PuzzleIcon,
    BuildingIcon, XIcon, CheckCircleIcon,
    DownloadIcon, CopyIcon, CheckIcon, PlayIcon
} from './icons';

interface B2BService {
    id: string;
    title: string;
    description: string;
    icon: React.ElementType;
    badge?: string;
    accent: string;
    features: string[];
    endpoint: string;
    sampleRequest: Record<string, unknown>;
    sampleResponse: Record<string, unknown>;
}

interface WalletTxn {
    id: string;
    type: 'LOAD' | 'SETTLEMENT';
    amount: number;
    note: string;
    timestamp: string;
}

const B2B_SERVICES: B2BService[] = [
    {
        id: 'b2b-1',
        title: 'AEPS (Aadhaar ATM)',
        description: 'Provide cash withdrawal, balance enquiry, and mini-statement services using Aadhaar authentication.',
        icon: CreditCardIcon,
        badge: 'High Commission',
        accent: 'bg-indigo-600',
        features: ['Biometric Withdrawal', 'Balance Check', 'Bank Agnostic'],
        endpoint: 'POST https://api.bharatcloudai.in/v2/fintech/aeps/transact',
        sampleRequest: { txnType: 'CW', aadhaarLast4: '4821', bankIIN: '607094', amount: 2500, pidDataHash: 'sha256:9fa8...' },
        sampleResponse: { status: 'SUCCESS', rrn: '434819204112', balanceRemaining: 18420.5, commissionEarned: 11.25 }
    },
    {
        id: 'b2b-2',
        title: 'Micro ATM',
        description: 'Transform your shop into an ATM. Accept all debit cards and provide cash services to your customers.',
        icon: CreditCardIcon,
        badge: 'New',
        accent: 'bg-slate-800',
        features: ['Debit Card Support', 'Handheld Device', 'Real-time Settlement'],
        endpoint: 'POST https://api.bharatcloudai.in/v2/fintech/matm/process',
        sampleRequest: { deviceSerial: 'MATM-IN-8821', cardType: 'RUPAY', amount: 3000, txnMode: 'CASH_WITHDRAWAL' },
        sampleResponse: { status: 'APPROVED', authCode: '882014', settledToWallet: 3000, fee: 0 }
    },
    {
        id: 'b2b-3',
        title: 'Money Transfer (DMT)',
        description: 'Domestic Money Transfer to any bank account in India instantly. Secure and 24/7 availability.',
        icon: TrendingUpIcon,
        badge: '24/7',
        accent: 'bg-emerald-600',
        features: ['Instant IMPS', 'Multiple Remitters', 'High Success Rate'],
        endpoint: 'POST https://api.bharatcloudai.in/v2/fintech/dmt/transfer',
        sampleRequest: { remitterMobile: '+919871212048', beneficiaryIfsc: 'SBIN0001291', accountNo: '3092XXXX881', amount: 5000, mode: 'IMPS' },
        sampleResponse: { status: 'COMPLETED', utr: '434800912834', transferMode: 'IMPS', latencyMs: 410 }
    },
    {
        id: 'b2b-4',
        title: 'Multi-Recharge API',
        description: 'Single wallet for all Mobile and DTH recharges. Support for all major operators in India.',
        icon: SmartphoneIcon,
        badge: 'Instant',
        accent: 'bg-orange-500',
        features: ['Auto-Retrial', 'Live Status', 'Best Margins'],
        endpoint: 'POST https://api.bharatcloudai.in/v2/utility/recharge',
        sampleRequest: { operatorCode: 'JIO', subscriberId: '9810011223', circle: 'DL', amount: 299 },
        sampleResponse: { status: 'RECHARGED', operatorRef: 'JIO9928312', marginCredited: 7.48 }
    },
    {
        id: 'b2b-5',
        title: 'BBPS Bill Payments',
        description: 'Bharat Bill Payment System for Electricity, Gas, Water, Broadband, and Fastag payments.',
        icon: ReceiptIcon,
        badge: 'Official',
        accent: 'bg-blue-600',
        features: ['Electricity', 'Water/Gas', 'Fastag/LPG'],
        endpoint: 'POST https://api.bharatcloudai.in/v2/bbps/bill-pay',
        sampleRequest: { billerId: 'BSESRAJ001', caNumber: '150298341', amount: 1840, paymentMode: 'WALLET' },
        sampleResponse: { status: 'PAID', bbpsRefId: 'BBPS261212991', receiptUrl: 'https://bharatcloudai.in/receipts/BBPS261212991' }
    },
    {
        id: 'b2b-6',
        title: 'PAN Card Utility',
        description: 'Apply for New PAN cards or make corrections for your customers through an integrated portal.',
        icon: BriefcaseIcon,
        badge: 'Verified',
        accent: 'bg-cyan-600',
        features: ['Digital PAN', 'Physical PAN', 'Status Tracking'],
        endpoint: 'POST https://api.bharatcloudai.in/v2/gov/pan/initiate',
        sampleRequest: { applicationType: 'NEW_49A', mode: 'EKYC', applicantName: 'Aarav Sharma', mobile: '9811223344' },
        sampleResponse: { status: 'ACK_GENERATED', ackNumber: '882910394812', redirectToken: 'ekyc_live_9821' }
    },
    {
        id: 'b2b-7',
        title: 'Insurance Services',
        description: 'Offer Life, Health, and General insurance products. Protect your customers and earn rewards.',
        icon: ShieldIcon,
        badge: 'Secure',
        accent: 'bg-rose-600',
        features: ['Two Wheeler', 'Health Quote', 'Life Policies'],
        endpoint: 'POST https://api.bharatcloudai.in/v2/insurtech/quote',
        sampleRequest: { lineOfBusiness: 'MOTOR_2W', regNo: 'DL3CAF4021', idv: 68000, tenureYears: 1 },
        sampleResponse: { status: 'QUOTES_READY', lowestPremium: 892, policyProviders: 6 }
    },
    {
        id: 'b2b-8',
        title: 'B2B Travel Hub',
        description: 'Flight tickets, Bus bookings, and Hotel reservations at wholesale B2B rates.',
        icon: GlobeIcon,
        badge: 'Best Rates',
        accent: 'bg-sky-500',
        features: ['Domestic/Intl Flights', 'Bus Portal', 'Holiday Packs'],
        endpoint: 'POST https://api.bharatcloudai.in/v2/travel/search',
        sampleRequest: { origin: 'DEL', destination: 'BOM', departDate: '2026-12-20', pax: 1, cabin: 'ECONOMY' },
        sampleResponse: { status: 'AVAILABLE', lowestFareInr: 4320, b2bMarkupCashback: 185 }
    }
];

const WALLET_KEY = 'bharatcloud_b2b_wallet_v1';
const TXN_KEY = 'bharatcloud_b2b_txns_v1';
const WHITELABEL_KEY = 'bharatcloud_b2b_whitelabel_v1';

export const B2BServicesView: React.FC = () => {
    const [walletBalance, setWalletBalance] = useState<number>(() => {
        try {
            const saved = localStorage.getItem(WALLET_KEY);
            return saved ? Number(saved) : 1242850.42;
        } catch {
            return 1242850.42;
        }
    });

    const [txns, setTxns] = useState<WalletTxn[]>(() => {
        try {
            const saved = localStorage.getItem(TXN_KEY);
            return saved ? JSON.parse(saved) : [];
        } catch {
            return [];
        }
    });

    const [walletModal, setWalletModal] = useState<'LOAD' | 'SETTLEMENT' | null>(null);
    const [walletAmount, setWalletAmount] = useState('25000');
    const [walletNote, setWalletNote] = useState('');
    const [walletFeedback, setWalletFeedback] = useState<string | null>(null);

    const [docService, setDocService] = useState<B2BService | null>(null);
    const [sandboxResult, setSandboxResult] = useState<string | null>(null);
    const [copiedEndpoint, setCopiedEndpoint] = useState(false);

    const [whiteLabelOpen, setWhiteLabelOpen] = useState(false);
    const [wlBrand, setWlBrand] = useState('BharatPay Partner');
    const [wlDomain, setWlDomain] = useState('portal.bharatpay.in');
    const [wlEmail, setWlEmail] = useState('');
    const [wlSaved, setWlSaved] = useState(false);

    useEffect(() => {
        try {
            localStorage.setItem(WALLET_KEY, String(walletBalance));
        } catch {
            // ignore
        }
    }, [walletBalance]);

    useEffect(() => {
        try {
            localStorage.setItem(TXN_KEY, JSON.stringify(txns.slice(0, 20)));
        } catch {
            // ignore
        }
    }, [txns]);

    const handleWalletSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        const amt = Number(walletAmount);
        if (!Number.isFinite(amt) || amt <= 0) {
            setWalletFeedback('Enter a valid positive INR amount.');
            return;
        }
        if (walletModal === 'SETTLEMENT' && amt > walletBalance) {
            setWalletFeedback('Settlement amount exceeds available wallet balance.');
            return;
        }
        const nextBalance = walletModal === 'LOAD' ? walletBalance + amt : walletBalance - amt;
        setWalletBalance(Number(nextBalance.toFixed(2)));
        const newTxn: WalletTxn = {
            id: `TXN-${Date.now().toString().slice(-6)}`,
            type: walletModal!,
            amount: amt,
            note: walletNote.trim() || (walletModal === 'LOAD' ? 'Virtual Account NEFT/UPI Top-Up' : 'Instant IMPS Bank Settlement'),
            timestamp: new Date().toLocaleTimeString()
        };
        setTxns(prev => [newTxn, ...prev]);
        setWalletFeedback(`${walletModal === 'LOAD' ? 'Credited' : 'Settled'} ₹${amt.toLocaleString('en-IN')} (${newTxn.id}).`);
        setWalletNote('');
    };

    const handleDownloadApiDoc = (service: B2BService) => {
        const md = `# ${service.title} — Bharatcloudai B2B API Specification\n\n` +
            `**Endpoint:** \`${service.endpoint}\`\n` +
            `**Authentication:** Bearer API Key + HMAC-SHA256 Signature Header (\`X-BCloud-Signature\`)\n\n` +
            `## Capabilities\n${service.features.map(f => `- ${f}`).join('\n')}\n\n` +
            `## Sample Request\n\`\`\`json\n${JSON.stringify(service.sampleRequest, null, 2)}\n\`\`\`\n\n` +
            `## Sample Response\n\`\`\`json\n${JSON.stringify(service.sampleResponse, null, 2)}\n\`\`\`\n`;
        const blob = new Blob([md], { type: 'text/markdown;charset=utf-8' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `${service.id}-api-docs.md`;
        a.click();
        URL.revokeObjectURL(url);
    };

    const handleWhiteLabelSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        const payload = {
            brandName: wlBrand.trim() || 'BharatPay Partner',
            customDomain: wlDomain.trim() || 'portal.partner.in',
            contactEmail: wlEmail.trim(),
            modules: B2B_SERVICES.map(s => s.title),
            provisionedAt: new Date().toISOString()
        };
        try {
            localStorage.setItem(WHITELABEL_KEY, JSON.stringify(payload));
        } catch {
            // ignore
        }
        const blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `${payload.brandName.toLowerCase().replace(/[^a-z0-9]+/g, '-')}-whitelabel-blueprint.json`;
        a.click();
        URL.revokeObjectURL(url);
        setWlSaved(true);
    };

    return (
        <div className="flex-grow flex flex-col h-full bg-app overflow-hidden">
            <header className="flex-shrink-0 glossy-glass border-b border-white/50 p-8 md:p-10 relative overflow-hidden">
                <div className="absolute top-0 right-0 w-64 h-64 bg-indigo-500/10 blur-[100px] rounded-full"></div>
                <div className="max-w-7xl mx-auto relative z-10">
                    <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-8">
                        <div className="flex items-center space-x-6">
                            <div className="p-4 rounded-[2rem] shiny-gradient-navy shadow-2xl embossed-3d icon-box-3d hover:rotate-6 transition-transform">
                                <PuzzleIcon className="w-10 h-10 text-white drop-shadow-md" />
                            </div>
                            <div>
                                <h1 className="text-4xl md:text-5xl font-black text-primary tracking-tighter uppercase italic drop-shadow-sm">B2B API SOLUTIONS</h1>
                                <p className="text-accent text-[11px] font-black uppercase tracking-[0.3em] mt-2">Enterprise-Grade Financial & Utility APIs</p>
                            </div>
                        </div>

                        <div className="flex gap-4">
                            <div className="px-6 py-3 bg-white/80 backdrop-blur-md embossed-3d rounded-2xl flex flex-col items-center">
                                <span className="text-[10px] font-black uppercase text-slate-400 tracking-widest">Active Partners</span>
                                <span className="text-lg font-black text-indigo-900">10,000+</span>
                            </div>
                        </div>
                    </div>
                </div>
            </header>

            <main className="flex-grow overflow-y-auto p-8 md:p-12 custom-scrollbar">
                <div className="max-w-7xl mx-auto">
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 md:gap-10">
                        {/* Financial Dashboard Section */}
                        <div className="lg:col-span-4 bg-white rounded-[3rem] p-10 border border-slate-100 shadow-2.5xl mb-10 relative overflow-hidden flex flex-col md:flex-row gap-10 items-center">
                            <div className="absolute top-0 left-0 w-64 h-64 bg-indigo-500/5 blur-[80px] rounded-full"></div>

                            <div className="flex-shrink-0 w-full md:w-80 h-48 bg-gradient-to-br from-indigo-600 via-indigo-900 to-slate-900 rounded-[2.5rem] p-8 text-white relative shadow-2xl flex flex-col justify-between overflow-hidden">
                                <div className="absolute top-0 right-0 p-4 opacity-10">
                                    <WalletIcon className="w-16 h-16" />
                                </div>
                                <div className="relative z-10">
                                    <p className="text-[10px] font-black uppercase text-indigo-200 tracking-widest mb-1 italic">Settlement Wallet Balance</p>
                                    <p className="text-3xl font-black italic tracking-tighter">
                                        ₹ {walletBalance.toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                                    </p>
                                </div>
                                <div className="relative z-10 flex gap-3">
                                    <button
                                        onClick={() => { setWalletModal('LOAD'); setWalletFeedback(null); setWalletAmount('25000'); }}
                                        className="flex-grow py-3 bg-white text-indigo-900 rounded-xl font-black uppercase text-[8px] tracking-widest shadow-lg hover:bg-indigo-50 transition-colors"
                                    >
                                        Load Money
                                    </button>
                                    <button
                                        onClick={() => { setWalletModal('SETTLEMENT'); setWalletFeedback(null); setWalletAmount('10000'); }}
                                        className="flex-grow py-3 bg-indigo-500/30 text-white border border-white/10 rounded-xl font-black uppercase text-[8px] tracking-widest backdrop-blur-md hover:bg-indigo-500/50 transition-colors"
                                    >
                                        Settlement
                                    </button>
                                </div>
                            </div>

                            <div className="flex-grow grid grid-cols-2 md:grid-cols-4 gap-6 w-full">
                                {[
                                    { label: 'Success Rate', val: '99.8%', trend: '+0.2%', icon: TrendingUpIcon, color: 'text-emerald-500' },
                                    { label: 'Transactions', val: String(1420 + txns.length), trend: 'Today', icon: ReceiptIcon, color: 'text-blue-500' },
                                    { label: 'Commission', val: '₹14,250', trend: '+12%', icon: TrendingUpIcon, color: 'text-orange-500' },
                                    { label: 'Chargebacks', val: '01', trend: 'Low', icon: ShieldIcon, color: 'text-rose-500' },
                                ].map((stat, i) => (
                                    <div key={i} className="p-6 bg-slate-50 rounded-[2rem] border border-transparent hover:border-slate-100 transition-all text-center">
                                        <div className={`w-10 h-10 rounded-xl mx-auto flex items-center justify-center mb-4 bg-white shadow-sm ${stat.color}`}>
                                            <stat.icon className="w-5 h-5" />
                                        </div>
                                        <div className="text-xl font-black text-navy-royal italic mb-1">{stat.val}</div>
                                        <div className="text-[8px] font-black uppercase tracking-widest text-slate-400">{stat.label}</div>
                                        <div className="text-[7px] font-bold text-slate-300 mt-2 uppercase italic">{stat.trend}</div>
                                    </div>
                                ))}
                            </div>
                        </div>

                        {B2B_SERVICES.map((service) => (
                            <div key={service.id} className={`group tile-3d-front overflow-hidden transition-all duration-500 flex flex-col h-full bg-white ${
                                service.id === 'b2b-4' ? 'colourful-card-amber' :
                                service.id === 'b2b-3' ? 'colourful-card-emerald' :
                                service.id === 'b2b-5' ? 'colourful-card-blue' :
                                service.id === 'b2b-7' ? 'colourful-card-rose' : ''
                            }`}>
                                <div className={`p-8 ${service.accent} bg-opacity-5 flex items-center justify-between relative`}>
                                    <div className="absolute inset-0 bg-gradient-to-br from-white/30 to-transparent pointer-events-none"></div>
                                    <div className={`p-4 rounded-2xl ${service.accent} text-white shadow-xl border border-white relative z-10 transition-all duration-500 group-hover:rotate-12`}>
                                        <service.icon className="w-6 h-6 icon-embossed" />
                                    </div>
                                    {service.badge && (
                                        <span className="text-[9px] font-black uppercase px-3 py-1.5 bg-white shadow-xl rounded-full text-primary tracking-widest relative z-10 border border-white">
                                            {service.badge}
                                        </span>
                                    )}
                                </div>

                                <div className="p-8 flex-grow flex flex-col">
                                    <h3 className="text-xl font-black text-primary mb-3 group-hover:text-accent transition-colors tracking-tight leading-tight uppercase italic">{service.title}</h3>
                                    <p className="text-xs font-medium text-slate-500 mb-6 leading-relaxed line-clamp-3 italic opacity-80">{service.description}</p>

                                    <div className="space-y-2 mb-8 bg-slate-50/50 p-4 rounded-2xl border border-slate-100 shadow-inner">
                                        {service.features.map((feature, idx) => (
                                            <div key={idx} className="flex items-center text-[10px] font-black text-slate-600 uppercase tracking-tight">
                                                <div className={`w-1.5 h-1.5 rounded-full ${service.accent} mr-3 shadow-sm`} />
                                                {feature}
                                            </div>
                                        ))}
                                    </div>

                                    <button
                                        onClick={() => { setDocService(service); setSandboxResult(null); setCopiedEndpoint(false); }}
                                        className="mt-auto w-full py-4 shiny-gradient-navy text-white rounded-2xl font-black uppercase text-[10px] tracking-[0.2em] transition-all hover:scale-[1.03] active:scale-95 shadow-xl"
                                    >
                                        Access Documents
                                    </button>
                                </div>
                            </div>
                        ))}
                    </div>

                    <div className="mt-16 bg-gradient-to-br from-navy-royal via-indigo-950 to-slate-900 rounded-[3rem] p-10 md:p-16 text-white relative overflow-hidden shadow-2xl embossed-3d border border-white/10">
                        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-accent opacity-[0.03] rounded-full -translate-y-1/2 translate-x-1/2 blur-[100px]"></div>
                        <div className="relative z-10 flex flex-col lg:flex-row items-center gap-12">
                            <div className="flex-grow text-center lg:text-left">
                                <h2 className="text-3xl md:text-5xl font-black tracking-tighter mb-6 text-white uppercase italic leading-none drop-shadow-md">White Label Software</h2>
                                <p className="text-indigo-100/60 mb-10 max-w-3xl text-sm font-medium leading-relaxed italic">Launch your own FinTech or Utility brand in less than 24 hours. Robust, scalable, and fully customizable with your unique branding and pricing controls.</p>
                                <div className="flex flex-wrap justify-center lg:justify-start gap-5">
                                    <div className="bg-white/5 px-6 py-3 rounded-2xl backdrop-blur-xl border border-white/10 flex items-center gap-3 hover:bg-white/10 transition-colors cursor-default">
                                        <BuildingIcon className="w-5 h-5 text-accent" />
                                        <span className="text-[10px] font-black uppercase tracking-widest">Admin Portal</span>
                                    </div>
                                    <div className="bg-white/5 px-6 py-3 rounded-2xl backdrop-blur-xl border border-white/10 flex items-center gap-3 hover:bg-white/10 transition-colors cursor-default">
                                        <SmartphoneIcon className="w-5 h-5 text-emerald-400" />
                                        <span className="text-[10px] font-black uppercase tracking-widest">Android App</span>
                                    </div>
                                    <div className="bg-white/5 px-6 py-3 rounded-2xl backdrop-blur-xl border border-white/10 flex items-center gap-3 hover:bg-white/10 transition-colors cursor-default">
                                        <CreditCardIcon className="w-5 h-5 text-orange-400" />
                                        <span className="text-[10px] font-black uppercase tracking-widest">Settlement API</span>
                                    </div>
                                </div>
                            </div>
                            <button
                                onClick={() => { setWhiteLabelOpen(true); setWlSaved(false); }}
                                className="flex-shrink-0 px-10 py-6 bg-white text-navy-royal rounded-3xl font-black uppercase tracking-[0.3em] hover:scale-105 active:scale-95 transition-all shadow-[0_20px_50px_rgba(255,255,255,0.1)] whitespace-nowrap text-xs border border-white"
                            >
                                Get Started Now
                            </button>
                        </div>
                    </div>
                </div>
            </main>

            {/* Wallet Load / Settlement Modal */}
            {walletModal && (
                <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4" onClick={() => setWalletModal(null)}>
                    <div className="bg-white rounded-3xl max-w-lg w-full p-8 shadow-2xl border border-slate-100" onClick={e => e.stopPropagation()}>
                        <div className="flex items-center justify-between mb-6">
                            <div>
                                <h3 className="text-xl font-black text-navy-royal uppercase italic">
                                    {walletModal === 'LOAD' ? 'Load Settlement Wallet' : 'Instant Bank Settlement'}
                                </h3>
                                <p className="text-xs text-slate-400 font-bold">
                                    Available Balance: ₹ {walletBalance.toLocaleString('en-IN', { minimumFractionDigits: 2 })}
                                </p>
                            </div>
                            <button onClick={() => setWalletModal(null)} className="p-2 rounded-xl hover:bg-slate-100">
                                <XIcon className="w-5 h-5 text-slate-500" />
                            </button>
                        </div>

                        <form onSubmit={handleWalletSubmit} className="space-y-4">
                            <div>
                                <label className="block text-[10px] font-black uppercase tracking-widest text-slate-500 mb-1">Amount (INR)</label>
                                <input
                                    type="number"
                                    min="1"
                                    step="0.01"
                                    value={walletAmount}
                                    onChange={e => setWalletAmount(e.target.value)}
                                    className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-200 font-bold text-slate-900 focus:outline-none focus:ring-2 focus:ring-indigo-500"
                                    required
                                />
                            </div>
                            <div>
                                <label className="block text-[10px] font-black uppercase tracking-widest text-slate-500 mb-1">Reference / Bank Note</label>
                                <input
                                    type="text"
                                    value={walletNote}
                                    onChange={e => setWalletNote(e.target.value)}
                                    placeholder={walletModal === 'LOAD' ? 'e.g., HDFC Virtual Account Top-Up' : 'e.g., SBI Current Account IMPS'}
                                    className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-200 text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-indigo-500"
                                />
                            </div>

                            {walletFeedback && (
                                <div className="p-3 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-700 text-xs font-bold flex items-center gap-2">
                                    <CheckCircleIcon className="w-4 h-4 shrink-0" />
                                    <span>{walletFeedback}</span>
                                </div>
                            )}

                            <button type="submit" className="w-full py-3.5 shiny-gradient-navy text-white rounded-xl font-black uppercase text-xs tracking-widest">
                                {walletModal === 'LOAD' ? 'Credit Wallet Now' : 'Settle to Bank'}
                            </button>
                        </form>

                        {txns.length > 0 && (
                            <div className="mt-6 pt-5 border-t border-slate-100">
                                <h4 className="text-[10px] font-black uppercase tracking-widest text-slate-400 mb-3">Recent Ledger</h4>
                                <div className="space-y-2 max-h-36 overflow-y-auto pr-1">
                                    {txns.slice(0, 5).map(t => (
                                        <div key={t.id} className="flex items-center justify-between text-xs p-2.5 rounded-xl bg-slate-50">
                                            <div>
                                                <span className="font-black text-slate-700">{t.id}</span>
                                                <span className="text-slate-400 ml-2">{t.note}</span>
                                            </div>
                                            <span className={`font-black ${t.type === 'LOAD' ? 'text-emerald-600' : 'text-indigo-600'}`}>
                                                {t.type === 'LOAD' ? '+' : '-'}₹{t.amount.toLocaleString('en-IN')}
                                            </span>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        )}
                    </div>
                </div>
            )}

            {/* API Docs & Sandbox Modal */}
            {docService && (
                <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4" onClick={() => setDocService(null)}>
                    <div className="bg-white rounded-3xl max-w-2xl w-full p-8 shadow-2xl border border-slate-100 max-h-[90vh] overflow-y-auto" onClick={e => e.stopPropagation()}>
                        <div className="flex items-start justify-between mb-6 gap-4">
                            <div>
                                <span className="text-[10px] font-black uppercase tracking-widest text-indigo-600">API Documentation</span>
                                <h3 className="text-2xl font-black text-navy-royal uppercase italic">{docService.title}</h3>
                            </div>
                            <button onClick={() => setDocService(null)} className="p-2 rounded-xl hover:bg-slate-100">
                                <XIcon className="w-5 h-5 text-slate-500" />
                            </button>
                        </div>

                        <div className="mb-5 p-3.5 bg-slate-900 text-emerald-300 rounded-2xl flex items-center justify-between gap-2 font-mono text-xs">
                            <span className="truncate">{docService.endpoint}</span>
                            <button
                                onClick={() => {
                                    navigator.clipboard.writeText(docService.endpoint);
                                    setCopiedEndpoint(true);
                                }}
                                className="px-2.5 py-1 bg-white/10 hover:bg-white/20 text-white rounded-lg flex items-center gap-1 shrink-0"
                            >
                                {copiedEndpoint ? <CheckIcon className="w-3.5 h-3.5" /> : <CopyIcon className="w-3.5 h-3.5" />}
                                <span>{copiedEndpoint ? 'Copied' : 'Copy'}</span>
                            </button>
                        </div>

                        <div className="grid md:grid-cols-2 gap-4 mb-6">
                            <div>
                                <p className="text-[10px] font-black uppercase tracking-widest text-slate-400 mb-2">Sample JSON Request</p>
                                <pre className="p-4 bg-slate-50 border border-slate-200 rounded-2xl text-[11px] font-mono text-slate-800 overflow-x-auto">
                                    {JSON.stringify(docService.sampleRequest, null, 2)}
                                </pre>
                            </div>
                            <div>
                                <p className="text-[10px] font-black uppercase tracking-widest text-slate-400 mb-2">Expected Response</p>
                                <pre className="p-4 bg-slate-50 border border-slate-200 rounded-2xl text-[11px] font-mono text-emerald-800 overflow-x-auto">
                                    {JSON.stringify(sandboxResult ? JSON.parse(sandboxResult) : docService.sampleResponse, null, 2)}
                                </pre>
                            </div>
                        </div>

                        <div className="flex flex-wrap gap-3">
                            <button
                                onClick={() =>
                                    setSandboxResult(JSON.stringify({
                                        ...docService.sampleResponse,
                                        sandboxTraceId: `trace_${Date.now().toString(36)}`,
                                        verifiedAt: new Date().toISOString()
                                    }))
                                }
                                className="px-5 py-3 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl font-black uppercase text-[10px] tracking-widest flex items-center gap-2"
                            >
                                <PlayIcon className="w-3.5 h-3.5" />
                                Test Sandbox Payload
                            </button>
                            <button
                                onClick={() => handleDownloadApiDoc(docService)}
                                className="px-5 py-3 shiny-gradient-navy text-white rounded-xl font-black uppercase text-[10px] tracking-widest flex items-center gap-2"
                            >
                                <DownloadIcon className="w-3.5 h-3.5" />
                                Download Spec (.md)
                            </button>
                        </div>
                    </div>
                </div>
            )}

            {/* White-Label Configurator Modal */}
            {whiteLabelOpen && (
                <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4" onClick={() => setWhiteLabelOpen(false)}>
                    <div className="bg-white rounded-3xl max-w-lg w-full p-8 shadow-2xl border border-slate-100" onClick={e => e.stopPropagation()}>
                        <div className="flex items-center justify-between mb-6">
                            <div>
                                <span className="text-[10px] font-black uppercase tracking-widest text-indigo-600">Partner Onboarding</span>
                                <h3 className="text-xl font-black text-navy-royal uppercase italic">Configure White-Label Portal</h3>
                            </div>
                            <button onClick={() => setWhiteLabelOpen(false)} className="p-2 rounded-xl hover:bg-slate-100">
                                <XIcon className="w-5 h-5 text-slate-500" />
                            </button>
                        </div>
                        <form onSubmit={handleWhiteLabelSubmit} className="space-y-4">
                            <div>
                                <label className="block text-[10px] font-black uppercase tracking-widest text-slate-500 mb-1">Brand Name</label>
                                <input type="text" value={wlBrand} onChange={e => setWlBrand(e.target.value)} className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-200 font-bold text-sm" required />
                            </div>
                            <div>
                                <label className="block text-[10px] font-black uppercase tracking-widest text-slate-500 mb-1">Custom Portal Domain</label>
                                <input type="text" value={wlDomain} onChange={e => setWlDomain(e.target.value)} className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-200 font-bold text-sm" required />
                            </div>
                            <div>
                                <label className="block text-[10px] font-black uppercase tracking-widest text-slate-500 mb-1">Admin Contact Email</label>
                                <input type="email" value={wlEmail} onChange={e => setWlEmail(e.target.value)} placeholder="ops@yourbrand.in" className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-200 text-sm" required />
                            </div>
                            {wlSaved && (
                                <div className="p-3 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-700 text-xs font-bold">
                                    Provisioning blueprint saved and downloaded as JSON.
                                </div>
                            )}
                            <button type="submit" className="w-full py-3.5 shiny-gradient-navy text-white rounded-xl font-black uppercase text-xs tracking-widest flex items-center justify-center gap-2">
                                <DownloadIcon className="w-4 h-4" />
                                Generate & Export Blueprint
                            </button>
                        </form>
                    </div>
                </div>
            )}
        </div>
    );
};
