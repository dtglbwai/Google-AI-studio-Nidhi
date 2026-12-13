
import React from 'react';
import { BrainCircuitIcon, StrategyPyramidIcon } from '../components/icons';
// FIX: Corrected import path for LearningModule type
import type { LearningModule } from '../types';

const PROBLEM_SOLVING_IMAGE = "https://scontent.fdel1-4.fna.fbcdn.net/v/t39.30808-6/436853242_122158933256002512_5390977464047466857_n.jpg?_nc_cat=107&ccb=1-7&_nc_sid=5f2048";
const CRITICAL_THINKING_IMAGE = "https://scontent.fdel1-1.fna.fbcdn.net/v/t39.30808-6/437943482_122160274192002512_7435133469046637497_n.jpg?_nc_cat=105&ccb=1-7&_nc_sid=5f2048";

export const PROBLEM_SOLVING_MODULES: LearningModule[] = [
  {
    id: 'problem-solving-frameworks',
    title: 'Problem Solving Frameworks',
    description: 'Learn structured approaches and models to effectively tackle and solve complex problems.',
    icon: StrategyPyramidIcon,
    content: `
# Problem Solving Frameworks

Explore various frameworks to structure your problem-solving process.

![Problem Solving Frameworks Infographic](${PROBLEM_SOLVING_IMAGE})
`
  },
  {
    id: 'critical-thinking-guide',
    title: 'Critical Thinking Guide',
    description: 'A comprehensive guide to developing and applying critical thinking skills in any situation.',
    icon: BrainCircuitIcon,
    content: `
# Critical Thinking Guide

Sharpen your mind with this guide to critical thinking.

![Critical Thinking Guide Infographic](${CRITICAL_THINKING_IMAGE})
`
  },
];