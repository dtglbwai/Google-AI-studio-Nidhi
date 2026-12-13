import React from 'react';
import { motion } from 'motion/react';
import { 
    ShoppingBagIcon, TrendingUpIcon, ClockIcon, GlobeIcon, 
    CheckCircleIcon, ShieldIcon, ZapIcon, UsersIcon,
    StarIcon, MessageSquareIcon, ChevronRightIcon, PlayIcon,
    SearchIcon, BoxIcon, AnalyticsIcon, SparklesIcon
} from './icons';

export const ECommerceAIToolsGuide: React.FC = () => {
    const features = [
        {
            title: "₹2Cr Product Strategy",
            desc: "Learn the secret strategy to scale a single product to ₹2 Crore in revenue.",
            icon: TrendingUpIcon,
            color: "text-amber-600",
            bg: "bg-amber-50"
        },
        {
            title: "2-Hour Workday",
            desc: "Start and grow your Amazon business by spending just 2 hours a day.",
            icon: ClockIcon,
            color: "text-blue-600",
            bg: "bg-blue-50"
        },
        {
            title: "Market Independence",
            desc: "Generate profits from anywhere in the world, at any time.",
            icon: GlobeIcon,
            color: "text-emerald-600",
            bg: "bg-emerald-50"
        },
        {
            title: "Amazon Seller Mastery",
            desc: "Comprehensive blueprint for navigating the Amazon ecosystem for maximum profit.",
            icon: ShoppingBagIcon,
            color: "text-orange-600",
            bg: "bg-orange-50"
        },
        {
            title: "Verified Success Stories",
            desc: "See proof of real results and stories from successful sellers before you enroll.",
            icon: CheckCircleIcon,
            color: "text-indigo-600",
            bg: "bg-indigo-50"
        },
        {
            title: "No-Risk Guarantee",
            desc: "Enroll with confidence thanks to our comprehensive money-back guarantee.",
            icon: ShieldIcon,
            color: "text-rose-600",
            bg: "bg-rose-50"
        },
        {
            title: "Automated Scaling",
            desc: "Implement systems that allow your business to grow without increasing your workload.",
            icon: ZapIcon,
            color: "text-purple-600",
            bg: "bg-purple-50"
        },
        {
            title: "Expert Mentorship",
            desc: "Access guided training from experts who have successfully built Amazon empires.",
            icon: UsersIcon,
            color: "text-cyan-600",
            bg: "bg-cyan-50"
        }
    ];

    return (
        <div className="flex-grow flex flex-col bg-slate-50 overflow-hidden h-full">
            {/* Header Section */}
            <header className="bg-white border-b border-slate-100 p-8 md:p-12">
                <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
                    <div className="space-y-2">
                        <div className="inline-flex items-center gap-2 px-3 py-1 bg-orange-100 text-orange-600 rounded-full text-[10px] font-black uppercase tracking-widest">
                            <SparklesIcon className="w-3 h-3" />
                            Premium Amazon Training
                        </div>
                        <h1 className="text-4xl md:text-5xl font-black text-navy-royal italic tracking-tighter uppercase">
                            Dayhom Digital <span className="text-orange-500">Seller Blueprint</span>
                        </h1>
                        <p className="text-slate-400 font-medium text-sm md:text-lg max-w-2xl">
                            Unlock the secrets of selling on Amazon and build a high-profit business with minimal daily effort.
                        </p>
                    </div>
                    <button className="px-8 py-4 bg-orange-500 text-white rounded-2xl font-black uppercase text-xs tracking-widest shadow-xl shadow-orange-200 hover:bg-orange-600 hover:-translate-y-1 transition-all flex items-center gap-3">
                        Enroll Now
                        <ChevronRightIcon className="w-4 h-4" />
                    </button>
                </div>
            </header>

            {/* Features Grid */}
            <main className="flex-grow overflow-y-auto p-8 md:p-12 custom-scrollbar">
                <div className="max-w-7xl mx-auto">
                    <div className="flex items-center gap-4 mb-10">
                        <h2 className="text-[11px] font-black uppercase tracking-[0.3em] text-slate-400">Core Features & Functions</h2>
                        <div className="h-px bg-slate-200 flex-grow"></div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                        {/* Profit Simulation Section */}
                        <div className="lg:col-span-4 bg-white rounded-[3.5rem] p-12 border border-slate-100 shadow-2.5xl mb-12 relative overflow-hidden flex flex-col md:flex-row items-center gap-12">
                            <div className="absolute top-0 left-0 w-80 h-80 bg-orange-500/5 blur-[100px] rounded-full"></div>
                            
                            <div className="flex-shrink-0 w-full md:w-96 text-center md:text-left">
                                <div className="inline-block px-4 py-1.5 bg-orange-50 text-orange-600 rounded-full text-[9px] font-black uppercase tracking-widest mb-4">Scale Simulator</div>
                                <h3 className="text-3xl font-black text-navy-royal uppercase italic italic leading-none mb-4">Target: <span className="text-orange-500">₹2 Crore</span> <br/>Revenue Plan</h3>
                                <p className="text-slate-400 text-xs font-bold uppercase leading-relaxed mb-8 italic">Simulate your business growth based on Dayhom Digital's core product strategy.</p>
                                <div className="space-y-4">
                                    <div className="bg-slate-50 p-4 rounded-2xl flex justify-between items-center px-6">
                                        <span className="text-[10px] font-black uppercase text-slate-400">Order/Day</span>
                                        <span className="text-sm font-black text-navy-royal">150+</span>
                                    </div>
                                    <div className="bg-slate-50 p-4 rounded-2xl flex justify-between items-center px-6">
                                        <span className="text-[10px] font-black uppercase text-slate-400">Avg. Margin</span>
                                        <span className="text-sm font-black text-emerald-600">32%</span>
                                    </div>
                                </div>
                            </div>

                            <div className="flex-grow grid grid-cols-1 sm:grid-cols-3 gap-6 w-full">
                                {[
                                    { label: 'Phase 1: Launch', sub: 'Find & Source', val: '₹10k', color: 'bg-slate-900', img: BoxIcon, card: '' },
                                    { label: 'Phase 2: Scale', sub: 'PPC & Growth', val: '₹5L', color: 'bg-orange-500', img: TrendingUpIcon, card: 'colourful-card-amber' },
                                    { label: 'Phase 3: Empire', sub: 'Market Dominance', val: '₹2Cr+', color: 'bg-emerald-600', img: SparklesIcon, card: 'colourful-card-emerald' },
                                ].map((phase, i) => (
                                    <div key={i} className={`tile-3d-front p-8 text-center flex flex-col items-center group ${phase.card}`}>
                                        <div className={`w-12 h-12 rounded-2xl ${phase.color} text-white flex items-center justify-center mb-6 shadow-xl border border-white/20 transition-all duration-500 group-hover:rotate-12`}>
                                            <phase.img className="w-6 h-6 icon-embossed" />
                                        </div>
                                        <div className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1 italic">{phase.label}</div>
                                        <div className="text-2xl font-black text-navy-royal italic tracking-tighter mb-4">{phase.val}</div>
                                        <div className="text-[8px] font-bold text-slate-300 uppercase tracking-widest">{phase.sub}</div>
                                    </div>
                                ))}
                            </div>
                        </div>

                        {features.map((f, i) => (
                            <motion.div
                                key={i}
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: i * 0.1 }}
                                className={`group tile-3d-front p-10 flex flex-col items-center text-center relative overflow-hidden ${
                                    f.title.includes('₹2Cr') ? 'colourful-card-amber' : 
                                    f.title.includes('Market') ? 'colourful-card-emerald' : 
                                    f.title.includes('Verified') ? 'colourful-card-indigo' : 
                                    f.title.includes('No-Risk') ? 'colourful-card-rose' : ''
                                }`}
                            >
                                <div className={`absolute top-0 right-0 w-32 h-32 ${f.bg} opacity-30 rounded-bl-full group-hover:scale-150 transition-transform duration-700`}></div>
                                
                                <div className={`w-16 h-16 rounded-2xl ${f.bg} ${f.color} flex items-center justify-center mb-8 relative z-10 shadow-xl border border-white transition-all duration-500 group-hover:rotate-12`}>
                                    <f.icon className="w-8 h-8 icon-embossed" />
                                </div>

                                <h3 className="text-xl font-black text-navy-royal uppercase italic tracking-tight mb-4 relative z-10 group-hover:text-orange-500 transition-colors">
                                    {f.title}
                                </h3>
                                <p className="text-slate-400 text-xs font-bold leading-relaxed uppercase tracking-tight relative z-10">
                                    {f.desc}
                                </p>
                            </motion.div>
                        ))}
                    </div>

                    {/* Additional Workshop Info Section */}
                    <section className="mt-20 grid grid-cols-1 lg:grid-cols-3 gap-12 items-center bg-[#0a192f] rounded-[4rem] p-16 text-white relative overflow-hidden mb-12">
                        <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-orange-500/10 blur-[120px] rounded-full"></div>
                        
                        <div className="lg:col-span-1 space-y-6">
                            <h2 className="text-4xl font-black italic tracking-tighter uppercase">Why This Workshop?</h2>
                            <p className="text-slate-300 font-medium leading-relaxed">
                                Our training is designed for professionals, entrepreneurs, and anyone looking to escape the 9-to-5 grind through Amazon E-commerce.
                            </p>
                            <div className="space-y-4">
                                {[
                                    "No technical skills required",
                                    "Step-by-step video guides",
                                    "Private community access",
                                    "Weekly live Q&A sessions"
                                ].map((item, i) => (
                                    <div key={i} className="flex items-center gap-3 text-sm font-bold text-slate-200 uppercase tracking-tighter">
                                        <CheckCircleIcon className="w-5 h-5 text-orange-500" />
                                        {item}
                                    </div>
                                ))}
                            </div>
                        </div>

                        <div className="lg:col-span-2 grid grid-cols-1 sm:grid-cols-2 gap-8">
                            <div className="bg-white/5 backdrop-blur-sm p-10 rounded-[3rem] border border-white/10 hover:bg-white/10 transition-colors cursor-default">
                                <SearchIcon className="w-10 h-10 text-orange-400 mb-6" />
                                <h4 className="text-xl font-black italic uppercase mb-2">Product Hunt</h4>
                                <p className="text-slate-400 text-xs font-bold uppercase leading-relaxed">Learn how to spot winning products that competitors miss.</p>
                            </div>
                            <div className="bg-white/5 backdrop-blur-sm p-10 rounded-[3rem] border border-white/10 hover:bg-white/10 transition-colors cursor-default">
                                <BoxIcon className="w-10 h-10 text-blue-400 mb-6" />
                                <h4 className="text-xl font-black italic uppercase mb-2">Sourcing Secret</h4>
                                <p className="text-slate-400 text-xs font-bold uppercase leading-relaxed">Direct factory contact strategies to maximize your margins.</p>
                            </div>
                            <div className="bg-white/5 backdrop-blur-sm p-10 rounded-[3rem] border border-white/10 hover:bg-white/10 transition-colors cursor-default">
                                <AnalyticsIcon className="w-10 h-10 text-emerald-400 mb-6" />
                                <h4 className="text-xl font-black italic uppercase mb-2">PPC Mastery</h4>
                                <p className="text-slate-400 text-xs font-bold uppercase leading-relaxed">Master Amazon advertising for maximum visibility with minimum spend.</p>
                            </div>
                            <div className="bg-white/5 backdrop-blur-sm p-10 rounded-[3rem] border border-white/10 hover:bg-white/10 transition-colors cursor-default">
                                <PlayIcon className="w-10 h-10 text-rose-400 mb-6" />
                                <h4 className="text-xl font-black italic uppercase mb-2">Video Proof</h4>
                                <p className="text-slate-400 text-xs font-bold uppercase leading-relaxed">Analyze real dashboard proof and student success videos.</p>
                            </div>
                        </div>
                    </section>

                    {/* Exclusive Workshop Bonuses */}
                    <div className="mb-20">
                        <div className="flex items-center gap-4 mb-10">
                            <h2 className="text-[11px] font-black uppercase tracking-[0.3em] text-slate-400">Exclusive Workshop Bonuses</h2>
                            <div className="h-px bg-slate-200 flex-grow"></div>
                        </div>
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                            {[
                                { title: "Global Sourcing Guide", price: "₹4,999", desc: "Direct factory contacts in India, China, and Vietnam.", icon: BoxIcon, color: "bg-blue-500", card: 'colourful-card-blue' },
                                { title: "PPC Scaling Framework", price: "₹9,999", desc: "Automate your Amazon ads for maximum ROI with low spend.", icon: TrendingUpIcon, color: "bg-orange-500", card: 'colourful-card-amber' },
                                { title: "Tax & Compliance Kit", price: "₹3,499", desc: "Everything you need to know about GST, IEC, and PAN for Amazon.", icon: ShieldIcon, color: "bg-emerald-500", card: 'colourful-card-emerald' },
                            ].map((bonus, i) => (
                                <div key={i} className={`tile-3d-front p-8 flex items-start gap-6 group bg-white ${bonus.card}`}>
                                    <div className={`flex-shrink-0 w-14 h-14 rounded-2xl ${bonus.color} text-white flex items-center justify-center shadow-xl border border-white transition-all duration-500 group-hover:rotate-12`}>
                                        <bonus.icon className="w-6 h-6 icon-embossed" />
                                    </div>
                                    <div>
                                        <div className="flex items-center gap-2 mb-1">
                                            <span className="text-[8px] font-black uppercase px-2 py-0.5 bg-slate-900 text-white rounded-md tracking-widest">{bonus.price} Value</span>
                                            <span className="text-[10px] font-black text-emerald-500 uppercase tracking-widest">Free</span>
                                        </div>
                                        <h4 className="text-lg font-black text-navy-royal uppercase italic mb-2 tracking-tight line-clamp-1">{bonus.title}</h4>
                                        <p className="text-slate-400 text-[11px] font-bold uppercase leading-tight line-clamp-2">{bonus.desc}</p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </main>

            {/* Footer Notice */}
            <footer className="bg-white border-t border-slate-100 p-6 flex justify-center items-center gap-12 flex-shrink-0">
                <div className="flex items-center gap-3">
                    <StarIcon className="w-4 h-4 text-amber-500 fill-amber-500" />
                    <span className="text-[10px] font-black uppercase tracking-widest text-slate-400">4.9/5 Average Student Rating</span>
                </div>
                <div className="flex items-center gap-3">
                    <ShieldIcon className="w-4 h-4 text-emerald-500" />
                    <span className="text-[10px] font-black uppercase tracking-widest text-slate-400">100% Secure Enrollment</span>
                </div>
                <div className="flex items-center gap-3">
                    <MessageSquareIcon className="w-4 h-4 text-blue-500" />
                    <span className="text-[10px] font-black uppercase tracking-widest text-slate-400">24/7 Expert Support</span>
                </div>
            </footer>
        </div>
    );
};
