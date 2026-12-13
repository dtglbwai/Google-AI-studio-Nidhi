
import React from 'react';
import { RobotIcon } from '../components/icons';
import type { LearningModule } from '../types';
import { RingTopologyWorkflow } from '../components/infographics/RingTopologyWorkflow';

export const RING_TOPOLOGY_WORKFLOW_MODULES: LearningModule[] = [
  {
    id: 'agentic-ai-ring-topology',
    title: 'Agentic AI Ring Topology Workflow',
    description: 'A cyclical, multi-agent workflow for complex problem-solving, coordinated by a central AI engine.',
    icon: RobotIcon,
    component: RingTopologyWorkflow,
  },
];
