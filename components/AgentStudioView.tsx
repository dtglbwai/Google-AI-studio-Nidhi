
import React from 'react';
import type { Agent } from '../types';
import { PlusIcon } from './icons';

interface AgentStudioViewProps {
  agents: Agent[];
  onSelectAgent: (agent: Agent) => void;
  onNewAgent: () => void;
}

const AgentCard: React.FC<{ agent: Agent; onSelect: () => void }> = ({ agent, onSelect }) => (
  <button
    onClick={onSelect}
    className="tile-3d-front p-8 flex flex-col items-start text-left transition-all duration-300 ease-in-out group bg-white colourful-card-indigo"
  >
    <div className="w-16 h-16 bg-white rounded-2xl flex items-center justify-center mb-6 shadow-xl border border-white transition-all duration-500 group-hover:rotate-12">
      <agent.icon className="w-8 h-8 text-accent icon-embossed" />
    </div>
    <h3 className="font-black text-primary text-xl uppercase italic tracking-tight mb-2 group-hover:text-accent transition-colors">{agent.name}</h3>
    <p className="text-xs font-medium text-secondary mt-1 flex-grow italic leading-relaxed opacity-80">{agent.description}</p>
    <div className="w-full flex justify-end mt-8">
        <span className="text-[10px] font-black text-accent uppercase tracking-widest bg-accent/5 px-3 py-1.5 rounded-full border border-accent/20">Use Agent →</span>
    </div>
  </button>
);

export const AgentStudioView: React.FC<AgentStudioViewProps> = ({ agents, onSelectAgent, onNewAgent }) => {
  return (
    <div className="p-6 md:p-10 max-w-7xl mx-auto w-full">
      <header className="mb-12 flex flex-col md:flex-row justify-between items-start md:items-center">
        <div>
            <h1 className="text-4xl md:text-5xl font-bold text-primary tracking-tight">Agent Studio</h1>
            <p className="text-secondary mt-3 text-lg md:text-xl">
                Build, test, and deploy custom AI agents for any task.
            </p>
        </div>
        <button
            onClick={onNewAgent}
            className="bg-accent hover:bg-accent-hover text-white font-medium py-2.5 px-5 rounded-lg flex items-center space-x-2 transition-colors mt-4 md:mt-0 flex-shrink-0"
        >
            <PlusIcon className="w-5 h-5" />
            <span>Create Agent</span>
        </button>
      </header>
      
      {agents.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {agents.map((agent) => (
                <AgentCard key={agent.id} agent={agent} onSelect={() => onSelectAgent(agent)} />
            ))}
        </div>
      ) : (
        <div className="text-center py-20 border-2 border-dashed border-border-secondary rounded-2xl">
            <h2 className="text-2xl font-semibold text-primary">No Agents Yet</h2>
            <p className="text-secondary mt-2">Get started by creating your first AI agent.</p>
            <button
                onClick={onNewAgent}
                className="mt-6 bg-accent hover:bg-accent-hover text-white font-medium py-2.5 px-5 rounded-lg flex items-center space-x-2 transition-colors"
            >
                <PlusIcon className="w-5 h-5" />
                <span>Create Your First Agent</span>
            </button>
        </div>
      )}
    </div>
  );
};
