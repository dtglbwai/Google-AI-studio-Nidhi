
import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  ArrowLeftIcon, TerminalIcon, ShieldIcon, 
  KeyIcon, SearchIcon,
  ActivityIcon, ZapIcon, CodeIcon,
  DatabaseIcon, CpuIcon, CheckCircleIcon,
  AlertCircleIcon, RefreshCcwIcon
} from './icons';

interface ToolModule {
  id: string;
  name: string;
  description: string;
  category: 'Cryptography' | 'Network' | 'OSINT' | 'System';
  status: 'Experimental' | 'Stable' | 'Beta';
}

const securityTools: ToolModule[] = [
  { id: '1', name: 'PassAudit', description: 'Advanced entropy-based password strength analyzer with dictionary check.', category: 'Cryptography', status: 'Stable' },
  { id: '2', name: 'HashForge', description: 'Multi-algorithm hashing utility supporting SHA-256, Argon2, and BCrypt.', category: 'Cryptography', status: 'Stable' },
  { id: '3', name: 'NetVis', description: 'Conceptual network topology mapping and service identification simulator.', category: 'Network', status: 'Beta' },
  { id: '4', name: 'MetaScan', description: 'OSINT tool for extracting and analyzing metadata from common file formats.', category: 'OSINT', status: 'Experimental' },
  { id: '5', name: 'CipherStream', description: 'AES-256-GCM symmetric encryption playground for secure data transit.', category: 'Cryptography', status: 'Stable' },
  { id: '6', name: 'VulnSense', description: 'Security advisory feed integration for CVE monitoring and tracking.', category: 'System', status: 'Beta' },
];

export const SecurityLabView: React.FC<{ onBack: () => void }> = ({ onBack }) => {
  const [activeTab, setActiveTab] = useState<'tools' | 'terminal' | 'config'>('tools');
  const [searchQuery, setSearchQuery] = useState('');

  const filteredTools = securityTools.filter(tool => 
    tool.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    tool.category.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-[#020203] text-white pt-24 pb-12 px-6 relative overflow-hidden font-sans">
      {/* Cyber Grid Background */}
      <div className="fixed inset-0 pointer-events-none -z-10 overflow-hidden">
        <div className="absolute inset-0 bg-[linear-gradient(rgba(0,180,255,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(0,180,255,0.03)_1px,transparent_1px)] bg-[size:50px_50px]"></div>
        <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-blue-500/5 blur-[150px] rounded-full translate-x-1/2 -translate-y-1/2"></div>
        <div className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-cyan-500/5 blur-[150px] rounded-full -translate-x-1/2 translate-y-1/2"></div>
      </div>

      <div className="max-w-7xl mx-auto relative z-10">
        {/* Header */}
        <header className="flex flex-col md:flex-row items-center justify-between mb-16 gap-8">
          <div className="flex items-center gap-6">
            <button 
              onClick={onBack}
              className="p-4 bg-white/5 rounded-2xl hover:bg-blue-500/10 transition-all border border-white/10 group backdrop-blur-3xl"
            >
              <ArrowLeftIcon className="w-6 h-6 group-hover:-translate-x-1 transition-transform" />
            </button>
            <div>
              <div className="flex items-center gap-4">
                 <h1 className="text-4xl font-black italic tracking-tighter uppercase text-white flex items-center gap-3">
                   SEC LAB
                   <ShieldIcon className="w-8 h-8 text-blue-500" />
                 </h1>
                 <div className="px-3 py-1 bg-blue-500/20 rounded-full border border-blue-500/30 text-[10px] font-black uppercase text-blue-400 tracking-widest leading-none">ROOT ACCESS</div>
              </div>
              <span className="text-[11px] font-medium text-slate-500 uppercase tracking-[0.4em] mt-2 block">Ethical Security Auditing & Defensive Intelligence</span>
            </div>
          </div>

          <div className="flex items-center gap-6">
             <div className="hidden md:flex flex-col items-end">
                <div className="text-[9px] font-black text-blue-400 uppercase tracking-[0.3em] flex items-center gap-2">
                   <ActivityIcon className="w-3 h-3" />
                   ENC-LEVEL: AES-256
                </div>
                <div className="text-[10px] font-bold text-slate-600 mt-1 uppercase tracking-tighter">System Uptime: 99.999%</div>
             </div>
             <button className="px-8 py-4 bg-white/5 border border-white/10 rounded-2xl text-[10px] font-black uppercase tracking-widest hover:text-blue-400 hover:border-blue-500/30 transition-all backdrop-blur-xl">
                System Status
             </button>
          </div>
        </header>

        {/* Global Navigation */}
        <div className="flex gap-4 mb-16 p-2 bg-white/5 border border-white/10 rounded-[2.5rem] w-fit mx-auto backdrop-blur-xl">
           {[
             { id: 'tools', label: 'Arsenal', icon: CpuIcon },
             { id: 'terminal', label: 'Kernel', icon: TerminalIcon },
             { id: 'config', label: 'Vault', icon: KeyIcon }
           ].map(tab => (
             <button
               key={tab.id}
               onClick={() => setActiveTab(tab.id as any)}
               className={`px-10 py-3 rounded-[2rem] text-[10px] font-black uppercase tracking-widest flex items-center gap-3 transition-all ${
                 activeTab === tab.id 
                 ? 'bg-blue-600 text-white shadow-2xl shadow-blue-500/20' 
                 : 'text-slate-500 hover:text-white'
               }`}
             >
               <tab.icon className="w-4 h-4" />
               {tab.label}
             </button>
           ))}
        </div>

        <AnimatePresence mode="wait">
          {activeTab === 'tools' && (
            <motion.div 
              key="tools"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="space-y-12"
            >
               {/* Search & Utility Bar */}
               <div className="relative group">
                  <div className="absolute inset-y-0 left-8 flex items-center pointer-events-none">
                     <SearchIcon className="w-5 h-5 text-slate-600" />
                  </div>
                  <input 
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Search security modules by name or category..."
                    className="w-full bg-[#0a0a0c] border border-white/5 rounded-[2.5rem] py-6 pl-20 pr-10 text-lg font-bold text-white placeholder:text-slate-800 italic focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500/30 transition-all outline-none"
                  />
               </div>

               {/* Tools Grid */}
               <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                  {filteredTools.map((tool, i) => (
                    <motion.div
                      key={tool.id}
                      whileHover={{ y: -5 }}
                      className="bg-white/5 border border-white/5 rounded-[2.5rem] p-10 backdrop-blur-xl relative overflow-hidden group cursor-pointer"
                    >
                       <div className="absolute top-0 right-0 p-8">
                          <div className={`text-[8px] font-black uppercase tracking-widest px-3 py-1 rounded-full border ${
                            tool.status === 'Stable' ? 'border-emerald-500/20 text-emerald-500' :
                            tool.status === 'Beta' ? 'border-blue-500/20 text-blue-500' :
                            'border-orange-500/20 text-orange-500'
                          }`}>
                             {tool.status}
                          </div>
                       </div>
                       
                       <div className="w-16 h-16 bg-blue-500/10 rounded-3xl flex items-center justify-center text-blue-500 mb-8 border border-blue-500/20 group-hover:scale-110 transition-transform">
                          <CodeIcon className="w-8 h-8" />
                       </div>
                       
                       <h3 className="text-2xl font-black italic uppercase tracking-tighter mb-4 text-white group-hover:text-blue-400 transition-colors">{tool.name}</h3>
                       <p className="text-[11px] text-slate-500 font-medium uppercase tracking-[0.05em] leading-relaxed mb-8">{tool.description}</p>
                       
                       <div className="flex items-center justify-between border-t border-white/5 pt-8">
                          <div className="text-[9px] font-black text-slate-600 uppercase tracking-widest">{tool.category}</div>
                          <button className="p-3 bg-white/5 rounded-xl border border-white/10 hover:bg-blue-600 hover:text-white hover:border-transparent transition-all">
                             <ZapIcon className="w-4 h-4" />
                          </button>
                       </div>
                    </motion.div>
                  ))}
               </div>

               {/* Knowledge Base Section */}
               <div className="p-12 bg-gradient-to-br from-blue-900/20 to-cyan-900/20 border border-blue-500/20 rounded-[3.5rem] relative overflow-hidden">
                  <div className="absolute top-0 right-0 w-64 h-64 bg-white/5 rotate-45 translate-x-32 -translate-y-32"></div>
                  <div className="flex flex-col md:flex-row items-center justify-between gap-12 relative z-10">
                     <div className="space-y-6 max-w-2xl text-center md:text-left">
                        <div className="flex items-center gap-3 justify-center md:justify-start">
                           <DatabaseIcon className="w-6 h-6 text-blue-400" />
                           <h2 className="text-3xl font-black uppercase italic tracking-tighter">Security Blueprints</h2>
                        </div>
                        <p className="text-sm text-slate-400 font-medium italic leading-relaxed">Access our comprehensive repository of defensive design patterns, mitigation strategies, and industry-standard security protocols to harden your infrastructure.</p>
                        <div className="flex flex-wrap gap-4 justify-center md:justify-start">
                           {['OWASP Top 10', 'SOC-2 Compliance', 'Zero Trust Architecture'].map(tag => (
                             <span key={tag} className="px-4 py-2 bg-white/5 rounded-xl border border-white/10 text-[9px] font-black uppercase tracking-widest text-slate-500">{tag}</span>
                           ))}
                        </div>
                     </div>
                     <button className="px-10 py-5 bg-white text-black rounded-3xl font-black uppercase text-xs tracking-[0.2em] hover:scale-105 active:scale-95 transition-all shadow-2xl shadow-white/10 flex-shrink-0">Access Repository</button>
                  </div>
               </div>
            </motion.div>
          )}

          {activeTab === 'terminal' && (
            <motion.div 
              key="terminal"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="max-w-4xl mx-auto"
            >
               <div className="bg-[#050507] border border-white/10 rounded-[4rem] p-12 md:p-20 relative overflow-hidden backdrop-blur-3xl">
                  <div className="absolute top-0 left-0 w-full h-2 bg-gradient-to-r from-blue-500 via-cyan-500 to-blue-500"></div>
                  
                  <div className="flex items-center gap-4 mb-12 opacity-40">
                     <div className="w-3 h-3 rounded-full bg-rose-500"></div>
                     <div className="w-3 h-3 rounded-full bg-amber-500"></div>
                     <div className="w-3 h-3 rounded-full bg-emerald-500"></div>
                     <span className="text-[10px] font-black uppercase tracking-widest ml-4">Terminal Instance: Secure_Root_01</span>
                  </div>

                  <div className="space-y-6 font-mono">
                     <div className="text-emerald-400 text-sm opacity-80 animate-[pulse_2s_infinite]"># INITIALIZING SECURITY_KERNEL_V4.0.0...</div>
                     <div className="text-slate-500 text-sm">[ OK ] LOADING CRYPTO_DRIVERS</div>
                     <div className="text-slate-500 text-sm">[ OK ] VIRTUAL_ENV_STABILIZED</div>
                     <div className="text-blue-400 text-sm mt-8">{'>'} root@bharatcloud: audit --mode=extensive --target=production</div>
                     <div className="flex gap-4 items-center">
                        <span className="text-slate-700">{'>'}</span>
                        <div className="h-4 w-2 bg-blue-500 animate-[blink_1s_infinite]"></div>
                     </div>
                  </div>

                  <div className="mt-20 flex flex-wrap gap-4 opacity-40">
                     {['nmap -v', 'hashcat -m', 'airmon-ng', 'metasploit'].map(cmd => (
                       <div key={cmd} className="px-4 py-2 border border-white/10 rounded-xl text-[10px] text-slate-500 font-mono italic">{cmd}</div>
                     ))}
                  </div>
               </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Global Monitor Footer */}
        <footer className="mt-32 pt-12 border-t border-white/5 flex flex-col md:flex-row items-center justify-between gap-8 opacity-40">
           <div className="flex items-center gap-6">
              <div className="flex items-center gap-2">
                 <div className="w-2 h-2 rounded-full bg-blue-500 animate-pulse"></div>
                 <span className="text-[10px] font-black uppercase tracking-[0.5em]">Real-time system monitor ACTIVE</span>
              </div>
              <div className="h-4 w-px bg-white/10 hidden md:block"></div>
              <span className="text-[10px] font-black uppercase tracking-[0.5em] hidden md:block">Neural Firewall Integrity: 100%</span>
           </div>
           
           <div className="flex gap-12">
              <div className="flex items-center gap-3 group cursor-pointer">
                 <KeyIcon className="w-4 h-4 text-slate-500 group-hover:text-blue-400 transition-colors" />
                 <span className="text-[10px] font-black uppercase tracking-widest text-slate-600 group-hover:text-blue-400 transition-colors">Keys</span>
              </div>
              <div className="flex items-center gap-3 group cursor-pointer">
                 <TerminalIcon className="w-4 h-4 text-slate-500 group-hover:text-blue-400 transition-colors" />
                 <span className="text-[10px] font-black uppercase tracking-widest text-slate-600 group-hover:text-blue-400 transition-colors">Logs</span>
              </div>
           </div>
        </footer>
      </div>

      <style>{`
        .no-scrollbar::-webkit-scrollbar { display: none; }
        .no-scrollbar { -ms-overflow-style: none; scrollbar-width: none; }
        @keyframes blink { 0%, 100% { opacity: 1; } 50% { opacity: 0; } }
      `}</style>
    </div>
  );
};
