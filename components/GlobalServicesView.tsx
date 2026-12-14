import React, { useState, useRef } from 'react';
import {
    BookOpenIcon, MicIcon, ShieldIcon, GiftIcon,
    GlobeIcon, TrendingUpIcon, BriefcaseIcon,
    PaintBrushIcon, SparklesIcon, PhoneIcon,
    MailIcon, MapPinIcon, StarIcon, CheckCircleIcon,
    ChevronRightIcon, DownloadIcon
} from './icons';

interface Service {
    id: string;
    title: string;
    description: string;
    icon: React.ElementType;
    features: string[];
    accent: string;
}

const SERVICES: Service[] = [
    {
        id: 'gs-1',
        title: 'Education Home Tutors',
        description: 'Expert home tutors for all subjects and classes. Personalized learning for academic excellence.',
        icon: BookOpenIcon,
        features: ['K-12 Subjects', 'Competitive Exams', 'Personalized Attention'],
        accent: 'bg-orange-500'
    },
    {
        id: 'gs-2',
        title: 'Music Home Tutors',
        description: 'Learn instruments and vocals from the comfort of your home with certified music teachers.',
        icon: MicIcon,
        features: ['Vocal Training', 'Instrumental Lessons', 'Music Theory'],
        accent: 'bg-rose-500'
    },
    {
        id: 'gs-3',
        title: 'Legal Advice',
        description: 'Professional legal consultation and support for civil, criminal, and corporate matters.',
        icon: ShieldIcon,
        features: ['Document Verification', 'Court Representation', 'Legal Documentation'],
        accent: 'bg-blue-700'
    },
    {
        id: 'gs-4',
        title: 'Wedding Planning',
        description: 'Comprehensive wedding planning services to make your special day truly unforgettable.',
        icon: GiftIcon,
        features: ['Venue Selection', 'Catering Management', 'Decor Styling'],
        accent: 'bg-pink-500'
    },
    {
        id: 'gs-5',
        title: 'Event Organizers',
        description: 'Flawless execution of corporate events, parties, and social gatherings.',
        icon: SparklesIcon,
        features: ['Execution Planning', 'Vendor Coordination', 'Stage Setup'],
        accent: 'bg-violet-600'
    },
    {
        id: 'gs-6',
        title: 'Travel Planning',
        description: 'Customized holiday packages and travel itineraries for domestic and international trips.',
        icon: GlobeIcon,
        features: ['Flight Bookings', 'Hotel Reservations', 'Visa Assistance'],
        accent: 'bg-sky-500'
    },
    {
        id: 'gs-7',
        title: 'Financial Advisors',
        description: 'Expert financial planning, investment advice, and wealth management services.',
        icon: TrendingUpIcon,
        features: ['Tax Planning', 'Portfolio Management', 'Retirement Goals'],
        accent: 'bg-green-600'
    },
    {
        id: 'gs-8',
        title: 'Liaison Work',
        description: 'Professional liaison services for government and private sector coordination.',
        icon: BriefcaseIcon,
        features: ['Compliance Management', 'Networking', 'Issue Resolution'],
        accent: 'bg-indigo-600'
    },
    {
        id: 'gs-9',
        title: 'Security with License arms',
        description: 'Premium security services including personal bodyguards and licensed armed security.',
        icon: ShieldIcon,
        features: ['Armed Guards', 'Bouncers', 'Security Audit'],
        accent: 'bg-slate-700'
    },
    {
        id: 'gs-10',
        title: 'Placement Service',
        description: 'Connecting top talent with leading enterprises. Expert recruitment solutions.',
        icon: BriefcaseIcon,
        features: ['Executive Search', 'Staffing', 'Resume Building'],
        accent: 'bg-emerald-600'
    },
    {
        id: 'gs-11',
        title: 'Fitness Adviser',
        description: 'Professional fitness coaching and nutrition plans for a healthier lifestyle.',
        icon: TrendingUpIcon,
        features: ['Personal Training', 'Diet Charts', 'Yoga Guidance'],
        accent: 'bg-lime-600'
    },
    {
        id: 'gs-12',
        title: 'Beautician (Home Service)',
        description: 'Professional salon and spa services at your doorstep.',
        icon: PaintBrushIcon,
        features: ['Bridal Makeup', 'Skin Care', 'Hair Styling'],
        accent: 'bg-rose-400'
    },
    {
        id: 'gs-13',
        title: 'Nutraceuticals',
        description: 'Premium health supplements and natural wellness products for holistic health.',
        icon: SparklesIcon,
        features: ['Natural Supplements', 'Immunity Boosters', 'Wellness Kits'],
        accent: 'bg-amber-500'
    }
];

interface GlobalEnquiry {
    ticketId: string;
    name: string;
    email: string;
    category: string;
    requirement: string;
    submittedAt: string;
}

const ENQUIRY_STORAGE_KEY = 'bharatcloud_global_enquiries_v1';

export const GlobalServicesView: React.FC = () => {
    const enquiryRef = useRef<HTMLDivElement | null>(null);
    const [fullName, setFullName] = useState('');
    const [email, setEmail] = useState('');
    const [category, setCategory] = useState(SERVICES[0].title);
    const [requirement, setRequirement] = useState('');
    const [lastSubmitted, setLastSubmitted] = useState<GlobalEnquiry | null>(null);
    const [savedEnquiries, setSavedEnquiries] = useState<GlobalEnquiry[]>(() => {
        try {
            const raw = localStorage.getItem(ENQUIRY_STORAGE_KEY);
            return raw ? JSON.parse(raw) : [];
        } catch {
            return [];
        }
    });

    const handleEnquireClick = (serviceTitle: string) => {
        setCategory(serviceTitle);
        setLastSubmitted(null);
        enquiryRef.current?.scrollIntoView({ behavior: 'smooth', block: 'center' });
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (!fullName.trim() || !email.trim()) return;
        const entry: GlobalEnquiry = {
            ticketId: `GS-${Date.now().toString().slice(-6)}`,
            name: fullName.trim(),
            email: email.trim(),
            category,
            requirement: requirement.trim() || `Enquiry regarding ${category}`,
            submittedAt: new Date().toLocaleString()
        };
        const next = [entry, ...savedEnquiries].slice(0, 20);
        setSavedEnquiries(next);
        try {
            localStorage.setItem(ENQUIRY_STORAGE_KEY, JSON.stringify(next));
        } catch {
            // ignore
        }
        setLastSubmitted(entry);
        setFullName('');
        setEmail('');
        setRequirement('');
    };

    const handleDownloadReceipt = (item: GlobalEnquiry) => {
        const text = `BHARATCLOUDAI GLOBAL SOLUTIONS ENQUIRY RECEIPT\n` +
            `Ticket ID: ${item.ticketId}\n` +
            `Submitted: ${item.submittedAt}\n` +
            `Name: ${item.name}\n` +
            `Email: ${item.email}\n` +
            `Category: ${item.category}\n` +
            `Requirement: ${item.requirement}\n` +
            `Support Desk: +91 98712 12048 | allsolutions7006@gmail.com\n`;
        const blob = new Blob([text], { type: 'text/plain;charset=utf-8' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `${item.ticketId}-enquiry-receipt.txt`;
        a.click();
        URL.revokeObjectURL(url);
    };

    return (
        <div className="flex-grow flex flex-col h-full bg-app overflow-hidden">
            <header className="flex-shrink-0 glossy-glass border-b border-white/50 p-8 md:p-10 relative overflow-hidden">
                <div className="absolute top-0 right-0 w-64 h-64 bg-amber-500/10 blur-[100px] rounded-full"></div>
                <div className="max-w-7xl mx-auto relative z-10">
                    <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-8">
                        <div className="flex items-center space-x-6">
                            <div className="p-4 rounded-[2rem] shiny-gradient-saffron shadow-2xl embossed-3d icon-box-3d hover:rotate-6 transition-transform">
                                <StarIcon className="w-10 h-10 text-white drop-shadow-md" />
                            </div>
                            <div>
                                <h1 className="text-4xl md:text-5xl font-black text-primary tracking-tighter uppercase italic drop-shadow-sm">Global Solutions Hub</h1>
                                <p className="text-accent text-[11px] font-black uppercase tracking-[0.3em] mt-2">Connecting India to Excellence</p>
                            </div>
                        </div>

                        <div className="flex gap-4">
                            <a href="tel:+919871212048" className="flex items-center gap-3 px-6 py-3 bg-white/90 backdrop-blur-md embossed-3d rounded-2xl border-white shadow-xl hover:scale-105 transition-transform">
                                <PhoneIcon className="w-5 h-5 text-accent" />
                                <span className="text-sm font-black tracking-tight">+91 98712 12048</span>
                            </a>
                        </div>
                    </div>
                </div>
            </header>

            <main className="flex-grow overflow-y-auto p-8 md:p-12 custom-scrollbar">
                <div className="max-w-7xl mx-auto">
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
                        {SERVICES.map((service) => (
                            <div key={service.id} className="group bg-white rounded-[2.5rem] embossed-heavy overflow-hidden hover:shadow-2xl transition-all duration-500 hover:-translate-y-3 flex flex-col h-full border border-white/40">
                                <div className={`p-10 ${service.accent} bg-opacity-5 flex items-center justify-between relative`}>
                                    <div className="absolute inset-0 bg-gradient-to-br from-white/30 to-transparent pointer-events-none"></div>
                                    <div className={`p-5 rounded-2xl ${service.accent} text-white shadow-xl embossed-3d relative z-10 icon-box-3d`}>
                                        <service.icon className="w-8 h-8 drop-shadow-md" />
                                    </div>
                                    <div className="w-10 h-10 rounded-full bg-emerald-500/10 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity absolute top-10 right-10">
                                        <CheckCircleIcon className="w-6 h-6 text-emerald-500" />
                                    </div>
                                </div>

                                <div className="p-10 flex-grow flex flex-col">
                                    <h3 className="text-2xl font-black text-primary mb-4 group-hover:text-accent transition-colors tracking-tight leading-tight">{service.title}</h3>
                                    <p className="text-sm font-medium text-slate-500 mb-8 leading-relaxed italic opacity-80">{service.description}</p>

                                    <div className="space-y-3 mb-10 bg-slate-50/50 p-6 rounded-3xl">
                                        {service.features.map((feature, idx) => (
                                            <div key={idx} className="flex items-center text-[11px] font-black text-slate-600 uppercase tracking-wide">
                                                <div className={`w-2 h-2 rounded-full ${service.accent} mr-4 shadow-sm`} />
                                                {feature}
                                            </div>
                                        ))}
                                    </div>

                                    <button
                                        onClick={() => handleEnquireClick(service.title)}
                                        className="mt-auto w-full py-5 shiny-gradient-saffron text-white rounded-2xl font-black uppercase text-[11px] tracking-[0.25em] transition-all hover:scale-[1.03] active:scale-95 shadow-xl"
                                    >
                                        Enquire Now
                                    </button>
                                </div>
                            </div>
                        ))}
                    </div>

                    {/* Contact Section */}
                    <div ref={enquiryRef} className="mt-20 bg-gradient-to-br from-navy-royal via-slate-900 to-black rounded-[3.5rem] p-12 md:p-20 text-white relative overflow-hidden shadow-2xl embossed-3d border border-white/10">
                        <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-accent/5 rounded-full -translate-y-1/2 translate-x-1/2 blur-[120px]"></div>
                        <div className="relative z-10 grid grid-cols-1 lg:grid-cols-2 gap-20">
                            <div>
                                <h2 className="text-4xl md:text-6xl font-black tracking-tighter mb-8 leading-none uppercase italic drop-shadow-lg">Let's solve it <span className="text-accent underline decoration-white/20">together</span>.</h2>
                                <p className="text-white/40 mb-12 max-w-lg text-lg font-medium leading-relaxed italic">Expert assistance for every unique requirement. NCR's most trusted partner for premium local and global solutions since 2012.</p>

                                <div className="space-y-8">
                                    <a href="tel:+919871212048" className="flex items-center gap-6 group hover:translate-x-2 transition-transform">
                                        <div className="p-4 bg-white/5 rounded-2xl border border-white/10 group-hover:bg-white/10 transition-colors shadow-lg">
                                            <PhoneIcon className="w-7 h-7 text-accent" />
                                        </div>
                                        <div>
                                            <p className="text-xs font-black uppercase text-white/30 tracking-[0.2em] mb-1">Direct Line</p>
                                            <p className="text-xl font-black tracking-tight">+91 98712 12048</p>
                                        </div>
                                    </a>
                                    <a href="mailto:allsolutions7006@gmail.com" className="flex items-center gap-6 group hover:translate-x-2 transition-transform">
                                        <div className="p-4 bg-white/5 rounded-2xl border border-white/10 group-hover:bg-white/10 transition-colors shadow-lg">
                                            <MailIcon className="w-7 h-7 text-emerald-400" />
                                        </div>
                                        <div>
                                            <p className="text-xs font-black uppercase text-white/30 tracking-[0.2em] mb-1">Email HQ</p>
                                            <p className="text-xl font-black tracking-tight">allsolutions7006@gmail.com</p>
                                        </div>
                                    </a>
                                    <div className="flex items-center gap-6 group hover:translate-x-2 transition-transform">
                                        <div className="p-4 bg-white/5 rounded-2xl border border-white/10 group-hover:bg-white/10 transition-colors shadow-lg">
                                            <MapPinIcon className="w-7 h-7 text-indigo-400" />
                                        </div>
                                        <div>
                                            <p className="text-xs font-black uppercase text-white/30 tracking-[0.2em] mb-1">Visit Office</p>
                                            <p className="text-xl font-black tracking-tight leading-tight">84, Shankar Market, Connaught Place, CP, Delhi</p>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            <div className="bg-white/5 backdrop-blur-2xl rounded-[3rem] p-10 border border-white/10 shadow-3xl relative overflow-hidden">
                                <div className="absolute inset-0 bg-gradient-to-br from-white/5 to-transparent pointer-events-none"></div>
                                <h3 className="text-2xl font-black uppercase tracking-widest mb-10 drop-shadow-sm text-center">Quick Enquiry</h3>

                                {lastSubmitted ? (
                                    <div className="relative z-10 p-6 rounded-3xl bg-emerald-500/10 border border-emerald-400/30 space-y-4">
                                        <div className="flex items-center gap-3 text-emerald-300 font-black uppercase text-xs tracking-widest">
                                            <CheckCircleIcon className="w-5 h-5" />
                                            <span>Enquiry Logged • {lastSubmitted.ticketId}</span>
                                        </div>
                                        <p className="text-sm text-white/80">
                                            Thank you, <strong>{lastSubmitted.name}</strong>. Your request for <strong>{lastSubmitted.category}</strong> has been saved.
                                        </p>
                                        <div className="flex flex-wrap gap-3">
                                            <button
                                                type="button"
                                                onClick={() => handleDownloadReceipt(lastSubmitted)}
                                                className="px-4 py-2.5 bg-white text-navy-royal rounded-xl font-black text-[10px] uppercase tracking-widest flex items-center gap-2"
                                            >
                                                <DownloadIcon className="w-4 h-4" />
                                                Download Receipt
                                            </button>
                                            <button
                                                type="button"
                                                onClick={() => setLastSubmitted(null)}
                                                className="px-4 py-2.5 bg-white/10 text-white rounded-xl font-black text-[10px] uppercase tracking-widest"
                                            >
                                                New Enquiry
                                            </button>
                                        </div>
                                    </div>
                                ) : (
                                    <form className="space-y-6 relative z-10" onSubmit={handleSubmit}>
                                        <div className="space-y-4">
                                            <input
                                                type="text"
                                                value={fullName}
                                                onChange={e => setFullName(e.target.value)}
                                                placeholder="Your Full Name"
                                                required
                                                className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-5 text-base font-bold focus:ring-4 focus:ring-accent/20 focus:bg-white/10 transition-all placeholder:text-white/20 text-white"
                                            />
                                            <input
                                                type="email"
                                                value={email}
                                                onChange={e => setEmail(e.target.value)}
                                                placeholder="Professional Email"
                                                required
                                                className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-5 text-base font-bold focus:ring-4 focus:ring-accent/20 focus:bg-white/10 transition-all placeholder:text-white/20 text-white"
                                            />
                                            <div className="relative">
                                                <select
                                                    value={category}
                                                    onChange={e => setCategory(e.target.value)}
                                                    className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-5 text-base font-bold focus:ring-4 focus:ring-accent/20 focus:bg-white/10 transition-all text-white appearance-none"
                                                >
                                                    {SERVICES.map(s => <option key={s.id} value={s.title} className="bg-slate-900">{s.title}</option>)}
                                                </select>
                                                <ChevronRightIcon className="absolute right-6 top-1/2 -translate-y-1/2 w-5 h-5 text-white/40 pointer-events-none rotate-90" />
                                            </div>
                                            <textarea
                                                value={requirement}
                                                onChange={e => setRequirement(e.target.value)}
                                                placeholder="Tell us about your requirement..."
                                                rows={4}
                                                className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-5 text-base font-bold focus:ring-4 focus:ring-accent/20 focus:bg-white/10 transition-all placeholder:text-white/20 resize-none text-white"
                                            />
                                        </div>
                                        <button type="submit" className="w-full py-6 bg-white text-navy-royal hover:scale-[1.02] active:scale-95 text-xs rounded-3xl font-black uppercase tracking-[0.4em] transition-all shadow-white/5 p-4 shadow-2xl border border-white">
                                            Send Request
                                        </button>
                                    </form>
                                )}
                            </div>
                        </div>
                    </div>
                </div>
            </main>
        </div>
    );
};
