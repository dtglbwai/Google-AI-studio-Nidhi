import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  SearchIcon, CodeIcon, TerminalIcon, DatabaseIcon,
  WrenchScrewdriverIcon, SparklesIcon, CpuIcon,
  ArrowLeftIcon, StarIcon, ZapIcon,
  CheckCircleIcon, CopyIcon, DownloadIcon,
  LayoutIcon, CoffeeIcon, BoxIcon, MoonIcon, SunIcon
} from './icons';
import { generateContent } from '../services/geminiService';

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
  const [scriptTask, setScriptTask] = useState('');
  const [generatedScript, setGeneratedScript] = useState<string | null>(null);
  const [isGenerating, setIsGenerating] = useState(false);

  const filteredRefs = useMemo(() => {
    return QUICK_REFS.filter(ref =>
      ref.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      ref.category.toLowerCase().includes(searchQuery.toLowerCase()) ||
      ref.description.toLowerCase().includes(searchQuery.toLowerCase())
    );
  }, [searchQuery]);

  const categories = useMemo(() => Array.from(new Set(QUICK_REFS.map(r => r.category))), []);

  const handleCopy = (text: string) => {
    navigator.clipboard.writeText(text);
    setCopySuccess(text);
    setTimeout(() => setCopySuccess(null), 1800);
  };

  const handleDownloadCheatsheet = (ref: RefItem) => {
    const lines = [
      `${ref.content.title.toUpperCase()} (${ref.category})`,
      '==========================================',
      ''
    ];
    ref.content.sections.forEach((sec) => {
      lines.push(`## ${sec.title}`);
      sec.items.forEach((it) => lines.push(`  ${it.cmd.padEnd(32)} # ${it.desc}`));
      lines.push('');
    });
    const blob = new Blob([lines.join('\n')], { type: 'text/markdown;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${ref.id}_cheatsheet.md`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleGenerateCustomScript = async () => {
    if (!selectedRef || isGenerating) return;
    setIsGenerating(true);
    try {
      const taskDesc = scriptTask.trim() || `production-ready starter utility using ${selectedRef.title} best practices`;
      const res = await generateContent(`Generate a clean, commented ${selectedRef.title} script for: ${taskDesc}. Output concise code and brief usage note.`);
      setGeneratedScript(res.text || 'No script generated.');
    } catch (err) {
      setGeneratedScript(`Error: ${err instanceof Error ? err.message : 'Generation failed'}`);
    } finally {
      setIsGenerating(false);
    }
  };

  return (
    <div className={`flex flex-col h-full transition-colors duration-500 ${isDarkMode ? 'bg-slate-900 text-white' : 'bg-slate-50 text-slate-900'} relative overflow-hidden font-sans`}>
      <header className={`${isDarkMode ? 'bg-slate-800 border-slate-700' : 'bg-white border-slate-100'} border-b p-6 md:p-10 sticky top-0 z-30 shadow-xl`}>
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="flex items-center gap-6">
            <button
              onClick={selectedRef ? () => { setSelectedRef(null); setGeneratedScript(null); } : onBack}
              className={`p-4 rounded-2xl shadow-lg border transition-all hover:scale-110 ${isDarkMode ? 'bg-slate-700 border-slate-600 text-slate-300' : 'bg-white border-slate-100 text-slate-500'}`}
            >
              <ArrowLeftIcon className="w-5 h-5" />
            </button>
            <div>
              <div className="flex items-center gap-2 mb-1">
                <ZapIcon className="w-4 h-4 text-amber-500 fill-current" />
                <h1 className="text-[10px] font-black uppercase tracking-[0.4em] text-slate-400">The Developer's Handbook</h1>
              </div>
              <h2 className={`text-4xl font-black tracking-tighter italic uppercase ${isDarkMode ? 'text-white' : 'text-navy-royal'}`}>QuickRef Portal</h2>
            </div>
          </div>

          <div className="flex items-center gap-4 flex-grow max-w-2xl">
            <div className="relative group flex-grow">
              <SearchIcon className="w-5 h-5 text-slate-400 absolute left-5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                placeholder="Search languages, frameworks, or tools..."
                className={`w-full rounded-2xl py-4 pl-14 pr-6 font-bold outline-none ${isDarkMode ? 'bg-slate-700 text-white' : 'bg-slate-100 text-navy-royal'}`}
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>
            <button
              onClick={() => setIsDarkMode(!isDarkMode)}
              className={`p-4 rounded-2xl border ${isDarkMode ? 'bg-slate-700 border-slate-600 text-amber-400' : 'bg-white border-slate-100 text-slate-400'}`}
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
              <motion.div key="list" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="space-y-16">
                {categories.map(cat => {
                  const catRefs = filteredRefs.filter(r => r.category === cat);
                  if (catRefs.length === 0) return null;
                  return (
                    <div key={cat}>
                      <div className="flex items-center gap-6 mb-8">
                        <h3 className="text-xs font-black uppercase tracking-[0.4em] italic text-amber-500">{cat}</h3>
                        <div className={`h-px flex-grow ${isDarkMode ? 'bg-slate-800' : 'bg-slate-200'}`}></div>
                      </div>
                      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                        {catRefs.map((ref) => (
                          <button
                            key={ref.id}
                            onClick={() => { setSelectedRef(ref); setGeneratedScript(null); }}
                            className={`p-8 flex flex-col items-start text-left rounded-[2rem] border transition-all hover:-translate-y-1 ${
                              isDarkMode ? 'bg-slate-800 border-slate-700 hover:border-amber-500/50' : 'bg-white border-slate-100 shadow-lg hover:border-amber-400'
                            }`}
                          >
                            <div className={`w-14 h-14 rounded-2xl flex items-center justify-center mb-5 ${isDarkMode ? 'bg-slate-700' : 'bg-slate-50'}`}>
                              <ref.icon className={`w-7 h-7 ${ref.color}`} />
                            </div>
                            <h4 className="text-xl font-black uppercase tracking-tight mb-2 italic">{ref.title}</h4>
                            <p className="text-xs text-slate-400">{ref.description}</p>
                            <div className="mt-6 flex items-center gap-2 text-[10px] font-black uppercase text-amber-500">
                              <StarIcon className="w-3.5 h-3.5" /> Open Reference
                            </div>
                          </button>
                        ))}
                      </div>
                    </div>
                  );
                })}
              </motion.div>
            ) : (
              <motion.div key="detail" initial={{ opacity: 0, x: 30 }} animate={{ opacity: 1, x: 0 }} className="space-y-10">
                <div className="flex flex-wrap items-center justify-between gap-4">
                  <button
                    onClick={() => { setSelectedRef(null); setGeneratedScript(null); }}
                    className="flex items-center gap-2 text-xs font-black uppercase tracking-widest text-slate-400 hover:text-amber-500"
                  >
                    <ArrowLeftIcon className="w-4 h-4" /> Return to Knowledge Hub
                  </button>
                  <button
                    onClick={() => handleDownloadCheatsheet(selectedRef)}
                    className="flex items-center gap-2 px-6 py-3 rounded-2xl bg-amber-500 text-white text-xs font-black uppercase tracking-widest shadow-lg hover:bg-amber-600"
                  >
                    <DownloadIcon className="w-4 h-4" /> Download Cheatsheet (.md)
                  </button>
                </div>

                <div className={`rounded-[3rem] p-8 md:p-14 border ${isDarkMode ? 'bg-slate-800 border-slate-700' : 'bg-white border-slate-100 shadow-xl'}`}>
                  <div className="flex items-center gap-6 mb-12">
                    <div className={`w-20 h-20 rounded-2xl flex items-center justify-center ${isDarkMode ? 'bg-slate-700' : 'bg-slate-50'}`}>
                      <selectedRef.icon className={`w-10 h-10 ${selectedRef.color}`} />
                    </div>
                    <div>
                      <span className="text-[10px] font-black uppercase px-3 py-1 bg-amber-500 text-white rounded-full">{selectedRef.category}</span>
                      <h2 className="text-4xl md:text-5xl font-black tracking-tighter italic uppercase mt-2">{selectedRef.content.title}</h2>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
                    {selectedRef.content.sections.map((section, idx) => (
                      <div key={idx} className="space-y-4">
                        <h3 className="text-lg font-black uppercase italic text-amber-500">{section.title}</h3>
                        <div className="space-y-3">
                          {section.items.map((item, i) => (
                            <div
                              key={i}
                              className={`rounded-2xl p-4 border flex items-center justify-between gap-4 ${
                                isDarkMode ? 'bg-slate-700/50 border-slate-600' : 'bg-slate-50 border-slate-100'
                              }`}
                            >
                              <div>
                                <code className="text-sm font-black font-mono text-amber-500 block">{item.cmd}</code>
                                <p className="text-xs text-slate-400 mt-1">{item.desc}</p>
                              </div>
                              <button
                                onClick={() => handleCopy(item.cmd)}
                                className="p-2.5 rounded-xl bg-white/10 hover:bg-amber-500 hover:text-white transition-colors"
                              >
                                {copySuccess === item.cmd ? <CheckCircleIcon className="w-4 h-4 text-emerald-500" /> : <CopyIcon className="w-4 h-4" />}
                              </button>
                            </div>
                          ))}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Live Gemini Script Generator */}
                <div className="rounded-[2.5rem] p-8 md:p-10 bg-slate-900 text-white space-y-5 shadow-2xl">
                  <div className="flex items-center gap-4">
                    <CpuIcon className="w-8 h-8 text-amber-400" />
                    <div>
                      <h4 className="text-xl font-black italic uppercase">Generate Custom {selectedRef.title} Script</h4>
                      <p className="text-xs text-slate-400">Powered by Gemini backend synthesis</p>
                    </div>
                  </div>
                  <div className="flex flex-col sm:flex-row gap-3">
                    <input
                      type="text"
                      value={scriptTask}
                      onChange={(e) => setScriptTask(e.target.value)}
                      placeholder={`Describe a ${selectedRef.title} script task (e.g., parse CSV and compute totals)...`}
                      className="flex-grow px-4 py-3 rounded-xl bg-black/50 border border-white/15 text-sm text-white outline-none"
                    />
                    <button
                      disabled={isGenerating}
                      onClick={handleGenerateCustomScript}
                      className="px-8 py-3 bg-amber-500 hover:bg-amber-400 text-slate-900 rounded-xl font-black uppercase text-xs tracking-wider disabled:opacity-50"
                    >
                      {isGenerating ? 'Synthesizing...' : 'Generate Script'}
                    </button>
                  </div>
                  {generatedScript && (
                    <pre className="bg-black/80 border border-white/10 rounded-2xl p-5 text-xs font-mono text-emerald-300 overflow-x-auto whitespace-pre-wrap">
                      {generatedScript}
                    </pre>
                  )}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </main>
    </div>
  );
};
