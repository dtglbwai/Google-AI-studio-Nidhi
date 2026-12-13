
import React, { useState } from 'react';
import { 
    ShoppingBagIcon, GiftIcon, StarIcon, CheckCircleIcon, 
    BuildingIcon, BriefcaseIcon, TruckIcon, HomeIcon, ReceiptIcon, 
    MessageSquareIcon, GlobeIcon, ServerIcon, CreditCardIcon, 
    SparklesIcon, RobotIcon, CodeIcon, WrenchScrewdriverIcon, MegaphoneIcon 
} from './icons';
import { useTranslation } from '../hooks/useTranslation';

type Category = 'all' | 'bundles' | 'saas' | 'tools';

interface Deal {
    id: string;
    title: string;
    description: string;
    icon: React.ElementType;
    price: string;
    originalPrice: string;
    discount: string;
    rating: number;
    reviews: number;
    category: Category;
    tags: string[];
    accent: string;
}

const DEALS: Deal[] = [
    {
        id: 'db-1',
        title: 'Ultimate Event Management Package',
        description: 'Comprehensive toolkit for event planners. Includes planning templates, vendor management, and guest list coordinators.',
        icon: ShoppingBagIcon,
        price: '₹14,999',
        originalPrice: '₹45,000',
        discount: '66% OFF',
        rating: 4.9,
        reviews: 245,
        category: 'bundles',
        tags: ['Events', 'Professional', 'Toolkit'],
        accent: 'bg-indigo-600'
    },
    {
        id: 'db-2',
        title: 'Ultimate Marketing Toolkit',
        description: 'Complete marketing bundle with social media strategies, email templates, and conversion optimization guides.',
        icon: MegaphoneIcon,
        price: '₹9,999',
        originalPrice: '₹30,000',
        discount: 'Member Saving',
        rating: 4.8,
        reviews: 189,
        category: 'bundles',
        tags: ['Marketing', 'Branding', 'Growth'],
        accent: 'bg-rose-600'
    },
    {
        id: 'db-3',
        title: 'Engineering Toolkit Mega Bundle',
        description: 'A massive collection of engineering resources, CAD templates, and project management frameworks.',
        icon: WrenchScrewdriverIcon,
        price: '₹19,999',
        originalPrice: '₹60,000',
        discount: 'Mega Deal',
        rating: 4.7,
        reviews: 156,
        category: 'bundles',
        tags: ['Engineering', 'Design', 'Technical'],
        accent: 'bg-blue-600'
    },
    {
        id: 'db-4',
        title: 'Real Estate Business Success Toolkit',
        description: 'The ultimate bundle for real estate agents and developers. Property management scripts and sales CRM.',
        icon: HomeIcon,
        price: '₹12,499',
        originalPrice: '₹40,000',
        discount: 'Success Pack',
        rating: 4.9,
        reviews: 312,
        category: 'bundles',
        tags: ['Real Estate', 'CRM', 'Sales'],
        accent: 'bg-emerald-600'
    },
    {
        id: 'db-5',
        title: 'The Ultimate Mega Coding Bundle',
        description: '100+ premium scripts, landing pages, and application source codes. Ready for deployment.',
        icon: CodeIcon,
        price: '₹29,999',
        originalPrice: '₹95,000',
        discount: 'Source Access',
        rating: 5.0,
        reviews: 428,
        category: 'bundles',
        tags: ['Coding', 'Development', 'Full-Stack'],
        accent: 'bg-slate-800'
    },
    {
        id: '1',
        title: 'EduSmart Enterprise Bundle',
        description: 'Complete School Management System + Transport Tracking + Library Module. The ultimate solution for modern educational institutions.',
        icon: BuildingIcon,
        price: '₹24,999',
        originalPrice: '₹85,000',
        discount: '70% OFF',
        rating: 4.9,
        reviews: 128,
        category: 'bundles',
        tags: ['ERP', 'Transport', 'LTD'],
        accent: 'bg-orange-500'
    },
    {
        id: '2',
        title: 'MediCare HMIS Suite',
        description: 'Integrated Hospital Management System including OPD, IPD, Pharmacy, and Lab modules. HIPAA compliant.',
        icon: BriefcaseIcon,
        price: '₹35,000',
        originalPrice: '₹1,20,000',
        discount: 'Lifetime Deal',
        rating: 4.8,
        reviews: 84,
        category: 'saas',
        tags: ['Health', 'Compliance', 'Secure'],
        accent: 'bg-red-500'
    },
    {
        id: '3',
        title: 'FleetTrack Pro License',
        description: 'Advanced GPS tracking software source code. White-label ready for your logistics business.',
        icon: TruckIcon,
        price: '$299',
        originalPrice: '$999',
        discount: 'Save $700',
        rating: 4.7,
        reviews: 56,
        category: 'tools',
        tags: ['Source Code', 'GPS', 'Logistics'],
        accent: 'bg-slate-600'
    },
    {
        id: '4',
        title: 'Real Estate Portal Script',
        description: 'Launch your own property listing website like MagicBricks or Zillow. Includes Agent and Admin panels.',
        icon: HomeIcon,
        price: '$149',
        originalPrice: '$499',
        discount: 'Hot Deal',
        rating: 4.6,
        reviews: 42,
        category: 'tools',
        tags: ['PHP', 'Laravel', 'Property'],
        accent: 'bg-emerald-600'
    },
    {
        id: '5',
        title: 'Vyapar POS Billing',
        description: 'GST-ready billing software for retail shops. Inventory management, barcode scanning, and reports.',
        icon: ReceiptIcon,
        price: '₹4,999',
        originalPrice: '₹12,000',
        discount: 'Annual',
        rating: 4.9,
        reviews: 310,
        category: 'saas',
        tags: ['GST', 'Retail', 'Billing'],
        accent: 'bg-green-600'
    },
    {
        id: '6',
        title: 'BulkBlast SMS Gateway',
        description: 'Enterprise-grade SMS gateway software. High throughput, template management, and API access.',
        icon: MessageSquareIcon,
        price: '$99',
        originalPrice: '$299',
        discount: 'One-Time',
        rating: 4.5,
        reviews: 28,
        category: 'tools',
        tags: ['Marketing', 'API', 'Communication'],
        accent: 'bg-blue-500'
    },
    {
        id: '7',
        title: 'Startup Launchpad Bundle',
        description: 'Get Hosting (1 Year), Domain Name, and a Pre-built Website Template in one package.',
        icon: GlobeIcon,
        price: '₹3,999',
        originalPrice: '₹15,000',
        discount: 'Essential',
        rating: 4.8,
        reviews: 215,
        category: 'bundles',
        tags: ['Hosting', 'Domain', 'Web'],
        accent: 'bg-indigo-500'
    },
    {
        id: '8',
        title: 'Yantra Chatbot Builder',
        description: 'No-code chatbot builder source code. Create bots for WhatsApp, Facebook, and Web.',
        icon: RobotIcon,
        price: '$499',
        originalPrice: '$1,500',
        discount: 'Source Code',
        rating: 4.9,
        reviews: 67,
        category: 'tools',
        tags: ['AI', 'Chatbot', 'No-Code'],
        accent: 'bg-purple-600'
    },
    {
        id: '9',
        title: 'FinTech Payment Suite',
        description: 'Secure Payment Gateway integration script supporting UPI, Cards, and Netbanking. PCI-DSS ready.',
        icon: CreditCardIcon,
        price: '$199',
        originalPrice: '$599',
        discount: 'Secure',
        rating: 4.7,
        reviews: 34,
        category: 'tools',
        tags: ['Finance', 'Payments', 'Security'],
        accent: 'bg-teal-600'
    },
    {
        id: '10',
        title: 'ChitraShala AI Art Engine',
        description: 'Self-hosted AI Image Generator script. Connects to Stable Diffusion or DALL-E APIs.',
        icon: SparklesIcon,
        price: '$349',
        originalPrice: '$899',
        discount: 'Trending',
        rating: 4.8,
        reviews: 92,
        category: 'tools',
        tags: ['AI', 'Art', 'Generator'],
        accent: 'bg-fuchsia-600'
    }
];

export const MarketplaceView: React.FC = () => {
    const [activeCategory, setActiveCategory] = useState<Category>('all');
    const [searchQuery, setSearchQuery] = useState('');

    const filteredDeals = DEALS.filter(deal => {
        const matchesCategory = activeCategory === 'all' || deal.category === activeCategory;
        const matchesSearch = deal.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
                              deal.description.toLowerCase().includes(searchQuery.toLowerCase());
        return matchesCategory && matchesSearch;
    });

    const handleBuy = (title: string) => {
        alert(`Redirecting to secure checkout for: ${title}\n(Simulation)`);
    };

    return (
        <div className="flex-grow flex flex-col h-full bg-app overflow-hidden">
            {/* Header */}
            <header className="flex-shrink-0 bg-surface border-b border-border-primary p-6 md:p-8">
                <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
                    <div className="flex items-center space-x-4">
                        <div className="p-3 rounded-[1.5rem] bg-gradient-to-br from-pink-500 to-rose-600 shadow-lg shadow-rose-200">
                            <ShoppingBagIcon className="w-8 h-8 text-white" />
                        </div>
                        <div>
                            <h1 className="text-3xl md:text-4xl font-black text-primary tracking-tight">App Marketplace</h1>
                            <p className="text-secondary text-sm font-medium mt-1">Exclusive Lifetime Deals & Software Bundles</p>
                        </div>
                    </div>
                    
                    <div className="relative w-full md:w-96">
                        <input 
                            type="text" 
                            placeholder="Search deals..." 
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                            className="w-full bg-app border border-border-secondary rounded-2xl py-3 pl-5 pr-12 text-sm font-bold focus:outline-none focus:ring-2 focus:ring-accent shadow-inner"
                        />
                        <div className="absolute right-4 top-1/2 -translate-y-1/2 p-1.5 bg-white rounded-lg shadow-sm">
                            <ShoppingBagIcon className="w-4 h-4 text-tertiary" />
                        </div>
                    </div>
                </div>
            </header>

            {/* Main Content */}
            <main className="flex-grow overflow-y-auto p-6 md:p-8 custom-scrollbar">
                <div className="max-w-7xl mx-auto">
                    {/* Categories */}
                    <div className="flex gap-4 mb-8 overflow-x-auto pb-2 scrollbar-hide">
                        {[
                            { id: 'all', label: 'All Deals' },
                            { id: 'bundles', label: 'Mega Bundles', icon: GiftIcon },
                            { id: 'saas', label: 'SaaS Platforms', icon: ServerIcon },
                            { id: 'tools', label: 'Dev Tools & Scripts', icon: CodeIcon },
                        ].map((cat) => (
                            <button
                                key={cat.id}
                                onClick={() => setActiveCategory(cat.id as Category)}
                                className={`flex items-center whitespace-nowrap px-6 py-3 rounded-2xl text-sm font-black uppercase tracking-wider transition-all ${
                                    activeCategory === cat.id 
                                    ? 'bg-primary text-white shadow-lg transform -translate-y-1' 
                                    : 'bg-surface text-secondary border border-border-primary hover:bg-white hover:shadow-md'
                                }`}
                            >
                                {cat.icon && <cat.icon className={`w-4 h-4 mr-2 ${activeCategory === cat.id ? 'text-white' : 'text-accent'}`} />}
                                {cat.label}
                            </button>
                        ))}
                    </div>

                    {/* Deals Grid */}
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
                        {filteredDeals.map((deal) => (
                            <div key={deal.id} className="group bg-surface rounded-[2rem] border border-border-primary overflow-hidden hover:shadow-2xl transition-all duration-500 hover:-translate-y-2 flex flex-col h-full">
                                {/* Image / Header */}
                                <div className={`h-32 ${deal.accent} relative flex items-center justify-center overflow-hidden`}>
                                    <div className="absolute inset-0 bg-black/10"></div>
                                    <deal.icon className="w-16 h-16 text-white relative z-10 drop-shadow-md transform group-hover:scale-110 transition-transform duration-500" />
                                    <div className="absolute top-4 right-4 bg-white/20 backdrop-blur-md px-3 py-1 rounded-full border border-white/30 text-white text-[10px] font-black uppercase tracking-widest">
                                        {deal.discount}
                                    </div>
                                </div>

                                {/* Content */}
                                <div className="p-6 flex-grow flex flex-col">
                                    <div className="flex items-center gap-1 mb-2">
                                        {[...Array(5)].map((_, i) => (
                                            <StarIcon key={i} className={`w-3 h-3 ${i < Math.floor(deal.rating) ? 'text-amber-400' : 'text-slate-200'}`} />
                                        ))}
                                        <span className="text-xs text-tertiary ml-1">({deal.reviews})</span>
                                    </div>
                                    <h3 className="text-lg font-bold text-primary mb-2 leading-tight group-hover:text-accent transition-colors">{deal.title}</h3>
                                    <p className="text-xs text-secondary mb-6 line-clamp-3 leading-relaxed">{deal.description}</p>
                                    
                                    <div className="mt-auto">
                                        <div className="flex items-end gap-2 mb-4">
                                            <span className="text-2xl font-black text-primary">{deal.price}</span>
                                            <span className="text-sm text-tertiary line-through font-medium mb-1">{deal.originalPrice}</span>
                                        </div>
                                        <button 
                                            onClick={() => handleBuy(deal.title)}
                                            className="w-full py-3 bg-app hover:bg-primary text-primary hover:text-white border border-border-secondary rounded-xl font-bold uppercase text-xs tracking-widest transition-all flex items-center justify-center gap-2 group-hover:bg-primary group-hover:text-white"
                                        >
                                            <ShoppingBagIcon className="w-4 h-4" /> Get Deal
                                        </button>
                                    </div>
                                </div>
                                <div className="px-6 py-3 bg-slate-50 border-t border-border-primary flex flex-wrap gap-2">
                                    {deal.tags.map(tag => (
                                        <span key={tag} className="text-[9px] font-bold text-secondary uppercase bg-white border border-border-secondary px-2 py-1 rounded-md">
                                            {tag}
                                        </span>
                                    ))}
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </main>
        </div>
    );
};
