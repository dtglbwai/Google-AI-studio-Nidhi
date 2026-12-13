
import React from 'react';
import { BookOpenIcon } from './icons';
import type { LearningModule } from '../types';
// FIX: Corrected imports for learning modules to point to their specific constant files.
import { LEARNING_MODULES } from '../constants/learningModules';
import { AGENTIC_AI_MODULES } from '../constants/agenticAiModules';
import { AGENTIC_AI_WORKFLOW_MODULES } from '../constants/agenticAiWorkflowModules';
import { AGENTIC_AI_WORKFLOW_SETUP_MODULES } from '../constants/agenticAiWorkflowSetupModules';
import { AGENTIC_AI_TOPOLOGIES_MODULES } from '../constants/agenticAiTopologiesModules';
import { RING_TOPOLOGY_WORKFLOW_MODULES } from '../constants/ringTopologyWorkflowModules';
import { DIGITAL_ART_MODULES } from '../constants/digitalArtModules';
import { ETHICAL_HACKING_MODULES } from '../constants/ethicalHackingModules';
import { AI_BUSINESS_MODULES } from '../constants/aiBusinessModules';
import { AI_GUIDES_MODULES } from '../constants/aiGuidesModules';
import { PROBLEM_SOLVING_MODULES } from '../constants/problemSolvingModules';
import { TROUBLESHOOTING_MODULES } from '../constants/troubleshootingModule';
import { CONTENT_CREATION_MODULES } from '../constants/contentCreationModules';
import { PROMPT_ENGINEERING_MODULES } from '../constants/promptEngineeringModules';
import { MARKETING_MODULES } from '../constants/marketingModules';
import { PSYCHOLOGY_MODULES } from '../constants/psychologyModules';
import { LEARNING_METHOD_MODULES } from '../constants/learningMethodModules';
import { TEAMWORK_MODULES } from '../constants/teamworkModules';
import { GITHUB_MODULES } from '../constants/githubModules';
import { CURSOR_MODULES } from '../constants/cursorModules';
import { SOCIAL_MEDIA_MARKETING_MODULES } from '../constants/socialMediaMarketingModules';
import { INFOGRAPHIC_MODULES } from '../constants/infographicModules';
import { D2C_BRAND_BUILDING_MODULES } from '../constants/d2cBrandBuildingModules';
import { BACKEND_CODING_MODULES } from '../constants/backendCodingModules';
import { BUILD_FAST_WITH_AI_MODULES } from '../constants/buildFastWithAiModules';
import { N8N_TERMINOLOGY_MODULES } from '../constants/n8nTerminologyModules';
import { N8N_WORKFLOW_MODULES } from '../constants/n8nWorkflowModules';
import { SOLA_AI_MODULES } from '../constants/solaAiModules';
import { DESIGN_SYSTEM_MODULES } from '../constants/designSystemModules';
import { AI_ENGINEER_ROADMAP_MODULES } from '../constants/aiEngineerRoadmapModules'; 
import { OFFICE_MASTERY_MODULES } from '../constants/officeMasteryModules'; // NEW IMPORT

interface LearningHubViewProps {
  onSelectModule: (moduleId: string) => void;
}

const ModuleCard: React.FC<{ module: LearningModule; onSelect: () => void; colorClass: string }> = ({ module, onSelect, colorClass }) => (
  <button
    onClick={onSelect}
    className="bg-surface hover:shadow-xl hover:-translate-y-1.5 border border-border-primary rounded-[2.5rem] p-7 flex flex-col items-start text-left transition-all duration-300 ease-in-out group"
  >
    <div className={`w-11 h-11 rounded-2xl flex items-center justify-center mb-5 transition-colors ${colorClass} bg-opacity-10 group-hover:bg-opacity-20`}>
      <module.icon className={`w-6 h-6 ${colorClass.replace('bg-', 'text-')}`} />
    </div>
    <h3 className="font-black text-primary text-base tracking-tight leading-tight">{module.title}</h3>
    <p className="text-xs font-medium text-secondary mt-2 flex-grow line-clamp-2">{module.description}</p>
    <span className={`text-[10px] font-black uppercase tracking-widest mt-6 ${colorClass.replace('bg-', 'text-')}`}>Begin Lesson →</span>
  </button>
);

const CategorySection: React.FC<{ title: string; modules: LearningModule[]; onSelect: (id: string) => void; color: string }> = ({ title, modules, onSelect, color }) => (
    <section className="animate-in fade-in slide-in-from-bottom-4 duration-500">
        <div className="flex items-center space-x-4 mb-8">
            <h2 className="text-xl font-black text-primary uppercase tracking-tighter">{title}</h2>
            <div className={`h-px flex-grow ${color} opacity-20`}></div>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {modules.map((m) => <ModuleCard key={m.id} module={m} onSelect={() => onSelect(m.id)} colorClass={color} />)}
        </div>
    </section>
);

export const LearningHubView: React.FC<LearningHubViewProps> = ({ onSelectModule }) => {
  return (
    <div className="p-6 md:p-12 max-w-7xl mx-auto w-full">
      <header className="mb-16">
        <div className="flex items-center gap-4 mb-4">
          <div className="p-3 rounded-2xl bg-emerald-500 bg-opacity-10">
            <BookOpenIcon className="w-8 h-8 text-emerald-500" />
          </div>
          <div>
            <h1 className="text-4xl md:text-5xl font-black text-primary tracking-tighter uppercase">Learning Hub</h1>
            <p className="text-secondary mt-1 text-lg font-medium">Elevate your skills with elite AI & business knowledge.</p>
          </div>
        </div>
      </header>

      <div className="space-y-20 pb-20">
        <CategorySection title="Office Mastery (Be10x)" modules={OFFICE_MASTERY_MODULES} onSelect={onSelectModule} color="bg-orange-500" />
        <CategorySection title="AI Engineer Roadmap" modules={AI_ENGINEER_ROADMAP_MODULES} onSelect={onSelectModule} color="bg-emerald-500" />
        <CategorySection title="Visual Assets" modules={DESIGN_SYSTEM_MODULES} onSelect={onSelectModule} color="bg-rose-500" />
        <CategorySection title="Elite AI Workflows" modules={BUILD_FAST_WITH_AI_MODULES} onSelect={onSelectModule} color="bg-indigo-500" />
        <CategorySection title="Agentic Intelligence" modules={[...AGENTIC_AI_MODULES, ...RING_TOPOLOGY_WORKFLOW_MODULES]} onSelect={onSelectModule} color="bg-purple-500" />
        <CategorySection title="Automation Masters" modules={[...N8N_TERMINOLOGY_MODULES, ...N8N_WORKFLOW_MODULES]} onSelect={onSelectModule} color="bg-amber-500" />
        <CategorySection title="Content & Marketing" modules={[...CONTENT_CREATION_MODULES, ...MARKETING_MODULES]} onSelect={onSelectModule} color="bg-cyan-500" />
        <CategorySection title="Strategic Thinking" modules={[...PROBLEM_SOLVING_MODULES, ...PSYCHOLOGY_MODULES]} onSelect={onSelectModule} color="bg-emerald-500" />
      </div>
    </div>
  );
};
