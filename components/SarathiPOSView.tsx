
import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  ArrowLeftIcon, ReceiptIcon, ShoppingBagIcon, 
  LayoutIcon, UsersIcon, FileTextIcon, 
  TrendingUpIcon, CreditCardIcon, PlusIcon,
  SearchIcon, Trash2Icon, CheckCircleIcon,
  ZapIcon, StarIcon, ActivityIcon, BoxIcon,
  SettingsIcon, MonitorIcon
} from './icons';

interface Product {
  id: string;
  name: string;
  category: string;
  price: number;
  stock: number;
}

interface CartItem extends Product {
  quantity: number;
}

const mockProducts: Product[] = [
  { id: '1', name: 'Premium Coffee Bean', category: 'Beverages', price: 450, stock: 25 },
  { id: '2', name: 'Organic Green Tea', category: 'Beverages', price: 120, stock: 50 },
  { id: '3', name: 'Artisan Sourdough', category: 'Bakery', price: 85, stock: 15 },
  { id: '4', name: 'Classic Croissant', category: 'Bakery', price: 65, stock: 30 },
  { id: '5', name: 'Espresso Machine Cleaner', category: 'Maintenance', price: 1200, stock: 5 },
  { id: '6', name: 'Milk Frother', category: 'Equipment', price: 2500, stock: 8 },
];

export const SarathiPOSView: React.FC<{ onBack: () => void }> = ({ onBack }) => {
  const [activeTab, setActiveTab] = useState<'billing' | 'inventory' | 'reports'>('billing');
  const [cart, setCart] = useState<CartItem[]>([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [showInvoice, setShowInvoice] = useState(false);

  const filteredProducts = mockProducts.filter(p => 
    p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    p.category.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const addToCart = (product: Product) => {
    setCart(prev => {
      const existing = prev.find(item => item.id === product.id);
      if (existing) {
        return prev.map(item => 
          item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item
        );
      }
      return [...prev, { ...product, quantity: 1 }];
    });
  };

  const removeFromCart = (productId: string) => {
    setCart(prev => prev.filter(item => item.id !== productId));
  };

  const updateQuantity = (productId: string, delta: number) => {
    setCart(prev => prev.map(item => {
      if (item.id === productId) {
        const newQty = Math.max(1, item.quantity + delta);
        return { ...item, quantity: newQty };
      }
      return item;
    }));
  };

  const totalAmount = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
  const taxAmount = totalAmount * 0.18; // 18% GST mock
  const grandTotal = totalAmount + taxAmount;

  return (
    <div className="min-h-screen bg-[#07090d] text-white pt-24 pb-12 px-6">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <header className="flex flex-col md:flex-row items-center justify-between mb-12 gap-6">
          <div className="flex items-center gap-6">
            <button 
              onClick={onBack}
              className="p-3 bg-white/5 rounded-2xl hover:bg-white/10 transition-colors border border-white/10"
            >
              <ArrowLeftIcon className="w-6 h-6" />
            </button>
            <div>
              <h1 className="text-3xl font-black italic uppercase tracking-tighter text-white">SARATHI POS</h1>
              <span className="text-[10px] font-black uppercase tracking-[0.3em] text-emerald-500">Enterprise Point of Sale v2.4</span>
            </div>
          </div>

          <nav className="flex bg-white/5 p-1 rounded-2xl border border-white/10">
             {[
               { id: 'billing', label: 'Billing', icon: ReceiptIcon },
               { id: 'inventory', label: 'Inventory', icon: BoxIcon },
               { id: 'reports', label: 'Reports', icon: TrendingUpIcon }
             ].map(tab => (
               <button
                 key={tab.id}
                 onClick={() => setActiveTab(tab.id as any)}
                 className={`flex items-center gap-3 px-6 py-3 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all ${
                   activeTab === tab.id 
                    ? 'bg-emerald-600 text-white shadow-lg shadow-emerald-600/20' 
                    : 'text-slate-500 hover:text-white'
                 }`}
               >
                 <tab.icon className="w-4 h-4" />
                 {tab.label}
               </button>
             ))}
          </nav>
        </header>

        <AnimatePresence mode="wait">
          {activeTab === 'billing' && (
            <motion.div 
              key="billing"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="grid grid-cols-1 lg:grid-cols-3 gap-8"
            >
              {/* Product Selection */}
              <div className="lg:col-span-2 space-y-8">
                <div className="bg-white/5 border border-white/10 rounded-[2.5rem] p-8">
                  <div className="flex items-center gap-4 mb-8">
                    <SearchIcon className="w-6 h-6 text-slate-500" />
                    <input 
                      type="text" 
                      placeholder="Search items by name or category..." 
                      className="bg-transparent border-none focus:ring-0 text-xl font-bold w-full text-white placeholder:text-slate-600"
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                    />
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {filteredProducts.map(product => (
                      <button
                        key={product.id}
                        onClick={() => addToCart(product)}
                        className="group flex items-center justify-between p-6 bg-white/[0.03] border border-white/5 rounded-2xl hover:bg-white/[0.07] hover:border-emerald-500/30 transition-all text-left"
                      >
                        <div>
                          <h4 className="text-sm font-black text-white uppercase italic mb-1">{product.name}</h4>
                          <span className="text-[9px] font-bold text-slate-500 uppercase tracking-widest">{product.category}</span>
                        </div>
                        <div className="text-right">
                          <div className="text-lg font-black text-emerald-400">₹{product.price}</div>
                          <div className="text-[8px] font-bold text-slate-600 uppercase">Stock: {product.stock}</div>
                        </div>
                      </button>
                    ))}
                  </div>
                </div>

                {/* Quick Actions */}
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                   {[
                     { label: 'Table selection', icon: LayoutIcon, color: 'text-amber-500' },
                     { label: 'Split Bill', icon: ZapIcon, color: 'text-indigo-500' },
                     { label: 'Customer Info', icon: UsersIcon, color: 'text-emerald-500' },
                     { label: 'Add Custom Item', icon: PlusIcon, color: 'text-rose-500' }
                   ].map((action, i) => (
                     <button key={i} className="p-6 bg-white/5 border border-white/10 rounded-2xl flex flex-col items-center text-center gap-3 hover:bg-white/10 transition-colors">
                       <action.icon className={`w-6 h-6 ${action.color}`} />
                       <span className="text-[9px] font-black uppercase tracking-widest text-slate-400">{action.label}</span>
                     </button>
                   ))}
                </div>
              </div>

              {/* Cart / Invoice Prevew */}
              <div className="lg:col-span-1">
                <div className="bg-[#0c1015] border border-white/10 rounded-[3rem] p-10 h-full flex flex-col shadow-2xl relative overflow-hidden">
                  <div className="absolute top-0 right-0 w-32 h-32 bg-emerald-500/5 blur-3xl rounded-full translate-x-10 -translate-y-10"></div>
                  
                  <div className="flex items-center justify-between mb-10 relative z-10">
                    <h3 className="text-xl font-black uppercase italic text-white flex items-center gap-3">
                      <ShoppingBagIcon className="w-5 h-5 text-emerald-500" />
                      Checkout
                    </h3>
                    <span className="text-[10px] font-bold text-slate-500 uppercase">#{Math.floor(1000 + Math.random() * 9000)}</span>
                  </div>

                  <div className="flex-grow space-y-6 overflow-y-auto no-scrollbar mb-8 pr-2">
                    {cart.length === 0 ? (
                      <div className="flex flex-col items-center justify-center h-48 opacity-20">
                        <ShoppingBagIcon className="w-16 h-16 mb-4" />
                        <p className="text-[10px] font-black uppercase tracking-widest">Cart is empty</p>
                      </div>
                    ) : (
                      cart.map(item => (
                        <div key={item.id} className="flex justify-between items-start group">
                          <div className="space-y-1">
                            <h4 className="text-xs font-black text-white uppercase italic">{item.name}</h4>
                            <div className="flex items-center gap-3">
                              <button onClick={() => updateQuantity(item.id, -1)} className="text-slate-500 hover:text-white transition-colors">-</button>
                              <span className="text-[10px] font-bold text-emerald-500">{item.quantity}</span>
                              <button onClick={() => updateQuantity(item.id, 1)} className="text-slate-500 hover:text-white transition-colors">+</button>
                            </div>
                          </div>
                          <div className="text-right">
                             <div className="text-xs font-black text-white">₹{item.price * item.quantity}</div>
                             <button onClick={() => removeFromCart(item.id)} className="text-[9px] font-bold text-rose-500 uppercase opacity-0 group-hover:opacity-100 transition-opacity">Remove</button>
                          </div>
                        </div>
                      ))
                    )}
                  </div>

                  <div className="pt-8 border-t border-white/10 space-y-3 relative z-10">
                    <div className="flex justify-between text-[11px] font-bold text-slate-400 uppercase tracking-widest">
                      <span>Subtotal</span>
                      <span>₹{totalAmount}</span>
                    </div>
                    <div className="flex justify-between text-[11px] font-bold text-slate-400 uppercase tracking-widest">
                      <span>GST (18%)</span>
                      <span>₹{taxAmount.toFixed(2)}</span>
                    </div>
                    <div className="flex justify-between text-2xl font-black text-white uppercase italic pt-4">
                      <span>Grand Total</span>
                      <span className="text-emerald-500">₹{grandTotal.toFixed(2)}</span>
                    </div>
                  </div>

                  <button 
                    disabled={cart.length === 0}
                    className="w-full mt-10 py-6 bg-emerald-600 text-white rounded-2xl font-black uppercase text-xs tracking-widest shadow-xl shadow-emerald-600/20 hover:bg-emerald-500 hover:scale-[1.02] active:scale-[0.98] transition-all disabled:opacity-20 disabled:grayscale"
                  >
                    Generate Invoice
                  </button>
                </div>
              </div>
            </motion.div>
          )}

          {activeTab === 'inventory' && (
            <motion.div 
              key="inventory"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="space-y-8"
            >
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {[
                  { label: 'Low Stock Alerts', val: '4 Items', icon: ActivityIcon, color: 'text-amber-500' },
                  { label: 'Total Inventory Value', val: '₹1.2L', icon: TrendingUpIcon, color: 'text-emerald-500' },
                  { label: 'Pending Orders', val: '12', icon: FileTextIcon, color: 'text-indigo-500' }
                ].map((stat, i) => (
                  <div key={i} className="p-8 bg-white/5 border border-white/10 rounded-[2rem] flex items-center gap-6">
                    <div className="w-14 h-14 bg-white/5 rounded-2xl flex items-center justify-center text-white border border-white/10">
                      <stat.icon className={`w-7 h-7 ${stat.color}`} />
                    </div>
                    <div>
                      <div className="text-[10px] font-black text-slate-500 uppercase tracking-widest mb-1">{stat.label}</div>
                      <div className="text-2xl font-black text-white uppercase italic">{stat.val}</div>
                    </div>
                  </div>
                ))}
              </div>

              <div className="bg-white/5 border border-white/10 rounded-[2.5rem] overflow-hidden">
                <table className="w-full text-left">
                  <thead className="bg-white/5">
                    <tr>
                      <th className="px-10 py-6 text-[10px] font-black uppercase tracking-widest text-slate-500">Product Name</th>
                      <th className="px-10 py-6 text-[10px] font-black uppercase tracking-widest text-slate-500">Category</th>
                      <th className="px-10 py-6 text-[10px] font-black uppercase tracking-widest text-slate-500">Price (Unit)</th>
                      <th className="px-10 py-6 text-[10px] font-black uppercase tracking-widest text-slate-500">Stock Level</th>
                      <th className="px-10 py-6 text-[10px] font-black uppercase tracking-widest text-slate-500">Status</th>
                    </tr>
                  </thead>
                  <tbody>
                    {mockProducts.map((p, i) => (
                      <tr key={i} className="border-t border-white/5 hover:bg-white/[0.02] transition-colors">
                        <td className="px-10 py-6 text-sm font-black text-white uppercase italic">{p.name}</td>
                        <td className="px-10 py-6 text-[10px] font-bold text-slate-400 uppercase tracking-widest">{p.category}</td>
                        <td className="px-10 py-6 text-sm font-black text-emerald-500">₹{p.price}</td>
                        <td className="px-10 py-6 text-sm font-black text-white">{p.stock}</td>
                        <td className="px-10 py-6">
                          <span className={`px-4 py-1.5 rounded-full text-[9px] font-black uppercase tracking-widest ${
                            p.stock < 10 ? 'bg-amber-500/10 text-amber-500 border border-amber-500/20' : 'bg-emerald-500/10 text-emerald-500 border border-emerald-500/20'
                          }`}>
                            {p.stock < 10 ? 'Low Stock' : 'Optimized'}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </motion.div>
          )}

          {activeTab === 'reports' && (
            <motion.div 
              key="reports"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="grid grid-cols-1 md:grid-cols-2 gap-8"
            >
              <div className="bg-white/5 border border-white/10 rounded-[2.5rem] p-10 md:col-span-2">
                 <div className="flex items-center justify-between mb-12">
                   <div>
                     <h3 className="text-2xl font-black uppercase italic text-white mb-2">Revenue Growth</h3>
                     <span className="text-[10px] font-bold text-emerald-500 uppercase tracking-[0.2em]">Aggregate sales index last 30 days</span>
                   </div>
                   <div className="text-right">
                     <div className="text-4xl font-black text-white italic tracking-tighter">₹4.82L</div>
                     <div className="text-[10px] font-bold text-emerald-500 uppercase mt-1">▲ 14.2% Month-over-Month</div>
                   </div>
                 </div>

                 <div className="flex gap-4 items-end h-64">
                   {[40, 65, 30, 85, 45, 90, 55, 75, 40, 60, 95, 70].map((h, i) => (
                     <div key={i} className="flex-grow bg-white/5 rounded-t-xl relative group overflow-hidden">
                       <motion.div 
                         initial={{ height: 0 }}
                         animate={{ height: `${h}%` }}
                         transition={{ delay: i * 0.05, duration: 0.8 }}
                         className="absolute bottom-0 left-0 right-0 bg-emerald-500/40 group-hover:bg-emerald-500 transition-colors"
                       />
                     </div>
                   ))}
                 </div>
              </div>

              <div className="bg-white/5 border border-white/10 rounded-[2.5rem] p-10">
                 <h4 className="text-[11px] font-black text-slate-500 uppercase tracking-widest mb-8 flex items-center gap-3">
                   <CreditCardIcon className="w-5 h-5 text-indigo-500" />
                   Payment Mode Distribution
                 </h4>
                 <div className="space-y-6">
                   {[
                     { label: 'UPI Payments', val: '65%', color: 'bg-emerald-500' },
                     { label: 'Card Swipes', val: '25%', color: 'bg-indigo-500' },
                     { label: 'Cash Transactions', val: '10%', color: 'bg-slate-500' }
                   ].map((mode, i) => (
                     <div key={i} className="space-y-2">
                       <div className="flex justify-between text-[10px] font-black uppercase tracking-widest text-slate-400">
                         <span>{mode.label}</span>
                         <span>{mode.val}</span>
                       </div>
                       <div className="h-1.5 bg-white/5 rounded-full overflow-hidden">
                         <div className={`h-full ${mode.color}`} style={{ width: mode.val }}></div>
                       </div>
                     </div>
                   ))}
                 </div>
              </div>

              <div className="bg-white/5 border border-white/10 rounded-[2.5rem] p-10">
                <h4 className="text-[11px] font-black text-slate-500 uppercase tracking-widest mb-8 flex items-center gap-3">
                   <StarIcon className="w-5 h-5 text-amber-500" />
                   Best Selling Categories
                 </h4>
                 <div className="grid grid-cols-2 gap-4">
                    {[
                      { label: 'Beverages', plays: '1,240', accent: 'border-emerald-500/30' },
                      { label: 'Bakery', plays: '850', accent: 'border-amber-500/30' },
                      { label: 'Equipment', plays: '42', accent: 'border-indigo-500/30' },
                      { label: 'Service', plays: '156', accent: 'border-rose-500/30' }
                    ].map((cat, i) => (
                      <div key={i} className={`p-6 bg-white/5 rounded-2xl border ${cat.accent} flex flex-col justify-center`}>
                        <div className="text-xl font-black text-white italic">{cat.plays}</div>
                        <div className="text-[9px] font-black text-slate-500 uppercase tracking-widest mt-1">{cat.label}</div>
                      </div>
                    ))}
                 </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Matrix Backdrop Elements */}
      <div className="fixed inset-0 pointer-events-none -z-10 opacity-5">
         <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-emerald-600/10 blur-[150px] rounded-full"></div>
         <div className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-indigo-600/10 blur-[150px] rounded-full"></div>
      </div>
    </div>
  );
};
