import React, { useState } from 'react';
import { motion } from 'motion/react';
import {
  ShoppingBagIcon, TrendingUpIcon, ClockIcon, GlobeIcon,
  CheckCircleIcon, ShieldIcon, ZapIcon, UsersIcon,
  StarIcon, MessageSquareIcon, ChevronRightIcon, PlayIcon,
  SearchIcon, BoxIcon, AnalyticsIcon, SparklesIcon, XIcon
} from './icons';

export const ECommerceAIToolsGuide: React.FC = () => {
  const [ordersPerDay, setOrdersPerDay] = useState(150);
  const [avgSellingPrice, setAvgSellingPrice] = useState(1250);
  const [marginPct, setMarginPct] = useState(32);
  const [showEnrollModal, setShowEnrollModal] = useState(false);
  const [enrollEmail, setEnrollEmail] = useState('');
  const [enrolled, setEnrolled] = useState(false);

  const monthlyRevenue = ordersPerDay * avgSellingPrice * 30;
  const monthlyNetProfit = monthlyRevenue * (marginPct / 100);
  const annualRevenue = monthlyRevenue * 12;

  const formatInr = (val: number) => {
    if (val >= 10000000) return `₹${(val / 10000000).toFixed(2)} Cr`;
    if (val >= 100000) return `₹${(val / 100000).toFixed(2)} L`;
    return `₹${Math.round(val).toLocaleString('en-IN')}`;
  };

  const handleEnroll = (e: React.FormEvent) => {
    e.preventDefault();
    if (!enrollEmail.trim()) return;
    try {
      const existing = JSON.parse(localStorage.getItem('bharatcloud_ecom_enrollments_v1') || '[]');
      existing.unshift({ email: enrollEmail.trim(), targetOrders: ordersPerDay, createdAt: new Date().toISOString() });
      localStorage.setItem('bharatcloud_ecom_enrollments_v1', JSON.stringify(existing));
    } catch {}
    setEnrolled(true);
    setEnrollEmail('');
  };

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
      <header className="bg-white border-b border-slate-100 p-8 md:p-12">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
          <div className="space-y-2">
            <div className="inline-flex items-center gap-2 px-3 py-1 bg-orange-100 text-orange-600 rounded-full text-[10px] font-black uppercase tracking-widest">
              <SparklesIcon className="w-3 h-3" />
              E-Commerce Seller Blueprint
            </div>
            <h1 className="text-4xl md:text-5xl font-black text-navy-royal italic tracking-tighter uppercase">
              Dayhom Digital <span className="text-orange-500">Seller Blueprint</span>
            </h1>
            <p className="text-slate-400 font-medium text-sm md:text-lg max-w-2xl">
              Model unit economics, margins, and scale trajectories with live calculator controls.
            </p>
          </div>
          <button
            onClick={() => { setEnrolled(false); setShowEnrollModal(true); }}
            className="px-8 py-4 bg-orange-500 text-white rounded-2xl font-black uppercase text-xs tracking-widest shadow-xl shadow-orange-200 hover:bg-orange-600 hover:-translate-y-1 transition-all flex items-center gap-3"
          >
            Enroll Now
            <ChevronRightIcon className="w-4 h-4" />
          </button>
        </div>
      </header>

      <main className="flex-grow overflow-y-auto p-8 md:p-12 custom-scrollbar">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {/* Interactive Profit Simulator */}
            <div className="lg:col-span-4 bg-white rounded-[3.5rem] p-8 md:p-12 border border-slate-100 shadow-2xl mb-8 flex flex-col lg:flex-row items-center gap-12">
              <div className="flex-shrink-0 w-full lg:w-96 space-y-5">
                <div className="inline-block px-4 py-1.5 bg-orange-50 text-orange-600 rounded-full text-[9px] font-black uppercase tracking-widest">
                  Interactive Unit Economics Calculator
                </div>
                <h3 className="text-3xl font-black text-navy-royal uppercase italic leading-none">
                  Target: <span className="text-orange-500">{formatInr(annualRevenue)}</span> / yr
                </h3>

                <div className="space-y-4">
                  <div>
                    <div className="flex justify-between text-xs font-bold text-slate-600 mb-1">
                      <span>Orders / Day</span>
                      <span className="text-navy-royal">{ordersPerDay}</span>
                    </div>
                    <input
                      type="range"
                      min={10}
                      max={500}
                      step={5}
                      value={ordersPerDay}
                      onChange={(e) => setOrdersPerDay(Number(e.target.value))}
                      className="w-full accent-orange-500"
                    />
                  </div>
                  <div>
                    <div className="flex justify-between text-xs font-bold text-slate-600 mb-1">
                      <span>Avg. Selling Price</span>
                      <span className="text-navy-royal">₹{avgSellingPrice}</span>
                    </div>
                    <input
                      type="range"
                      min={299}
                      max={4999}
                      step={50}
                      value={avgSellingPrice}
                      onChange={(e) => setAvgSellingPrice(Number(e.target.value))}
                      className="w-full accent-orange-500"
                    />
                  </div>
                  <div>
                    <div className="flex justify-between text-xs font-bold text-slate-600 mb-1">
                      <span>Net Margin %</span>
                      <span className="text-emerald-600">{marginPct}%</span>
                    </div>
                    <input
                      type="range"
                      min={10}
                      max={60}
                      step={1}
                      value={marginPct}
                      onChange={(e) => setMarginPct(Number(e.target.value))}
                      className="w-full accent-emerald-600"
                    />
                  </div>
                </div>
              </div>

              <div className="flex-grow grid grid-cols-1 sm:grid-cols-3 gap-6 w-full">
                {[
                  { label: 'Monthly Gross GMV', sub: `${ordersPerDay * 30} Orders/mo`, val: formatInr(monthlyRevenue), color: 'bg-slate-900', img: BoxIcon },
                  { label: 'Monthly Net Profit', sub: `${marginPct}% Post-Ad Margin`, val: formatInr(monthlyNetProfit), color: 'bg-orange-500', img: TrendingUpIcon },
                  { label: 'Annual Run-Rate', sub: '12-Month Projection', val: formatInr(annualRevenue), color: 'bg-emerald-600', img: SparklesIcon },
                ].map((phase, i) => (
                  <div key={i} className="tile-3d-front p-8 text-center flex flex-col items-center">
                    <div className={`w-12 h-12 rounded-2xl ${phase.color} text-white flex items-center justify-center mb-6 shadow-xl`}>
                      <phase.img className="w-6 h-6" />
                    </div>
                    <div className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1 italic">{phase.label}</div>
                    <div className="text-2xl font-black text-navy-royal italic tracking-tighter mb-2">{phase.val}</div>
                    <div className="text-[10px] font-bold text-slate-400 uppercase tracking-wide">{phase.sub}</div>
                  </div>
                ))}
              </div>
            </div>

            {features.map((f, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.05 }}
                className="group tile-3d-front p-10 flex flex-col items-center text-center relative overflow-hidden"
              >
                <div className={`w-16 h-16 rounded-2xl ${f.bg} ${f.color} flex items-center justify-center mb-8 shadow-xl`}>
                  <f.icon className="w-8 h-8" />
                </div>
                <h3 className="text-xl font-black text-navy-royal uppercase italic tracking-tight mb-4">{f.title}</h3>
                <p className="text-slate-400 text-xs font-bold leading-relaxed uppercase tracking-tight">{f.desc}</p>
              </motion.div>
            ))}
          </div>

          <section className="mt-16 grid grid-cols-1 lg:grid-cols-3 gap-12 items-center bg-[#0a192f] rounded-[4rem] p-12 md:p-16 text-white mb-12">
            <div className="lg:col-span-1 space-y-6">
              <h2 className="text-4xl font-black italic tracking-tighter uppercase">Why This Workshop?</h2>
              <p className="text-slate-300 font-medium leading-relaxed">
                Structured systems for product sourcing, PPC automation, and profitable Amazon scaling.
              </p>
              <div className="space-y-3">
                {["No technical skills required", "Step-by-step video guides", "Private seller community", "Weekly live Q&A sessions"].map((item, i) => (
                  <div key={i} className="flex items-center gap-3 text-sm font-bold text-slate-200 uppercase">
                    <CheckCircleIcon className="w-5 h-5 text-orange-500" />
                    {item}
                  </div>
                ))}
              </div>
            </div>
            <div className="lg:col-span-2 grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div className="bg-white/5 p-8 rounded-3xl border border-white/10">
                <SearchIcon className="w-8 h-8 text-orange-400 mb-4" />
                <h4 className="text-lg font-black uppercase mb-2">Product Hunt</h4>
                <p className="text-slate-400 text-xs font-bold uppercase">Identify underserved high-margin niches.</p>
              </div>
              <div className="bg-white/5 p-8 rounded-3xl border border-white/10">
                <BoxIcon className="w-8 h-8 text-blue-400 mb-4" />
                <h4 className="text-lg font-black uppercase mb-2">Sourcing Secret</h4>
                <p className="text-slate-400 text-xs font-bold uppercase">Direct factory vendor vetting templates.</p>
              </div>
              <div className="bg-white/5 p-8 rounded-3xl border border-white/10">
                <AnalyticsIcon className="w-8 h-8 text-emerald-400 mb-4" />
                <h4 className="text-lg font-black uppercase mb-2">PPC Mastery</h4>
                <p className="text-slate-400 text-xs font-bold uppercase">Target ACOS optimization & negative keywords.</p>
              </div>
              <div className="bg-white/5 p-8 rounded-3xl border border-white/10">
                <PlayIcon className="w-8 h-8 text-rose-400 mb-4" />
                <h4 className="text-lg font-black uppercase mb-2">Case Audits</h4>
                <p className="text-slate-400 text-xs font-bold uppercase">Real account teardowns & SKU blueprints.</p>
              </div>
            </div>
          </section>
        </div>
      </main>

      <footer className="bg-white border-t border-slate-100 p-6 flex justify-center items-center gap-12 flex-shrink-0">
        <div className="flex items-center gap-2"><StarIcon className="w-4 h-4 text-amber-500" /><span className="text-[10px] font-black uppercase text-slate-400">4.9/5 Student Rating</span></div>
        <div className="flex items-center gap-2"><ShieldIcon className="w-4 h-4 text-emerald-500" /><span className="text-[10px] font-black uppercase text-slate-400">100% Secure</span></div>
        <div className="flex items-center gap-2"><MessageSquareIcon className="w-4 h-4 text-blue-500" /><span className="text-[10px] font-black uppercase text-slate-400">Mentor Support</span></div>
      </footer>

      {showEnrollModal && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 flex items-center justify-center p-4" onClick={() => setShowEnrollModal(false)}>
          <div className="bg-white rounded-3xl max-w-md w-full p-8 shadow-2xl" onClick={(e) => e.stopPropagation()}>
            <div className="flex justify-between items-center mb-4">
              <h3 className="text-xl font-black text-slate-900">Reserve Workshop Seat</h3>
              <button onClick={() => setShowEnrollModal(false)} className="text-slate-400 hover:text-slate-700"><XIcon className="w-5 h-5" /></button>
            </div>
            {enrolled ? (
              <div className="text-center py-6 space-y-3">
                <CheckCircleIcon className="w-12 h-12 text-emerald-500 mx-auto" />
                <p className="text-sm font-semibold text-slate-700">Enrollment registered! Your blueprint goal ({ordersPerDay} orders/day) has been saved.</p>
                <button onClick={() => setShowEnrollModal(false)} className="px-6 py-2 bg-slate-900 text-white rounded-xl text-xs font-bold uppercase">Done</button>
              </div>
            ) : (
              <form onSubmit={handleEnroll} className="space-y-4">
                <p className="text-xs text-slate-500">Projected Run-Rate: <strong>{formatInr(annualRevenue)}/yr</strong></p>
                <input
                  type="email"
                  required
                  value={enrollEmail}
                  onChange={(e) => setEnrollEmail(e.target.value)}
                  placeholder="seller@brand.in"
                  className="w-full px-4 py-3 border border-slate-200 rounded-xl text-sm outline-none focus:border-orange-500"
                />
                <button type="submit" className="w-full py-3 bg-orange-500 hover:bg-orange-600 text-white rounded-xl font-black uppercase text-xs tracking-wider">
                  Confirm Seat Reservation
                </button>
              </form>
            )}
          </div>
        </div>
      )}
    </div>
  );
};
