import React, { useState, useRef } from 'react';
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
    CheckCircleIcon,
    XIcon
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
    { id: 'white-label', title: 'Complete White Label', description: 'Get your own branded website and mobile application with custom logo, name, and theme.', icon: MonitorIcon, badge: 'Popular', accent: 'bg-blue-600', points: ['Branded Mobile App', 'Custom URL Mapping', 'Personalized UI/UX', 'SEO Optimized'] },
    { id: 'test-series', title: '1,00,000+ Test Series', description: 'Access the largest test database covering 1,600+ exams from various competitive domains.', icon: ZapIcon, badge: 'Core', accent: 'bg-orange-500', points: ['1,600+ Exams Covered', 'Real-time Ranking', 'Doubt Clearing', 'Multilingual Content'] },
    { id: 'live-classes', title: 'Video & Live Classes', description: 'Deliver interactive live sessions and hosted video lectures to students across the globe.', icon: VideoIcon, accent: 'bg-rose-600', points: ['Interactive Live Stream', 'Cloud Recording', 'Playback Speeds', 'Quality Control'] },
    { id: 'study-material', title: 'Digital Library', description: 'Digitize your study material with e-books and study notes in a secure, encrypted format.', icon: BookOpenIcon, accent: 'bg-emerald-600', points: ['E-Book Reader', 'DRM Protection', 'Offline Access', 'PDF Annotations'] },
    { id: 'analytics', title: 'AI-Based Analytics', description: 'Deep insights into student performance using AI-driven benchmarks and comparison tools.', icon: ActivityIcon, badge: 'Smart', accent: 'bg-indigo-600', points: ['Performance Benchmarking', 'Weak Area Detection', 'Predictive Analysis', 'Report Cards'] },
    { id: 'marketing', title: 'Marketing Automation', description: 'Grow your coaching business with automated WhatsApp, Email, and SMS marketing tools.', icon: MailIcon, accent: 'bg-cyan-600', points: ['Lead Management', 'Auto-responders', 'Campaign Tracker', 'Social Integration'] },
    { id: 'payments', title: 'Payment Ecosystem', description: 'Instant payment gateway integration with support for multiple payment modes and auto-settlement.', icon: CreditCardIcon, accent: 'bg-slate-800', points: ['Bulk Invoicing', 'GST Compliance', 'E-Wallets & UPI', 'T+1 Settlement'] },
    { id: 'security', title: 'Enterprise Security', description: 'Robust data protection and encryption layers to keep your content and student data safe.', icon: ShieldIcon, badge: 'Secure', accent: 'bg-amber-600', points: ['AES-256 Encryption', 'IP Restricted Login', 'Anti-Capture Logs', 'Auto-Backups'] }
];

export const GibbonView: React.FC = () => {
    const formRef = useRef<HTMLDivElement>(null);
    const [selectedFeature, setSelectedFeature] = useState<FeatureItem | null>(null);
    const [institute, setInstitute] = useState('');
    const [contactName, setContactName] = useState('');
    const [email, setEmail] = useState('');
    const [mobile, setMobile] = useState('');
    const [submittedRef, setSubmittedRef] = useState<string | null>(null);

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (!institute.trim() || !email.trim()) return;
        const ref = `GIB-${Math.floor(100000 + Math.random() * 900000)}`;
        try {
            const prev = JSON.parse(localStorage.getItem('bharatcloud_gibbon_enquiries_v1') || '[]');
            localStorage.setItem('bharatcloud_gibbon_enquiries_v1', JSON.stringify([{ ref, institute, contactName, email, mobile, createdAt: new Date().toISOString() }, ...prev]));
        } catch { /* ignore */ }
        setSubmittedRef(ref);
        setInstitute('');
        setContactName('');
        setEmail('');
        setMobile('');
    };

    return (
        <div className="flex-grow flex flex-col h-full bg-app overflow-hidden relative">
            <header className="flex-shrink-0 glossy-glass border-b border-white/50 p-8 md:p-10 relative overflow-hidden">
                <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-start md:items-center gap-8">
                    <div className="flex items-center space-x-6">
                        <div className="p-4 rounded-[2rem] bg-gradient-to-br from-indigo-700 via-blue-800 to-navy-royal shadow-2xl">
                            <SmartphoneIcon className="w-10 h-10 text-white" />
                        </div>
                        <div>
                            <h1 className="text-4xl md:text-5xl font-black text-primary tracking-tighter uppercase italic">
                                GIBBON <span className="text-accent text-lg not-italic align-top ml-1">BY EDUGORILLA</span>
                            </h1>
                            <p className="text-secondary text-[11px] font-black uppercase tracking-[0.4em] mt-2 opacity-70">The Ultimate White Label EdTech Solution</p>
                        </div>
                    </div>

                    <div className="flex items-center gap-3 px-6 py-3 bg-white/90 rounded-2xl border border-white shadow-xl">
                        <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></div>
                        <span className="text-xs font-black tracking-tight text-primary uppercase">Engine Active: v4.2</span>
                    </div>
                </div>
            </header>

            <main className="flex-grow overflow-y-auto p-8 md:p-12 custom-scrollbar">
                <div className="max-w-7xl mx-auto">
                    <div className="mb-14 bg-white rounded-[3rem] p-10 md:p-14 border border-white/50 shadow-2xl grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                        <div>
                            <div className="inline-flex items-center gap-2 px-4 py-1.5 bg-indigo-600 text-white rounded-full text-[9px] font-black uppercase tracking-widest mb-6">
                                <StarIcon className="w-3 h-3 fill-white" />
                                Market Leader in India
                            </div>
                            <h2 className="text-4xl md:text-6xl font-black tracking-tighter text-navy-royal leading-none mb-6 italic">Scale Your Coaching <br /><span className="text-indigo-600">Digitally.</span></h2>
                            <p className="text-slate-500 font-medium italic text-lg leading-relaxed mb-8 max-w-md">Launch your own branded coaching app & website in minutes with pre-loaded content from 1600+ exams.</p>
                            <div className="flex items-center gap-6">
                                <button
                                    onClick={() => formRef.current?.scrollIntoView({ behavior: 'smooth' })}
                                    className="px-8 py-5 shiny-gradient-navy text-white rounded-2xl font-black uppercase text-xs tracking-widest shadow-xl hover:scale-105 transition-all"
                                >
                                    Request Free Demo
                                </button>
                                <div className="text-slate-400 font-black text-[10px] uppercase tracking-widest flex items-center gap-2">
                                    <ShieldIcon className="w-5 h-5 text-emerald-500" />
                                    99.9% Up-time
                                </div>
                            </div>
                        </div>
                        <div className="aspect-video bg-slate-900 rounded-[2.5rem] flex items-center justify-center relative overflow-hidden shadow-2xl">
                            <div className="flex flex-col items-center">
                                <MonitorIcon className="w-20 h-20 text-indigo-400 mb-4" />
                                <div className="text-white/50 font-black tracking-widest uppercase text-xs">2M+ Students Scaled • White Label Interface</div>
                            </div>
                        </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                        {GIBBON_FEATURES.map((feature) => (
                            <div key={feature.id} className="group bg-white rounded-[2.5rem] shadow-lg overflow-hidden hover:shadow-2xl transition-all duration-300 flex flex-col h-full border border-slate-100 p-8">
                                <div className={`w-14 h-14 rounded-2xl ${feature.accent} text-white flex items-center justify-center mb-6 shadow-lg`}>
                                    <feature.icon className="w-6 h-6" />
                                </div>
                                <h3 className="text-xl font-black text-primary mb-2 uppercase italic">{feature.title}</h3>
                                <p className="text-xs font-semibold text-slate-500 mb-6 leading-relaxed">{feature.description}</p>
                                <div className="space-y-2 mb-6 flex-grow bg-slate-50 p-4 rounded-2xl">
                                    {feature.points.map((point, idx) => (
                                        <div key={idx} className="text-[10px] font-bold text-slate-600 uppercase">• {point}</div>
                                    ))}
                                </div>
                                <button
                                    onClick={() => setSelectedFeature(feature)}
                                    className="mt-auto w-full py-3.5 shiny-gradient-navy text-white rounded-2xl font-black uppercase text-[9px] tracking-widest hover:scale-[1.02] transition-all shadow-lg"
                                >
                                    Request Details
                                </button>
                            </div>
                        ))}
                    </div>

                    <div ref={formRef} className="mt-20 bg-white rounded-[4rem] p-12 md:p-16 shadow-2xl border border-slate-100 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                        <div>
                            <h2 className="text-4xl md:text-6xl font-black tracking-tighter text-navy-royal uppercase italic leading-none mb-6">Let's Build <span className="text-indigo-600">Your Brand.</span></h2>
                            <p className="text-slate-500 text-lg font-medium italic mb-8">Connect with our edtech architects to launch your white-label learning portal.</p>
                            <div className="space-y-4">
                                <a href="mailto:sales@edugorilla.com" className="flex items-center gap-4 text-navy-royal font-black hover:text-indigo-600">
                                    <MailIcon className="w-6 h-6 text-indigo-600" /> sales@edugorilla.com
                                </a>
                                <div className="flex items-center gap-4 text-navy-royal font-black">
                                    <GlobeIcon className="w-6 h-6 text-emerald-600" /> EduGorilla HQ, Lucknow
                                </div>
                            </div>
                        </div>

                        <div className="bg-slate-50 rounded-[3rem] p-8 border border-slate-100">
                            {submittedRef ? (
                                <div className="p-8 text-center space-y-4">
                                    <CheckCircleIcon className="w-12 h-12 text-emerald-500 mx-auto" />
                                    <h3 className="text-xl font-black text-navy-royal uppercase">Enquiry Confirmed</h3>
                                    <p className="text-sm text-slate-600">Reference ID: <span className="font-mono font-bold">{submittedRef}</span></p>
                                    <button onClick={() => setSubmittedRef(null)} className="px-6 py-3 bg-indigo-600 text-white rounded-xl text-xs font-black uppercase">Submit Another</button>
                                </div>
                            ) : (
                                <form className="space-y-4" onSubmit={handleSubmit}>
                                    <input required value={institute} onChange={e => setInstitute(e.target.value)} type="text" placeholder="Coaching / Institute Name" className="w-full bg-white border border-slate-200 rounded-2xl px-6 py-4 text-sm font-bold" />
                                    <input required value={contactName} onChange={e => setContactName(e.target.value)} type="text" placeholder="Your Name" className="w-full bg-white border border-slate-200 rounded-2xl px-6 py-4 text-sm font-bold" />
                                    <input required value={email} onChange={e => setEmail(e.target.value)} type="email" placeholder="Work Email" className="w-full bg-white border border-slate-200 rounded-2xl px-6 py-4 text-sm font-bold" />
                                    <input required value={mobile} onChange={e => setMobile(e.target.value)} type="tel" placeholder="Mobile Number" className="w-full bg-white border border-slate-200 rounded-2xl px-6 py-4 text-sm font-bold" />
                                    <button type="submit" className="w-full py-5 shiny-gradient-navy text-white rounded-2xl font-black uppercase tracking-widest text-xs shadow-xl">
                                        Connect with Expert
                                    </button>
                                </form>
                            )}
                        </div>
                    </div>
                </div>
            </main>

            {selectedFeature && (
                <div className="fixed inset-0 z-50 bg-slate-900/60 flex items-center justify-center p-4">
                    <div className="bg-white rounded-3xl max-w-md w-full p-8 shadow-2xl">
                        <div className="flex justify-between items-center mb-4">
                            <h3 className="text-xl font-black text-navy-royal uppercase italic">{selectedFeature.title}</h3>
                            <button onClick={() => setSelectedFeature(null)}><XIcon className="w-5 h-5 text-slate-400" /></button>
                        </div>
                        <p className="text-sm text-slate-600 mb-4">{selectedFeature.description}</p>
                        <ul className="space-y-2 mb-6">
                            {selectedFeature.points.map((pt, idx) => (
                                <li key={idx} className="text-xs font-bold text-navy-royal bg-slate-50 px-3 py-2 rounded-xl">✓ {pt}</li>
                            ))}
                        </ul>
                        <button
                            onClick={() => { setSelectedFeature(null); formRef.current?.scrollIntoView({ behavior: 'smooth' }); }}
                            className="w-full py-3.5 shiny-gradient-navy text-white rounded-xl font-black uppercase text-xs"
                        >
                            Request White-Label Demo
                        </button>
                    </div>
                </div>
            )}
        </div>
    );
};
