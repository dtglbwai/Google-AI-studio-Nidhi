
import React from 'react';
import { 
    CreditCardIcon, SmartphoneIcon, ReceiptIcon, 
    TruckIcon, ShieldIcon, GlobeIcon, 
    BriefcaseIcon, WalletIcon, TrendingUpIcon,
    PuzzleIcon, BuildingIcon
} from './icons';

interface B2BService {
    id: string;
    title: string;
    description: string;
    icon: React.ElementType;
    badge?: string;
    accent: string;
    features: string[];
}

const B2B_SERVICES: B2BService[] = [
    {
        id: 'b2b-1',
        title: 'AEPS (Aadhaar ATM)',
        description: 'Provide cash withdrawal, balance enquiry, and mini-statement services using Aadhaar authentication.',
        icon: CreditCardIcon,
        badge: 'High Commission',
        accent: 'bg-indigo-600',
        features: ['Biometric Withdrawal', 'Balance Check', 'Bank Agnostic']
    },
    {
        id: 'b2b-2',
        title: 'Micro ATM',
        description: 'Transform your shop into an ATM. Accept all debit cards and provide cash services to your customers.',
        icon: CreditCardIcon,
        badge: 'New',
        accent: 'bg-slate-800',
        features: ['Debit Card Support', 'Handheld Device', 'Real-time Settlement']
    },
    {
        id: 'b2b-3',
        title: 'Money Transfer (DMT)',
        description: 'Domestic Money Transfer to any bank account in India instantly. Secure and 24/7 availability.',
        icon: TrendingUpIcon,
        badge: '24/7',
        accent: 'bg-emerald-600',
        features: ['Instant IMPS', 'Multiple Remitters', 'High Success Rate']
    },
    {
        id: 'b2b-4',
        title: 'Multi-Recharge API',
        description: 'Single wallet for all Mobile and DTH recharges. Support for all major operators in India.',
        icon: SmartphoneIcon,
        badge: 'Instant',
        accent: 'bg-orange-500',
        features: ['Auto-Retrial', 'Live Status', 'Best Margins']
    },
    {
        id: 'b2b-5',
        title: 'BBPS Bill Payments',
        description: 'Bharat Bill Payment System for Electricity, Gas, Water, Broadband, and Fastag payments.',
        icon: ReceiptIcon,
        badge: 'Official',
        accent: 'bg-blue-600',
        features: ['Electricity', 'Water/Gas', 'Fastag/LPG']
    },
    {
        id: 'b2b-6',
        title: 'PAN Card Utility',
        description: 'Apply for New PAN cards or make corrections for your customers through an integrated portal.',
        icon: BriefcaseIcon,
        badge: 'Verified',
        accent: 'bg-cyan-600',
        features: ['Digital PAN', 'Physical PAN', 'Status Tracking']
    },
    {
        id: 'b2b-7',
        title: 'Insurance Services',
        description: 'Offer Life, Health, and General insurance products. Protect your customers and earn rewards.',
        icon: ShieldIcon,
        badge: 'Secure',
        accent: 'bg-rose-600',
        features: ['Two Wheeler', 'Health Quote', 'Life Policies']
    },
    {
        id: 'b2b-8',
        title: 'B2B Travel Hub',
        description: 'Flight tickets, Bus bookings, and Hotel reservations at wholesale B2B rates.',
        icon: GlobeIcon,
        badge: 'Best Rates',
        accent: 'bg-sky-500',
        features: ['Domestic/Intl Flights', 'Bus Portal', 'Holiday Packs']
    }
];

export const B2BServicesView: React.FC = () => {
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
                                    <p className="text-3xl font-black italic tracking-tighter">₹ 12,42,850.42</p>
                                </div>
                                <div className="relative z-10 flex gap-3">
                                    <button className="flex-grow py-3 bg-white text-indigo-900 rounded-xl font-black uppercase text-[8px] tracking-widest shadow-lg">Load Money</button>
                                    <button className="flex-grow py-3 bg-indigo-500/30 text-white border border-white/10 rounded-xl font-black uppercase text-[8px] tracking-widest backdrop-blur-md">Settlement</button>
                                </div>
                            </div>

                            <div className="flex-grow grid grid-cols-2 md:grid-cols-4 gap-6 w-full">
                                {[
                                    { label: 'Success Rate', val: '99.8%', trend: '+0.2%', icon: TrendingUpIcon, color: 'text-emerald-500' },
                                    { label: 'Transactions', val: '1,420', trend: 'Today', icon: ReceiptIcon, color: 'text-blue-500' },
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
                                    
                                    <button className="mt-auto w-full py-4 shiny-gradient-navy text-white rounded-2xl font-black uppercase text-[10px] tracking-[0.2em] transition-all hover:scale-[1.03] active:scale-95 shadow-xl">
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
                                <p className="text-indigo-100/60 mb-10 max-w-3xl text-sm font-medium leading-relaxed italic">Launch your own FinTech or Utility brand like apibaba in less than 24 hours. Robust, scalable, and fully customizable with your unique branding and pricing controls.</p>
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
                            <button className="flex-shrink-0 px-10 py-6 bg-white text-navy-royal rounded-3xl font-black uppercase tracking-[0.3em] hover:scale-105 active:scale-95 transition-all shadow-[0_20px_50px_rgba(255,255,255,0.1)] whitespace-nowrap text-xs border border-white">
                                Get Started Now
                            </button>
                        </div>
                    </div>
                </div>
            </main>
        </div>
    );
};
