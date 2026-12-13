
import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
    SearchIcon, CodeIcon, TerminalIcon, DatabaseIcon, 
    LayersIcon, WrenchScrewdriverIcon, GlobeIcon, 
    BookOpenIcon, SparklesIcon, CpuIcon,
    ArrowLeftIcon, StarIcon, ZapIcon,
    CheckCircleIcon, CopyIcon, ExternalLinkIcon, CloudIcon,
    LayoutIcon, CoffeeIcon, ShellIcon, BoxIcon, MoonIcon, SunIcon
} from './icons';

interface RefItem {
    id: string;
    title: string;
    description: string;
    icon: React.ElementType;
    color: string;
    category: string;
    content: {
        title: string;
        sections: {
            title: string;
            items: { cmd: string; desc: string }[];
        }[];
    };
}

const QUICK_REFS: RefItem[] = [
    {
        id: 'python',
        title: 'Python 3',
        description: 'Common syntax, data types, and functions.',
        icon: CodeIcon,
        color: 'text-blue-500',
        category: 'Programming',
        content: {
            title: 'Python Quick Reference',
            sections: [
                {
                    title: 'Basics',
                    items: [
                        { cmd: 'print("Hello")', desc: 'Output to console' },
                        { cmd: 'x = 5', desc: 'Variable assignment' },
                        { cmd: 'type(x)', desc: 'Check data type' },
                        { cmd: 'input("Prompt")', desc: 'Get user input' },
                    ]
                },
                {
                    title: 'Lists',
                    items: [
                        { cmd: 'list.append(x)', desc: 'Add item to end' },
                        { cmd: 'list.pop()', desc: 'Remove & return last' },
                        { cmd: 'len(list)', desc: 'Get length' },
                        { cmd: 'list.sort()', desc: 'Sort in place' },
                    ]
                }
            ]
        }
    },
    {
        id: 'react',
        title: 'React JS',
        description: 'Modern hooks, components, and patterns.',
        icon: LayoutIcon,
        color: 'text-cyan-500',
        category: 'Frontend',
        content: {
            title: 'React Hooks & Syntax',
            sections: [
                {
                    title: 'Hooks',
                    items: [
                        { cmd: 'useState(initialValue)', desc: 'Manage local state' },
                        { cmd: 'useEffect(() => {}, [])', desc: 'Side effects logic' },
                        { cmd: 'useContext(Context)', desc: 'Consume context' },
                        { cmd: 'useMemo(() => val, [])', desc: 'Memoize value' },
                    ]
                },
                {
                    title: 'Components',
                    items: [
                        { cmd: 'export const Comp = () => {}', desc: 'Functional component' },
                        { cmd: '<Comp {...props} />', desc: 'Spread props' },
                        { cmd: '{condition && <Item />}', desc: 'Short-circuit render' },
                    ]
                }
            ]
        }
    },
    {
        id: 'git',
        title: 'Git Version Control',
        description: 'Essential commands for workflow management.',
        icon: WrenchScrewdriverIcon,
        color: 'text-orange-500',
        category: 'Development',
        content: {
            title: 'Git Cheat Sheet',
            sections: [
                {
                    title: 'Creating',
                    items: [
                        { cmd: 'git init', desc: 'Initialize local repo' },
                        { cmd: 'git clone <url>', desc: 'Clone remote repo' },
                    ]
                },
                {
                    title: 'Main Workflow',
                    items: [
                        { cmd: 'git add .', desc: 'Stage all changes' },
                        { cmd: 'git commit -m "msg"', desc: 'Commit changes' },
                        { cmd: 'git push origin main', desc: 'Upload to remote' },
                        { cmd: 'git pull', desc: 'Fetch & merge changes' },
                        { cmd: 'git status', desc: 'Check current status' },
                    ]
                }
            ]
        }
    },
    {
        id: 'bash',
        title: 'Linux Bash',
        description: 'Shell commands for file and system management.',
        icon: TerminalIcon,
        color: 'text-slate-700',
        category: 'System',
        content: {
            title: 'Bash Fundamentals',
            sections: [
                {
                    title: 'Files',
                    items: [
                        { cmd: 'ls -la', desc: 'List all files with details' },
                        { cmd: 'cp <src> <dest>', desc: 'Copy file' },
                        { cmd: 'mv <src> <dest>', desc: 'Move or rename' },
                        { cmd: 'rm -rf <dir>', desc: 'Force delete directory' },
                    ]
                },
                {
                    title: 'System',
                    items: [
                        { cmd: 'top', desc: 'Process monitoring' },
                        { cmd: 'df -h', desc: 'Disk space usage' },
                        { cmd: 'ps aux', desc: 'List all processes' },
                    ]
                }
            ]
        }
    },
    {
        id: 'sql',
        title: 'SQL Databases',
        description: 'Queries, joins, and data manipulation.',
        icon: DatabaseIcon,
        color: 'text-indigo-600',
        category: 'Backend',
        content: {
            title: 'SQL Syntax Guide',
            sections: [
                {
                    title: 'Querying',
                    items: [
                        { cmd: 'SELECT * FROM table', desc: 'Select all records' },
                        { cmd: 'WHERE column = val', desc: 'Filter records' },
                        { cmd: 'ORDER BY column DESC', desc: 'Sort records descending' },
                    ]
                },
                {
                    title: 'Advanced',
                    items: [
                        { cmd: 'INNER JOIN t2 ON t2.id=t1.id', desc: 'Match both tables' },
                        { cmd: 'GROUP BY column', desc: 'Aggregate results' },
                        { cmd: 'HAVING count(*) > 1', desc: 'Filter aggregates' },
                    ]
                }
            ]
        }
    },
    {
        id: 'go',
        title: 'Golang',
        description: 'Concurrency, types, and standard library.',
        icon: CodeIcon,
        color: 'text-blue-400',
        category: 'Programming',
        content: {
            title: 'Go Reference',
            sections: [
                {
                    title: 'Basics',
                    items: [
                        { cmd: 'go run main.go', desc: 'Run program' },
                        { cmd: 'var x int = 5', desc: 'Variable declaration' },
                        { cmd: 'x := 5', desc: 'Short assignment' },
                    ]
                },
                {
                    title: 'Concurrency',
                    items: [
                        { cmd: 'go func() {}()', desc: 'Start goroutine' },
                        { cmd: 'ch := make(chan int)', desc: 'Create channel' },
                        { cmd: 'ch <- val', desc: 'Send to channel' },
                    ]
                }
            ]
        }
    },
    {
        id: 'docker',
        title: 'Docker Engine',
        description: 'Containers, images, and orchestration.',
        icon: BoxIcon,
        color: 'text-blue-600',
        category: 'DevOps',
        content: {
            title: 'Docker Cheat Sheet',
            sections: [
                {
                    title: 'Containers',
                    items: [
                        { cmd: 'docker run -d <image>', desc: 'Start detached' },
                        { cmd: 'docker ps -a', desc: 'List all containers' },
                        { cmd: 'docker exec -it <id> sh', desc: 'Enter container' },
                    ]
                },
                {
                    title: 'Images',
                    items: [
                        { cmd: 'docker build -t <tag> .', desc: 'Build from Dockerfile' },
                        { cmd: 'docker pull <image>', desc: 'Download image' },
                        { cmd: 'docker images', desc: 'List local images' },
                    ]
                }
            ]
        }
    },
    {
        id: 'java',
        title: 'Java Platform',
        description: 'Object-oriented programming and Spring.',
        icon: CoffeeIcon,
        color: 'text-rose-600',
        category: 'Enterprise',
        content: {
            title: 'Java Reference',
            sections: [
                {
                    title: 'Syntax',
                    items: [
                        { cmd: 'public static void main', desc: 'Entry point' },
                        { cmd: 'System.out.println()', desc: 'Print to console' },
                        { cmd: 'new Object()', desc: 'Create instance' },
                    ]
                },
                {
                    title: 'Collections',
                    items: [
                        { cmd: 'List<String> list = new ArrayList<>()', desc: 'Create list' },
                        { cmd: 'list.add("item")', desc: 'Add item' },
                        { cmd: 'list.stream().filter()', desc: 'Functional stream' },
                    ]
                }
            ]
        }
    }
];

export const QuickRefView: React.FC<{ onBack: () => void }> = ({ onBack }) => {
    const [searchQuery, setSearchQuery] = useState('');
    const [selectedRef, setSelectedRef] = useState<RefItem | null>(null);
    const [isDarkMode, setIsDarkMode] = useState(false);
    const [copySuccess, setCopySuccess] = useState<string | null>(null);

    const filteredRefs = useMemo(() => {
        return QUICK_REFS.filter(ref => 
            ref.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
            ref.category.toLowerCase().includes(searchQuery.toLowerCase()) ||
            ref.description.toLowerCase().includes(searchQuery.toLowerCase())
        );
    }, [searchQuery]);

    const categories = useMemo(() => {
        return Array.from(new Set(QUICK_REFS.map(r => r.category)));
    }, []);

    const handleCopy = (text: string) => {
        navigator.clipboard.writeText(text);
        setCopySuccess(text);
        setTimeout(() => setCopySuccess(null), 2000);
    };

    return (
        <div className={`flex flex-col h-full transition-colors duration-500 ${isDarkMode ? 'bg-slate-900 text-white' : 'bg-slate-50 text-slate-900'} relative overflow-hidden font-sans`}>
            {/* Glossy Header */}
            <header className={`${isDarkMode ? 'bg-slate-800 border-slate-700' : 'bg-white border-slate-100'} border-b p-6 md:p-10 sticky top-0 z-30 shadow-xl backdrop-blur-md`}>
                <div className="max-w-7xl mx-auto flex flex-col md:flex-row md:items-center justify-between gap-6">
                    <div className="flex items-center gap-6">
                        <button 
                            onClick={selectedRef ? () => setSelectedRef(null) : onBack}
                            className={`p-4 rounded-2xl shadow-lg border transition-all hover:scale-110 active:scale-95 ${
                                isDarkMode ? 'bg-slate-700 border-slate-600 text-slate-300' : 'bg-white border-slate-100 text-slate-400'
                            }`}
                        >
                            <ArrowLeftIcon className="w-5 h-5" />
                        </button>
                        <div>
                            <div className="flex items-center gap-2 mb-1">
                                <ZapIcon className="w-4 h-4 text-amber-500 fill-current animate-pulse" />
                                <h1 className={`text-[10px] font-black uppercase tracking-[0.4em] ${isDarkMode ? 'text-slate-400' : 'text-slate-400'}`}>The Developer's Handbook</h1>
                            </div>
                            <h2 className={`text-4xl font-black tracking-tighter italic uppercase ${isDarkMode ? 'text-white' : 'text-navy-royal'}`}>QuickRef portal</h2>
                        </div>
                    </div>

                    <div className="flex items-center gap-4 flex-grow max-w-2xl">
                        <div className="relative group flex-grow">
                            <div className="absolute inset-y-0 left-5 flex items-center pointer-events-none">
                                <SearchIcon className={`w-5 h-5 ${isDarkMode ? 'text-slate-500' : 'text-slate-400'} group-focus-within:text-amber-500 transition-colors`} />
                            </div>
                            <input 
                                type="text"
                                placeholder="Search languages, frameworks, or tools..."
                                className={`w-full border-none rounded-2xl py-4 pl-14 pr-6 font-bold transition-all shadow-inner focus:ring-4 focus:ring-amber-500/20 ${
                                    isDarkMode ? 'bg-slate-700 text-white placeholder:text-slate-500' : 'bg-slate-100 text-navy-royal placeholder:text-slate-400'
                                }`}
                                value={searchQuery}
                                onChange={(e) => setSearchQuery(e.target.value)}
                            />
                        </div>
                        <button 
                            onClick={() => setIsDarkMode(!isDarkMode)}
                            className={`p-4 rounded-2xl border transition-all ${
                                isDarkMode ? 'bg-slate-700 border-slate-600 text-amber-400' : 'bg-white border-slate-100 text-slate-400'
                            }`}
                        >
                            {isDarkMode ? <SunIcon className="w-5 h-5" /> : <MoonIcon className="w-5 h-5" />}
                        </button>
                    </div>
                </div>
            </header>

            <main className="flex-grow p-6 md:p-12 overflow-y-auto custom-scrollbar relative">
                <div className="max-w-7xl mx-auto">
                    <AnimatePresence mode="wait">
                        {!selectedRef ? (
                            <motion.div 
                                key="list"
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                exit={{ opacity: 0, scale: 0.95 }}
                                className="space-y-16"
                            >
                                {categories.map(cat => {
                                    const catRefs = filteredRefs.filter(r => r.category === cat);
                                    if (catRefs.length === 0) return null;

                                    return (
                                        <div key={cat}>
                                            <div className="flex items-center gap-6 mb-10">
                                                <h3 className={`text-[12px] font-black uppercase tracking-[0.5em] italic ${isDarkMode ? 'text-amber-500/80' : 'text-amber-600/80'}`}>{cat}</h3>
                                                <div className={`h-px flex-grow ${isDarkMode ? 'bg-slate-800' : 'bg-slate-200'}`}></div>
                                            </div>
                                            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
                                                {catRefs.map((ref) => (
                                                    <motion.button
                                                        whileHover={{ y: -8 }}
                                                        key={ref.id}
                                                        onClick={() => setSelectedRef(ref)}
                                                        className={`p-8 flex flex-col items-start text-left group relative overflow-hidden rounded-[2.5rem] border transition-all duration-500 ${
                                                            isDarkMode 
                                                                ? 'bg-slate-800 border-slate-700 hover:border-amber-500/50 hover:shadow-2xl hover:shadow-amber-500/10' 
                                                                : 'bg-white border-slate-100 shadow-xl shadow-slate-200/50 hover:border-amber-500/30 hover:shadow-2xl'
                                                        }`}
                                                    >
                                                        <div className="w-16 h-16 rounded-2xl bg-slate-50 flex items-center justify-center mb-6 shadow-xl border border-white transition-all duration-700 group-hover:rotate-[360deg] dark:bg-slate-700 dark:border-slate-600">
                                                            <ref.icon className={`w-8 h-8 ${ref.color} icon-embossed`} />
                                                        </div>
                                                        <h4 className={`text-2xl font-black uppercase tracking-tight mb-2 group-hover:text-amber-500 transition-colors italic ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>{ref.title}</h4>
                                                        <p className={`text-xs font-semibold italic leading-relaxed ${isDarkMode ? 'text-slate-400' : 'text-slate-500'}`}>{ref.description}</p>
                                                        
                                                        <div className="mt-8 flex items-center gap-2">
                                                            <div className={`px-4 py-1.5 rounded-full text-[9px] font-black uppercase tracking-widest ${isDarkMode ? 'bg-slate-700 text-slate-400' : 'bg-slate-50 text-slate-400'}`}>
                                                                {ref.category}
                                                            </div>
                                                            <div className={`w-8 h-8 rounded-full border flex items-center justify-center group-hover:bg-amber-500 group-hover:text-white transition-all ${
                                                                isDarkMode ? 'bg-slate-700 border-slate-600 text-slate-500' : 'bg-white border-slate-100 text-slate-300'
                                                            }`}>
                                                                <StarIcon className="w-3.5 h-3.5" />
                                                            </div>
                                                        </div>
                                                    </motion.button>
                                                ))}
                                            </div>
                                        </div>
                                    );
                                })}
                            </motion.div>
                        ) : (
                            <motion.div 
                                key="detail"
                                initial={{ opacity: 0, x: 50 }}
                                animate={{ opacity: 1, x: 0 }}
                                exit={{ opacity: 0, x: -50 }}
                                className="space-y-12"
                            >
                                <div className="flex items-center justify-between">
                                    <button 
                                        onClick={() => setSelectedRef(null)}
                                        className={`flex items-center gap-3 text-[11px] font-black uppercase tracking-widest transition-colors ${
                                            isDarkMode ? 'text-slate-500 hover:text-amber-400' : 'text-slate-400 hover:text-amber-600'
                                        }`}
                                    >
                                        <ArrowLeftIcon className="w-5 h-5" />
                                        Return to Knowledge Hub
                                    </button>
                                    <div className="flex items-center gap-4">
                                        <button className={`flex items-center gap-2 px-6 py-3 rounded-2xl text-[10px] font-black uppercase tracking-widest hover:scale-105 active:scale-95 transition-all shadow-xl ${
                                            isDarkMode ? 'bg-slate-800 text-slate-300' : 'bg-white border border-slate-100 text-slate-500'
                                        }`}>
                                            <CloudIcon className="w-4 h-4" />
                                            Download PDF
                                        </button>
                                        <button className="flex items-center gap-2 px-8 py-3 bg-amber-500 text-white rounded-2xl text-[10px] font-black uppercase tracking-widest hover:scale-105 active:scale-95 transition-all shadow-2xl shadow-amber-500/30">
                                            <ExternalLinkIcon className="w-4 h-4" />
                                            Full Documentation
                                        </button>
                                    </div>
                                </div>

                                <div className={`rounded-[4rem] p-12 md:p-20 border transition-all relative overflow-hidden ${
                                    isDarkMode ? 'bg-slate-800 border-slate-700 shadow-3xl' : 'bg-white border-slate-100 shadow-3xl shadow-slate-200/50'
                                }`}>
                                    <div className={`absolute top-0 right-0 w-[600px] h-[600px] ${selectedRef.color.replace('text-', 'bg-')} opacity-5 blur-[150px] rounded-full -translate-y-1/2 translate-x-1/2 pointer-events-none`}></div>

                                    <div className="flex items-center gap-10 mb-20 relative z-10">
                                        <div className={`w-32 h-32 rounded-[2.5rem] flex items-center justify-center shadow-inner border transition-all ${
                                            isDarkMode ? 'bg-slate-700 border-slate-600' : 'bg-slate-50 border-slate-100'
                                        }`}>
                                            <selectedRef.icon className={`w-16 h-16 ${selectedRef.color} icon-embossed`} />
                                        </div>
                                        <div className="space-y-3">
                                            <div className="flex items-center gap-4">
                                                <span className="text-[11px] font-black uppercase px-4 py-1.5 bg-slate-900 text-white rounded-full tracking-widest dark:bg-amber-500 dark:text-slate-900">{selectedRef.category}</span>
                                                <div className="flex items-center gap-1.5 text-amber-500">
                                                    <SparklesIcon className="w-4 h-4 fill-current" />
                                                    <span className="text-[10px] font-black uppercase tracking-widest">Enterprise Certified</span>
                                                </div>
                                            </div>
                                            <h2 className={`text-6xl md:text-8xl font-black tracking-tighter italic uppercase ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>{selectedRef.content.title}</h2>
                                        </div>
                                    </div>

                                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 relative z-10">
                                        {selectedRef.content.sections.map((section, idx) => (
                                            <div key={idx} className="space-y-8">
                                                <div className="flex items-center gap-6">
                                                    <h3 className={`text-2xl font-black uppercase italic tracking-tight ${isDarkMode ? 'text-amber-400' : 'text-slate-900'}`}>{section.title}</h3>
                                                    <div className={`h-1 flex-grow rounded-full ${isDarkMode ? 'bg-slate-700' : 'bg-slate-50'}`}></div>
                                                </div>
                                                <div className="space-y-5">
                                                    {section.items.map((item, i) => (
                                                        <div key={i} className={`group rounded-3xl p-6 border transition-all flex items-center justify-between gap-6 ${
                                                            isDarkMode 
                                                                ? 'bg-slate-700/50 border-transparent hover:border-amber-500/30 hover:bg-slate-700' 
                                                                : 'bg-slate-50 border-transparent hover:border-slate-200 hover:bg-white hover:shadow-2xl hover:shadow-slate-200/50'
                                                        }`}>
                                                            <div className="flex-grow">
                                                                <code className={`text-base font-black block mb-2 font-mono tracking-tight ${isDarkMode ? 'text-amber-400' : 'text-amber-600'}`}>
                                                                    {item.cmd}
                                                                </code>
                                                                <p className={`text-[12px] font-bold uppercase tracking-wide italic ${isDarkMode ? 'text-slate-400' : 'text-slate-500'}`}>
                                                                    {item.desc}
                                                                </p>
                                                            </div>
                                                            <button 
                                                                className={`p-4 rounded-2xl shadow-md transition-all active:scale-90 relative ${
                                                                    copySuccess === item.cmd 
                                                                        ? 'bg-green-500 text-white' 
                                                                        : isDarkMode ? 'bg-slate-600 text-slate-400 hover:text-amber-400' : 'bg-white text-slate-300 hover:text-amber-600'
                                                                }`}
                                                                onClick={() => handleCopy(item.cmd)}
                                                            >
                                                                {copySuccess === item.cmd ? <CheckCircleIcon className="w-5 h-5" /> : <CopyIcon className="w-5 h-5" />}
                                                                {copySuccess === item.cmd && (
                                                                    <div className="absolute -top-10 left-1/2 -translate-x-1/2 bg-black text-white text-[10px] font-black uppercase px-3 py-1 rounded shadow-xl whitespace-nowrap">
                                                                        Copied!
                                                                    </div>
                                                                )}
                                                            </button>
                                                        </div>
                                                    ))}
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                </div>

                                {/* AI Recommendation Banner */}
                                <div className={`rounded-[3rem] p-12 text-white flex flex-col lg:flex-row items-center justify-between gap-10 shadow-3xl relative overflow-hidden transition-all group ${
                                    isDarkMode ? 'bg-indigo-900 border border-indigo-800' : 'bg-slate-900'
                                }`}>
                                    <div className="absolute top-0 right-0 w-96 h-96 bg-white/5 blur-[100px] rounded-full translate-x-20 -translate-y-20"></div>
                                    <div className="flex items-center gap-8 relative z-10">
                                        <div className="w-20 h-20 rounded-3xl bg-white/10 backdrop-blur-xl flex items-center justify-center border border-white/20 shadow-2xl group-hover:rotate-12 transition-transform duration-500">
                                            <CpuIcon className="w-10 h-10 text-amber-400" />
                                        </div>
                                        <div className="max-w-xl">
                                            <h4 className="text-3xl font-black italic uppercase tracking-tighter mb-2 leading-none">Synthesize Intelligence</h4>
                                            <p className="text-base font-medium text-white/60 italic">Our Gemini-powered agents can generate custom implementation scripts based on these {selectedRef.title} primitives.</p>
                                        </div>
                                    </div>
                                    <button className="px-12 py-5 bg-white text-slate-900 rounded-2xl font-black uppercase tracking-widest text-xs hover:scale-110 active:scale-95 transition-all shadow-2xl whitespace-nowrap relative z-10">
                                        Generate Custom Script
                                    </button>
                                </div>
                            </motion.div>
                        )}
                    </AnimatePresence>
                </div>
            </main>

            {/* Decorative Static */}
            <div className={`fixed bottom-0 right-0 p-8 pointer-events-none opacity-[0.03] select-none z-0 ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>
                <span className="text-[200px] font-black uppercase italic tracking-tighter leading-none">REF.PORTAL</span>
            </div>
        </div>
    );
};
