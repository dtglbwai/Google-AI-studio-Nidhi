
import React from 'react';
import { 
    DatabaseIcon, 
    ZapIcon, 
    ShieldIcon, 
    TrendingUpIcon, 
    GlobeIcon, 
    CodeIcon, 
    LayersIcon,
    CpuIcon,
    ActivityIcon,
    ServerIcon,
    SettingsIcon,
    PuzzleIcon,
    ChevronRightIcon,
    StarIcon
} from './icons';

interface ScyllaFeature {
    id: string;
    title: string;
    description: string;
    icon: React.ElementType;
    badge?: string;
    accent: string;
    capabilities: string[];
}

const SCYLLA_FEATURES: ScyllaFeature[] = [
    {
        id: 'performance',
        title: 'Master of Throughput',
        description: 'Built with a shared-nothing, shard-per-core architecture that utilizes 100% of modern CPU and NVMe storage.',
        icon: ZapIcon,
        badge: 'Top Tier',
        accent: 'bg-orange-500',
        capabilities: ['Sub-ms Latency', 'Multi-million OPS', 'CPU-Bound Design']
    },
    {
        id: 'architecture',
        title: 'Close-to-the-Metal C++',
        description: 'Written in C++ using the Seastar framework, bypassing the heavy overhead of JVM and Garbage Collection.',
        icon: CpuIcon,
        badge: 'No-JVM',
        accent: 'bg-emerald-600',
        capabilities: ['Seastar Core', 'Zero-copy', 'Direct I/O']
    },
    {
        id: 'compatibility',
        title: 'Cassandra & DynamoDB API',
        description: 'Native support for CQL and Amazon DynamoDB API (Alternator). Switch without rewriting your application code.',
        icon: PuzzleIcon,
        accent: 'bg-blue-600',
        capabilities: ['CQL Support', 'Alternator API', 'Driver Compatibility']
    },
    {
        id: 'automation',
        title: 'Self-Optimizing Database',
        description: 'Autonomous database that handles compaction, repair, and workload prioritization automatically.',
        icon: SettingsIcon,
        badge: 'Enterprise',
        accent: 'bg-indigo-600',
        capabilities: ['Auto-Tuning', 'Workload Isolation', 'Self-Healing']
    },
    {
        id: 'cdc',
        title: 'Change Data Capture',
        description: 'Stream every data change in real-time to downstream systems like Kafka or Snowflake with sub-ms delay.',
        icon: ActivityIcon,
        accent: 'bg-rose-500',
        capabilities: ['Real-time Streams', 'Kafka Connector', 'Event-Driven']
    },
    {
        id: 'wasm',
        title: 'WASM Runtime',
        description: 'Execute high-performance User-Defined Functions (UDFs) safely within the database using WebAssembly.',
        icon: CodeIcon,
        accent: 'bg-cyan-600',
        capabilities: ['Safe UDFs', 'Rust/C++/Go', 'Sandbox Security']
    },
    {
        id: 'serverless',
        title: 'ScyllaDB Cloud',
        description: 'Fully managed NoSQL database-as-a-service. Pay only for what you use with serverless scaling.',
        icon: GlobeIcon,
        badge: 'Cloud',
        accent: 'bg-violet-600',
        capabilities: ['Auto-Scaling', 'SOC2 Compliant', 'Multi-Cloud']
    },
    {
        id: 'storage',
        title: 'Hybrid Storage Engine',
        description: 'Optimized for tiered storage, automatically moving cold data to cheaper S3-compatible object storage.',
        icon: LayersIcon,
        accent: 'bg-slate-800',
        capabilities: ['Tiered Storage', 'S3 Integration', 'Cost Effective']
    }
];

export const ScyllaDBView: React.FC = () => {
    return (
        <div className="flex-grow flex flex-col h-full bg-app overflow-hidden">
            <header className="flex-shrink-0 glossy-glass border-b border-white/50 p-8 md:p-10 relative overflow-hidden">
                <div className="absolute top-0 right-0 w-96 h-96 bg-orange-500/10 blur-[130px] rounded-full"></div>
                <div className="absolute bottom-0 left-0 w-72 h-72 bg-emerald-500/5 blur-[110px] rounded-full"></div>
                
                <div className="max-w-7xl mx-auto relative z-10">
                    <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-8">
                        <div className="flex items-center space-x-6">
                            <div className="p-4 rounded-[2rem] bg-gradient-to-br from-orange-500 via-red-600 to-indigo-900 shadow-2xl embossed-3d icon-box-3d hover:rotate-6 transition-transform">
                                <DatabaseIcon className="w-10 h-10 text-white drop-shadow-md" />
                            </div>
                            <div>
                                <h1 className="text-4xl md:text-5xl font-black text-primary tracking-tighter uppercase italic drop-shadow-sm">
                                    SCYLLADB <span className="text-accent text-lg not-italic align-top ml-1">MONSTER</span>
                                </h1>
                                <p className="text-secondary text-[11px] font-black uppercase tracking-[0.4em] mt-2 opacity-70">The Real-Time Big Data Powerhouse</p>
                            </div>
                        </div>
                        
                        <div className="flex gap-4">
                            <div className="px-6 py-3 bg-white/90 backdrop-blur-md embossed-3d rounded-2xl border-white shadow-xl flex flex-col">
                                <span className="text-[10px] font-black uppercase text-slate-400 tracking-widest leading-none mb-1">Throughput</span>
                                <span className="text-lg font-black text-orange-600 tracking-tight">10M+ OPS</span>
                            </div>
                        </div>
                    </div>
                </div>
            </header>

            <main className="flex-grow overflow-y-auto p-8 md:p-12 custom-scrollbar">
                <div className="max-w-7xl mx-auto">
                    {/* Hero Stats */}
                    <div className="mb-14 grid grid-cols-1 md:grid-cols-3 gap-8">
                        <div className="bg-white p-8 rounded-[2.5rem] embossed-heavy border border-white/50 relative overflow-hidden group">
                            <div className="absolute top-0 right-0 p-4 opacity-10">
                                <ZapIcon className="w-12 h-12 text-orange-500" />
                            </div>
                            <h4 className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-2">P99 Latency</h4>
                            <p className="text-4xl font-black text-primary tracking-tighter">&lt; 1ms</p>
                            <p className="text-xs font-bold text-accent mt-2 italic">Extreme Consistency</p>
                        </div>
                        <div className="bg-white p-8 rounded-[2.5rem] embossed-heavy border border-white/50 relative overflow-hidden group">
                            <div className="absolute top-0 right-0 p-4 opacity-10">
                                <ServerIcon className="w-12 h-12 text-blue-500" />
                            </div>
                            <h4 className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-2">Cost Reduction</h4>
                            <p className="text-4xl font-black text-primary tracking-tighter">~75%</p>
                            <p className="text-xs font-bold text-emerald-500 mt-2 italic">Infrastructure ROI</p>
                        </div>
                        <div className="bg-white p-8 rounded-[2.5rem] embossed-heavy border border-white/50 relative overflow-hidden group">
                            <div className="absolute top-0 right-0 p-4 opacity-10">
                                <TrendingUpIcon className="w-12 h-12 text-emerald-500" />
                            </div>
                            <h4 className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-2">Max Throughput</h4>
                            <p className="text-4xl font-black text-primary tracking-tighter">10X</p>
                            <p className="text-xs font-bold text-indigo-500 mt-2 italic">vs. Traditional NoSQL</p>
                        </div>
                    </div>

                    {/* Operational Cluster Dashboard */}
                    <div className="mt-20">
                        <div className="flex items-center justify-between mb-10">
                            <div>
                                <h2 className="text-3xl font-black text-navy-royal uppercase italic tracking-tight">Cluster Topology</h2>
                                <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest italic mt-1 font-sans">Real-time Node & Shard Health</p>
                            </div>
                            <div className="flex gap-3">
                                <span className="px-4 py-2 bg-emerald-50 text-emerald-600 rounded-lg text-[9px] font-black uppercase tracking-widest border border-emerald-100 flex items-center gap-2">
                                    <ActivityIcon className="w-4 h-4" />
                                    Operational: 6 Nodes
                                </span>
                            </div>
                        </div>

                        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                            {/* Live Node Matrix */}
                            <div className="bg-white rounded-[3rem] p-10 border border-slate-100 shadow-2.5xl shadow-slate-200/50">
                                <h3 className="text-sm font-black text-navy-royal uppercase italic tracking-tight mb-8">Production Nodes</h3>
                                <div className="grid grid-cols-2 md:grid-cols-3 gap-6">
                                    {[
                                        { id: 'scylla-n1', region: 'us-east-1', cpu: 42, ram: 12.4, status: 'UP' },
                                        { id: 'scylla-n2', region: 'us-east-1', cpu: 38, ram: 11.8, status: 'UP' },
                                        { id: 'scylla-n3', region: 'us-east-1', cpu: 45, ram: 12.1, status: 'UP' },
                                        { id: 'scylla-n4', region: 'eu-west-1', cpu: 12, ram: 4.2, status: 'UP' },
                                        { id: 'scylla-n5', region: 'eu-west-1', cpu: 14, ram: 4.5, status: 'UP' },
                                        { id: 'scylla-n6', region: 'eu-west-1', cpu: 15, ram: 4.3, status: 'UP' },
                                    ].map((node, i) => (
                                        <div key={i} className="p-5 bg-slate-50 rounded-2xl border border-transparent hover:border-orange-200 transition-all group relative overflow-hidden">
                                            <div className="absolute top-0 right-0 p-2">
                                                <div className="w-1.5 h-1.5 rounded-full bg-emerald-500 shadow-[0_0_8px_#10b981]"></div>
                                            </div>
                                            <div className="text-[10px] font-black text-navy-royal uppercase mb-1">{node.id}</div>
                                            <div className="text-[7px] font-bold text-slate-400 uppercase tracking-widest mb-4 italic">{node.region}</div>
                                            
                                            <div className="space-y-2">
                                                <div>
                                                    <div className="flex justify-between text-[7px] font-black uppercase mb-1">
                                                        <span className="text-slate-400">CPU</span>
                                                        <span className="text-navy-royal">{node.cpu}%</span>
                                                    </div>
                                                    <div className="h-1 w-full bg-slate-200 rounded-full overflow-hidden">
                                                        <div 
                                                            className={`h-full ${node.cpu > 80 ? 'bg-rose-500' : 'bg-orange-500'}`} 
                                                            style={{ width: `${node.cpu}%` }}
                                                        ></div>
                                                    </div>
                                                </div>
                                                <div>
                                                    <div className="flex justify-between text-[7px] font-black uppercase mb-1">
                                                        <span className="text-slate-400">RAM</span>
                                                        <span className="text-navy-royal">{node.ram}GB</span>
                                                    </div>
                                                    <div className="h-1 w-full bg-slate-200 rounded-full overflow-hidden">
                                                        <div className="h-full bg-indigo-500" style={{ width: '60%' }}></div>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>

                            {/* Shard Utilization & Cache Performance */}
                            <div className="flex flex-col gap-8">
                                <div className="bg-slate-900 rounded-[3rem] p-10 text-white shadow-2xl relative overflow-hidden flex-grow flex flex-col justify-between">
                                    <div className="absolute top-0 right-0 w-32 h-32 bg-orange-600/10 blur-[40px] rounded-full"></div>
                                    <h3 className="text-[10px] font-black text-orange-400 uppercase tracking-widest mb-8 flex items-center gap-2">
                                        <ZapIcon className="w-4 h-4" />
                                        Advanced I/O Optimization
                                    </h3>
                                    <div className="space-y-6">
                                        {[
                                            { label: 'Cache Hit Rate', val: '98.4%', trend: '+0.2%' },
                                            { label: 'Shard Balancing', val: '99.1%', trend: 'Optimum' },
                                            { label: 'NVMe Read Latency', val: '0.2ms', trend: 'Ultra' },
                                        ].map((stat, i) => (
                                            <div key={i} className="flex items-center justify-between p-4 bg-white/5 rounded-2xl border border-white/5">
                                                <div>
                                                    <div className="text-[7px] font-black text-white/30 uppercase tracking-widest mb-1 italic">{stat.label}</div>
                                                    <div className="text-xl font-black italic tracking-tight">{stat.val}</div>
                                                </div>
                                                <div className="text-right">
                                                    <div className="text-[9px] font-black text-emerald-400 uppercase tracking-widest">{stat.trend}</div>
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                    <button className="w-full py-4 bg-orange-500 text-white rounded-2xl font-black uppercase text-[9px] tracking-widest shadow-xl hover:bg-orange-600 hover:-translate-y-1 transition-all mt-8 relative z-10">
                                        Open Scylla Manager
                                    </button>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
                        {SCYLLA_FEATURES.map((feature) => (
                            <div key={feature.id} className="group bg-white rounded-[2.5rem] embossed-heavy overflow-hidden hover:shadow-2xl transition-all duration-500 hover:-translate-y-3 flex flex-col h-full border border-white/40">
                                <div className={`p-8 ${feature.accent} bg-opacity-5 flex items-center justify-between relative`}>
                                    <div className="absolute inset-0 bg-gradient-to-br from-white/30 to-transparent pointer-events-none"></div>
                                    <div className={`p-4 rounded-2xl ${feature.accent} text-white shadow-xl embossed-3d relative z-10 icon-box-3d`}>
                                        <feature.icon className="w-6 h-6 drop-shadow-md" />
                                    </div>
                                    {feature.badge && (
                                        <span className="text-[8px] font-black uppercase px-3 py-1 bg-white shadow-md rounded-full text-primary tracking-widest relative z-10 border border-black/5">
                                            {feature.badge}
                                        </span>
                                    )}
                                </div>
                                
                                <div className="p-8 flex-grow flex flex-col">
                                    <h3 className="text-xl font-black text-primary mb-3 group-hover:text-accent transition-colors tracking-tight leading-tight uppercase italic">{feature.title}</h3>
                                    <p className="text-xs font-semibold text-slate-400 mb-6 leading-relaxed italic opacity-80">{feature.description}</p>
                                    
                                    <div className="space-y-2 mb-8 bg-slate-50/50 p-5 rounded-2xl">
                                        {feature.capabilities.map((cap, idx) => (
                                            <div key={idx} className="flex items-center text-[9px] font-black text-slate-600 uppercase tracking-wide">
                                                <div className={`w-1.5 h-1.5 rounded-full ${feature.accent} mr-3 shadow-sm`} />
                                                {cap}
                                            </div>
                                        ))}
                                    </div>
                                    
                                    <button className="mt-auto w-full py-4 shiny-gradient-navy text-white rounded-2xl font-black uppercase text-[9px] tracking-[0.2em] transition-all hover:scale-[1.03] active:scale-95 shadow-xl">
                                        Technical Specs
                                    </button>
                                </div>
                            </div>
                        ))}
                    </div>

                    {/* Bottom CTA */}
                    <div className="mt-20 bg-gradient-to-br from-navy-royal via-slate-900 to-black rounded-[4rem] p-12 md:p-20 text-white relative overflow-hidden shadow-2xl embossed-3d border border-white/10">
                        <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-orange-500/5 rounded-full -translate-y-1/2 translate-x-1/2 blur-[120px]"></div>
                        <div className="relative z-10 flex flex-col lg:flex-row items-center gap-16">
                            <div className="flex-grow text-center lg:text-left">
                                <h2 className="text-4xl md:text-6xl font-black tracking-tighter mb-8 leading-none uppercase italic drop-shadow-lg">Scale to <span className="text-orange-500 underline decoration-white/20">Infinity</span>.</h2>
                                <p className="text-white/40 mb-12 max-w-2xl text-lg font-medium leading-relaxed italic mx-auto lg:mx-0">ScyllaDB provides the extreme speed and predictability required for modern real-time applications, tracking billions of events without breaking a sweat.</p>
                                <div className="flex flex-wrap justify-center lg:justify-start gap-6">
                                    <button className="px-10 py-6 bg-white text-navy-royal rounded-3xl font-black uppercase tracking-[0.3em] hover:scale-105 active:scale-95 transition-all shadow-xl whitespace-nowrap text-xs border border-white">
                                        Launch Cluster
                                    </button>
                                    <button className="px-10 py-6 bg-white/5 border border-white/20 backdrop-blur-xl text-white rounded-3xl font-black uppercase tracking-[0.3em] hover:bg-white/10 transition-all text-xs">
                                        Watch Demo
                                    </button>
                                </div>
                            </div>
                            <div className="flex-shrink-0 grid grid-cols-2 gap-4">
                                <div className="w-24 h-24 rounded-3xl bg-white/5 embossed-3d flex items-center justify-center opacity-20"><StarIcon className="w-8 h-8"/></div>
                                <div className="w-24 h-24 rounded-3xl bg-white/10 embossed-3d flex items-center justify-center opacity-40"><DatabaseIcon className="w-8 h-8"/></div>
                                <div className="w-24 h-24 rounded-3xl bg-white/40 embossed-3d flex items-center justify-center opacity-60"><ZapIcon className="w-8 h-8"/></div>
                                <div className="w-24 h-24 rounded-3xl bg-white flex items-center justify-center shadow-lg"><TrendingUpIcon className="w-8 h-8 text-navy-royal"/></div>
                            </div>
                        </div>
                    </div>
                </div>
            </main>
        </div>
    );
};
