
import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  SearchIcon, KeyIcon, ShieldIcon, 
  ArrowLeftIcon, TerminalIcon, CpuIcon,
  ActivityIcon, MonitorIcon, CheckCircleIcon,
  BoxIcon, ExternalLinkIcon, InfoIcon
} from './icons';

interface SerialData {
  id: string;
  name: string;
  version: string;
  date: string;
  rating: string;
  serial: string;
}

const mockSerials: SerialData[] = [
  { id: '1', name: 'Adobe Photoshop 2024', version: 'v25.0', date: '2024-02-15', rating: '98%', serial: '1045-1209-6738-4662-7683-3281' },
  { id: '2', name: 'Microsoft Office 2021', version: 'v16.0', date: '2023-11-10', rating: '95%', serial: 'NMMKJ-6RK4F-KMJVX-8D9MJ-6MWKP' },
  { id: '3', name: 'CorelDRAW Graphics Suite', version: '2023', date: '2024-01-05', rating: '92%', serial: 'DR25R22-6S5X8Z9-U6M7N8P-Q9R0S1T' },
  { id: '4', name: 'FL Studio 21', version: 'v21.2', date: '2023-12-20', rating: '97%', serial: 'CRACKED-KEY-GENERATED-BY-KNINJA' },
  { id: '5', name: 'Internet Download Manager', version: 'v6.42', date: '2024-03-01', rating: '99%', serial: '4DFG7-8UIJK-9OLMN-0PQR1' },
  { id: '6', name: 'WinRAR', version: 'v7.00', date: '2024-02-28', rating: '100%', serial: 'RAR-KEY-PREACTIVATED-2024' },
];

export const KeygenNinjaView: React.FC<{ onBack: () => void }> = ({ onBack }) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedSerial, setSelectedSerial] = useState<SerialData | null>(null);
  const [isCopying, setIsCopying] = useState(false);

  const filteredSerials = mockSerials.filter(s => 
    s.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text);
    setIsCopying(true);
    setTimeout(() => setIsCopying(false), 2000);
  };

  return (
    <div className="min-h-screen bg-[#050608] text-white pt-24 pb-12 px-6 relative overflow-hidden font-mono">
      {/* Matrix-like Scanline Overlay */}
      <div className="fixed inset-0 pointer-events-none z-50 opacity-[0.03] bg-[linear-gradient(rgba(18,16,16,0)_50%,rgba(0,0,0,0.25)_50%),linear-gradient(90deg,rgba(255,0,0,0.06),rgba(0,255,0,0.02),rgba(0,0,255,0.06))] bg-[length:100%_2px,3px_100%]"></div>
      
      <div className="max-w-7xl mx-auto relative z-10">
        {/* Header */}
        <header className="flex flex-col md:flex-row items-center justify-between mb-16 gap-8">
          <div className="flex items-center gap-6">
            <button 
              onClick={selectedSerial ? () => setSelectedSerial(null) : onBack}
              className="p-4 bg-white/5 rounded-2xl hover:bg-white/10 transition-all border border-white/10 group"
            >
              <ArrowLeftIcon className="w-6 h-6 group-hover:-translate-x-1 transition-transform" />
            </button>
            <div>
              <div className="flex items-center gap-4">
                 <h1 className="text-4xl font-black tracking-tighter uppercase text-white">KEYGEN NINJA</h1>
                 <div className="hidden sm:block px-3 py-1 bg-rose-500/10 border border-rose-500/20 text-[10px] font-black uppercase text-rose-500 tracking-widest animate-pulse">DB: LIVE</div>
              </div>
              <span className="text-[10px] font-bold text-slate-500 uppercase tracking-[0.5em] mt-2 block">Universal Serial Database v4.0</span>
            </div>
          </div>

          <div className="flex items-center gap-4">
             <div className="flex -space-x-2">
                {[1, 2, 3].map(i => (
                  <div key={i} className="w-8 h-8 rounded-full border-2 border-[#050608] bg-slate-800 flex items-center justify-center text-[8px] font-black">
                     USER
                  </div>
                ))}
             </div>
             <span className="text-[9px] font-black text-slate-400 uppercase tracking-widest">2,421 Users Online</span>
          </div>
        </header>

        {/* Global Search Bar (Play Store Style Layout) */}
        <div className="max-w-4xl mx-auto mb-16">
           <div className="bg-[#0c0e12]/80 backdrop-blur-xl border border-white/5 rounded-[2.5rem] p-4 flex items-center shadow-2xl focus-within:border-rose-500/30 transition-all group">
              <SearchIcon className="w-6 h-6 text-slate-500 ml-4 group-focus-within:text-rose-500 transition-colors" />
              <input 
                type="text" 
                placeholder="Search software for serials, keys or cracks..." 
                className="bg-transparent border-none focus:ring-0 text-lg font-bold w-full text-white placeholder:text-slate-600 px-6 italic"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
              <button className="px-8 py-3 bg-rose-600 text-white rounded-2xl font-black uppercase text-[10px] tracking-widest hover:bg-rose-500 transition-colors shadow-lg shadow-rose-900/20">
                 Deep Scan
              </button>
           </div>
        </div>

        <AnimatePresence mode="wait">
          {!selectedSerial ? (
            <motion.div 
              key="list"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="space-y-8"
            >
              {/* Quick Stats Grid */}
              <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                 {[
                   { label: 'Total Database', val: '2.5M+', icon: TerminalIcon, color: 'text-indigo-400' },
                   { label: 'Added Today', val: '1,248', icon: ActivityIcon, color: 'text-emerald-400' },
                   { label: 'Success Rate', val: '94.2%', icon: CheckCircleIcon, color: 'text-amber-400' },
                   { label: 'Mirrors', val: '12 Active', icon: GlobeIcon, color: 'text-rose-400' }
                 ].map((stat, i) => (
                   <div key={i} className="p-6 bg-white/5 border border-white/5 rounded-3xl group hover:border-white/10 transition-colors">
                      <div className="flex items-center gap-3 mb-3">
                         <stat.icon className={`w-4 h-4 ${stat.color}`} />
                         <span className="text-[9px] font-black text-slate-500 uppercase tracking-widest">{stat.label}</span>
                      </div>
                      <div className="text-xl font-black text-white italic">{stat.val}</div>
                   </div>
                 ))}
              </div>

              {/* Serials Table */}
              <div className="bg-white/5 border border-white/5 rounded-[3rem] overflow-hidden">
                 <div className="p-10 border-b border-white/5 flex items-center justify-between">
                    <h3 className="text-xl font-black uppercase italic tracking-tight text-white flex items-center gap-4">
                       <MonitorIcon className="w-6 h-6 text-indigo-500" />
                       Hacking Archive
                    </h3>
                    <div className="flex gap-4">
                       {['Windows', 'Mac', 'Mobile', 'Console'].map(tab => (
                         <button key={tab} className="px-4 py-2 bg-white/5 rounded-xl text-[9px] font-black uppercase tracking-widest text-slate-400 hover:text-white border border-transparent hover:border-white/10 transition-all">{tab}</button>
                       ))}
                    </div>
                 </div>

                 <div className="divide-y divide-white/5">
                    {filteredSerials.map(serial => (
                      <div 
                        key={serial.id}
                        onClick={() => setSelectedSerial(serial)}
                        className="p-8 flex flex-col md:flex-row items-center justify-between hover:bg-white/[0.03] transition-colors cursor-pointer group"
                      >
                         <div className="flex items-center gap-8 mb-4 md:mb-0">
                            <div className="w-14 h-14 bg-white/5 rounded-2xl flex items-center justify-center text-rose-500 border border-white/5 group-hover:scale-110 transition-transform">
                               <KeyIcon className="w-7 h-7" />
                            </div>
                            <div>
                               <h4 className="text-lg font-black text-white uppercase italic mb-1 group-hover:text-rose-400 transition-colors">{serial.name}</h4>
                               <div className="flex items-center gap-4 text-[9px] font-bold text-slate-500 uppercase tracking-widest">
                                  <span>{serial.version}</span>
                                  <span className="w-1 h-1 bg-slate-700 rounded-full"></span>
                                  <span>Added {serial.date}</span>
                               </div>
                            </div>
                         </div>

                         <div className="flex items-center gap-12">
                            <div className="text-right hidden lg:block">
                               <div className="text-[8px] font-black text-slate-600 uppercase tracking-widest mb-1">User Rating</div>
                               <div className="text-sm font-black text-emerald-500">{serial.rating}</div>
                            </div>
                            <button className="px-8 py-3 bg-white/5 border border-white/10 rounded-2xl text-[10px] font-black uppercase tracking-widest hover:border-rose-500/50 hover:text-rose-400 transition-all">
                               View Key
                            </button>
                         </div>
                      </div>
                    ))}
                 </div>
              </div>
            </motion.div>
          ) : (
            <motion.div
              key="detail"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="bg-[#0c0e12] border border-white/10 rounded-[4rem] p-12 md:p-20 relative overflow-hidden shadow-2xl"
            >
               <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-rose-500/5 blur-[120px] rounded-full translate-x-1/2 -translate-y-1/2"></div>
               
               <div className="flex flex-col md:flex-row items-center gap-16 mb-16 relative z-10 text-center md:text-left">
                  <div className="w-32 h-32 bg-rose-600 rounded-[2.5rem] flex items-center justify-center text-white shadow-[0_20px_60px_rgba(225,29,72,0.3)] animate-float">
                     <KeyIcon className="w-16 h-16" />
                  </div>
                  <div className="flex-grow">
                     <h2 className="text-5xl font-black text-white uppercase italic tracking-tighter mb-4 leading-none">{selectedSerial.name}</h2>
                     <div className="flex flex-wrap justify-center md:justify-start gap-4">
                        <span className="px-5 py-2 bg-white/5 rounded-full border border-white/10 text-[10px] font-black uppercase tracking-widest text-slate-400">Version {selectedSerial.version}</span>
                        <span className="px-5 py-2 bg-emerald-500/10 rounded-full border border-emerald-500/20 text-[10px] font-black uppercase tracking-widest text-emerald-500">Working: {selectedSerial.rating}</span>
                        <span className="px-5 py-2 bg-white/5 rounded-full border border-white/10 text-[10px] font-black uppercase tracking-widest text-slate-500">{selectedSerial.date}</span>
                     </div>
                  </div>
               </div>

               <div className="space-y-12 relative z-10">
                  <div className="p-12 bg-white/5 border border-white/5 rounded-[2.5rem] relative group group-hover:border-rose-500/20 transition-all">
                     <h4 className="text-[10px] font-black text-rose-500 uppercase tracking-[0.4em] mb-8 flex items-center gap-4">
                        <ShieldIcon className="w-5 h-5 text-rose-500" />
                        Decrypted Serial Key
                     </h4>
                     <div className="text-3xl md:text-5xl font-black text-white italic tracking-widest selection:bg-rose-500 selection:text-white break-all leading-tight">
                        {selectedSerial.serial}
                     </div>
                     <button 
                        onClick={() => copyToClipboard(selectedSerial.serial)}
                        className="absolute top-10 right-10 p-4 bg-white/5 hover:bg-white/10 rounded-2xl border border-white/10 transition-all group"
                     >
                        <ExternalLinkIcon className={`w-6 h-6 ${isCopying ? 'text-emerald-500' : 'text-slate-400 group-hover:text-white'}`} />
                        {isCopying && <span className="absolute -top-12 left-1/2 -translate-x-1/2 px-4 py-2 bg-emerald-600 text-white text-[9px] font-black rounded-lg uppercase tracking-widest">Copied!</span>}
                     </button>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                     <div className="p-10 bg-white/5 border border-white/5 rounded-[2.5rem]">
                        <h5 className="text-[10px] font-black text-white uppercase tracking-widest mb-6 flex items-center gap-3">
                           <BoxIcon className="w-4 h-4 text-indigo-400" />
                           Installation Notes
                        </h5>
                        <p className="text-sm font-medium text-slate-400 italic leading-relaxed">1. Install the trial version of {selectedSerial.name}. 2. Disable internet connection temporarily. 3. Enter the serial key above. 4. Block software in firewall. 5. Enjoy full version.</p>
                     </div>
                     <div className="p-10 bg-white/5 border border-white/5 rounded-[2.5rem]">
                        <h5 className="text-[10px] font-black text-white uppercase tracking-widest mb-6 flex items-center gap-3">
                           <CpuIcon className="w-4 h-4 text-emerald-400" />
                           System Compatibility
                        </h5>
                        <div className="space-y-4">
                           {['Windows 10/11 x64', 'Requires .NET Framework 4.8', 'Legacy Support Available'].map(item => (
                             <div key={item} className="flex items-center gap-4 text-xs font-black text-slate-500 uppercase italic">
                                <CheckCircleIcon className="w-4 h-4 text-emerald-500" />
                                {item}
                             </div>
                           ))}
                        </div>
                     </div>
                  </div>

                  <div className="p-10 bg-gradient-to-r from-rose-600/10 to-indigo-600/10 rounded-[3rem] border border-white/5 flex flex-col md:flex-row items-center justify-between gap-8 group">
                    <div className="flex items-center gap-8">
                      <div className="w-16 h-16 bg-white/5 rounded-2xl flex items-center justify-center text-rose-500 shadow-xl border border-white/10 group-hover:rotate-12 transition-transform">
                        <TerminalIcon className="w-8 h-8" />
                      </div>
                      <div>
                        <h4 className="text-xl font-black text-white uppercase italic mb-1">Mirror Download?</h4>
                        <p className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">Get the pre-activated offline installer directly from our secure CDN.</p>
                      </div>
                    </div>
                    <button className="px-10 py-5 bg-rose-600 text-white rounded-2xl font-black uppercase text-[10px] tracking-widest hover:bg-rose-500 transition-all shadow-xl shadow-rose-900/40">Initialize Payload</button>
                  </div>
               </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Retro Matrix Aesthetic Background */}
      <div className="fixed inset-0 pointer-events-none -z-10 opacity-[0.02]">
         <div className="absolute top-0 left-10 flex flex-col gap-4 text-[100px] font-black italic uppercase leading-none select-none">
            <span>SERIAL</span>
            <span>CRACK</span>
            <span>KEYGEN</span>
         </div>
      </div>
    </div>
  );
};
