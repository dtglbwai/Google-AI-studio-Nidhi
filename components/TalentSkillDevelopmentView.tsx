
import React from 'react';
import { motion } from 'motion/react';
import { 
  ArrowLeftIcon, ClipboardListIcon, FlowIcon, 
  UsersIcon, StrategyPyramidIcon, HandshakeIcon, 
  TrendingUpIcon, LibraryIcon, InspectIcon,
  SettingsIcon
} from './icons';

interface SkillNodeProps {
  side: 'left' | 'right';
  icon: React.ElementType;
  title: string;
  colorClass: string;
  delay: number;
}

const SkillNode: React.FC<SkillNodeProps> = ({ side, icon: Icon, title, colorClass, delay }) => {
  const isLeft = side === 'left';
  
  return (
    <motion.div 
      initial={{ opacity: 0, x: isLeft ? -100 : 100 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.8, delay, ease: "easeOut" }}
      className={`flex items-center gap-4 w-full max-w-md ${isLeft ? 'flex-row' : 'flex-row-reverse'}`}
    >
      <div className={`relative flex-grow h-20 ${colorClass} rounded-[2.5rem] flex items-center px-8 shadow-lg overflow-hidden group`}>
         {/* Glossy Overlay */}
         <div className="absolute inset-0 bg-white/10 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none"></div>
         <span className={`text-white font-bold leading-tight ${isLeft ? 'text-right flex-grow pr-2' : 'text-left flex-grow pl-2'}`}>
            {title}
         </span>
      </div>
      
      {/* Icon Circle */}
      <div className="relative z-10 w-20 h-20 rounded-full bg-white border-4 border-slate-100 flex items-center justify-center shadow-md shrink-0">
          <Icon className="w-10 h-10" />
      </div>
      
      {/* Connecting Line (CSS Based) */}
      <div className={`absolute h-0.5 bg-slate-300 w-24 -z-10 ${isLeft ? 'left-full -translate-x-12' : 'right-full translate-x-12'}`} />
    </motion.div>
  );
};

export const TalentSkillDevelopmentView: React.FC<{ onBack: () => void }> = ({ onBack }) => {
  const leftNodes = [
    { title: "Facilitating Your Skills Planning Process", icon: ClipboardListIcon, color: "bg-blue-600" },
    { title: "Facilitating Your Skills Development Strategy", icon: FlowIcon, color: "bg-pink-600" },
    { title: "Designing Your Succession & Career Management", icon: UsersIcon, color: "bg-orange-500" },
    { title: "Designing Your Graduate and Other Development", icon: StrategyPyramidIcon, color: "bg-purple-600" },
  ];

  const rightNodes = [
    { title: "Training Your HR & Line to Lead Talent", icon: HandshakeIcon, color: "bg-cyan-500" },
    { title: "Attracting Your Future Talent - EVP", icon: TrendingUpIcon, color: "bg-amber-500" },
    { title: "Designing Your Learning Academy/ L&D Function", icon: LibraryIcon, color: "bg-indigo-400" },
    { title: "Assessing Your Talent Potential", icon: InspectIcon, color: "bg-rose-600" },
  ];

  return (
    <div className="min-h-screen bg-slate-50 pt-24 pb-12 px-6 relative overflow-hidden font-sans selection:bg-blue-100 selection:text-blue-900">
      {/* Background patterns */}
      <div className="absolute inset-0 opacity-[0.03] pointer-events-none">
        <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(#000_1px,transparent_1px)] [background-size:20px_20px]"></div>
      </div>

      <div className="max-w-7xl mx-auto relative z-10">
        <button 
          onClick={onBack}
          className="mb-8 p-4 bg-white rounded-2xl hover:bg-slate-100 transition-all border border-slate-200 shadow-sm group"
        >
          <ArrowLeftIcon className="w-6 h-6 text-slate-600 group-hover:-translate-x-1 transition-transform" />
        </button>

        <div className="text-center mb-20">
          <motion.h1 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-5xl font-black text-slate-800 tracking-tight mb-4"
          >
            Talent & Skill Development
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="text-slate-500 text-lg font-medium"
          >
            Empowering Your Workforce for Future Excellence
          </motion.p>
        </div>

        <div className="relative flex flex-col lg:flex-row items-center justify-between gap-16 lg:gap-0 lg:h-[800px] max-w-6xl mx-auto">
          
          {/* Left Nodes Container */}
          <div className="flex flex-col gap-12 w-full lg:w-1/3 items-end">
            {leftNodes.map((node, i) => (
              <SkillNode key={i} side="left" icon={node.icon} title={node.title} colorClass={node.color} delay={0.1 * i} />
            ))}
          </div>

          {/* Central Hub */}
          <div className="relative flex items-center justify-center lg:w-1/3">
             {/* Central Circle */}
             <motion.div 
               initial={{ scale: 0, rotate: -180 }}
               animate={{ scale: 1, rotate: 0 }}
               transition={{ type: "spring", damping: 12, stiffness: 100, delay: 0.5 }}
               className="w-80 h-80 rounded-full bg-[#333] border-[16px] border-slate-100 shadow-[0_20px_50px_rgba(0,0,0,0.2)] flex flex-col items-center justify-center text-center p-8 z-20"
             >
                <div className="mb-4">
                   <SettingsIcon className="w-16 h-16 text-white/20 animate-spin-slow" />
                </div>
                <h2 className="text-3xl font-black text-white uppercase tracking-widest leading-tight">
                   Skill<br/>Development
                </h2>
                <div className="mt-4 flex gap-2">
                   <div className="w-1.5 h-1.5 bg-blue-500 rounded-full animate-bounce"></div>
                   <div className="w-1.5 h-1.5 bg-pink-500 rounded-full animate-bounce [animation-delay:0.2s]"></div>
                   <div className="w-1.5 h-1.5 bg-orange-500 rounded-full animate-bounce [animation-delay:0.4s]"></div>
                </div>
             </motion.div>

             {/* SVG Connecting Lines for Desktop */}
             <svg className="hidden lg:block absolute inset-0 w-full h-full pointer-events-none stroke-slate-200 fill-none" style={{ overflow: 'visible' }}>
                <defs>
                   <marker id="dot" viewBox="0 0 10 10" refX="5" refY="5" markerWidth="5" markerHeight="5">
                      <circle cx="5" cy="5" r="3" fill="#cbd5e1" />
                   </marker>
                </defs>
                {/* Visual lines handled by SkillNode absolute positioning in this simplified CSS/React mix */}
             </svg>
          </div>

          {/* Right Nodes Container */}
          <div className="flex flex-col gap-12 w-full lg:w-1/3 items-start">
             {rightNodes.map((node, i) => (
               <SkillNode key={i} side="right" icon={node.icon} title={node.title} colorClass={node.color} delay={0.1 * i + 0.3} />
             ))}
          </div>

        </div>

        {/* Footer Area */}
        <motion.div 
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="mt-32 text-center text-slate-400 text-sm font-bold uppercase tracking-[0.3em] flex items-center justify-center gap-4"
        >
          <div className="h-px w-20 bg-slate-200"></div>
          Precision Growth Framework v2.0
          <div className="h-px w-20 bg-slate-200"></div>
        </motion.div>
      </div>

      <style>{`
        .animate-spin-slow {
          animation: spin 8s linear infinite;
        }
        @keyframes spin {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
        .no-scrollbar::-webkit-scrollbar {
          display: none;
        }
        .no-scrollbar {
          -ms-overflow-style: none;
          scrollbar-width: none;
        }
      `}</style>
    </div>
  );
};
