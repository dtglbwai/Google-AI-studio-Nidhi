
import React from 'react';
import { 
    ReceiptIcon, MonitorIcon, ClipboardListIcon, TrendingUpIcon, 
    BriefcaseIcon, LightbulbIcon, WrenchScrewdriverIcon
} from './icons';
import { TOOLS } from '../constants/tools';
import type { Tool } from '../constants/tools';

interface OfficeHubViewProps {
    onSelectTool: (tool: Tool) => void;
    onSelectModule: (moduleId: string) => void;
}

// Exact match of IconTile from Dashboard.tsx for consistent grid layout
interface IconTileProps {
    icon: React.ElementType;
    label: string;
    onClick: () => void;
    accent: string;
}

const IconTile: React.FC<IconTileProps> = ({ icon: Icon, label, onClick, accent }) => {
    return (
        <button
            onClick={onClick}
            className="icon-tile group animate-in zoom-in-95 duration-500 p-2"
        >
            {/* RICH 3D EMBOSSED ICON CONTAINER - SMALL SIZE */}
            <div className={`w-10 h-10 rounded-lg flex items-center justify-center mb-1.5 transition-all duration-500 group-hover:scale-110 ${accent} bg-opacity-10`} 
                 style={{ filter: 'url(#glossy-rich-3d)' }}>
                <Icon className={`w-5 h-5 ${accent.replace('bg-', 'text-')}`} />
            </div>
            
            <span className="text-[9px] font-black uppercase tracking-[0.15em] text-primary transition-colors group-hover:text-accent">
                {label}
            </span>
            
            <div className={`absolute -bottom-3 left-1/2 -translate-x-1/2 w-6 h-0.5 rounded-full opacity-0 group-hover:opacity-100 transition-all duration-500 ${accent}`}></div>
        </button>
    );
};

const SectionHeader: React.FC<{ title: string; icon?: React.ElementType }> = ({ title, icon: Icon }) => (
    <div className="flex items-center gap-3 mb-4 mt-8 opacity-80 pl-4">
        {Icon && <Icon className="w-4 h-4 text-accent" />}
        <h3 className="text-xs font-black uppercase tracking-[0.2em] text-secondary">{title}</h3>
        <div className="h-px bg-border-primary flex-grow"></div>
    </div>
);

export const OfficeHubView: React.FC<OfficeHubViewProps> = ({ onSelectTool, onSelectModule }) => {
    
    const excelTool = TOOLS.find(t => t.id === 'excel-formula-bot');
    const pptTool = TOOLS.find(t => t.id === 'ppt-outline-gen');
    const meetingTool = TOOLS.find(t => t.id === 'meeting-summarizer');

    return (
        <div className="flex-grow overflow-y-auto w-full bg-app">
            <div className="p-8 md:p-12 lg:p-24 max-w-[1400px] mx-auto w-full relative">
                
                <header className="mb-12 text-center relative z-10">
                    <div className="inline-flex items-center gap-4 mb-8 px-6 py-2 bg-white/50 backdrop-blur-md rounded-full border border-white/40 shadow-xl">
                        <BriefcaseIcon className="w-8 h-8 text-orange-600" />
                        <div className="w-px h-4 bg-slate-300"></div>
                        <span className="text-[11px] font-black uppercase tracking-[0.4em] text-orange-600">Office Mastery</span>
                    </div>
                    <h1 className="text-5xl md:text-7xl font-black tracking-tighter mb-6 bharat-3d-text">
                        Corporate AI Suite
                    </h1>
                    <p className="text-lg text-secondary font-medium max-w-2xl mx-auto leading-relaxed mb-8">
                        Master Excel, PowerBI, and Presentations with AI. 10x your office productivity.
                    </p>
                </header>

                {/* AI Tools Grid */}
                <SectionHeader title="Productivity Tools" icon={WrenchScrewdriverIcon} />
                <div className="grid grid-cols-3 md:grid-cols-5 lg:grid-cols-6 xl:grid-cols-8 gap-4 relative z-10">
                    {excelTool && (
                        <IconTile 
                            icon={ReceiptIcon} 
                            label="Excel Bot" 
                            onClick={() => onSelectTool(excelTool)} 
                            accent="bg-green-600" 
                        />
                    )}
                    {pptTool && (
                        <IconTile 
                            icon={MonitorIcon} 
                            label="PPT Maker" 
                            onClick={() => onSelectTool(pptTool)} 
                            accent="bg-orange-500" 
                        />
                    )}
                    {meetingTool && (
                        <IconTile 
                            icon={ClipboardListIcon} 
                            label="Minutes" 
                            onClick={() => onSelectTool(meetingTool)} 
                            accent="bg-blue-500" 
                        />
                    )}
                </div>

                {/* Learning Modules Grid */}
                <SectionHeader title="Mastery Workshops" icon={LightbulbIcon} />
                <div className="grid grid-cols-3 md:grid-cols-5 lg:grid-cols-6 xl:grid-cols-8 gap-4 relative z-10">
                    <IconTile 
                        icon={ReceiptIcon} 
                        label="Excel AI" 
                        onClick={() => onSelectModule('excel-ai-mastery')} 
                        accent="bg-green-500" 
                    />
                    <IconTile 
                        icon={TrendingUpIcon} 
                        label="PowerBI" 
                        onClick={() => onSelectModule('powerbi-ai-integration')} 
                        accent="bg-yellow-500" 
                    />
                    <IconTile 
                        icon={MonitorIcon} 
                        label="Presentations" 
                        onClick={() => onSelectModule('ppt-ai-storytelling')} 
                        accent="bg-orange-500" 
                    />
                    <IconTile 
                        icon={ClipboardListIcon} 
                        label="Hacks" 
                        onClick={() => onSelectModule('office-productivity-hacks')} 
                        accent="bg-purple-500" 
                    />
                </div>

            </div>
        </div>
    );
};
