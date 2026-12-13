
import React from 'react';
import { 
    CodeIcon, RobotIcon, BriefcaseIcon, 
    SmartphoneIcon, GlobeIcon, CloudIcon, CpuIcon, PuzzleIcon,
    MegaphoneIcon, BuildingIcon, ReceiptIcon, TruckIcon, HomeIcon,
    MessageSquareIcon, CreditCardIcon
} from './icons';

interface ServicesViewProps {
    onBookDemo: () => void;
}

const ServiceOfferingCard: React.FC<{ icon: React.ElementType, title: string, description: string, color: string }> = ({ icon: Icon, title, description, color }) => (
    <div className="bg-surface rounded-2xl p-6 border border-border-primary shadow-sm hover:shadow-lg hover:-translate-y-1 transition-all duration-300 text-center group h-full flex flex-col">
        <div className={`w-14 h-14 rounded-2xl flex items-center justify-center mb-5 mx-auto transition-transform group-hover:scale-110 ${color} bg-opacity-10`}>
            <Icon className={`w-7 h-7 ${color.replace('bg-', 'text-')}`} />
        </div>
        <h3 className="text-lg font-bold text-primary mb-2">{title}</h3>
        <p className="text-secondary text-sm leading-relaxed flex-grow">{description}</p>
        <button className="mt-4 text-xs font-bold uppercase tracking-widest text-accent hover:text-accent-hover transition-colors">Learn More</button>
    </div>
);

export const ServicesView: React.FC<ServicesViewProps> = ({ onBookDemo }) => {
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
                    />
                    <ServiceOfferingCard 
                        icon={BriefcaseIcon}
                        title="Hospital Management"
                        description="Integrated HMIS for clinics & hospitals: OPD/IPD, Lab, Pharmacy, Billing, and Patient Records."
                        color="bg-red-500"
                    />
                    <ServiceOfferingCard 
                        icon={TruckIcon}
                        title="Transport Management"
                        description="Fleet tracking, logistics management, driver assignment, and route optimization software."
                        color="bg-slate-600"
                    />
                    <ServiceOfferingCard 
                        icon={HomeIcon}
                        title="Real Estate Portal"
                        description="Property listing management, CRM for agents, lead tracking, and virtual tour integration."
                        color="bg-emerald-600"
                    />
                    <ServiceOfferingCard 
                        icon={BuildingIcon}
                        title="Hotel Management"
                        description="Front desk, booking engine, housekeeping, restaurant billing, and inventory control system."
                        color="bg-cyan-600"
                    />
                    <ServiceOfferingCard 
                        icon={ReceiptIcon}
                        title="Billing & Inventory"
                        description="GST-compliant billing, barcode scanning, stock management, and accounting for retail."
                        color="bg-green-600"
                    />
                    <ServiceOfferingCard 
                        icon={MessageSquareIcon}
                        title="Bulk SMS Service"
                        description="Promotional and transactional SMS gateway with high delivery rates and API integration."
                        color="bg-blue-500"
                    />
                    <ServiceOfferingCard 
                        icon={CreditCardIcon}
                        title="Payment Gateway"
                        description="Secure payment integration for websites and apps. Supports UPI, Cards, and Netbanking."
                        color="bg-indigo-500"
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
                    />
                    <ServiceOfferingCard 
                        icon={SmartphoneIcon}
                        title="Mobile App Development"
                        description="Native Android and iOS applications using Flutter and React Native. Custom features and UI/UX."
                        color="bg-purple-600"
                    />
                    <ServiceOfferingCard 
                        icon={CodeIcon}
                        title="Custom Software"
                        description="Tailor-made software solutions built to your specific business requirements and workflows."
                        color="bg-slate-700"
                    />
                    <ServiceOfferingCard 
                        icon={MegaphoneIcon}
                        title="Digital Marketing"
                        description="SEO, Social Media Optimization (SMO), PPC Ads, and Content Marketing strategies."
                        color="bg-rose-500"
                    />
                    <ServiceOfferingCard 
                        icon={CloudIcon}
                        title="Web Hosting"
                        description="Reliable Linux and Windows hosting, VPS, and Dedicated servers with 99.9% uptime."
                        color="bg-sky-500"
                    />
                    <ServiceOfferingCard 
                        icon={GlobeIcon}
                        title="Domain Registration"
                        description="Register and manage domain names (.com, .in, .org, etc.) with DNS management."
                        color="bg-indigo-500"
                    />
                </div>
            </section>
            
            <section className="bg-gradient-to-br from-indigo-900 to-slate-900 rounded-[3rem] p-12 md:p-20 text-center text-white relative overflow-hidden shadow-2xl">
                 <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20"></div>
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
        </div>
    );
};
