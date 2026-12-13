
import React, { useState } from 'react';
import { 
    BuildingIcon, BriefcaseIcon, TruckIcon, HomeIcon, ReceiptIcon, 
    MessageSquareIcon, GlobeIcon, ServerIcon, CreditCardIcon, 
    UsersIcon, AnalyticsIcon, SettingsIcon, BellIcon, MenuIcon, XIcon,
    PlusIcon, SearchIcon, CheckCircleIcon, RefreshCwIcon
} from './icons';
import type { ProductType } from '../types';

interface ProductDemoViewProps {
    productType: ProductType;
    onBack: () => void;
}

// --- Mock Data & Configuration for each Product ---

const PRODUCT_CONFIG: Record<ProductType, {
    title: string;
    icon: React.ElementType;
    color: string;
    features: string[];
    stats: { label: string; value: string; trend?: string }[];
    modules: { name: string; icon: React.ElementType }[];
}> = {
    school: {
        title: 'EduSmart ERP',
        icon: BuildingIcon,
        color: 'text-orange-600',
        features: ['Admission Mgmt', 'Fee Collection', 'Attendance', 'Exam & Results', 'Library', 'Transport', 'Timetable', 'Hostel'],
        stats: [
            { label: 'Total Students', value: '1,245', trend: '+5%' },
            { label: 'Staff Present', value: '84/90', trend: '93%' },
            { label: 'Fees Collected', value: '₹ 45.2L', trend: 'This Month' },
            { label: 'Pending Books', value: '12', trend: 'Overdue' }
        ],
        modules: [
            { name: 'Students', icon: UsersIcon },
            { name: 'Academics', icon: BuildingIcon },
            { name: 'Finance', icon: ReceiptIcon },
            { name: 'HR', icon: BriefcaseIcon }
        ]
    },
    hospital: {
        title: 'MediCare HMIS',
        icon: BriefcaseIcon,
        color: 'text-red-600',
        features: ['OPD Registration', 'IPD Management', 'Pharmacy', 'Lab & Pathology', 'Blood Bank', 'TPA Mgmt', 'Ambulance', 'Bed Status'],
        stats: [
            { label: 'OPD Patients', value: '142', trend: 'Today' },
            { label: 'Admitted (IPD)', value: '48', trend: '85% Occupancy' },
            { label: 'Doctors Active', value: '12', trend: 'On Duty' },
            { label: 'Ambulances', value: '3/4', trend: 'Available' }
        ],
        modules: [
            { name: 'Patients', icon: UsersIcon },
            { name: 'Pharmacy', icon: CheckCircleIcon },
            { name: 'Lab', icon: AnalyticsIcon },
            { name: 'Admin', icon: SettingsIcon }
        ]
    },
    transport: {
        title: 'FleetTrack Pro',
        icon: TruckIcon,
        color: 'text-slate-600',
        features: ['Vehicle Tracking', 'Driver Mgmt', 'Fuel Logs', 'Maintenance', 'Route Planning', 'Trip History', 'Expense Mgmt', 'Reminders'],
        stats: [
            { label: 'Active Fleet', value: '24/30', trend: 'On Road' },
            { label: 'Active Trips', value: '18', trend: 'Live' },
            { label: 'Fuel Cost', value: '₹ 1.2L', trend: 'This Week' },
            { label: 'Service Due', value: '2', trend: 'Vehicles' }
        ],
        modules: [
            { name: 'Fleet', icon: TruckIcon },
            { name: 'Drivers', icon: UsersIcon },
            { name: 'Trips', icon: GlobeIcon },
            { name: 'Reports', icon: AnalyticsIcon }
        ]
    },
    hotel: {
        title: 'InnKeeper PMS',
        icon: BuildingIcon,
        color: 'text-cyan-600',
        features: ['Front Desk', 'Booking Engine', 'Housekeeping', 'Restaurant POS', 'Inventory', 'Laundry', 'Banquet', 'Guest CRM'],
        stats: [
            { label: 'Occupancy', value: '78%', trend: '+12% vs LY' },
            { label: 'Check-ins', value: '14', trend: 'Today' },
            { label: 'RevPAR', value: '₹ 3,450', trend: 'Avg' },
            { label: 'Clean Rooms', value: '42', trend: 'Ready' }
        ],
        modules: [
            { name: 'Front Office', icon: BuildingIcon },
            { name: 'Housekeeping', icon: SettingsIcon },
            { name: 'Restaurant', icon: ReceiptIcon },
            { name: 'Guests', icon: UsersIcon }
        ]
    },
    realEstate: {
        title: 'EstatePrime CRM',
        icon: HomeIcon,
        color: 'text-emerald-600',
        features: ['Property Listings', 'Lead Mgmt', 'Agent Portal', 'Site Visits', 'Invoicing', 'Marketing', 'Projects', 'Reports'],
        stats: [
            { label: 'Active Listings', value: '156', trend: 'Properties' },
            { label: 'New Leads', value: '24', trend: 'This Week' },
            { label: 'Site Visits', value: '8', trend: 'Scheduled' },
            { label: 'Sold Units', value: '3', trend: 'This Month' }
        ],
        modules: [
            { name: 'Properties', icon: HomeIcon },
            { name: 'Leads', icon: UsersIcon },
            { name: 'Sales', icon: ReceiptIcon },
            { name: 'Marketing', icon: MessageSquareIcon }
        ]
    },
    billing: {
        title: 'Vyapar POS',
        icon: ReceiptIcon,
        color: 'text-green-600',
        features: ['Invoicing', 'Inventory', 'Barcode Scan', 'GST Reports', 'Expense Track', 'Customer Mgmt', 'Multi-Store', 'Online Store'],
        stats: [
            { label: 'Today Sales', value: '₹ 24,500', trend: '12 Orders' },
            { label: 'Low Stock', value: '5', trend: 'Items' },
            { label: 'Receivables', value: '₹ 12K', trend: 'Pending' },
            { label: 'GST Output', value: '₹ 4,410', trend: 'Collected' }
        ],
        modules: [
            { name: 'Sales', icon: ReceiptIcon },
            { name: 'Inventory', icon: BuildingIcon },
            { name: 'Parties', icon: UsersIcon },
            { name: 'Reports', icon: AnalyticsIcon }
        ]
    },
    sms: {
        title: 'BulkBlast SMS',
        icon: MessageSquareIcon,
        color: 'text-blue-500',
        features: ['Sender ID', 'Template Mgmt', 'API Access', 'Excel Upload', 'Delivery Reports', 'Schedule SMS', 'Unicode Support', 'Groups'],
        stats: [
            { label: 'SMS Balance', value: '45,200', trend: 'Credits' },
            { label: 'Delivered', value: '98.5%', trend: 'Success Rate' },
            { label: 'Last Camp.', value: '5K', trend: 'Recipients' },
            { label: 'Templates', value: '12', trend: 'Approved' }
        ],
        modules: [
            { name: 'Campaigns', icon: MessageSquareIcon },
            { name: 'Contacts', icon: UsersIcon },
            { name: 'Templates', icon: SettingsIcon },
            { name: 'Reports', icon: AnalyticsIcon }
        ]
    },
    hosting: {
        title: 'CloudHost Panel',
        icon: ServerIcon,
        color: 'text-sky-500',
        features: ['cPanel/Plesk', 'One-Click Install', 'SSL Certs', 'Email Accts', 'File Manager', 'Backups', 'DNS Mgmt', 'FTP Access'],
        stats: [
            { label: 'Disk Usage', value: '45%', trend: '12GB Free' },
            { label: 'Bandwidth', value: '20%', trend: '80GB Left' },
            { label: 'Domains', value: '3', trend: 'Hosted' },
            { label: 'Uptime', value: '99.9%', trend: 'Last 30 Days' }
        ],
        modules: [
            { name: 'Services', icon: ServerIcon },
            { name: 'Domains', icon: GlobeIcon },
            { name: 'Billing', icon: ReceiptIcon },
            { name: 'Support', icon: UsersIcon }
        ]
    },
    domain: {
        title: 'Domain Manager',
        icon: GlobeIcon,
        color: 'text-indigo-500',
        features: ['Domain Search', 'DNS Records', 'Transfer', 'Renewal', 'Whois Guard', 'Nameservers', 'Subdomains', 'Forwarding'],
        stats: [
            { label: 'Total Domains', value: '12', trend: 'Active' },
            { label: 'Expiring', value: '1', trend: 'In 30 Days' },
            { label: 'DNS Zones', value: '15', trend: 'Managed' },
            { label: 'Balance', value: '$45.00', trend: 'Prepaid' }
        ],
        modules: [
            { name: 'My Domains', icon: GlobeIcon },
            { name: 'Register', icon: PlusIcon },
            { name: 'DNS', icon: SettingsIcon },
            { name: 'Billing', icon: ReceiptIcon }
        ]
    },
    payment: {
        title: 'PaySwift Gateway',
        icon: CreditCardIcon,
        color: 'text-indigo-600',
        features: ['Payment Links', 'Smart Checkout', 'Subscription', 'Refunds', 'Settlements', 'Webhooks', 'Analytics', 'Invoices'],
        stats: [
            { label: 'Volume', value: '₹ 1.2Cr', trend: 'Total Processed' },
            { label: 'Today', value: '₹ 45K', trend: '23 Trans.' },
            { label: 'Success Rate', value: '94%', trend: 'Last 7 Days' },
            { label: 'Next Settle', value: '₹ 32K', trend: 'Tomorrow' }
        ],
        modules: [
            { name: 'Payments', icon: CreditCardIcon },
            { name: 'Refunds', icon: RefreshCwIcon },
            { name: 'Customers', icon: UsersIcon },
            { name: 'Settings', icon: SettingsIcon }
        ]
    }
};

export const ProductDemoView: React.FC<ProductDemoViewProps> = ({ productType, onBack }) => {
    const config = PRODUCT_CONFIG[productType];
    const [isMenuOpen, setIsMenuOpen] = useState(false);

    return (
        <div className="flex h-full bg-slate-50 overflow-hidden font-sans">
            {/* Sidebar (Simulated) */}
            <aside className={`
                fixed inset-y-0 left-0 z-30 w-64 bg-slate-900 text-slate-300 transform transition-transform duration-300 ease-in-out lg:translate-x-0 lg:static lg:inset-0
                ${isMenuOpen ? 'translate-x-0' : '-translate-x-full'}
            `}>
                <div className="h-16 flex items-center px-6 bg-slate-950 text-white font-bold text-lg tracking-tight border-b border-slate-800">
                    <config.icon className={`w-6 h-6 mr-3 ${config.color.replace('text-', 'text-')}`} />
                    {config.title}
                </div>
                <nav className="p-4 space-y-1">
                    <button className="flex items-center w-full px-4 py-3 bg-slate-800 text-white rounded-lg transition-colors">
                        <AnalyticsIcon className="w-5 h-5 mr-3" /> Dashboard
                    </button>
                    {config.modules.map((mod, idx) => (
                        <button key={idx} className="flex items-center w-full px-4 py-3 hover:bg-slate-800 hover:text-white rounded-lg transition-colors">
                            <mod.icon className="w-5 h-5 mr-3" /> {mod.name}
                        </button>
                    ))}
                    <div className="pt-4 mt-4 border-t border-slate-800">
                        <button className="flex items-center w-full px-4 py-3 hover:bg-slate-800 hover:text-white rounded-lg transition-colors">
                            <SettingsIcon className="w-5 h-5 mr-3" /> Settings
                        </button>
                    </div>
                </nav>
            </aside>

            {/* Main Content */}
            <div className="flex-1 flex flex-col min-w-0 overflow-hidden">
                {/* Header */}
                <header className="h-16 bg-white border-b border-slate-200 flex items-center justify-between px-4 lg:px-8 shadow-sm">
                    <div className="flex items-center">
                        <button onClick={() => setIsMenuOpen(true)} className="lg:hidden p-2 -ml-2 text-slate-500 hover:text-slate-700">
                            <MenuIcon className="w-6 h-6" />
                        </button>
                        <h2 className="text-xl font-bold text-slate-800 ml-2 lg:ml-0">Dashboard</h2>
                    </div>
                    <div className="flex items-center gap-4">
                        <button onClick={onBack} className="text-sm font-semibold text-slate-500 hover:text-slate-800 px-3 py-1 rounded-md border border-slate-200 hover:bg-slate-50">
                            Exit Demo
                        </button>
                        <div className="h-8 w-8 rounded-full bg-slate-200 flex items-center justify-center">
                            <UsersIcon className="w-4 h-4 text-slate-500" />
                        </div>
                    </div>
                </header>

                {/* Dashboard Content */}
                <main className="flex-1 overflow-y-auto p-4 lg:p-8">
                    {/* Stats Grid */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
                        {config.stats.map((stat, idx) => (
                            <div key={idx} className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm">
                                <p className="text-sm font-medium text-slate-500 uppercase tracking-wider">{stat.label}</p>
                                <h3 className="text-2xl font-black text-slate-800 mt-2">{stat.value}</h3>
                                {stat.trend && <p className={`text-xs font-bold mt-2 ${stat.trend.includes('-') ? 'text-red-500' : 'text-green-600'}`}>{stat.trend}</p>}
                            </div>
                        ))}
                    </div>

                    {/* Features List / Simulation Area */}
                    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                        {/* Main Simulation Placeholder */}
                        <div className="lg:col-span-2 bg-white rounded-2xl border border-slate-200 shadow-sm p-6 min-h-[400px] flex flex-col">
                            <div className="flex justify-between items-center mb-6">
                                <h3 className="font-bold text-lg text-slate-800">Overview</h3>
                                <div className="flex gap-2">
                                    <span className="h-3 w-3 rounded-full bg-slate-200"></span>
                                    <span className="h-3 w-3 rounded-full bg-slate-200"></span>
                                </div>
                            </div>
                            <div className="flex-grow bg-slate-50 rounded-xl border border-dashed border-slate-200 flex items-center justify-center relative overflow-hidden group">
                                <div className="absolute inset-0 opacity-10" style={{ backgroundImage: 'radial-gradient(#94a3b8 1px, transparent 1px)', backgroundSize: '20px 20px' }}></div>
                                <div className="text-center p-8 z-10">
                                    <config.icon className={`w-16 h-16 mx-auto mb-4 ${config.color} opacity-20`} />
                                    <h4 className="text-xl font-bold text-slate-400 mb-2">{config.title} Interface</h4>
                                    <p className="text-slate-400 max-w-sm mx-auto text-sm">
                                        This simulates the central workspace for {config.title}. 
                                        In a live environment, you would see detailed tables, interactive charts, and forms here.
                                    </p>
                                </div>
                            </div>
                        </div>

                        {/* Features List */}
                        <div className="bg-white rounded-2xl border border-border-primary shadow-sm p-6">
                            <h3 className="font-bold text-lg text-slate-800 mb-4">Core Features</h3>
                            <ul className="space-y-3">
                                {config.features.map((feature, idx) => (
                                    <li key={idx} className="flex items-center text-sm text-slate-600 p-2 hover:bg-slate-50 rounded-lg transition-colors">
                                        <div className={`w-2 h-2 rounded-full mr-3 ${config.color.replace('text-', 'bg-')}`}></div>
                                        {feature}
                                    </li>
                                ))}
                            </ul>
                            <div className="mt-8 pt-6 border-t border-slate-100">
                                <button className={`w-full py-3 rounded-xl font-bold text-white shadow-lg transition-transform active:scale-95 ${config.color.replace('text-', 'bg-')} hover:opacity-90`}>
                                    Request Full Demo
                                </button>
                            </div>
                        </div>
                    </div>
                </main>
            </div>
            
            {/* Overlay for mobile menu */}
            {isMenuOpen && (
                <div className="fixed inset-0 z-20 bg-black/50 lg:hidden" onClick={() => setIsMenuOpen(false)}></div>
            )}
        </div>
    );
};
