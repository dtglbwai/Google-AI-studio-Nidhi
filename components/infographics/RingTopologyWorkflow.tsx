
import React from 'react';
import { 
    SparklesIcon, DocsIcon, BrainCircuitIcon, GlobeIcon, StrategyPyramidIcon, 
    CodeIcon, SettingsIcon, ShieldIcon, BuildIcon 
} from '../icons';

const AgentNode: React.FC<{ icon: React.ElementType, title: string, description: string, className?: string }> = ({ icon: Icon, title, description, className }) => (
    <div className={`absolute flex flex-col items-center text-center p-3 bg-white rounded-xl shadow-lg border border-slate-200 w-40 ${className}`}>
        <div className="w-12 h-12 bg-indigo-100 rounded-full flex items-center justify-center mb-2">
            <Icon className="w-7 h-7 text-indigo-600" />
        </div>
        <h3 className="font-bold text-sm text-slate-800">{title}</h3>
        <p className="text-xs text-slate-500 mt-1">{description}</p>
    </div>
);

export const RingTopologyWorkflow: React.FC = () => {
    return (
        <div className="bg-slate-50 p-4 sm:p-8 flex items-center justify-center font-sans">
            <div className="flex flex-col items-center">
                 <header className="text-center mb-8">
                    <h1 className="text-3xl sm:text-4xl font-bold text-slate-800 tracking-tight">Agentic AI Ring Topology Workflow</h1>
                    <p className="mt-2 text-slate-600 max-w-2xl mx-auto">A visual representation of a cyclical, multi-agent workflow where each specialized agent performs a task in sequence, coordinated by a central reasoning engine.</p>
                </header>
                <div className="relative w-[800px] h-[800px]">
                    {/* Center Node */}
                    <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-10 flex flex-col items-center text-center p-4 bg-indigo-600 text-white rounded-full shadow-2xl w-48 h-48 justify-center">
                        <SparklesIcon className="w-12 h-12 mb-2" />
                        <h2 className="text-xl font-bold">Agentic AI</h2>
                        <p className="text-xs font-light">Core Engine</p>
                    </div>

                    {/* Ring Nodes */}
                    <AgentNode 
                        icon={DocsIcon} 
                        title="1. Prompt Agent" 
                        description="Receives user prompt, files, and instructions."
                        className="top-0 left-1/2 -translate-x-1/2"
                    />
                    <AgentNode 
                        icon={BrainCircuitIcon} 
                        title="2. Analysis Agent" 
                        description="Analyzes and understands the prompt's intent."
                        className="top-[96px] right-[96px]"
                    />
                     <AgentNode 
                        icon={GlobeIcon} 
                        title="3. Research Agent" 
                        description="Gathers necessary information from sources."
                        className="top-1/2 right-0 -translate-y-1/2"
                    />
                     <AgentNode 
                        icon={StrategyPyramidIcon} 
                        title="4. Decision Agent" 
                        description="Creates a step-by-step execution plan."
                        className="bottom-[96px] right-[96px]"
                    />
                     <AgentNode 
                        icon={CodeIcon} 
                        title="5. Implementing Agent" 
                        description="Executes the plan and builds the solution."
                        className="bottom-0 left-1/2 -translate-x-1/2"
                    />
                     <AgentNode 
                        icon={SettingsIcon} 
                        title="6. Error Fixing Agent" 
                        description="Automatically detects and fixes implementation errors."
                        className="bottom-[96px] left-[96px]"
                    />
                     <AgentNode 
                        icon={ShieldIcon} 
                        title="7. Testing Agent" 
                        description="Uses tools to test and verify the implementation."
                        className="top-1/2 left-0 -translate-y-1/2"
                    />
                     <AgentNode 
                        icon={BuildIcon}
                        title="8. Review Agent" 
                        description="Performs an overall analysis of the final output."
                        className="top-[96px] left-[96px]"
                    />

                    {/* Arrows connecting the nodes */}
                    <svg className="absolute top-0 left-0 w-full h-full" viewBox="0 0 800 800">
                        <defs>
                            <marker id="arrowhead-ring" markerWidth="10" markerHeight="7" refX="0" refY="3.5" orient="auto">
                                <polygon points="0 0, 10 3.5, 0 7" fill="#94a3b8" />
                            </marker>
                        </defs>
                        <circle 
                            cx="400" cy="400" r="240" 
                            fill="none" stroke="#cbd5e1" strokeWidth="2" strokeDasharray="10 10"
                        />
                        {/* Arrows on the circle path */}
                        <g transform="translate(400, 400)">
                            {[22.5, 67.5, 112.5, 157.5, 202.5, 247.5, 292.5, 337.5].map(angle => (
                                <g key={angle} transform={`rotate(${angle})`}>
                                    <path d="M 240,0 L 240,0" stroke="#94a3b8" strokeWidth="2" markerEnd="url(#arrowhead-ring)" />
                                </g>
                            ))}
                        </g>
                    </svg>
                </div>
            </div>
        </div>
    );
};
