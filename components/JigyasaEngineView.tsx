
import React, { useState, useRef, useEffect } from 'react';
import { NetworkIcon, SearchIcon, DownloadIcon, RefreshCwIcon } from './icons';
import { generateContent } from '../services/geminiService';
import { GEMINI_MODEL_FLASH } from '../constants';
import type { KeywordData } from '../types';

// D3-like SVG Visualization Component for the "Wheel"
const SearchWheel: React.FC<{ data: KeywordData[]; keyword: string }> = ({ data, keyword }) => {
    const radius = 300;
    const center = { x: 400, y: 400 };
    
    // Calculate node positions
    // We divide the circle into sectors based on branches
    const totalBranches = data.length;
    
    return (
        <div className="w-full overflow-x-auto flex justify-center py-10">
            <svg width="800" height="800" viewBox="0 0 800 800" className="max-w-full h-auto">
                <defs>
                    <marker id="arrowhead" markerWidth="10" markerHeight="7" refX="0" refY="3.5" orient="auto">
                        <polygon points="0 0, 10 3.5, 0 7" fill="#cbd5e1" />
                    </marker>
                </defs>
                
                {/* Center Keyword Node */}
                <circle cx={center.x} cy={center.y} r="60" fill="#f59e0b" className="animate-in zoom-in duration-500" />
                <text x={center.x} y={center.y} textAnchor="middle" dy=".3em" fill="white" fontWeight="bold" fontSize="14" className="uppercase tracking-widest pointer-events-none">
                    {keyword}
                </text>

                {data.map((branch, i) => {
                    const angleStep = (2 * Math.PI) / totalBranches;
                    const branchAngle = i * angleStep;
                    // Branch node position (inner circle)
                    const bx = center.x + Math.cos(branchAngle) * 120;
                    const by = center.y + Math.sin(branchAngle) * 120;

                    return (
                        <g key={branch.branch}>
                            {/* Line from center to branch */}
                            <line x1={center.x} y1={center.y} x2={bx} y2={by} stroke="#f59e0b" strokeWidth="2" />
                            
                            {/* Branch Node */}
                            <circle cx={bx} cy={by} r="25" fill="#1e293b" />
                            <text x={bx} y={by} textAnchor="middle" dy=".3em" fill="white" fontSize="10" fontWeight="bold" className="uppercase">
                                {branch.branch}
                            </text>

                            {/* Leaf Nodes (Queries) */}
                            {branch.queries.map((query, j) => {
                                // Spread queries in a fan shape around the branch angle
                                const leafTotal = branch.queries.length;
                                // const fanAngle = Math.PI / 3; // 60 degrees spread
                                // const startAngle = branchAngle - fanAngle / 2;
                                // const leafStep = fanAngle / leafTotal;
                                // const leafAngle = startAngle + j * leafStep;
                                
                                // Simpler radial layout for visibility
                                // Calculate angle offset for leaves belonging to this branch
                                const offset = (j - leafTotal / 2) * 0.15; 
                                const leafAngle = branchAngle + offset;
                                
                                const lx = center.x + Math.cos(leafAngle) * 320;
                                const ly = center.y + Math.sin(leafAngle) * 320;

                                // Dot position (end of line)
                                const dx = center.x + Math.cos(leafAngle) * 280;
                                const dy = center.y + Math.sin(leafAngle) * 280;

                                return (
                                    <g key={j} className="hover:opacity-100 opacity-80 transition-opacity cursor-pointer group">
                                        {/* Curve/Line from branch to leaf */}
                                        <path d={`M ${bx} ${by} Q ${bx + (dx-bx)/2} ${by + (dy-by)/2} ${dx} ${dy}`} fill="none" stroke="#cbd5e1" strokeWidth="1" />
                                        <circle cx={dx} cy={dy} r="4" fill="#f59e0b" />
                                        
                                        {/* Text Label - rotated for readability if needed, currently horizontal for simplicity */}
                                        <text 
                                            x={lx} 
                                            y={ly} 
                                            textAnchor={lx > center.x ? "start" : "end"} 
                                            alignmentBaseline="middle"
                                            fontSize="10" 
                                            fill="#475569"
                                            className="font-medium group-hover:fill-primary group-hover:font-bold"
                                        >
                                            {query}
                                        </text>
                                    </g>
                                );
                            })}
                        </g>
                    );
                })}
            </svg>
        </div>
    );
};

export const JigyasaEngineView: React.FC = () => {
    const [keyword, setKeyword] = useState('');
    const [region, setRegion] = useState('in'); // Default India
    const [isLoading, setIsLoading] = useState(false);
    const [results, setResults] = useState<KeywordData[] | null>(null);
    const [errorMsg, setErrorMsg] = useState<string | null>(null);
    const [viewMode, setViewMode] = useState<'wheel' | 'list'>('wheel');

    const generateInsights = async () => {
        if (!keyword.trim()) return;
        setIsLoading(true);
        setResults(null);
        setErrorMsg(null);

        try {
            const systemPrompt = `Act as a search listening tool like AnswerThePublic. 
            Generate a list of questions and search queries related to the keyword "${keyword}" for the region "${region}".
            Categorize them exactly into these branches: "who", "what", "where", "when", "why", "how", "can", "are".
            Provide 5 unique queries for each branch.
            Return ONLY raw JSON.`;

            const response = await generateContent(keyword, [], {
                model: GEMINI_MODEL_FLASH,
                temperature: 0.5,
                maxOutputTokens: 2048,
                systemInstruction: systemPrompt
            });

            if (response.text) {
                const cleaned = response.text
                    .replace(/^```(?:json)?\s*/i, '')
                    .replace(/\s*```$/i, '')
                    .trim();
                setResults(JSON.parse(cleaned));
            }
        } catch (error) {
            console.error(error);
            setErrorMsg(error instanceof Error ? error.message : "Failed to generate insights. Please try again.");
        } finally {
            setIsLoading(false);
        }
    };

    const downloadCSV = () => {
        if (!results) return;
        let csvContent = "data:text/csv;charset=utf-8,Type,Query\n";
        results.forEach(branch => {
            branch.queries.forEach(q => {
                csvContent += `${branch.branch},"${q}"\n`;
            });
        });
        const encodedUri = encodeURI(csvContent);
        const link = document.createElement("a");
        link.setAttribute("href", encodedUri);
        link.setAttribute("download", `jigyasa_${keyword}.csv`);
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
    };

    return (
        <div className="flex-grow flex flex-col h-full bg-app">
            <header className="flex-shrink-0 bg-surface border-b border-border-primary p-6">
                <div className="max-w-7xl mx-auto flex items-center justify-between">
                    <div className="flex items-center space-x-4">
                        <div className="p-3 rounded-2xl bg-amber-100 shadow-inner">
                            <NetworkIcon className="w-8 h-8 text-amber-600" />
                        </div>
                        <div>
                            <h1 className="text-3xl font-black text-primary tracking-tight">Jigyasa Engine</h1>
                            <p className="text-secondary text-sm font-medium uppercase tracking-widest opacity-60">Search Listening & Keyword Visualization</p>
                        </div>
                    </div>
                </div>
            </header>

            <main className="flex-grow overflow-y-auto p-8">
                <div className="max-w-4xl mx-auto">
                    {/* Search Bar */}
                    <div className="bg-surface p-8 rounded-[2.5rem] border border-border-primary shadow-lg mb-12 text-center">
                        <h2 className="text-2xl font-bold text-primary mb-6">Discover what the world is asking.</h2>
                        <div className="flex flex-col md:flex-row gap-4 relative max-w-2xl mx-auto">
                            <div className="relative flex-grow">
                                <SearchIcon className="absolute left-4 top-1/2 -translate-y-1/2 text-secondary w-5 h-5" />
                                <input 
                                    type="text" 
                                    value={keyword}
                                    onChange={(e) => setKeyword(e.target.value)}
                                    placeholder="e.g. chocolate, running shoes, AI..." 
                                    className="w-full pl-12 pr-4 py-4 rounded-xl border border-border-primary bg-app focus:outline-none focus:ring-2 focus:ring-amber-500 text-lg font-bold"
                                    onKeyDown={(e) => e.key === 'Enter' && generateInsights()}
                                />
                            </div>
                            <select 
                                value={region} 
                                onChange={(e) => setRegion(e.target.value)}
                                className="px-4 py-4 rounded-xl border border-border-primary bg-app font-bold text-secondary focus:ring-2 focus:ring-amber-500"
                            >
                                <option value="in">India (English)</option>
                                <option value="us">United States</option>
                                <option value="uk">United Kingdom</option>
                            </select>
                            <button 
                                onClick={generateInsights}
                                disabled={isLoading || !keyword}
                                className="px-8 py-4 bg-amber-500 hover:bg-amber-600 text-white font-black rounded-xl shadow-lg transition-transform active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed"
                            >
                                {isLoading ? <RefreshCwIcon className="w-6 h-6 animate-spin" /> : 'Search'}
                            </button>
                        </div>
                    </div>

                    {errorMsg && (
                        <div className="mb-8 p-4 rounded-2xl bg-rose-50 border border-rose-200 text-rose-700 text-sm font-medium">
                            {errorMsg}
                        </div>
                    )}

                    {/* Results Area */}
                    {results && (
                        <div className="animate-in fade-in slide-in-from-bottom-8 duration-700">
                            <div className="flex justify-between items-center mb-8">
                                <div className="flex space-x-2 bg-white border border-border-primary rounded-lg p-1">
                                    <button 
                                        onClick={() => setViewMode('wheel')}
                                        className={`px-4 py-2 rounded-md text-xs font-bold uppercase tracking-wider transition-all ${viewMode === 'wheel' ? 'bg-amber-500 text-white' : 'text-secondary hover:bg-slate-100'}`}
                                    >
                                        Visualization
                                    </button>
                                    <button 
                                        onClick={() => setViewMode('list')}
                                        className={`px-4 py-2 rounded-md text-xs font-bold uppercase tracking-wider transition-all ${viewMode === 'list' ? 'bg-amber-500 text-white' : 'text-secondary hover:bg-slate-100'}`}
                                    >
                                        Data List
                                    </button>
                                </div>
                                <button onClick={downloadCSV} className="flex items-center gap-2 text-sm font-bold text-amber-600 hover:bg-amber-50 px-4 py-2 rounded-lg transition-colors">
                                    <DownloadIcon className="w-4 h-4" /> Download CSV
                                </button>
                            </div>

                            <div className="bg-surface rounded-[2rem] border border-border-primary shadow-sm overflow-hidden min-h-[600px]">
                                {viewMode === 'wheel' ? (
                                    <SearchWheel data={results} keyword={keyword} />
                                ) : (
                                    <div className="p-8 grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                                        {results.map((branch, i) => (
                                            <div key={i} className="bg-app p-6 rounded-2xl">
                                                <h3 className="font-black text-amber-600 uppercase tracking-widest mb-4 border-b border-border-secondary pb-2">{branch.branch}</h3>
                                                <ul className="space-y-2">
                                                    {branch.queries.map((q, j) => (
                                                        <li key={j} className="text-sm font-medium text-primary flex items-start gap-2">
                                                            <span className="w-1.5 h-1.5 rounded-full bg-slate-300 mt-1.5 flex-shrink-0"></span>
                                                            {q}
                                                        </li>
                                                    ))}
                                                </ul>
                                            </div>
                                        ))}
                                    </div>
                                )}
                            </div>
                        </div>
                    )}
                </div>
            </main>
        </div>
    );
};
