
import React from 'react';
import { 
    SmartphoneIcon, 
    GlobeIcon, 
    VideoIcon, 
    BookOpenIcon, 
    ActivityIcon, 
    MailIcon, 
    CreditCardIcon,
    MonitorIcon,
    ShieldIcon,
    ZapIcon,
    StarIcon,
    ChevronRightIcon
} from './icons';

interface FeatureItem {
    id: string;
    title: string;
    description: string;
    icon: React.ElementType;
    badge?: string;
    accent: string;
    points: string[];
}

const GIBBON_FEATURES: FeatureItem[] = [
    {
        id: 'white-label',
        title: 'Complete White Label',
        description: 'Get your own branded website and mobile application with custom logo, name, and theme.',
        icon: MonitorIcon,
        badge: 'Popular',
        accent: 'bg-blue-600',
        points: ['Branded Mobile App', 'Custom URL Mapping', 'Personalized UI/UX', 'SEO Optimized']
    },
    {
        id: 'test-series',
        title: '1,00,000+ Test Series',
        description: 'Access the largest test database covering 1,600+ exams from various competitive domains.',
        icon: ZapIcon,
        badge: 'Core',
        accent: 'bg-orange-500',
        points: ['1,600+ Exams Covered', 'Real-time Ranking', 'Doubt Clearing', 'Multilingual Content']
    },
    {
        id: 'live-classes',
        title: 'Video & Live Classes',
        description: 'Deliver interactive live sessions and hosted video lectures to students across the globe.',
        icon: VideoIcon,
        accent: 'bg-rose-600',
        points: ['Interactive Live Stream', 'Cloud Recording', 'Playback Speeds', 'Quality Control']
    },
    {
        id: 'study-material',
        title: 'Digital Library',
        description: 'Digitize your study material with e-books and study notes in a secure, encrypted format.',
        icon: BookOpenIcon,
        accent: 'bg-emerald-600',
        points: ['E-Book Reader', 'DRM Protection', 'Offline Access', 'PDF Annotations']
    },
    {
        id: 'analytics',
        title: 'AI-Based Analytics',
        description: 'Deep insights into student performance using AI-driven benchmarks and comparison tools.',
        icon: ActivityIcon,
        badge: 'Smart',
        accent: 'bg-indigo-600',
        points: ['Performance Benchmarking', 'Weak Area Detection', 'Predictive Analysis', 'Report Cards']
    },
    {
        id: 'marketing',
        title: 'Marketing Automation',
        description: 'Grow your coaching business with automated WhatsApp, Email, and SMS marketing tools.',
        icon: MailIcon,
        accent: 'bg-cyan-600',
        points: ['Lead Management', 'Auto-responders', 'Campaign Tracker', 'Social Integration']
    },
    {
        id: 'payments',
        title: 'Payment Ecosystem',
        description: 'Instant payment gateway integration with support for multiple payment modes and auto-settlement.',
        icon: CreditCardIcon,
        accent: 'bg-slate-800',
        points: ['Bulk Invoicing', 'GST Compliance', 'E-Wallets & UPI', 'T+1 Settlement']
    },
    {
        id: 'security',
        title: 'Enterprise Security',
        description: 'Robust data protection and encryption layers to keep your content and student data safe.',
        icon: ShieldIcon,
        badge: 'Secure',
        accent: 'bg-amber-600',
        points: ['AES-256 Encryption', 'IP Restricted Login', 'Anti-Capture Logs', 'Auto-Backups']
    }
];

export const GibbonView: React.FC = () => {
    return (
        <div className="flex-grow flex flex-col h-full bg-app overflow-hidden">
            <header className="flex-shrink-0 glossy-glass border-b border-white/50 p-8 md:p-10 relative overflow-hidden">
                <div className="absolute top-0 right-0 w-96 h-96 bg-blue-500/10 blur-[130px] rounded-full"></div>
                <div className="absolute bottom-0 left-0 w-72 h-72 bg-emerald-500/5 blur-[110px] rounded-full"></div>
                
                <div className="max-w-7xl mx-auto relative z-10">
                    <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-8">
                        <div className="flex items-center space-x-6">
                            <div className="p-4 rounded-[2rem] bg-gradient-to-br from-indigo-700 via-blue-800 to-navy-royal shadow-2xl embossed-3d icon-box-3d hover:rotate-6 transition-transform">
                                <SmartphoneIcon className="w-10 h-10 text-white drop-shadow-md" />
                            </div>
                            <div>
                                <h1 className="text-4xl md:text-5xl font-black text-primary tracking-tighter uppercase italic drop-shadow-sm">
                                    GIBBON <span className="text-accent text-lg not-italic align-top ml-1">BY EDUGORILLA</span>
                                </h1>
                                <p className="text-secondary text-[11px] font-black uppercase tracking-[0.4em] mt-2 opacity-70">The Ultimate White Label EdTech Solution</p>
                            </div>
                        </div>
                        
                        <div className="flex items-center gap-4">
                            <div className="flex items-center gap-3 px-6 py-3 bg-white/90 backdrop-blur-md embossed-3d rounded-2xl border border-white shadow-xl">
                                <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></div>
                                <span className="text-xs font-black tracking-tight text-primary uppercase">Engine Active: v4.2</span>
                            </div>
                        </div>
                    </div>
                </div>
            </header>

            <main className="flex-grow overflow-y-auto p-8 md:p-12 custom-scrollbar">
                <div className="max-w-7xl mx-auto">
                    {/* Hero Section */}
                    <div className="mb-14 bg-white rounded-[3rem] p-10 md:p-14 border border-white/50 shadow-2xl embossed-3d relative overflow-hidden group">
                        <div className="absolute inset-0 bg-gradient-to-r from-indigo-50 to-transparent pointer-events-none"></div>
                        <div className="relative z-10 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                            <div>
                                <div className="inline-flex items-center gap-2 px-4 py-1.5 bg-indigo-600 text-white rounded-full text-[9px] font-black uppercase tracking-widest mb-6">
                                    <StarIcon className="w-3 h-3 fill-white" />
                                    Market Leader in India
                                </div>
                                <h2 className="text-4xl md:text-6xl font-black tracking-tighter text-navy-royal leading-none mb-6 italic">Scale Your कोचिंग <br/><span className="text-indigo-600">Digitally.</span></h2>
                                <p className="text-slate-500 font-medium italic text-lg leading-relaxed mb-8 max-w-md">Launch your own branded coaching app & website in minutes with pre-loaded content from 1600+ exams.</p>
                                <div className="flex items-center gap-6">
                                    <button className="px-8 py-5 shiny-gradient-navy text-white rounded-2xl font-black uppercase text-xs tracking-widest shadow-xl hover:scale-105 transition-all">Request Free Demo</button>
                                    <div className="text-slate-400 font-black text-[10px] uppercase tracking-widest flex items-center gap-2">
                                        <ShieldIcon className="w-5 h-5 text-emerald-500" />
                                        99.9% Up-time
                                    </div>
                                </div>
                            </div>
                            <div className="relative">
                                <div className="aspect-video bg-slate-900 rounded-[2.5rem] embossed-heavy flex items-center justify-center relative overflow-hidden group-hover:rotate-1 transition-transform duration-700 shadow-2xl">
                                    <div className="absolute inset-0 bg-gradient-to-br from-indigo-500/20 to-transparent"></div>
                                    <GlobeIcon className="w-32 h-32 text-white/5 absolute -bottom-4 -right-4" />
                                    <div className="flex flex-col items-center">
                                       <MonitorIcon className="w-20 h-20 text-indigo-400 mb-4 drop-shadow-2xl" />
                                       <div className="text-white/20 font-black tracking-widest uppercase text-xs">White Label Interface</div>
                                    </div>
                                </div>
                                <div className="absolute -bottom-6 -left-6 bg-white p-6 rounded-3xl shadow-2xl border border-slate-50 embossed-3d">
                                    <div className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">Students Scaled</div>
                                    <div className="text-3xl font-black text-indigo-600 tracking-tighter">2M+</div>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
                        {GIBBON_FEATURES.map((feature) => (
                            <div key={feature.id} className="group bg-white rounded-[2.5rem] embossed-heavy overflow-hidden hover:shadow-2xl transition-all duration-500 hover:-translate-y-3 flex flex-col h-full border border-white/40">
                                <div className={`p-8 ${feature.accent} bg-opacity-5 flex items-center justify-between relative`}>
                                    <div className="absolute inset-0 bg-gradient-to-br from-white/30 to-transparent pointer-events-none"></div>
                                    <div className={`p-4 rounded-2xl ${feature.accent} text-white shadow-xl embossed-3d relative z-10 icon-box-3d`}>
                                        <feature.icon className="w-6 h-6 drop-shadow-md" />
                                    </div>
                                    {feature.badge && (
                                        <span className="text-[8px] font-black uppercase px-3 py-1 bg-white shadow-md rounded-full text-primary tracking-widest relative z-10 border border-black/5">
                                            {feature.badge}
                                        </span>
                                    )}
                                </div>
                                
                                <div className="p-8 flex-grow flex flex-col">
                                    <h3 className="text-xl font-black text-primary mb-3 group-hover:text-accent transition-colors tracking-tight leading-tight uppercase italic">{feature.title}</h3>
                                    <p className="text-xs font-semibold text-slate-500 mb-6 leading-relaxed italic opacity-80">{feature.description}</p>
                                    
                                    <div className="space-y-2 mb-8 bg-slate-50/50 p-5 rounded-2xl">
                                        {feature.points.map((point, idx) => (
                                            <div key={idx} className="flex items-center text-[9px] font-black text-slate-600 uppercase tracking-wide">
                                                <div className={`w-1.5 h-1.5 rounded-full ${feature.accent} mr-3 shadow-sm`} />
                                                {point}
                                            </div>
                                        ))}
                                    </div>
                                    
                                    <button className="mt-auto w-full py-4 shiny-gradient-navy text-white rounded-2xl font-black uppercase text-[9px] tracking-[0.2em] transition-all hover:scale-[1.03] active:scale-95 shadow-xl">
                                        Request Details
                                    </button>
                                </div>
                            </div>
                        ))}
                    </div>

                    {/* Infrastructure Info */}
                    <div className="mt-20 grid grid-cols-1 lg:grid-cols-2 gap-12">
                        <div className="bg-slate-900 rounded-[3.5rem] p-12 text-white relative overflow-hidden shadow-2xl embossed-3d border border-white/10">
                            <div className="absolute top-0 right-0 w-96 h-96 bg-blue-600/10 blur-[100px] rounded-full"></div>
                            <h2 className="text-4xl font-black tracking-tighter mb-6 uppercase italic">Global <span className="text-blue-500">Infrastructure</span>.</h2>
                            <p className="text-white/40 font-medium italic mb-10 max-w-md">Built on military-grade cloud servers to ensure seamless video streaming and zero-latency test experiences for millions of users.</p>
                            <div className="grid grid-cols-2 gap-6">
                                <div className="p-6 bg-white/5 rounded-3xl border border-white/5">
                                    <GlobeIcon className="w-10 h-10 text-blue-400 mb-4" />
                                    <div className="font-black text-sm uppercase">CDN Nodes</div>
                                    <p className="text-white/30 text-[10px] font-bold">150+ Global Locations</p>
                                </div>
                                <div className="p-6 bg-white/5 rounded-3xl border border-white/5">
                                    <ShieldIcon className="w-10 h-10 text-emerald-400 mb-4" />
                                    <div className="font-black text-sm uppercase">Compliance</div>
                                    <p className="text-white/30 text-[10px] font-bold">ISO & GDPR Ready</p>
                                </div>
                            </div>
                        </div>

                        <div className="bg-gradient-to-br from-blue-600 to-indigo-700 rounded-[3.5rem] p-12 text-white relative overflow-hidden shadow-2xl embossed-3d border border-white/20">
                            <div className="absolute top-0 right-0 w-96 h-96 bg-white/10 blur-[100px] rounded-full"></div>
                            <h2 className="text-4xl font-black tracking-tighter mb-6 uppercase italic">Why <span className="text-orange-400">Gibbon?</span></h2>
                            <p className="text-white/70 font-medium italic mb-10 max-w-md">We don't just provide a tool; we provide a growth ecosystem with pre-loaded content and marketing firepower.</p>
                            <div className="space-y-4">
                                <div className="flex items-center gap-4 bg-white/10 p-4 rounded-2xl border border-white/10">
                                    <div className="w-10 h-10 rounded-xl bg-orange-400 flex items-center justify-center font-black">1.1K+</div>
                                    <div className="text-xs font-black uppercase tracking-widest">Coaching Centers Scaled</div>
                                </div>
                                <div className="flex items-center gap-4 bg-white/10 p-4 rounded-2xl border border-white/10">
                                    <div className="w-10 h-10 rounded-xl bg-emerald-400 flex items-center justify-center font-black">98%</div>
                                    <div className="text-xs font-black uppercase tracking-widest">Customer Satisfaction</div>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Enquiry Form */}
                    <div className="mt-20 bg-white rounded-[4rem] p-12 md:p-20 shadow-2xl embossed-heavy relative overflow-hidden border border-white/50">
                        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-indigo-500/5 rounded-full blur-[100px] -translate-y-1/2 translate-x-1/2"></div>
                        <div className="relative z-10 grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
                            <div>
                                <h2 className="text-4xl md:text-7xl font-black tracking-tighter text-navy-royal uppercase italic leading-none mb-8">Let's Build <br/><span className="text-indigo-600">Your Brand.</span></h2>
                                <p className="text-slate-500 text-xl font-medium italic mb-12 max-w-lg">Get in touch with our edtech experts to understand how Gibbon can transform your coaching business into a global brand.</p>
                                
                                <div className="flex flex-col gap-8">
                                    <div className="flex items-center gap-6">
                                        <div className="p-5 bg-indigo-50 rounded-3xl shadow-lg embossed-3d">
                                            <MailIcon className="w-8 h-8 text-indigo-600" />
                                        </div>
                                        <div>
                                            <p className="text-[10px] font-black uppercase text-slate-400 tracking-[0.3em] mb-1">Partnership</p>
                                            <p className="text-2xl font-black tracking-tight text-navy-royal">sales@edugorilla.com</p>
                                        </div>
                                    </div>
                                    <div className="flex items-center gap-6">
                                        <div className="p-5 bg-emerald-50 rounded-3xl shadow-lg embossed-3d">
                                            <GlobeIcon className="w-8 h-8 text-emerald-600" />
                                        </div>
                                        <div>
                                            <p className="text-[10px] font-black uppercase text-slate-400 tracking-[0.3em] mb-1">HQ Location</p>
                                            <p className="text-2xl font-black tracking-tight text-navy-royal">EduGorilla HQ, Lucknow</p>
                                        </div>
                                    </div>
                                </div>
                            </div>
                            
                            <div className="bg-slate-50 rounded-[3.5rem] p-10 border border-white shadow-2xl embossed-3d">
                                <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
                                    <div className="space-y-4">
                                        <input type="text" placeholder="Coaching / Institute Name" className="w-full bg-white border border-slate-100 rounded-3xl px-8 py-5 text-base font-black focus:ring-4 focus:ring-indigo-100 placeholder:text-slate-300 transition-all outline-none" />
                                        <input type="text" placeholder="Your Name" className="w-full bg-white border border-slate-100 rounded-3xl px-8 py-5 text-base font-black focus:ring-4 focus:ring-indigo-100 placeholder:text-slate-300 transition-all outline-none" />
                                        <input type="email" placeholder="Work Email" className="w-full bg-white border border-slate-100 rounded-3xl px-8 py-5 text-base font-black focus:ring-4 focus:ring-indigo-100 placeholder:text-slate-300 transition-all outline-none" />
                                        <input type="tel" placeholder="Mobile Number" className="w-full bg-white border border-slate-100 rounded-3xl px-8 py-5 text-base font-black focus:ring-4 focus:ring-indigo-100 placeholder:text-slate-300 transition-all outline-none" />
                                    </div>
                                    <button className="w-full py-6 shiny-gradient-navy text-white rounded-3xl font-black uppercase tracking-[0.3em] text-xs transition-all hover:scale-[1.02] active:scale-95 shadow-2xl">
                                        Connect with Expert
                                    </button>
                                </form>
                            </div>
                        </div>
                    </div>
                </div>
            </main>
        </div>
    );
};
