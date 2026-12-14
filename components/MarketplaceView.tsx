import React, { useState, useEffect } from 'react';
import {
  ShoppingBagIcon, GiftIcon, StarIcon, CheckCircleIcon,
  BuildingIcon, BriefcaseIcon, TruckIcon, HomeIcon, ReceiptIcon,
  MessageSquareIcon, GlobeIcon, ServerIcon, CreditCardIcon,
  SparklesIcon, RobotIcon, CodeIcon, WrenchScrewdriverIcon, MegaphoneIcon,
  XIcon, Trash2Icon, DownloadIcon
} from './icons';

type Category = 'all' | 'bundles' | 'saas' | 'tools';

interface Deal {
  id: string;
  title: string;
  description: string;
  icon: React.ElementType;
  price: string;
  priceInr: number;
  originalPrice: string;
  discount: string;
  rating: number;
  reviews: number;
  category: Category;
  tags: string[];
  accent: string;
}

interface OrderRecord {
  orderId: string;
  buyerName: string;
  buyerEmail: string;
  items: { id: string; title: string; price: string; qty: number; subtotalInr: number }[];
  totalInr: number;
  createdAt: string;
}

const DEALS: Deal[] = [
  { id: 'db-1', title: 'Ultimate Event Management Package', description: 'Comprehensive toolkit for event planners with vendor management and guest coordinators.', icon: ShoppingBagIcon, price: '₹14,999', priceInr: 14999, originalPrice: '₹45,000', discount: '66% OFF', rating: 4.9, reviews: 245, category: 'bundles', tags: ['Events', 'Professional', 'Toolkit'], accent: 'bg-indigo-600' },
  { id: 'db-2', title: 'Ultimate Marketing Toolkit', description: 'Complete marketing bundle with campaign frameworks, email templates, and CRO guides.', icon: MegaphoneIcon, price: '₹9,999', priceInr: 9999, originalPrice: '₹30,000', discount: 'Member Saving', rating: 4.8, reviews: 189, category: 'bundles', tags: ['Marketing', 'Branding', 'Growth'], accent: 'bg-rose-600' },
  { id: 'db-3', title: 'Engineering Toolkit Mega Bundle', description: 'Collection of engineering templates, technical specs, and project management frameworks.', icon: WrenchScrewdriverIcon, price: '₹19,999', priceInr: 19999, originalPrice: '₹60,000', discount: 'Mega Deal', rating: 4.7, reviews: 156, category: 'bundles', tags: ['Engineering', 'Design', 'Technical'], accent: 'bg-blue-600' },
  { id: 'db-4', title: 'Real Estate Business Success Toolkit', description: 'Property management scripts, sales CRM pipelines, and agent workflow templates.', icon: HomeIcon, price: '₹12,499', priceInr: 12499, originalPrice: '₹40,000', discount: 'Success Pack', rating: 4.9, reviews: 312, category: 'bundles', tags: ['Real Estate', 'CRM', 'Sales'], accent: 'bg-emerald-600' },
  { id: 'db-5', title: 'The Ultimate Mega Coding Bundle', description: '100+ production templates, landing pages, and full-stack starter kits.', icon: CodeIcon, price: '₹29,999', priceInr: 29999, originalPrice: '₹95,000', discount: 'Source Access', rating: 5.0, reviews: 428, category: 'bundles', tags: ['Coding', 'Development', 'Full-Stack'], accent: 'bg-slate-800' },
  { id: '1', title: 'EduSmart Enterprise Bundle', description: 'Complete School Management System + Transport Tracking + Library Module.', icon: BuildingIcon, price: '₹24,999', priceInr: 24999, originalPrice: '₹85,000', discount: '70% OFF', rating: 4.9, reviews: 128, category: 'bundles', tags: ['ERP', 'Transport', 'LTD'], accent: 'bg-orange-500' },
  { id: '2', title: 'MediCare HMIS Suite', description: 'Integrated Hospital Management System including OPD, IPD, Pharmacy, and Lab modules.', icon: BriefcaseIcon, price: '₹35,000', priceInr: 35000, originalPrice: '₹1,20,000', discount: 'Lifetime Deal', rating: 4.8, reviews: 84, category: 'saas', tags: ['Health', 'Compliance', 'Secure'], accent: 'bg-red-500' },
  { id: '3', title: 'FleetTrack Pro License', description: 'GPS telemetry & fleet dispatch dashboard source code ready for logistics teams.', icon: TruckIcon, price: '₹24,500', priceInr: 24500, originalPrice: '₹82,000', discount: 'Save 70%', rating: 4.7, reviews: 56, category: 'tools', tags: ['Source Code', 'GPS', 'Logistics'], accent: 'bg-slate-600' },
  { id: '4', title: 'Real Estate Portal Script', description: 'Launch your own property listing portal with Agent and Admin dashboards.', icon: HomeIcon, price: '₹12,200', priceInr: 12200, originalPrice: '₹41,000', discount: 'Hot Deal', rating: 4.6, reviews: 42, category: 'tools', tags: ['Portal', 'Listings', 'Property'], accent: 'bg-emerald-600' },
  { id: '5', title: 'Vyapar POS Billing', description: 'GST-ready billing software for retail shops with inventory and barcode support.', icon: ReceiptIcon, price: '₹4,999', priceInr: 4999, originalPrice: '₹12,000', discount: 'Annual', rating: 4.9, reviews: 310, category: 'saas', tags: ['GST', 'Retail', 'Billing'], accent: 'bg-green-600' },
  { id: '6', title: 'BulkBlast SMS Gateway', description: 'Enterprise SMS dispatch engine with template management and REST API access.', icon: MessageSquareIcon, price: '₹8,200', priceInr: 8200, originalPrice: '₹24,000', discount: 'One-Time', rating: 4.5, reviews: 28, category: 'tools', tags: ['Marketing', 'API', 'Communication'], accent: 'bg-blue-500' },
  { id: '7', title: 'Startup Launchpad Bundle', description: 'Cloud hosting credits, domain setup toolkit, and responsive launch templates.', icon: GlobeIcon, price: '₹3,999', priceInr: 3999, originalPrice: '₹15,000', discount: 'Essential', rating: 4.8, reviews: 215, category: 'bundles', tags: ['Hosting', 'Domain', 'Web'], accent: 'bg-indigo-500' },
  { id: '8', title: 'Yantra Chatbot Builder', description: 'No-code omnichannel chatbot builder for WhatsApp, Web, and Support desks.', icon: RobotIcon, price: '₹39,999', priceInr: 39999, originalPrice: '₹1,25,000', discount: 'Source Code', rating: 4.9, reviews: 67, category: 'tools', tags: ['AI', 'Chatbot', 'No-Code'], accent: 'bg-purple-600' },
  { id: '9', title: 'FinTech Payment Suite', description: 'Checkout orchestration starter supporting UPI, Cards, and Netbanking.', icon: CreditCardIcon, price: '₹16,500', priceInr: 16500, originalPrice: '₹49,000', discount: 'Secure', rating: 4.7, reviews: 34, category: 'tools', tags: ['Finance', 'Payments', 'Security'], accent: 'bg-teal-600' },
  { id: '10', title: 'ChitraShala AI Art Engine', description: 'Self-hosted image studio frontend wired for modern generative AI APIs.', icon: SparklesIcon, price: '₹28,900', priceInr: 28900, originalPrice: '₹74,000', discount: 'Trending', rating: 4.8, reviews: 92, category: 'tools', tags: ['AI', 'Art', 'Generator'], accent: 'bg-fuchsia-600' }
];

const ORDERS_KEY = 'bharatcloud_marketplace_orders_v1';

export const MarketplaceView: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState<Category>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [cart, setCart] = useState<Record<string, number>>({});
  const [checkoutOpen, setCheckoutOpen] = useState(false);
  const [buyerName, setBuyerName] = useState('');
  const [buyerEmail, setBuyerEmail] = useState('');
  const [checkoutError, setCheckoutError] = useState<string | null>(null);
  const [completedOrder, setCompletedOrder] = useState<OrderRecord | null>(null);
  const [orders, setOrders] = useState<OrderRecord[]>(() => {
    try {
      const saved = localStorage.getItem(ORDERS_KEY);
      if (saved) return JSON.parse(saved);
    } catch {
      // ignore
    }
    return [];
  });

  useEffect(() => {
    try {
      localStorage.setItem(ORDERS_KEY, JSON.stringify(orders));
    } catch {
      // ignore
    }
  }, [orders]);

  const filteredDeals = DEALS.filter((deal) => {
    const matchesCategory = activeCategory === 'all' || deal.category === activeCategory;
    const matchesSearch =
      deal.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      deal.description.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const cartItems = Object.entries(cart)
    .map(([id, qty]) => {
      const deal = DEALS.find((d) => d.id === id);
      return deal && qty > 0 ? { deal, qty } : null;
    })
    .filter((x): x is { deal: Deal; qty: number } => Boolean(x));

  const cartCount = cartItems.reduce((acc, item) => acc + item.qty, 0);
  const cartTotal = cartItems.reduce((acc, item) => acc + item.deal.priceInr * item.qty, 0);

  const addToCart = (deal: Deal, openCheckout = false) => {
    setCart((prev) => ({ ...prev, [deal.id]: (prev[deal.id] || 0) + 1 }));
    setCompletedOrder(null);
    if (openCheckout) setCheckoutOpen(true);
  };

  const removeFromCart = (id: string) => {
    setCart((prev) => {
      const next = { ...prev };
      delete next[id];
      return next;
    });
  };

  const handlePlaceOrder = (e: React.FormEvent) => {
    e.preventDefault();
    if (!buyerName.trim() || !/\S+@\S+\.\S+/.test(buyerEmail)) {
      setCheckoutError('Enter a valid name and email address to generate your invoice.');
      return;
    }
    if (cartItems.length === 0) return;

    setCheckoutError(null);
    const order: OrderRecord = {
      orderId: `ORD-${Date.now().toString().slice(-6)}`,
      buyerName: buyerName.trim(),
      buyerEmail: buyerEmail.trim(),
      items: cartItems.map((c) => ({
        id: c.deal.id,
        title: c.deal.title,
        price: c.deal.price,
        qty: c.qty,
        subtotalInr: c.deal.priceInr * c.qty,
      })),
      totalInr: cartTotal,
      createdAt: new Date().toLocaleString(),
    };

    setOrders((prev) => [order, ...prev]);
    setCompletedOrder(order);
    setCart({});
  };

  const downloadInvoice = (order: OrderRecord) => {
    const text = [
      'BHARATCLOUDAI MARKETPLACE TAX INVOICE',
      `Order ID: ${order.orderId}`,
      `Date: ${order.createdAt}`,
      `Billed To: ${order.buyerName} (${order.buyerEmail})`,
      '----------------------------------------',
      ...order.items.map((i) => `${i.title} x${i.qty} — ₹${i.subtotalInr.toLocaleString('en-IN')}`),
      '----------------------------------------',
      `Total Paid: ₹${order.totalInr.toLocaleString('en-IN')}`,
    ].join('\n');

    const blob = new Blob([text], { type: 'text/plain;charset=utf-8' });
    const link = document.createElement('a');
    link.href = URL.createObjectURL(blob);
    link.download = `${order.orderId}-invoice.txt`;
    link.click();
    URL.revokeObjectURL(link.href);
  };

  return (
    <div className="flex-grow flex flex-col h-full bg-app overflow-hidden">
      <header className="flex-shrink-0 bg-surface border-b border-border-primary p-6 md:p-8">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
          <div className="flex items-center space-x-4">
            <div className="p-3 rounded-[1.5rem] bg-gradient-to-br from-pink-500 to-rose-600 shadow-lg">
              <ShoppingBagIcon className="w-8 h-8 text-white" />
            </div>
            <div>
              <h1 className="text-3xl md:text-4xl font-black text-primary tracking-tight">App Marketplace</h1>
              <p className="text-secondary text-sm font-medium mt-1">Exclusive Software Bundles & Instant Invoice Checkout</p>
            </div>
          </div>

          <div className="flex items-center gap-3 w-full md:w-auto">
            <input
              type="text"
              placeholder="Search deals..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="flex-grow md:w-72 bg-app border border-border-secondary rounded-2xl py-2.5 px-4 text-sm font-bold focus:outline-none focus:ring-2 focus:ring-accent"
            />
            <button
              onClick={() => {
                setCompletedOrder(null);
                setCheckoutOpen(true);
              }}
              className="px-4 py-2.5 bg-primary text-white rounded-2xl font-bold text-xs uppercase tracking-wider flex items-center gap-2 shrink-0"
            >
              <ShoppingBagIcon className="w-4 h-4" />
              Cart ({cartCount})
            </button>
          </div>
        </div>
      </header>

      <main className="flex-grow overflow-y-auto p-6 md:p-8 custom-scrollbar">
        <div className="max-w-7xl mx-auto">
          <div className="flex gap-4 mb-8 overflow-x-auto pb-2">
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
                    ? 'bg-primary text-white shadow-lg'
                    : 'bg-surface text-secondary border border-border-primary hover:bg-white'
                }`}
              >
                {cat.icon && <cat.icon className={`w-4 h-4 mr-2 ${activeCategory === cat.id ? 'text-white' : 'text-accent'}`} />}
                {cat.label}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
            {filteredDeals.map((deal) => (
              <div key={deal.id} className="group bg-surface rounded-[2rem] border border-border-primary overflow-hidden hover:shadow-xl transition-all flex flex-col h-full">
                <div className={`h-32 ${deal.accent} relative flex items-center justify-center`}>
                  <deal.icon className="w-16 h-16 text-white relative z-10" />
                  <div className="absolute top-4 right-4 bg-white/20 backdrop-blur-md px-3 py-1 rounded-full text-white text-[10px] font-black uppercase">
                    {deal.discount}
                  </div>
                </div>

                <div className="p-6 flex-grow flex flex-col">
                  <div className="flex items-center gap-1 mb-2">
                    {[...Array(5)].map((_, i) => (
                      <StarIcon key={i} className={`w-3 h-3 ${i < Math.floor(deal.rating) ? 'text-amber-400' : 'text-slate-200'}`} />
                    ))}
                    <span className="text-xs text-tertiary ml-1">({deal.reviews})</span>
                  </div>
                  <h3 className="text-lg font-bold text-primary mb-2 leading-tight">{deal.title}</h3>
                  <p className="text-xs text-secondary mb-6 line-clamp-3 leading-relaxed">{deal.description}</p>

                  <div className="mt-auto">
                    <div className="flex items-end gap-2 mb-4">
                      <span className="text-2xl font-black text-primary">{deal.price}</span>
                      <span className="text-sm text-tertiary line-through font-medium mb-1">{deal.originalPrice}</span>
                    </div>
                    <button
                      onClick={() => addToCart(deal, true)}
                      className="w-full py-3 bg-app hover:bg-primary text-primary hover:text-white border border-border-secondary rounded-xl font-bold uppercase text-xs tracking-widest transition-all flex items-center justify-center gap-2"
                    >
                      <ShoppingBagIcon className="w-4 h-4" /> Buy Now
                    </button>
                  </div>
                </div>
                <div className="px-6 py-3 bg-slate-50 border-t border-border-primary flex flex-wrap gap-2">
                  {deal.tags.map((tag) => (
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

      {checkoutOpen && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4" onClick={() => setCheckoutOpen(false)}>
          <div className="bg-surface border border-border-primary rounded-3xl w-full max-w-lg p-6 md:p-8 space-y-5 max-h-[90vh] overflow-y-auto" onClick={(e) => e.stopPropagation()}>
            <div className="flex items-center justify-between border-b border-border-primary pb-4">
              <h2 className="text-xl font-black text-primary">Marketplace Cart & Checkout</h2>
              <button onClick={() => setCheckoutOpen(false)} className="p-1.5 rounded-lg hover:bg-app">
                <XIcon className="w-5 h-5 text-secondary" />
              </button>
            </div>

            {completedOrder ? (
              <div className="text-center space-y-4 py-4">
                <div className="w-16 h-16 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto">
                  <CheckCircleIcon className="w-9 h-9" />
                </div>
                <h3 className="text-xl font-bold text-primary">Order Confirmed ({completedOrder.orderId})</h3>
                <p className="text-sm text-secondary">
                  Invoice for ₹{completedOrder.totalInr.toLocaleString('en-IN')} issued to {completedOrder.buyerEmail}.
                </p>
                <div className="flex justify-center gap-3 pt-2">
                  <button
                    onClick={() => downloadInvoice(completedOrder)}
                    className="px-5 py-2.5 bg-accent text-white rounded-xl font-bold text-xs uppercase flex items-center gap-2"
                  >
                    <DownloadIcon className="w-4 h-4" /> Download Invoice
                  </button>
                  <button onClick={() => setCheckoutOpen(false)} className="px-5 py-2.5 bg-app border border-border-secondary rounded-xl font-bold text-xs uppercase text-primary">
                    Close
                  </button>
                </div>
              </div>
            ) : (
              <>
                {cartItems.length === 0 ? (
                  <p className="text-sm text-secondary py-6 text-center">Your cart is empty. Select any bundle or software tool to purchase.</p>
                ) : (
                  <form onSubmit={handlePlaceOrder} className="space-y-4">
                    <div className="space-y-2 max-h-48 overflow-y-auto">
                      {cartItems.map(({ deal, qty }) => (
                        <div key={deal.id} className="flex items-center justify-between p-3 bg-app rounded-xl border border-border-primary text-sm">
                          <div>
                            <p className="font-bold text-primary">{deal.title}</p>
                            <p className="text-xs text-secondary">{deal.price} × {qty}</p>
                          </div>
                          <button type="button" onClick={() => removeFromCart(deal.id)} className="p-1.5 text-rose-500 hover:bg-rose-50 rounded-lg">
                            <Trash2Icon className="w-4 h-4" />
                          </button>
                        </div>
                      ))}
                    </div>

                    <div className="flex justify-between items-center p-3 bg-slate-50 rounded-xl font-bold text-primary">
                      <span>Order Total</span>
                      <span className="text-lg text-accent">₹{cartTotal.toLocaleString('en-IN')}</span>
                    </div>

                    {checkoutError && <p className="text-xs text-rose-600 font-semibold">{checkoutError}</p>}

                    <input
                      type="text"
                      value={buyerName}
                      onChange={(e) => setBuyerName(e.target.value)}
                      placeholder="Full Name / Company Name"
                      required
                      className="w-full bg-app border border-border-secondary rounded-xl px-4 py-2.5 text-sm text-primary"
                    />
                    <input
                      type="email"
                      value={buyerEmail}
                      onChange={(e) => setBuyerEmail(e.target.value)}
                      placeholder="Billing Email Address"
                      required
                      className="w-full bg-app border border-border-secondary rounded-xl px-4 py-2.5 text-sm text-primary"
                    />
                    <button type="submit" className="w-full py-3 bg-accent hover:bg-accent-hover text-white rounded-xl font-bold text-sm uppercase tracking-wider">
                      Confirm Order & Generate Invoice
                    </button>
                  </form>
                )}

                {orders.length > 0 && (
                  <div className="pt-4 border-t border-border-primary space-y-2">
                    <p className="text-xs font-bold uppercase text-secondary">Past Orders ({orders.length})</p>
                    {orders.slice(0, 3).map((ord) => (
                      <div key={ord.orderId} className="flex items-center justify-between text-xs bg-app p-2.5 rounded-lg">
                        <span>{ord.orderId} • ₹{ord.totalInr.toLocaleString('en-IN')}</span>
                        <button onClick={() => downloadInvoice(ord)} className="text-accent font-bold hover:underline">Invoice</button>
                      </div>
                    ))}
                  </div>
                )}
              </>
            )}
          </div>
        </div>
      )}
    </div>
  );
};
