
import React from 'react';
import { 
    TrendingUpIcon, BrainCircuitIcon, DelegationIcon, StrategyPyramidIcon, 
    MegaphoneIcon, PaintBrushIcon, TagIcon, ArrowUpIcon, LightbulbIcon
} from './icons';
import type { ActiveView } from '../types';

interface GuruHubViewProps {
    setActiveView: (view: ActiveView) => void;
}

const CoachCard: React.FC<{ 
    title: string; 
    description: string; 
    icon: React.ElementType; 
    onClick: () => void; 
    color: string;
    accentColor: string;
}> = ({ title, description, icon: Icon, onClick, color, accentColor }) => (
    <button 
        onClick={onClick} 
        className="group relative overflow-hidden bg-surface border border-border-primary rounded-[2.5rem] p-8 text-left hover:shadow-2xl transition-all duration-500 hover:-translate-y-2"
    >
        <div className={`absolute -top-12 -right-12 p-8 opacity-5 group-hover:opacity-10 transition-opacity ${color} rounded-full`}>
            <Icon className="w-64 h-64" />
        </div>
        <div className={`w-16 h-16 rounded-2xl flex items-center justify-center mb-8 ${color} bg-opacity-10 text-opacity-100 transition-transform group-hover:scale-110 duration-500`}>
            <Icon className={`w-8 h-8 ${accentColor}`} />
        </div>
        <h3 className="text-2xl font-black text-primary mb-3 tracking-tight">{title}</h3>
        <p className="text-sm text-secondary leading-relaxed mb-10 font-medium">{description}</p>
        <div className="flex items-center justify-between mt-auto">
            <span className={`text-[10px] font-black uppercase tracking-widest ${accentColor}`}>
                Start Session
            </span>
            <div className={`w-8 h-8 rounded-full border border-border-secondary flex items-center justify-center group-hover:bg-accent group-hover:border-accent transition-colors`}>
                <ArrowUpIcon className="w-4 h-4 text-secondary group-hover:text-white rotate-45 transition-colors" />
            </div>
        </div>
    </button>
);

export const GuruHubView: React.FC<GuruHubViewProps> = ({ setActiveView }) => {
    const coaches = [
        {
            title: "Productivity Guru",
            description: "Master time management with frameworks like Pomodoro, Eisenhower Matrix, and the 2-Minute Rule.",
            icon: TrendingUpIcon,
            view: 'karyakshamataGuru',
            color: 'bg-amber-500',
            accent: 'text-amber-600'
        },
        {
            title: "Deep Focus Coach",
            description: "Eliminate distractions and achieve flow state using proven neuro-scientific techniques.",
            icon: BrainCircuitIcon,
            view: 'ekagrataGuru',
            color: 'bg-violet-500',
            accent: 'text-violet-600'
        },
        {
            title: "Delegation Master",
            description: "Learn the art of effective leadership and team empowerment through strategic delegation.",
            icon: DelegationIcon,
            view: 'pratinidhitvaGuru',
            color: 'bg-blue-500',
            accent: 'text-blue-600'
        },
        {
            title: "Strategy Architect",
            description: "Build corporate, business, and functional strategies using the 4 Levels of Strategy pyramid.",
            icon: StrategyPyramidIcon,
            view: 'rananitiGuru',
            color: 'bg-emerald-500',
            accent: 'text-emerald-600'
        },
        {
            title: "Marketing Strategist",
            description: "Optimize your sales funnel with the AIDA model and data-driven market analysis.",
            icon: MegaphoneIcon,
            view: 'marketingGuru',
            color: 'bg-rose-500',
            accent: 'text-rose-600'
        },
        {
            title: "Design Thinker",
            description: "Solve complex problems with user-centric design principles: Empathize, Define, Ideate, Prototype, Test.",
            icon: PaintBrushIcon,
            view: 'uiuxGuru',
            color: 'bg-pink-500',
            accent: 'text-pink-600'
        },
        {
            title: "Brand Archetypist",
            description: "Define your brand's soul and voice using the 12 classic Jungian archetypes.",
            icon: TagIcon,
            view: 'brandingGuru',
            color: 'bg-indigo-500',
            accent: 'text-indigo-600'
        }
    ];

    return (
        <div className="flex-grow flex flex-col h-full bg-app overflow-y-auto custom-scrollbar">
            <header className="flex-shrink-0 bg-surface border-b border-border-primary p-8 md:p-12">
                <div className="max-w-7xl mx-auto flex items-center gap-6">
                    <div className="p-4 rounded-[1.5rem] bg-gradient-to-br from-amber-400 to-orange-500 shadow-xl shadow-orange-200/50">
                        <LightbulbIcon className="w-10 h-10 text-white" />
                    </div>
                    <div>
                        <h1 className="text-4xl md:text-5xl font-black text-primary tracking-tighter uppercase mb-2">Guru Hub</h1>
                        <p className="text-lg text-secondary font-medium max-w-2xl">
                            Your personal board of AI directors. Specialized coaches for every aspect of your enterprise.
                        </p>
                    </div>
                </div>
            </header>

            <main className="flex-grow p-8 md:p-12">
                <div className="max-w-7xl mx-auto">
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                        {coaches.map((coach) => (
                            <CoachCard 
                                key={coach.view}
                                title={coach.title}
                                description={coach.description}
                                icon={coach.icon}
                                onClick={() => setActiveView(coach.view as ActiveView)}
                                color={coach.color}
                                accentColor={coach.accent}
                            />
                        ))}
                    </div>
                </div>
            </main>
        </div>
    );
};
