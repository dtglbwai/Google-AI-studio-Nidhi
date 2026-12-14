import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  ArrowLeftIcon, SearchIcon, GlobeIcon,
  UsersIcon, MegaphoneIcon,
  LayoutIcon, PlayIcon,
  ActivityIcon, CheckCircleIcon,
  PhoneIcon,
  SparklesIcon,
  XIcon
} from './icons';

interface ConsultationRequest {
  id: string;
  name: string;
  phone: string;
  service: string;
  budget: string;
  notes: string;
  createdAt: string;
}

const STORAGE_KEY = 'bharatcloud_digital_growth_inquiries_v1';

export const DigitalGrowthView: React.FC<{ onBack: () => void }> = ({ onBack }) => {
  const [selectedService, setSelectedService] = useState<string | null>(null);
  const [showInquiryModal, setShowInquiryModal] = useState(false);
  const [formState, setFormState] = useState({ name: '', phone: '', service: 'SEARCH ENGINE OPTIMIZATION (SEO)', budget: '₹15,000 - ₹35,000 / mo', notes: '' });
  const [inquiries, setInquiries] = useState<ConsultationRequest[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(inquiries));
    } catch {
      // ignore
    }
  }, [inquiries]);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 3000);
  };

  const openInquiryFor = (serviceTitle: string) => {
    setFormState((prev) => ({ ...prev, service: serviceTitle }));
    setShowInquiryModal(true);
  };

  const handleInquirySubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formState.name.trim() || !formState.phone.trim()) return;
    const entry: ConsultationRequest = {
      id: `dg_${Date.now()}`,
      name: formState.name.trim(),
      phone: formState.phone.trim(),
      service: formState.service,
      budget: formState.budget,
      notes: formState.notes.trim(),
      createdAt: new Date().toLocaleString(),
    };
    setInquiries((prev) => [entry, ...prev]);
    setShowInquiryModal(false);
    setFormState({ name: '', phone: '', service: 'SEARCH ENGINE OPTIMIZATION (SEO)', budget: '₹15,000 - ₹35,000 / mo', notes: '' });
    showToast('Consultation request saved. Strategy team callback queued!');
  };

  const services = [
    {
      title: "SEARCH ENGINE OPTIMIZATION (SEO)",
      description: "Improve your website ranking on Google and drive organic traffic with our advanced SEO strategies.",
      deliverables: ["Technical Site Audit & Core Web Vitals", "High-Intent Keyword Mapping", "Local GMB & Backlink Authority Building"],
      icon: SearchIcon,
      color: "text-blue-500"
    },
    {
      title: "GOOGLE ADS (PPC)",
      description: "Get instant results with targeted Google Ads campaigns and maximize your ROI.",
      deliverables: ["Search, Display & Performance Max Setup", "Conversion Tracking & Call Extensions", "Weekly ROAS Bid Optimization"],
      icon: TargetIcon,
      color: "text-indigo-500"
    },
    {
      title: "SOCIAL MEDIA MARKETING (SMM)",
      description: "Build your brand, engage your audience and increase reach across all major social media platforms.",
      deliverables: ["Monthly Reel & Carousel Calendar", "Meta & LinkedIn Lead Gen Funnels", "Community Engagement & Analytics"],
      icon: UsersIcon,
      color: "text-blue-600"
    },
    {
      title: "CONTENT MARKETING",
      description: "Attract and engage your audience with high-quality, SEO-friendly content that drives traffic and builds trust.",
      deliverables: ["Long-form Pillar Articles & Case Studies", "Brand Storytelling & Landing Page Copy", "Lead Magnet E-books & Whitepapers"],
      icon: LayoutIcon,
      color: "text-sky-500"
    },
    {
      title: "EMAIL MARKETING",
      description: "Nurture leads and convert them into loyal customers with effective email marketing campaigns.",
      deliverables: ["Automated Welcome & Cart Recovery Flows", "Audience Segmentation & A/B Subject Tests", "Deliverability & SPF/DKIM Hygiene"],
      icon: MailIcon,
      color: "text-blue-400"
    },
    {
      title: "WEBSITE DESIGN & DEVELOPMENT",
      description: "We create modern, responsive and user-friendly websites that represent your brand and convert visitors into customers.",
      deliverables: ["High-Converting UI/UX Wireframing", "Sub-second React & Next.js Builds", "CRM, WhatsApp & Payment Integrations"],
      icon: GlobeIcon,
      color: "text-cyan-500"
    },
    {
      title: "E-COMMERCE MARKETING",
      description: "Boost your online store sales with tailored marketing strategies for eCommerce businesses.",
      deliverables: ["Google Shopping Feed Optimization", "Dynamic Retargeting Catalog Ads", "Checkout Funnel CRO Audits"],
      icon: ShoppingCartIcon,
      color: "text-blue-700"
    },
    {
      title: "YOUTUBE MARKETING",
      description: "Increase your brand visibility and reach the right audience through YouTube SEO, ads and content.",
      deliverables: ["Video Title, Tag & Thumbnail CTR Optimization", "In-Stream & Discovery Ad Targeting", "Channel Growth & Retention Audits"],
      icon: PlayIcon,
      color: "text-rose-500"
    },
    {
      title: "ONLINE REPUTATION MANAGEMENT",
      description: "Build and maintain a positive brand image and manage your online reputation effectively.",
      deliverables: ["Review Velocity & Sentiment Monitoring", "Brand SERP Suppression Strategy", "Crisis Response Playbooks"],
      icon: SparklesIcon,
      color: "text-indigo-400"
    },
    {
      title: "LEAD GENERATION",
      description: "Get high-quality leads for your business through targeted campaigns and smart lead generation strategies.",
      deliverables: ["Multi-Step Qualification Funnels", "Instant WhatsApp & CRM Lead Sync", "Cost-Per-Qualified-Lead Reporting"],
      icon: MegaphoneIcon,
      color: "text-orange-500"
    }
  ];

  const highlights = [
    { title: "RESULT DRIVEN", icon: TargetIcon },
    { title: "INCREASE TRAFFIC", icon: BarChartIcon },
    { title: "GENERATE LEADS", icon: UsersIcon },
    { title: "BOOST SALES", icon: TrophyIcon }
  ];

  const whyChooseUs = [
    "Experienced & Skilled Team",
    "Customized Strategies",
    "Transparent Reporting",
    "Affordable Packages",
    "On-Time Delivery",
    "100% Client Satisfaction"
  ];

  const activeServiceObj = services.find((s) => s.title === selectedService);

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 pb-20 font-sans relative">
      {/* Toast Notification */}
      {toastMessage && (
        <div className="fixed bottom-6 right-6 z-50 bg-emerald-600 text-white px-5 py-3 rounded-xl shadow-2xl font-bold text-xs flex items-center gap-2">
          <CheckCircleIcon className="w-4 h-4" />
          <span>{toastMessage}</span>
        </div>
      )}

      {/* Header */}
      <header className="bg-white border-b border-slate-200 sticky top-0 z-40 px-6 py-4">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-4">
            <button
              onClick={onBack}
              className="p-2 hover:bg-slate-100 rounded-full transition-colors group"
            >
              <ArrowLeftIcon className="w-5 h-5 text-slate-600 group-hover:-translate-x-0.5 transition-transform" />
            </button>
            <div className="flex items-center gap-3">
              <div className="bg-blue-600 p-2 rounded-lg">
                <BarChartIcon className="w-6 h-6 text-white" />
              </div>
              <div>
                <h1 className="text-xl font-black tracking-tight text-slate-900 leading-none">DIGITAL GROWTH</h1>
                <p className="text-[10px] font-bold text-slate-500 uppercase tracking-[0.2em] mt-1">— DELHI, INDIA —</p>
              </div>
            </div>
          </div>
          <div className="hidden md:flex items-center gap-6">
            <a href="tel:8851131565" className="flex items-center gap-2 text-sm font-bold text-blue-600 hover:text-blue-700">
              <PhoneIcon className="w-4 h-4" />
              8851131565
            </a>
            {inquiries.length > 0 && (
              <span className="px-3 py-1 rounded-full bg-emerald-50 text-emerald-700 text-xs font-bold border border-emerald-200">
                {inquiries.length} Saved {inquiries.length === 1 ? 'Inquiry' : 'Inquiries'}
              </span>
            )}
            <button
              onClick={() => openInquiryFor('360° Full-Stack Growth Consultation')}
              className="bg-blue-600 text-white px-6 py-2.5 rounded-full text-xs font-black uppercase tracking-widest hover:bg-blue-700 transition-all shadow-lg shadow-blue-600/20"
            >
              Get Free Consultation
            </button>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative overflow-hidden bg-[#0a192f] text-white pt-20 pb-32">
        <div className="absolute inset-0 z-0">
          <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-blue-600/10 blur-[150px] rounded-full translate-x-1/2 -translate-y-1/2"></div>
          <div className="absolute -bottom-24 -left-24 w-[600px] h-[600px] bg-indigo-600/10 blur-[150px] rounded-full"></div>
        </div>

        <div className="max-w-7xl mx-auto px-6 relative z-10 grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            className="space-y-8"
          >
            <div className="space-y-4">
              <h2 className="text-5xl lg:text-7xl font-black tracking-tighter leading-[0.95]">
                DIGITAL <br />
                <span className="text-blue-500">MARKETING</span> <br />
                COMPANY IN <br />
                <span className="bg-blue-600/20 px-4 py-1 rounded-xl border border-blue-500/30">DELHI, INDIA</span>
              </h2>
              <div className="h-1.5 w-32 bg-blue-600 rounded-full mt-6"></div>
            </div>

            <p className="text-2xl font-bold text-slate-300 leading-tight">
              Drive More Traffic. Get More Leads. <br />
              <span className="text-blue-400">Grow Your Business Online.</span>
            </p>

            <p className="text-slate-400 text-lg leading-relaxed max-w-xl">
              We are a result-driven digital marketing agency in Delhi helping businesses of all sizes grow online with smart strategies, advanced tools, and creative solutions.
            </p>

            <div className="flex flex-wrap gap-4">
              <button
                onClick={() => openInquiryFor('Custom Digital Strategy')}
                className="bg-blue-600 text-white px-10 py-5 rounded-2xl font-black uppercase text-sm tracking-widest hover:scale-105 transition-all shadow-2xl shadow-blue-600/30"
              >
                Let's Get Started
              </button>
              <a
                href="#growth-services"
                className="bg-white/10 hover:bg-white/20 text-white px-8 py-5 rounded-2xl font-black uppercase text-sm tracking-widest transition-all border border-white/15"
              >
                Explore Services
              </a>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="relative"
          >
            <div className="aspect-square rounded-[3rem] overflow-hidden border-8 border-white/5 relative group">
              <img
                src="https://images.unsplash.com/photo-1524492459585-12755044ab58?auto=format&fit=crop&q=80&w=2000"
                alt="New Delhi India Gate"
                className="w-full h-full object-cover grayscale opacity-40 group-hover:grayscale-0 group-hover:opacity-100 transition-all duration-700"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-blue-900/40 mix-blend-multiply"></div>

              <div className="absolute inset-0 flex flex-col items-center justify-center p-12 text-center">
                <div className="w-56 h-56 rounded-full bg-white border-4 border-blue-400 flex flex-col items-center justify-center p-8 shadow-2xl animate-float">
                  <span className="text-blue-600 font-black text-2xl uppercase tracking-tighter leading-none mb-2">GROW</span>
                  <span className="text-slate-900 font-black text-xl uppercase tracking-tight leading-none mb-1">YOUR BRAND</span>
                  <span className="text-blue-600 font-black text-3xl uppercase tracking-tighter leading-none">ONLINE</span>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Highlights Bar */}
      <section className="bg-blue-900 text-white py-12 px-6">
        <div className="max-w-7xl mx-auto grid grid-cols-2 lg:grid-cols-4 gap-12">
          {highlights.map((item, i) => (
            <div key={i} className="flex items-center gap-6 justify-center lg:justify-start border-r border-white/10 last:border-0 pr-12 last:pr-0">
              <div className="p-4 bg-white/10 rounded-2xl">
                <item.icon className="w-8 h-8 text-blue-400" />
              </div>
              <span className="text-sm font-black uppercase tracking-widest">{item.title}</span>
            </div>
          ))}
        </div>
      </section>

      {/* Services Section */}
      <section id="growth-services" className="max-w-7xl mx-auto px-6 pt-32">
        <div className="text-center space-y-4 mb-20">
          <div className="flex items-center justify-center gap-4">
            <div className="h-px w-20 bg-slate-200"></div>
            <h3 className="text-sm font-black text-blue-600 uppercase tracking-[0.4em]">OUR DIGITAL MARKETING SERVICES</h3>
            <div className="h-px w-20 bg-slate-200"></div>
          </div>
          <p className="text-4xl font-black text-slate-900 tracking-tight">Comprehensive Solutions for 360° Growth</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, i) => (
            <motion.div
              key={i}
              whileHover={{ y: -10 }}
              className="bg-white p-10 rounded-[2.5rem] border border-slate-100 shadow-sm hover:shadow-2xl hover:shadow-blue-500/10 transition-all flex flex-col group"
            >
              <div className="p-5 rounded-2xl bg-slate-50 mb-8 inline-block w-fit group-hover:bg-blue-600 transition-colors">
                <service.icon className={`w-8 h-8 ${service.color} group-hover:text-white transition-colors`} />
              </div>
              <h4 className="text-lg font-black text-slate-900 mb-4 tracking-tight leading-tight">{service.title}</h4>
              <p className="text-slate-500 text-sm leading-relaxed mb-8 flex-grow">{service.description}</p>
              <button
                onClick={() => setSelectedService(service.title)}
                className="flex items-center gap-2 text-xs font-black text-blue-600 uppercase tracking-widest group-hover:gap-4 transition-all"
              >
                Learn More
                <ActivityIcon className="w-4 h-4" />
              </button>
            </motion.div>
          ))}

          {/* Why Choose Us Card */}
          <div className="bg-blue-900 rounded-[2.5rem] p-10 text-white col-span-1 md:col-span-2 lg:col-span-1 flex flex-col justify-center">
            <h3 className="text-2xl font-black italic uppercase tracking-tighter mb-8 bg-white/10 px-6 py-2 rounded-xl inline-block w-fit">WHY CHOOSE US?</h3>
            <div className="space-y-4">
              {whyChooseUs.map((point, i) => (
                <div key={i} className="flex items-center gap-4">
                  <div className="w-6 h-6 rounded-full bg-blue-500 flex items-center justify-center shrink-0">
                    <CheckCircleIcon className="w-3.5 h-3.5 text-white" />
                  </div>
                  <span className="text-sm font-bold text-slate-200">{point}</span>
                </div>
              ))}
            </div>

            <div className="mt-12 p-8 bg-white/5 rounded-3xl border border-white/10 relative overflow-hidden group">
              <MegaphoneIcon className="w-12 h-12 text-blue-400 mb-4 opacity-40" />
              <h4 className="text-xl font-black italic tracking-tighter uppercase mb-2">LET'S GROW YOUR BUSINESS TOGETHER!</h4>
              <button
                onClick={() => openInquiryFor('Full Growth Partnership')}
                className="text-[10px] font-black uppercase tracking-widest text-blue-400 group-hover:text-white transition-colors"
              >
                Start Your Journey →
              </button>
              <div className="absolute top-0 right-0 p-4 opacity-10">
                <ActivityIcon className="w-20 h-20" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Saved Inquiries Log if any */}
      {inquiries.length > 0 && (
        <section className="max-w-7xl mx-auto px-6 mt-16">
          <div className="bg-white rounded-3xl border border-slate-200 p-8 shadow-sm">
            <h3 className="text-lg font-black text-slate-900 uppercase tracking-tight mb-4">Your Submitted Consultation Requests</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {inquiries.map((inq) => (
                <div key={inq.id} className="p-4 rounded-2xl bg-slate-50 border border-slate-200">
                  <div className="text-xs font-black text-blue-600 uppercase tracking-wider">{inq.service}</div>
                  <div className="font-bold text-slate-900 mt-1">{inq.name} • {inq.phone}</div>
                  <div className="text-xs text-slate-500 mt-1">{inq.budget} • {inq.createdAt}</div>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Footer / CTA Section */}
      <section className="bg-white border-t border-slate-200 mt-32 py-12 px-6">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-12">
          <div className="flex items-center gap-8">
            <div className="w-20 h-20 rounded-full bg-blue-100 flex items-center justify-center">
              <PhoneIcon className="w-10 h-10 text-blue-600" />
            </div>
            <div>
              <div className="text-sm font-black text-slate-400 uppercase tracking-widest mb-1">CALL US TODAY</div>
              <a href="tel:8851131565" className="text-4xl font-black text-slate-900 tracking-tighter italic hover:text-blue-600 transition-colors">8851131565</a>
            </div>
          </div>

          <div className="h-20 w-px bg-slate-100 hidden md:block"></div>

          <div className="flex flex-col md:items-end text-center md:text-right">
            <h3 className="text-2xl font-black italic tracking-tighter uppercase text-slate-900 mb-2">Get a Free Consultation</h3>
            <p className="text-sm text-slate-400 font-medium font-serif italic mb-6">Let's discuss how we can grow your business online.</p>
            <div className="flex gap-4">
              <button
                type="button"
                onClick={() => openInquiryFor('Website & SEO Growth')}
                title="Website Growth Consultation"
                className="p-4 bg-slate-50 rounded-2xl border border-slate-200 hover:border-blue-500 transition-all group"
              >
                <GlobeIcon className="w-5 h-5 text-slate-400 group-hover:text-blue-600" />
              </button>
              <a
                href="mailto:info@digitalgrowthdelhi.in"
                title="Email Digital Growth Delhi"
                className="p-4 bg-slate-50 rounded-2xl border border-slate-200 hover:border-blue-500 transition-all group"
              >
                <MailIcon className="w-5 h-5 text-slate-400 group-hover:text-blue-600" />
              </a>
              <button
                type="button"
                onClick={() => openInquiryFor('360° Digital Marketing Inquiry')}
                className="p-4 bg-blue-600 rounded-2xl flex items-center gap-3 px-8 shadow-xl shadow-blue-600/20 hover:scale-105 transition-all"
              >
                <span className="text-xs font-black uppercase text-white tracking-widest">Inquiry Now</span>
                <ArrowLeftIcon className="w-4 h-4 text-white rotate-180" />
              </button>
            </div>
          </div>
        </div>

        <div className="max-w-7xl mx-auto mt-20 pt-12 border-t border-slate-100 grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="flex items-center gap-4 text-slate-500">
            <MapPinIcon className="w-5 h-5" />
            <span className="text-xs font-bold whitespace-nowrap">Delhi, India</span>
          </div>
          <a href="tel:8851131565" className="flex items-center gap-4 text-slate-500 hover:text-blue-600">
            <PhoneIcon className="w-5 h-5" />
            <span className="text-xs font-bold whitespace-nowrap">8851131565</span>
          </a>
          <button
            type="button"
            onClick={() => { navigator.clipboard?.writeText('www.digitalgrowthdelhi.in'); showToast('Website URL copied to clipboard'); }}
            className="flex items-center gap-4 text-slate-500 hover:text-blue-600 text-left"
          >
            <LinkIcon className="w-5 h-5" />
            <span className="text-xs font-bold whitespace-nowrap">www.digitalgrowthdelhi.in</span>
          </button>
          <a href="mailto:info@digitalgrowthdelhi.in" className="flex items-center gap-4 text-slate-500 hover:text-blue-600">
            <MailIcon className="w-5 h-5" />
            <span className="text-xs font-bold whitespace-nowrap">info@digitalgrowthdelhi.in</span>
          </a>
        </div>

        <div className="text-center mt-20">
          <p className="text-[10px] font-black uppercase tracking-[0.5em] text-slate-300">DIGITAL SOLUTIONS THAT DRIVE REAL RESULTS</p>
        </div>
      </section>

      {/* Service Detail Modal */}
      <AnimatePresence>
        {activeServiceObj && (
          <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-sm flex items-center justify-center p-4" onClick={() => setSelectedService(null)}>
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              onClick={(e) => e.stopPropagation()}
              className="bg-white rounded-3xl max-w-lg w-full p-8 shadow-2xl border border-slate-200"
            >
              <div className="flex items-start justify-between mb-6">
                <div className="flex items-center gap-4">
                  <div className="p-3 bg-blue-50 rounded-2xl">
                    <activeServiceObj.icon className={`w-7 h-7 ${activeServiceObj.color}`} />
                  </div>
                  <h3 className="text-xl font-black text-slate-900 leading-tight">{activeServiceObj.title}</h3>
                </div>
                <button onClick={() => setSelectedService(null)} className="p-2 rounded-full hover:bg-slate-100 text-slate-500">
                  <XIcon className="w-5 h-5" />
                </button>
              </div>
              <p className="text-slate-600 text-sm mb-6 leading-relaxed">{activeServiceObj.description}</p>
              <div className="space-y-3 mb-8">
                <div className="text-xs font-black uppercase tracking-widest text-slate-400">Included Deliverables</div>
                {activeServiceObj.deliverables.map((d, i) => (
                  <div key={i} className="flex items-center gap-3 p-3 bg-slate-50 rounded-xl border border-slate-100 text-sm font-medium text-slate-800">
                    <CheckCircleIcon className="w-4 h-4 text-emerald-500 shrink-0" />
                    <span>{d}</span>
                  </div>
                ))}
              </div>
              <button
                onClick={() => {
                  const title = activeServiceObj.title;
                  setSelectedService(null);
                  openInquiryFor(title);
                }}
                className="w-full py-4 bg-blue-600 text-white rounded-2xl font-black uppercase text-xs tracking-widest hover:bg-blue-700 transition-colors"
              >
                Request Proposal for This Service
              </button>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Consultation Inquiry Modal */}
      <AnimatePresence>
        {showInquiryModal && (
          <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-sm flex items-center justify-center p-4" onClick={() => setShowInquiryModal(false)}>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 20 }}
              onClick={(e) => e.stopPropagation()}
              className="bg-white rounded-3xl max-w-lg w-full p-8 shadow-2xl border border-slate-200"
            >
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-2xl font-black text-slate-900 tracking-tight">Book Free Consultation</h3>
                <button onClick={() => setShowInquiryModal(false)} className="p-2 rounded-full hover:bg-slate-100 text-slate-500">
                  <XIcon className="w-5 h-5" />
                </button>
              </div>
              <form onSubmit={handleInquirySubmit} className="space-y-4">
                <div>
                  <label className="block text-xs font-bold uppercase text-slate-500 mb-1">Full Name *</label>
                  <input
                    required
                    type="text"
                    value={formState.name}
                    onChange={(e) => setFormState({ ...formState, name: e.target.value })}
                    placeholder="Rajesh Sharma"
                    className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-blue-600 outline-none text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold uppercase text-slate-500 mb-1">Phone / WhatsApp *</label>
                  <input
                    required
                    type="tel"
                    value={formState.phone}
                    onChange={(e) => setFormState({ ...formState, phone: e.target.value })}
                    placeholder="+91 98110 XXXXX"
                    className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-blue-600 outline-none text-sm"
                  />
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold uppercase text-slate-500 mb-1">Service Interest</label>
                    <select
                      value={formState.service}
                      onChange={(e) => setFormState({ ...formState, service: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-blue-600 outline-none text-sm bg-white"
                    >
                      {services.map((s) => (
                        <option key={s.title} value={s.title}>{s.title}</option>
                      ))}
                      <option value="360° Full-Stack Growth Consultation">360° Full-Stack Growth</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-xs font-bold uppercase text-slate-500 mb-1">Monthly Budget</label>
                    <select
                      value={formState.budget}
                      onChange={(e) => setFormState({ ...formState, budget: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-blue-600 outline-none text-sm bg-white"
                    >
                      <option>₹15,000 - ₹35,000 / mo</option>
                      <option>₹35,000 - ₹75,000 / mo</option>
                      <option>₹75,000+ / mo</option>
                    </select>
                  </div>
                </div>
                <div>
                  <label className="block text-xs font-bold uppercase text-slate-500 mb-1">Business Goals</label>
                  <textarea
                    rows={3}
                    value={formState.notes}
                    onChange={(e) => setFormState({ ...formState, notes: e.target.value })}
                    placeholder="Share your website URL or target leads/month..."
                    className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-blue-600 outline-none text-sm"
                  />
                </div>
                <button
                  type="submit"
                  className="w-full py-4 bg-blue-600 text-white rounded-2xl font-black uppercase text-xs tracking-widest hover:bg-blue-700 transition-colors"
                >
                  Confirm Consultation Request
                </button>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      <style>{`
        @keyframes float {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-10px); }
        }
        .animate-float { animation: float 4s ease-in-out infinite; }
      `}</style>
    </div>
  );
};

const TargetIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
  <svg {...props} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="12" cy="12" r="10" />
    <circle cx="12" cy="12" r="6" />
    <circle cx="12" cy="12" r="2" />
  </svg>
);

const MailIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
  <svg {...props} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <rect width="20" height="16" x="2" y="4" rx="2" />
    <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
  </svg>
);

const ShoppingCartIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
  <svg {...props} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="8" cy="21" r="1" />
    <circle cx="19" cy="21" r="1" />
    <path d="M2.05 2.05h2l2.66 12.42a2 2 0 0 0 2 1.58h9.78a2 2 0 0 0 1.95-1.57l1.65-7.43H5.12" />
  </svg>
);

const MapPinIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
  <svg {...props} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z" />
    <circle cx="12" cy="10" r="3" />
  </svg>
);

const LinkIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
  <svg {...props} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71" />
    <path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71" />
  </svg>
);

const BarChartIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
  <svg {...props} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <line x1="12" x2="12" y1="20" y2="10" />
    <line x1="18" x2="18" y1="20" y2="4" />
    <line x1="6" x2="6" y1="20" y2="16" />
  </svg>
);

const TrophyIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
  <svg {...props} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M6 9H4.5a2.5 2.5 0 0 1 0-5H6" />
    <path d="M18 9h1.5a2.5 2.5 0 0 0 0-5H18" />
    <path d="M4 22h16" />
    <path d="M10 14.66V17c0 .55-.47.98-.97 1.21C7.85 18.75 7 20.24 7 22" />
    <path d="M14 14.66V17c0 .55.47.98.97 1.21C16.15 18.75 17 20.24 17 22" />
    <rect width="12" height="10" x="6" y="4" rx="1" />
  </svg>
);
