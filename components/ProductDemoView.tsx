import React, { useState } from 'react';
import {
  BuildingIcon, BriefcaseIcon, TruckIcon, HomeIcon, ReceiptIcon,
  MessageSquareIcon, GlobeIcon, ServerIcon, CreditCardIcon,
  UsersIcon, AnalyticsIcon, SettingsIcon, MenuIcon,
  PlusIcon, CheckCircleIcon, RefreshCwIcon, XIcon
} from './icons';
import type { ProductType } from '../types';

interface ProductDemoViewProps {
  productType: ProductType;
  onBack: () => void;
}

interface WorkspaceRecord {
  id: string;
  primary: string;
  secondary: string;
  metric: string;
  status: 'Active' | 'Pending' | 'Completed';
}

const PRODUCT_CONFIG: Record<ProductType, {
  title: string;
  icon: React.ElementType;
  color: string;
  features: string[];
  stats: { label: string; value: string; trend?: string }[];
  modules: { name: string; icon: React.ElementType }[];
  initialRecords: WorkspaceRecord[];
  recordLabels: [string, string, string];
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
    ],
    recordLabels: ['Student / Batch', 'Fee Status', 'Attendance'],
    initialRecords: [
      { id: 's1', primary: 'Aarav Patel • Grade 10-A', secondary: 'Term 2 Paid', metric: '96%', status: 'Active' },
      { id: 's2', primary: 'Diya Nair • Grade 12-B', secondary: '₹12,500 Due', metric: '91%', status: 'Pending' },
      { id: 's3', primary: 'Kabir Verma • Grade 9-C', secondary: 'Scholarship Full', metric: '98%', status: 'Completed' },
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
    ],
    recordLabels: ['Patient / Ward', 'Department', 'Vitals / Notes'],
    initialRecords: [
      { id: 'h1', primary: 'Ramesh Kulkarni • Ward 4B', secondary: 'Cardiology', metric: 'Stable BP 120/80', status: 'Active' },
      { id: 'h2', primary: 'Meena Iyer • OPD-108', secondary: 'Orthopedics', metric: 'X-Ray Ordered', status: 'Pending' },
      { id: 'h3', primary: 'Suresh Menon • ICU-2', secondary: 'Pulmonology', metric: 'Discharged', status: 'Completed' },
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
    ],
    recordLabels: ['Vehicle Reg', 'Route Corridor', 'Speed / Fuel'],
    initialRecords: [
      { id: 't1', primary: 'DL-01-GC-4421', secondary: 'Delhi → Jaipur NH48', metric: '64 km/h • 72%', status: 'Active' },
      { id: 't2', primary: 'MH-04-KT-8910', secondary: 'Pune → Mumbai Exp', metric: 'Service Check', status: 'Pending' },
      { id: 't3', primary: 'KA-03-MN-2041', secondary: 'Bengaluru → Chennai', metric: 'Delivered', status: 'Completed' },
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
    ],
    recordLabels: ['Room & Guest', 'Stay Plan', 'Tariff'],
    initialRecords: [
      { id: 'ho1', primary: 'Suite 304 • Vikramaditya', secondary: '2 Nights • Breakfast', metric: '₹ 9,800', status: 'Active' },
      { id: 'ho2', primary: 'Deluxe 112 • Ananya Roy', secondary: 'Early Check-in', metric: '₹ 4,200', status: 'Pending' },
      { id: 'ho3', primary: 'Exec 208 • TechCorp', secondary: 'Checked Out', metric: '₹ 14,500', status: 'Completed' },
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
    ],
    recordLabels: ['Project / Unit', 'Client Lead', 'Valuation'],
    initialRecords: [
      { id: 'r1', primary: 'Emerald Towers • 3BHK', secondary: 'Siddharth Joshi', metric: '₹ 1.45 Cr', status: 'Active' },
      { id: 'r2', primary: 'Cyber Hub Office • 2400 sqft', secondary: 'Site Visit @ 4 PM', metric: '₹ 2.10 Cr', status: 'Pending' },
      { id: 'r3', primary: 'Green Valley Villa #12', secondary: 'Booking Token Paid', metric: '₹ 3.20 Cr', status: 'Completed' },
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
    ],
    recordLabels: ['Invoice #', 'Party Name', 'Total (incl GST)'],
    initialRecords: [
      { id: 'b1', primary: 'INV-2026-0891', secondary: 'Mahalaxmi Traders', metric: '₹ 18,450', status: 'Completed' },
      { id: 'b2', primary: 'INV-2026-0892', secondary: 'Shree Ganesh Mart', metric: '₹ 9,200', status: 'Pending' },
      { id: 'b3', primary: 'INV-2026-0893', secondary: 'Walk-in Cash Retail', metric: '₹ 2,140', status: 'Active' },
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
    ],
    recordLabels: ['Campaign Name', 'DLT Template ID', 'Delivery'],
    initialRecords: [
      { id: 'sm1', primary: 'Festive Promo Alert', secondary: 'DLT-110716823', metric: '99.1% (4,955)', status: 'Completed' },
      { id: 'sm2', primary: 'OTP Transactional', secondary: 'DLT-110716901', metric: 'Live Stream', status: 'Active' },
      { id: 'sm3', primary: 'Renewal Reminder', secondary: 'DLT-110717044', metric: 'Scheduled 18:00', status: 'Pending' },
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
    ],
    recordLabels: ['Node / Container', 'Region & Runtime', 'Load / SSL'],
    initialRecords: [
      { id: 'hs1', primary: 'web-prod-in01.bharatcloud', secondary: 'Mumbai • Node 20', metric: 'SSL Valid • 18% CPU', status: 'Active' },
      { id: 'hs2', primary: 'db-replica-02.bharatcloud', secondary: 'Bengaluru • Postgres', metric: 'Snapshot Pending', status: 'Pending' },
      { id: 'hs3', primary: 'cdn-edge-delhi.bharatcloud', secondary: 'Delhi • Nginx', metric: 'TLS 1.3 Active', status: 'Completed' },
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
    ],
    recordLabels: ['Domain Name', 'DNSSEC / Registrar', 'Expiry'],
    initialRecords: [
      { id: 'd1', primary: 'bharatcloudai.in', secondary: 'DNSSEC Enabled', metric: 'Renews 2027', status: 'Active' },
      { id: 'd2', primary: 'vedacampus.org', secondary: 'Auto-Renew Off', metric: 'Expiring 18d', status: 'Pending' },
      { id: 'd3', primary: 'swadeshiapps.com', secondary: 'Cloudflare Proxy', metric: 'Active 2028', status: 'Completed' },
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
    ],
    recordLabels: ['Txn ID', 'Method', 'Amount'],
    initialRecords: [
      { id: 'p1', primary: 'PAY_9948120', secondary: 'UPI AutoPay', metric: '₹ 4,999', status: 'Completed' },
      { id: 'p2', primary: 'PAY_9948121', secondary: 'RuPay Corporate', metric: '₹ 18,500', status: 'Active' },
      { id: 'p3', primary: 'PAY_9948122', secondary: 'NetBanking NEFT', metric: '₹ 7,250', status: 'Pending' },
    ]
  }
};

export const ProductDemoView: React.FC<ProductDemoViewProps> = ({ productType, onBack }) => {
  const config = PRODUCT_CONFIG[productType];
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [activeNav, setActiveNav] = useState<string>('Dashboard');
  const [records, setRecords] = useState<WorkspaceRecord[]>(config.initialRecords);
  const [newPrimary, setNewPrimary] = useState('');
  const [newSecondary, setNewSecondary] = useState('');
  const [newMetric, setNewMetric] = useState('');
  const [showRequestModal, setShowRequestModal] = useState(false);
  const [demoEmail, setDemoEmail] = useState('');
  const [demoRequested, setDemoRequested] = useState(false);

  const handleAddRecord = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newPrimary.trim()) return;
    const item: WorkspaceRecord = {
      id: `rec_${Date.now()}`,
      primary: newPrimary.trim(),
      secondary: newSecondary.trim() || activeNav,
      metric: newMetric.trim() || 'Active',
      status: 'Active',
    };
    setRecords((prev) => [item, ...prev]);
    setNewPrimary('');
    setNewSecondary('');
    setNewMetric('');
  };

  const cycleStatus = (id: string) => {
    const order: WorkspaceRecord['status'][] = ['Active', 'Pending', 'Completed'];
    setRecords((prev) =>
      prev.map((r) => (r.id === id ? { ...r, status: order[(order.indexOf(r.status) + 1) % order.length] } : r))
    );
  };

  const handleDemoSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!demoEmail.trim()) return;
    try {
      const key = 'bharatcloud_product_demo_requests_v1';
      const existing = JSON.parse(localStorage.getItem(key) || '[]');
      existing.unshift({ product: config.title, email: demoEmail.trim(), createdAt: new Date().toISOString() });
      localStorage.setItem(key, JSON.stringify(existing));
    } catch {}
    setDemoRequested(true);
    setDemoEmail('');
  };

  return (
    <div className="flex h-full bg-slate-50 overflow-hidden font-sans relative">
      {/* Sidebar */}
      <aside className={`
        fixed inset-y-0 left-0 z-30 w-64 bg-slate-900 text-slate-300 transform transition-transform duration-300 ease-in-out lg:translate-x-0 lg:static lg:inset-0
        ${isMenuOpen ? 'translate-x-0' : '-translate-x-full'}
      `}>
        <div className="h-16 flex items-center px-6 bg-slate-950 text-white font-bold text-lg tracking-tight border-b border-slate-800">
          <config.icon className={`w-6 h-6 mr-3 ${config.color}`} />
          {config.title}
        </div>
        <nav className="p-4 space-y-1">
          <button
            onClick={() => { setActiveNav('Dashboard'); setIsMenuOpen(false); }}
            className={`flex items-center w-full px-4 py-3 rounded-lg transition-colors ${activeNav === 'Dashboard' ? 'bg-slate-800 text-white' : 'hover:bg-slate-800 hover:text-white'}`}
          >
            <AnalyticsIcon className="w-5 h-5 mr-3" /> Dashboard
          </button>
          {config.modules.map((mod) => (
            <button
              key={mod.name}
              onClick={() => { setActiveNav(mod.name); setIsMenuOpen(false); }}
              className={`flex items-center w-full px-4 py-3 rounded-lg transition-colors ${activeNav === mod.name ? 'bg-slate-800 text-white' : 'hover:bg-slate-800 hover:text-white'}`}
            >
              <mod.icon className="w-5 h-5 mr-3" /> {mod.name}
            </button>
          ))}
          <div className="pt-4 mt-4 border-t border-slate-800">
            <button
              onClick={() => { setActiveNav('Settings'); setIsMenuOpen(false); }}
              className={`flex items-center w-full px-4 py-3 rounded-lg transition-colors ${activeNav === 'Settings' ? 'bg-slate-800 text-white' : 'hover:bg-slate-800 hover:text-white'}`}
            >
              <SettingsIcon className="w-5 h-5 mr-3" /> Settings
            </button>
          </div>
        </nav>
      </aside>

      {/* Main Content */}
      <div className="flex-1 flex flex-col min-w-0 overflow-hidden">
        <header className="h-16 bg-white border-b border-slate-200 flex items-center justify-between px-4 lg:px-8 shadow-sm">
          <div className="flex items-center">
            <button onClick={() => setIsMenuOpen(true)} className="lg:hidden p-2 -ml-2 text-slate-500 hover:text-slate-700">
              <MenuIcon className="w-6 h-6" />
            </button>
            <h2 className="text-xl font-bold text-slate-800 ml-2 lg:ml-0">{config.title} • {activeNav}</h2>
          </div>
          <div className="flex items-center gap-4">
            <button onClick={onBack} className="text-sm font-semibold text-slate-500 hover:text-slate-800 px-3 py-1 rounded-md border border-slate-200 hover:bg-slate-50">
              Exit Sandbox
            </button>
          </div>
        </header>

        <main className="flex-1 overflow-y-auto p-4 lg:p-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            {config.stats.map((stat, idx) => (
              <div key={idx} className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm">
                <p className="text-sm font-medium text-slate-500 uppercase tracking-wider">{stat.label}</p>
                <h3 className="text-2xl font-black text-slate-800 mt-2">{stat.value}</h3>
                {stat.trend && <p className={`text-xs font-bold mt-2 ${stat.trend.includes('-') ? 'text-red-500' : 'text-green-600'}`}>{stat.trend}</p>}
              </div>
            ))}
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Interactive Operational Ledger */}
            <div className="lg:col-span-2 bg-white rounded-2xl border border-slate-200 shadow-sm p-6 flex flex-col">
              <div className="flex justify-between items-center mb-4">
                <h3 className="font-bold text-lg text-slate-800">{activeNav} Live Operations Console</h3>
                <span className="text-xs font-semibold px-2.5 py-1 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200">
                  {records.length} Active Entries
                </span>
              </div>

              <form onSubmit={handleAddRecord} className="grid grid-cols-1 sm:grid-cols-4 gap-2 mb-5">
                <input
                  type="text"
                  required
                  value={newPrimary}
                  onChange={(e) => setNewPrimary(e.target.value)}
                  placeholder={config.recordLabels[0]}
                  className="px-3 py-2 text-sm border border-slate-200 rounded-lg outline-none focus:border-slate-500"
                />
                <input
                  type="text"
                  value={newSecondary}
                  onChange={(e) => setNewSecondary(e.target.value)}
                  placeholder={config.recordLabels[1]}
                  className="px-3 py-2 text-sm border border-slate-200 rounded-lg outline-none focus:border-slate-500"
                />
                <input
                  type="text"
                  value={newMetric}
                  onChange={(e) => setNewMetric(e.target.value)}
                  placeholder={config.recordLabels[2]}
                  className="px-3 py-2 text-sm border border-slate-200 rounded-lg outline-none focus:border-slate-500"
                />
                <button
                  type="submit"
                  className="px-4 py-2 bg-slate-900 hover:bg-slate-800 text-white rounded-lg text-xs font-bold uppercase tracking-wider flex items-center justify-center gap-1"
                >
                  <PlusIcon className="w-4 h-4" /> Add Entry
                </button>
              </form>

              <div className="overflow-x-auto flex-grow">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="border-b border-slate-200 text-xs uppercase text-slate-400">
                      <th className="py-2.5 px-3">{config.recordLabels[0]}</th>
                      <th className="py-2.5 px-3">{config.recordLabels[1]}</th>
                      <th className="py-2.5 px-3">{config.recordLabels[2]}</th>
                      <th className="py-2.5 px-3 text-right">Status (Click to Toggle)</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100 text-sm">
                    {records.map((rec) => (
                      <tr key={rec.id} className="hover:bg-slate-50">
                        <td className="py-3 px-3 font-semibold text-slate-800">{rec.primary}</td>
                        <td className="py-3 px-3 text-slate-600">{rec.secondary}</td>
                        <td className="py-3 px-3 font-mono text-slate-700">{rec.metric}</td>
                        <td className="py-3 px-3 text-right">
                          <button
                            type="button"
                            onClick={() => cycleStatus(rec.id)}
                            className={`px-2.5 py-1 rounded-full text-xs font-bold ${
                              rec.status === 'Completed'
                                ? 'bg-emerald-100 text-emerald-700'
                                : rec.status === 'Pending'
                                ? 'bg-amber-100 text-amber-700'
                                : 'bg-blue-100 text-blue-700'
                            }`}
                          >
                            {rec.status}
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            {/* Core Features & Demo Booking */}
            <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-6">
              <h3 className="font-bold text-lg text-slate-800 mb-4">Core Capabilities</h3>
              <ul className="space-y-2.5">
                {config.features.map((feature, idx) => (
                  <li key={idx} className="flex items-center text-sm text-slate-600 p-2 hover:bg-slate-50 rounded-lg transition-colors">
                    <div className={`w-2 h-2 rounded-full mr-3 ${config.color.replace('text-', 'bg-')}`}></div>
                    {feature}
                  </li>
                ))}
              </ul>
              <div className="mt-8 pt-6 border-t border-slate-100">
                <button
                  onClick={() => { setDemoRequested(false); setShowRequestModal(true); }}
                  className={`w-full py-3 rounded-xl font-bold text-white shadow-lg transition-transform active:scale-95 ${config.color.replace('text-', 'bg-')} hover:opacity-90`}
                >
                  Request Custom Deployment
                </button>
              </div>
            </div>
          </div>
        </main>
      </div>

      {isMenuOpen && (
        <div className="fixed inset-0 z-20 bg-black/50 lg:hidden" onClick={() => setIsMenuOpen(false)}></div>
      )}

      {showRequestModal && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 flex items-center justify-center p-4" onClick={() => setShowRequestModal(false)}>
          <div className="bg-white rounded-2xl max-w-md w-full p-6 shadow-2xl border border-slate-200" onClick={(e) => e.stopPropagation()}>
            <div className="flex justify-between items-center mb-4">
              <h3 className="text-lg font-bold text-slate-900">Deploy {config.title}</h3>
              <button onClick={() => setShowRequestModal(false)} className="p-1 text-slate-400 hover:text-slate-700">
                <XIcon className="w-5 h-5" />
              </button>
            </div>
            {demoRequested ? (
              <div className="text-center py-6 space-y-3">
                <CheckCircleIcon className="w-12 h-12 text-emerald-500 mx-auto" />
                <p className="text-sm font-semibold text-slate-800">Deployment inquiry saved! Our enterprise architecture team will reach out shortly.</p>
                <button onClick={() => setShowRequestModal(false)} className="px-6 py-2 bg-slate-900 text-white rounded-lg text-xs font-bold uppercase">Close</button>
              </div>
            ) : (
              <form onSubmit={handleDemoSubmit} className="space-y-4">
                <p className="text-sm text-slate-500">Enter your work email to receive sandbox credentials and pricing for {config.title}.</p>
                <input
                  type="email"
                  required
                  value={demoEmail}
                  onChange={(e) => setDemoEmail(e.target.value)}
                  placeholder="cto@organization.in"
                  className="w-full px-4 py-2.5 border border-slate-200 rounded-xl text-sm outline-none focus:border-slate-900"
                />
                <button type="submit" className="w-full py-3 bg-slate-900 text-white rounded-xl text-xs font-bold uppercase tracking-wider">
                  Submit Deployment Request
                </button>
              </form>
            )}
          </div>
        </div>
      )}
    </div>
  );
};
