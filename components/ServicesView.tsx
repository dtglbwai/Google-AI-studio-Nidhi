import React, { useState } from 'react';
import {
    CodeIcon, BriefcaseIcon,
    SmartphoneIcon, GlobeIcon, CloudIcon,
    MegaphoneIcon, BuildingIcon, ReceiptIcon, TruckIcon, HomeIcon,
    MessageSquareIcon, CreditCardIcon, XIcon, CheckCircleIcon, DownloadIcon
} from './icons';

interface ServicesViewProps {
    onBookDemo: () => void;
}

interface ServiceDetail {
    title: string;
    description: string;
    color: string;
    icon: React.ElementType;
    deliverables: string[];
    timeline: string;
}

const ServiceOfferingCard: React.FC<{
    icon: React.ElementType;
    title: string;
    description: string;
    color: string;
    onLearnMore: () => void;
}> = ({ icon: Icon, title, description, color, onLearnMore }) => (
    <div className="bg-surface rounded-2xl p-6 border border-border-primary shadow-sm hover:shadow-lg hover:-translate-y-1 transition-all duration-300 text-center group h-full flex flex-col">
        <div className={`w-14 h-14 rounded-2xl flex items-center justify-center mb-5 mx-auto transition-transform group-hover:scale-110 ${color} bg-opacity-10`}>
            <Icon className={`w-7 h-7 ${color.replace('bg-', 'text-')}`} />
        </div>
        <h3 className="text-lg font-bold text-primary mb-2">{title}</h3>
        <p className="text-secondary text-sm leading-relaxed flex-grow">{description}</p>
        <button
            onClick={onLearnMore}
            className="mt-4 text-xs font-bold uppercase tracking-widest text-accent hover:text-accent-hover transition-colors"
        >
            Learn More
        </button>
    </div>
);

export const ServicesView: React.FC<ServicesViewProps> = ({ onBookDemo }) => {
    const [selectedService, setSelectedService] = useState<ServiceDetail | null>(null);

    const openDetail = (
        title: string,
        description: string,
        color: string,
        icon: React.ElementType,
        deliverables: string[],
        timeline: string
    ) => {
        setSelectedService({ title, description, color, icon, deliverables, timeline });
    };

    const handleDownloadBrief = (svc: ServiceDetail) => {
        const brief = `BHARATCLOUDAI SOLUTION BRIEF — ${svc.title.toUpperCase()}\n` +
            `Timeline: ${svc.timeline}\n\n` +
            `Overview:\n${svc.description}\n\n` +
            `Core Deliverables:\n${svc.deliverables.map((d, i) => `${i + 1}. ${d}`).join('\n')}\n`;
        const blob = new Blob([brief], { type: 'text/plain;charset=utf-8' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `${svc.title.toLowerCase().replace(/[^a-z0-9]+/g, '-')}-brief.txt`;
        a.click();
        URL.revokeObjectURL(url);
    };

    return (
        <div className="p-6 md:p-12 max-w-[1600px] mx-auto w-full custom-scrollbar">
            <header className="mb-16 text-center">
                <div className="inline-flex items-center justify-center p-4 bg-indigo-50 rounded-full mb-6 shadow-sm">
                    <BriefcaseIcon className="w-10 h-10 text-indigo-600" />
                </div>
                <h1 className="text-4xl md:text-6xl font-black text-primary tracking-tighter mb-6">
                    Enterprise Solutions
                </h1>
                <p className="text-secondary text-lg md:text-xl max-w-3xl mx-auto font-medium">
                    Comprehensive software products and digital services to power your business growth.
                </p>
            </header>

            {/* Ready-to-Use Products */}
            <section className="mb-20">
                <h2 className="text-sm font-black text-secondary mb-8 text-center uppercase tracking-[0.2em]">Ready-to-Use Software</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                    <ServiceOfferingCard
                        icon={BuildingIcon}
                        title="School Management (ERP)"
                        description="Complete automation for schools: Admissions, Fees, Exams, Library, Transport, and Parents App."
                        color="bg-orange-500"
                        onLearnMore={() => openDetail('School Management (ERP)', 'Complete automation for schools: Admissions, Fees, Exams, Library, Transport, and Parents App.', 'bg-orange-500', BuildingIcon, ['Student Admissions & Fee Receipts', 'GPS Transport & Biometric Attendance', 'Parent Mobile Portal & Report Cards'], '7 Days Deployment')}
                    />
                    <ServiceOfferingCard
                        icon={BriefcaseIcon}
                        title="Hospital Management"
                        description="Integrated HMIS for clinics & hospitals: OPD/IPD, Lab, Pharmacy, Billing, and Patient Records."
                        color="bg-red-500"
                        onLearnMore={() => openDetail('Hospital Management', 'Integrated HMIS for clinics & hospitals: OPD/IPD, Lab, Pharmacy, Billing, and Patient Records.', 'bg-red-500', BriefcaseIcon, ['OPD/IPD Scheduling & Bed Allocation', 'Pathology Lab & Pharmacy Stock', 'ABDM-ready Electronic Medical Records'], '10 Days Deployment')}
                    />
                    <ServiceOfferingCard
                        icon={TruckIcon}
                        title="Transport Management"
                        description="Fleet tracking, logistics management, driver assignment, and route optimization software."
                        color="bg-slate-600"
                        onLearnMore={() => openDetail('Transport Management', 'Fleet tracking, logistics management, driver assignment, and route optimization software.', 'bg-slate-600', TruckIcon, ['Live Route & Fuel Telemetry', 'Driver Dispatch & Trip Sheets', 'Automated Freight Invoicing'], '5 Days Deployment')}
                    />
                    <ServiceOfferingCard
                        icon={HomeIcon}
                        title="Real Estate Portal"
                        description="Property listing management, CRM for agents, lead tracking, and virtual tour integration."
                        color="bg-emerald-600"
                        onLearnMore={() => openDetail('Real Estate Portal', 'Property listing management, CRM for agents, lead tracking, and virtual tour integration.', 'bg-emerald-600', HomeIcon, ['Inventory & Floorplan Matrix', 'Channel Partner & Broker CRM', 'Booking Milestone Payment Schedules'], '7 Days Deployment')}
                    />
                    <ServiceOfferingCard
                        icon={BuildingIcon}
                        title="Hotel Management"
                        description="Front desk, booking engine, housekeeping, restaurant billing, and inventory control system."
                        color="bg-cyan-600"
                        onLearnMore={() => openDetail('Hotel Management', 'Front desk, booking engine, housekeeping, restaurant billing, and inventory control system.', 'bg-cyan-600', BuildingIcon, ['Channel Manager & Direct Booking Engine', 'POS Restaurant KOT & Room Billing', 'Housekeeping & Maintenance Schedules'], '5 Days Deployment')}
                    />
                    <ServiceOfferingCard
                        icon={ReceiptIcon}
                        title="Billing & Inventory"
                        description="GST-compliant billing, barcode scanning, stock management, and accounting for retail."
                        color="bg-green-600"
                        onLearnMore={() => openDetail('Billing & Inventory', 'GST-compliant billing, barcode scanning, stock management, and accounting for retail.', 'bg-green-600', ReceiptIcon, ['GSTR-1/3B Ready Tax Ledger', 'Thermal Barcode & POS Checkout', 'Multi-Warehouse Reorder Alerts'], '48 Hours Setup')}
                    />
                    <ServiceOfferingCard
                        icon={MessageSquareIcon}
                        title="Bulk SMS Service"
                        description="Promotional and transactional SMS gateway with high delivery rates and API integration."
                        color="bg-blue-500"
                        onLearnMore={() => openDetail('Bulk SMS Service', 'Promotional and transactional SMS gateway with high delivery rates and API integration.', 'bg-blue-500', MessageSquareIcon, ['DLT-Compliant Template Routing', 'Sub-2s OTP Priority Queue', 'REST Webhook Delivery Reports'], '24 Hours Activation')}
                    />
                    <ServiceOfferingCard
                        icon={CreditCardIcon}
                        title="Payment Gateway"
                        description="Secure payment integration for websites and apps. Supports UPI, Cards, and Netbanking."
                        color="bg-indigo-500"
                        onLearnMore={() => openDetail('Payment Gateway', 'Secure payment integration for websites and apps. Supports UPI, Cards, and Netbanking.', 'bg-indigo-500', CreditCardIcon, ['UPI Intent, QR & Netbanking', 'T+1 Automated Bank Settlement', 'HMAC Webhook Verification SDK'], '72 Hours Onboarding')}
                    />
                </div>
            </section>

            {/* Custom Services */}
            <section className="mb-20">
                <h2 className="text-sm font-black text-secondary mb-8 text-center uppercase tracking-[0.2em]">Custom Development</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    <ServiceOfferingCard
                        icon={GlobeIcon}
                        title="Website Design"
                        description="Responsive, SEO-friendly static and dynamic websites. Corporate, E-commerce, and Personal portfolios."
                        color="bg-blue-600"
                        onLearnMore={() => openDetail('Website Design', 'Responsive, SEO-friendly static and dynamic websites. Corporate, E-commerce, and Personal portfolios.', 'bg-blue-600', GlobeIcon, ['Core Web Vitals 95+ Optimization', 'Custom CMS & Lead Capture Forms', 'SSL & Edge CDN Deployment'], '1–2 Weeks')}
                    />
                    <ServiceOfferingCard
                        icon={SmartphoneIcon}
                        title="Mobile App Development"
                        description="Native Android and iOS applications using Flutter and React Native. Custom features and UI/UX."
                        color="bg-purple-600"
                        onLearnMore={() => openDetail('Mobile App Development', 'Native Android and iOS applications using Flutter and React Native. Custom features and UI/UX.', 'bg-purple-600', SmartphoneIcon, ['Play Store & App Store Publishing', 'Offline Sync & Push Notifications', 'UPI & Biometric Auth Integration'], '3–6 Weeks')}
                    />
                    <ServiceOfferingCard
                        icon={CodeIcon}
                        title="Custom Software"
                        description="Tailor-made software solutions built to your specific business requirements and workflows."
                        color="bg-slate-700"
                        onLearnMore={() => openDetail('Custom Software', 'Tailor-made software solutions built to your specific business requirements and workflows.', 'bg-slate-700', CodeIcon, ['Architecture & Database Blueprinting', 'Role-Based Access Control & Audit Logs', 'CI/CD Automated Cloud Hosting'], '4–8 Weeks')}
                    />
                    <ServiceOfferingCard
                        icon={MegaphoneIcon}
                        title="Digital Marketing"
                        description="SEO, Social Media Optimization (SMO), PPC Ads, and Content Marketing strategies."
                        color="bg-rose-500"
                        onLearnMore={() => openDetail('Digital Marketing', 'SEO, Social Media Optimization (SMO), PPC Ads, and Content Marketing strategies.', 'bg-rose-500', MegaphoneIcon, ['Technical SEO & Schema Markup', 'Meta / Google Ads ROAS Funnels', 'Weekly Attribution Reporting'], 'Ongoing Monthly')}
                    />
                    <ServiceOfferingCard
                        icon={CloudIcon}
                        title="Web Hosting"
                        description="Reliable Linux and Windows hosting, VPS, and Dedicated servers with 99.9% uptime."
                        color="bg-sky-500"
                        onLearnMore={() => openDetail('Web Hosting', 'Reliable Linux and Windows hosting, VPS, and Dedicated servers with 99.9% uptime.', 'bg-sky-500', CloudIcon, ['NVMe SSD Cloud Nodes', 'Automated Daily Offsite Snapshots', 'DDoS Protection & 24/7 Monitoring'], 'Instant Provisioning')}
                    />
                    <ServiceOfferingCard
                        icon={GlobeIcon}
                        title="Domain Registration"
                        description="Register and manage domain names (.com, .in, .org, etc.) with DNS management."
                        color="bg-indigo-500"
                        onLearnMore={() => openDetail('Domain Registration', 'Register and manage domain names (.com, .in, .org, etc.) with DNS management.', 'bg-indigo-500', GlobeIcon, ['DNSSEC & Whois Privacy Shield', 'Anycast DNS Propagation', 'Auto-Renewal & Transfer Lock'], 'Instant Activation')}
                    />
                </div>
            </section>

            <section className="bg-gradient-to-br from-indigo-900 to-slate-900 rounded-[3rem] p-12 md:p-20 text-center text-white relative overflow-hidden shadow-2xl">
                 <div className="relative z-10">
                     <h2 className="text-3xl md:text-5xl font-black mb-6 tracking-tight">Need a Custom Solution?</h2>
                     <p className="text-indigo-100 max-w-2xl mx-auto mb-10 text-lg">
                        Partner with our expert team to build scalable, future-proof solutions tailored to your specific business needs.
                     </p>
                     <button
                        onClick={onBookDemo}
                        className="bg-white text-indigo-900 font-black py-4 px-10 rounded-2xl transition-transform hover:scale-105 active:scale-95 shadow-xl text-lg flex items-center justify-center gap-3 mx-auto"
                     >
                        <BriefcaseIcon className="w-5 h-5" />
                        Get a Quote
                     </button>
                 </div>
            </section>

            {/* Solution Detail Modal */}
            {selectedService && (
                <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4" onClick={() => setSelectedService(null)}>
                    <div className="bg-surface rounded-3xl max-w-lg w-full p-8 shadow-2xl border border-border-primary" onClick={e => e.stopPropagation()}>
                        <div className="flex items-start justify-between mb-6 gap-4">
                            <div className="flex items-center gap-3">
                                <div className={`w-12 h-12 rounded-2xl flex items-center justify-center ${selectedService.color} bg-opacity-10`}>
                                    <selectedService.icon className={`w-6 h-6 ${selectedService.color.replace('bg-', 'text-')}`} />
                                </div>
                                <div>
                                    <span className="text-[10px] font-black uppercase tracking-widest text-accent">{selectedService.timeline}</span>
                                    <h3 className="text-xl font-black text-primary">{selectedService.title}</h3>
                                </div>
                            </div>
                            <button onClick={() => setSelectedService(null)} className="p-2 rounded-xl hover:bg-hover-subtle">
                                <XIcon className="w-5 h-5 text-secondary" />
                            </button>
                        </div>

                        <p className="text-sm text-secondary mb-6 leading-relaxed">{selectedService.description}</p>

                        <div className="bg-app rounded-2xl p-5 border border-border-primary space-y-2.5 mb-6">
                            <p className="text-[10px] font-black uppercase tracking-widest text-tertiary">Key Deliverables</p>
                            {selectedService.deliverables.map((item, idx) => (
                                <div key={idx} className="flex items-center gap-2.5 text-sm font-medium text-primary">
                                    <CheckCircleIcon className="w-4 h-4 text-emerald-500 shrink-0" />
                                    <span>{item}</span>
                                </div>
                            ))}
                        </div>

                        <div className="flex flex-wrap gap-3">
                            <button
                                onClick={() => handleDownloadBrief(selectedService)}
                                className="flex-1 py-3 px-4 rounded-xl border border-border-secondary text-primary text-xs font-black uppercase tracking-wider flex items-center justify-center gap-2 hover:bg-hover-subtle"
                            >
                                <DownloadIcon className="w-4 h-4" />
                                Download Brief
                            </button>
                            <button
                                onClick={() => {
                                    setSelectedService(null);
                                    onBookDemo();
                                }}
                                className="flex-1 py-3 px-4 rounded-xl bg-accent hover:bg-accent-hover text-white text-xs font-black uppercase tracking-wider"
                            >
                                Request Quote
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};
