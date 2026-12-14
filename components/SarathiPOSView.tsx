import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  ArrowLeftIcon, ReceiptIcon, ShoppingBagIcon,
  LayoutIcon, UsersIcon, FileTextIcon,
  TrendingUpIcon, CreditCardIcon, PlusIcon,
  SearchIcon, CheckCircleIcon,
  ZapIcon, ActivityIcon, BoxIcon, DownloadIcon, XIcon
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

interface PosOrder {
  id: string;
  customer: string;
  table: string;
  items: CartItem[];
  subtotal: number;
  gst: number;
  total: number;
  createdAt: string;
}

const initialProducts: Product[] = [
  { id: '1', name: 'Premium Coffee Bean', category: 'Beverages', price: 450, stock: 25 },
  { id: '2', name: 'Organic Green Tea', category: 'Beverages', price: 120, stock: 50 },
  { id: '3', name: 'Artisan Sourdough', category: 'Bakery', price: 85, stock: 15 },
  { id: '4', name: 'Classic Croissant', category: 'Bakery', price: 65, stock: 30 },
  { id: '5', name: 'Espresso Machine Cleaner', category: 'Maintenance', price: 1200, stock: 5 },
  { id: '6', name: 'Milk Frother', category: 'Equipment', price: 2500, stock: 8 },
];

const ORDERS_KEY = 'bharatcloud_sarathi_pos_orders_v1';

export const SarathiPOSView: React.FC<{ onBack: () => void }> = ({ onBack }) => {
  const [activeTab, setActiveTab] = useState<'billing' | 'inventory' | 'reports'>('billing');
  const [products, setProducts] = useState<Product[]>(initialProducts);
  const [cart, setCart] = useState<CartItem[]>([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedTable, setSelectedTable] = useState('Counter / Walk-in');
  const [customerName, setCustomerName] = useState('Walk-in Customer');
  const [splitCount, setSplitCount] = useState(1);
  const [orders, setOrders] = useState<PosOrder[]>(() => {
    try {
      const saved = localStorage.getItem(ORDERS_KEY);
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });
  const [generatedInvoice, setGeneratedInvoice] = useState<PosOrder | null>(null);
  const [showCustomModal, setShowCustomModal] = useState(false);
  const [customName, setCustomName] = useState('');
  const [customPrice, setCustomPrice] = useState('150');

  useEffect(() => {
    try { localStorage.setItem(ORDERS_KEY, JSON.stringify(orders)); } catch {}
  }, [orders]);

  const filteredProducts = products.filter(p =>
    p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    p.category.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const addToCart = (product: Product) => {
    if (product.stock <= 0) return;
    setCart(prev => {
      const existing = prev.find(item => item.id === product.id);
      if (existing) {
        return prev.map(item =>
          item.id === product.id ? { ...item, quantity: Math.min(product.stock, item.quantity + 1) } : item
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
  const taxAmount = totalAmount * 0.18;
  const grandTotal = totalAmount + taxAmount;

  const handleGenerateInvoice = () => {
    if (cart.length === 0) return;
    const order: PosOrder = {
      id: `INV-${Date.now().toString().slice(-6)}`,
      customer: customerName.trim() || 'Walk-in Customer',
      table: selectedTable,
      items: cart,
      subtotal: totalAmount,
      gst: taxAmount,
      total: grandTotal,
      createdAt: new Date().toLocaleString()
    };
    setProducts((prev) =>
      prev.map((p) => {
        const sold = cart.find((c) => c.id === p.id);
        return sold ? { ...p, stock: Math.max(0, p.stock - sold.quantity) } : p;
      })
    );
    setOrders((prev) => [order, ...prev]);
    setGeneratedInvoice(order);
    setCart([]);
  };

  const downloadInvoiceTxt = (inv: PosOrder) => {
    const lines = [
      `SARATHI POS TAX INVOICE (${inv.id})`,
      `Date: ${inv.createdAt}`,
      `Customer: ${inv.customer} | Location: ${inv.table}`,
      `----------------------------------------`,
      ...inv.items.map((it) => `${it.name} x${it.quantity}  =  ₹${(it.price * it.quantity).toFixed(2)}`),
      `----------------------------------------`,
      `Subtotal:    ₹${inv.subtotal.toFixed(2)}`,
      `GST (18%):   ₹${inv.gst.toFixed(2)}`,
      `Grand Total: ₹${inv.total.toFixed(2)}`,
    ];
    const blob = new Blob([lines.join('\n')], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${inv.id}.txt`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleAddCustomProduct = (e: React.FormEvent) => {
    e.preventDefault();
    const price = Number(customPrice);
    if (!customName.trim() || isNaN(price) || price <= 0) return;
    const prod: Product = {
      id: `custom_${Date.now()}`,
      name: customName.trim(),
      category: 'Custom',
      price,
      stock: 50
    };
    setProducts((prev) => [prod, ...prev]);
    addToCart(prod);
    setCustomName('');
    setShowCustomModal(false);
  };

  const totalHistoricalRevenue = orders.reduce((s, o) => s + o.total, 0);

  return (
    <div className="min-h-screen bg-[#07090d] text-white pt-10 pb-12 px-6">
      <div className="max-w-7xl mx-auto">
        <header className="flex flex-col md:flex-row items-center justify-between mb-10 gap-6">
          <div className="flex items-center gap-6">
            <button
              onClick={onBack}
              className="p-3 bg-white/5 rounded-2xl hover:bg-white/10 transition-colors border border-white/10"
            >
              <ArrowLeftIcon className="w-6 h-6" />
            </button>
            <div>
              <h1 className="text-3xl font-black italic uppercase tracking-tighter text-white">SARATHI POS</h1>
              <span className="text-[10px] font-black uppercase tracking-[0.3em] text-emerald-500">Enterprise Point of Sale • GST Enabled</span>
            </div>
          </div>

          <nav className="flex bg-white/5 p-1 rounded-2xl border border-white/10">
            {[
              { id: 'billing', label: 'Billing', icon: ReceiptIcon },
              { id: 'inventory', label: 'Inventory', icon: BoxIcon },
              { id: 'reports', label: `Reports (${orders.length})`, icon: TrendingUpIcon }
            ].map(tab => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id as 'billing' | 'inventory' | 'reports')}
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
              <div className="lg:col-span-2 space-y-6">
                <div className="bg-white/5 border border-white/10 rounded-[2.5rem] p-8">
                  <div className="flex items-center gap-4 mb-8">
                    <SearchIcon className="w-6 h-6 text-slate-500" />
                    <input
                      type="text"
                      placeholder="Search items by name or category..."
                      className="bg-transparent border-none outline-none text-xl font-bold w-full text-white placeholder:text-slate-600"
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                    />
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {filteredProducts.map(product => (
                      <button
                        key={product.id}
                        disabled={product.stock <= 0}
                        onClick={() => addToCart(product)}
                        className="group flex items-center justify-between p-6 bg-white/[0.03] border border-white/5 rounded-2xl hover:bg-white/[0.07] hover:border-emerald-500/30 transition-all text-left disabled:opacity-40"
                      >
                        <div>
                          <h4 className="text-sm font-black text-white uppercase italic mb-1">{product.name}</h4>
                          <span className="text-[9px] font-bold text-slate-500 uppercase tracking-widest">{product.category}</span>
                        </div>
                        <div className="text-right">
                          <div className="text-lg font-black text-emerald-400">₹{product.price}</div>
                          <div className="text-[8px] font-bold text-slate-500 uppercase">Stock: {product.stock}</div>
                        </div>
                      </button>
                    ))}
                  </div>
                </div>

                {/* Working Quick Controls */}
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <div className="p-4 bg-white/5 border border-white/10 rounded-2xl">
                    <label className="flex items-center gap-2 text-[10px] font-black uppercase text-amber-400 mb-2">
                      <LayoutIcon className="w-4 h-4" /> Table / Counter
                    </label>
                    <select
                      value={selectedTable}
                      onChange={(e) => setSelectedTable(e.target.value)}
                      className="w-full bg-black/50 border border-white/10 rounded-xl px-3 py-2 text-xs text-white"
                    >
                      <option>Counter / Walk-in</option>
                      <option>Table 01</option>
                      <option>Table 02</option>
                      <option>Takeaway Delivery</option>
                    </select>
                  </div>
                  <div className="p-4 bg-white/5 border border-white/10 rounded-2xl">
                    <label className="flex items-center gap-2 text-[10px] font-black uppercase text-emerald-400 mb-2">
                      <UsersIcon className="w-4 h-4" /> Customer Name
                    </label>
                    <input
                      type="text"
                      value={customerName}
                      onChange={(e) => setCustomerName(e.target.value)}
                      className="w-full bg-black/50 border border-white/10 rounded-xl px-3 py-2 text-xs text-white outline-none"
                    />
                  </div>
                  <div className="p-4 bg-white/5 border border-white/10 rounded-2xl flex flex-col justify-between">
                    <button
                      onClick={() => setSplitCount((c) => (c >= 4 ? 1 : c + 1))}
                      className="text-left text-[10px] font-black uppercase text-indigo-400 flex items-center gap-2"
                    >
                      <ZapIcon className="w-4 h-4" /> Split Bill: {splitCount}x
                    </button>
                    <button
                      onClick={() => setShowCustomModal(true)}
                      className="mt-2 w-full py-2 bg-rose-600/20 hover:bg-rose-600/30 border border-rose-500/30 rounded-xl text-[10px] font-black uppercase text-rose-300 flex items-center justify-center gap-1"
                    >
                      <PlusIcon className="w-3.5 h-3.5" /> Add Custom Item
                    </button>
                  </div>
                </div>
              </div>

              {/* Cart / Checkout */}
              <div className="lg:col-span-1">
                <div className="bg-[#0c1015] border border-white/10 rounded-[3rem] p-8 h-full flex flex-col shadow-2xl">
                  <div className="flex items-center justify-between mb-8">
                    <h3 className="text-xl font-black uppercase italic text-white flex items-center gap-3">
                      <ShoppingBagIcon className="w-5 h-5 text-emerald-500" />
                      Checkout
                    </h3>
                    <span className="text-[10px] font-bold text-slate-400 uppercase">{selectedTable}</span>
                  </div>

                  <div className="flex-grow space-y-5 overflow-y-auto mb-6 pr-2">
                    {cart.length === 0 ? (
                      <div className="flex flex-col items-center justify-center h-40 opacity-30">
                        <ShoppingBagIcon className="w-12 h-12 mb-3" />
                        <p className="text-[10px] font-black uppercase tracking-widest">Tap any product to add</p>
                      </div>
                    ) : (
                      cart.map(item => (
                        <div key={item.id} className="flex justify-between items-start">
                          <div className="space-y-1">
                            <h4 className="text-xs font-black text-white uppercase italic">{item.name}</h4>
                            <div className="flex items-center gap-3">
                              <button onClick={() => updateQuantity(item.id, -1)} className="px-2 bg-white/10 rounded text-slate-300 hover:text-white">-</button>
                              <span className="text-xs font-bold text-emerald-500">{item.quantity}</span>
                              <button onClick={() => updateQuantity(item.id, 1)} className="px-2 bg-white/10 rounded text-slate-300 hover:text-white">+</button>
                            </div>
                          </div>
                          <div className="text-right">
                            <div className="text-xs font-black text-white">₹{item.price * item.quantity}</div>
                            <button onClick={() => removeFromCart(item.id)} className="text-[9px] font-bold text-rose-500 uppercase">Remove</button>
                          </div>
                        </div>
                      ))
                    )}
                  </div>

                  <div className="pt-6 border-t border-white/10 space-y-2">
                    <div className="flex justify-between text-xs font-bold text-slate-400 uppercase">
                      <span>Subtotal</span>
                      <span>₹{totalAmount.toFixed(2)}</span>
                    </div>
                    <div className="flex justify-between text-xs font-bold text-slate-400 uppercase">
                      <span>GST (18%)</span>
                      <span>₹{taxAmount.toFixed(2)}</span>
                    </div>
                    {splitCount > 1 && (
                      <div className="flex justify-between text-xs font-bold text-indigo-400 uppercase">
                        <span>Per Person ({splitCount}x)</span>
                        <span>₹{(grandTotal / splitCount).toFixed(2)}</span>
                      </div>
                    )}
                    <div className="flex justify-between text-2xl font-black text-white uppercase italic pt-3">
                      <span>Grand Total</span>
                      <span className="text-emerald-500">₹{grandTotal.toFixed(2)}</span>
                    </div>
                  </div>

                  <button
                    disabled={cart.length === 0}
                    onClick={handleGenerateInvoice}
                    className="w-full mt-8 py-5 bg-emerald-600 text-white rounded-2xl font-black uppercase text-xs tracking-widest shadow-xl hover:bg-emerald-500 transition-all disabled:opacity-25"
                  >
                    Generate GST Invoice
                  </button>
                </div>
              </div>
            </motion.div>
          )}

          {activeTab === 'inventory' && (
            <motion.div key="inventory" initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-8">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="p-8 bg-white/5 border border-white/10 rounded-[2rem] flex items-center gap-6">
                  <ActivityIcon className="w-8 h-8 text-amber-500" />
                  <div>
                    <div className="text-[10px] font-black text-slate-500 uppercase">Low Stock Alerts</div>
                    <div className="text-2xl font-black">{products.filter((p) => p.stock < 10).length} Items</div>
                  </div>
                </div>
                <div className="p-8 bg-white/5 border border-white/10 rounded-[2rem] flex items-center gap-6">
                  <TrendingUpIcon className="w-8 h-8 text-emerald-500" />
                  <div>
                    <div className="text-[10px] font-black text-slate-500 uppercase">Stock Value</div>
                    <div className="text-2xl font-black">₹{products.reduce((s, p) => s + p.price * p.stock, 0).toLocaleString()}</div>
                  </div>
                </div>
                <div className="p-8 bg-white/5 border border-white/10 rounded-[2rem] flex items-center gap-6">
                  <FileTextIcon className="w-8 h-8 text-indigo-500" />
                  <div>
                    <div className="text-[10px] font-black text-slate-500 uppercase">Invoices Settled</div>
                    <div className="text-2xl font-black">{orders.length}</div>
                  </div>
                </div>
              </div>

              <div className="bg-white/5 border border-white/10 rounded-[2.5rem] overflow-hidden">
                <table className="w-full text-left">
                  <thead className="bg-white/5">
                    <tr>
                      <th className="px-8 py-5 text-[10px] font-black uppercase text-slate-400">Product</th>
                      <th className="px-8 py-5 text-[10px] font-black uppercase text-slate-400">Category</th>
                      <th className="px-8 py-5 text-[10px] font-black uppercase text-slate-400">Unit Price</th>
                      <th className="px-8 py-5 text-[10px] font-black uppercase text-slate-400">Stock</th>
                      <th className="px-8 py-5 text-[10px] font-black uppercase text-slate-400">Restock</th>
                    </tr>
                  </thead>
                  <tbody>
                    {products.map((p) => (
                      <tr key={p.id} className="border-t border-white/5">
                        <td className="px-8 py-5 text-sm font-black uppercase italic">{p.name}</td>
                        <td className="px-8 py-5 text-xs text-slate-400 uppercase">{p.category}</td>
                        <td className="px-8 py-5 text-sm font-black text-emerald-400">₹{p.price}</td>
                        <td className="px-8 py-5 text-sm font-black">{p.stock}</td>
                        <td className="px-8 py-5">
                          <button
                            onClick={() => setProducts((prev) => prev.map((x) => x.id === p.id ? { ...x, stock: x.stock + 10 } : x))}
                            className="px-3 py-1 bg-white/10 hover:bg-emerald-600 rounded-lg text-[10px] font-bold uppercase"
                          >
                            +10 Stock
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </motion.div>
          )}

          {activeTab === 'reports' && (
            <motion.div key="reports" initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-8">
              <div className="bg-white/5 border border-white/10 rounded-[2.5rem] p-8 flex flex-wrap items-center justify-between gap-4">
                <div>
                  <h3 className="text-2xl font-black uppercase italic">Live Session Sales Ledger</h3>
                  <p className="text-xs text-slate-400">Persisted automatically in browser storage</p>
                </div>
                <div className="text-right">
                  <div className="text-3xl font-black text-emerald-400">₹{totalHistoricalRevenue.toFixed(2)}</div>
                  <div className="text-[10px] uppercase text-slate-400">{orders.length} Settled Bills</div>
                </div>
              </div>

              <div className="space-y-4">
                {orders.length === 0 ? (
                  <div className="p-12 text-center bg-white/5 rounded-3xl text-slate-400 text-sm">
                    No invoices generated yet. Add items in Billing and click Generate GST Invoice.
                  </div>
                ) : (
                  orders.map((ord) => (
                    <div key={ord.id} className="p-6 bg-white/5 border border-white/10 rounded-2xl flex flex-wrap items-center justify-between gap-4">
                      <div>
                        <div className="font-black text-emerald-400">{ord.id} • {ord.customer}</div>
                        <div className="text-xs text-slate-400">{ord.createdAt} • {ord.table} • {ord.items.length} line item(s)</div>
                      </div>
                      <div className="flex items-center gap-4">
                        <span className="text-lg font-black">₹{ord.total.toFixed(2)}</span>
                        <button
                          onClick={() => downloadInvoiceTxt(ord)}
                          className="px-4 py-2 bg-white/10 hover:bg-white/20 rounded-xl text-xs font-bold flex items-center gap-2"
                        >
                          <DownloadIcon className="w-4 h-4" /> Receipt
                        </button>
                      </div>
                    </div>
                  ))
                )}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Invoice Confirmation Modal */}
      {generatedInvoice && (
        <div className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex items-center justify-center p-4" onClick={() => setGeneratedInvoice(null)}>
          <div className="bg-[#0f141c] border border-emerald-500/30 rounded-3xl max-w-md w-full p-8 space-y-5" onClick={(e) => e.stopPropagation()}>
            <div className="flex justify-between items-center">
              <div className="flex items-center gap-3 text-emerald-400 font-black uppercase">
                <CheckCircleIcon className="w-6 h-6" /> Invoice Generated
              </div>
              <button onClick={() => setGeneratedInvoice(null)} className="text-slate-400 hover:text-white">
                <XIcon className="w-5 h-5" />
              </button>
            </div>
            <div className="p-4 rounded-2xl bg-black/50 border border-white/10 text-xs space-y-2">
              <div className="flex justify-between font-bold"><span>Invoice #</span><span>{generatedInvoice.id}</span></div>
              <div className="flex justify-between"><span>Customer</span><span>{generatedInvoice.customer}</span></div>
              <div className="flex justify-between"><span>GST (18%)</span><span>₹{generatedInvoice.gst.toFixed(2)}</span></div>
              <div className="flex justify-between text-base font-black text-emerald-400 pt-2 border-t border-white/10">
                <span>Total Paid</span><span>₹{generatedInvoice.total.toFixed(2)}</span>
              </div>
            </div>
            <button
              onClick={() => downloadInvoiceTxt(generatedInvoice)}
              className="w-full py-3 bg-emerald-600 hover:bg-emerald-500 text-white rounded-xl font-black uppercase text-xs flex items-center justify-center gap-2"
            >
              <DownloadIcon className="w-4 h-4" /> Download Tax Invoice (.txt)
            </button>
          </div>
        </div>
      )}

      {/* Custom Item Modal */}
      {showCustomModal && (
        <div className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex items-center justify-center p-4" onClick={() => setShowCustomModal(false)}>
          <form onSubmit={handleAddCustomProduct} className="bg-[#0f141c] border border-white/15 rounded-3xl max-w-sm w-full p-6 space-y-4" onClick={(e) => e.stopPropagation()}>
            <h3 className="text-lg font-black uppercase">Add Custom Catalog Item</h3>
            <input
              type="text"
              required
              value={customName}
              onChange={(e) => setCustomName(e.target.value)}
              placeholder="Item Name (e.g. Masala Chai)"
              className="w-full px-4 py-3 rounded-xl bg-black/50 border border-white/15 text-sm text-white outline-none"
            />
            <input
              type="number"
              required
              min="1"
              value={customPrice}
              onChange={(e) => setCustomPrice(e.target.value)}
              placeholder="Unit Price (₹)"
              className="w-full px-4 py-3 rounded-xl bg-black/50 border border-white/15 text-sm text-white outline-none"
            />
            <div className="flex gap-2">
              <button type="button" onClick={() => setShowCustomModal(false)} className="flex-1 py-2.5 bg-white/10 rounded-xl text-xs font-bold uppercase">Cancel</button>
              <button type="submit" className="flex-1 py-2.5 bg-emerald-600 rounded-xl text-xs font-bold uppercase">Add & Bill</button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
};
