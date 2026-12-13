import React from 'react';
import { BookOpenIcon, StrategyPyramidIcon } from '../components/icons';
import type { LearningModule } from '../types';
import { AIAgentVsMCP } from '../components/infographics/AIAgentVsMCP';
import { AutomationVsAIWorkflowVsAIAgent } from '../components/infographics/AutomationVsAIWorkflowVsAIAgent';

export const INFOGRAPHIC_MODULES: LearningModule[] = [
  {
    id: 'ai-agent-vs-mcp',
    title: 'AI Agent vs MCP',
    description: 'An infographic comparing the architecture of an AI Agent with a Multi-Component Platform (MCP).',
    icon: BookOpenIcon,
    component: AIAgentVsMCP,
  },
  {
    id: 'automation-vs-ai-workflow-vs-ai-agent',
    title: 'Automation vs. AI Workflow vs. AI Agent',
    description: 'An infographic comparing Automation, AI Workflows, and AI Agents.',
    icon: StrategyPyramidIcon,
    component: AutomationVsAIWorkflowVsAIAgent,
  },
];
