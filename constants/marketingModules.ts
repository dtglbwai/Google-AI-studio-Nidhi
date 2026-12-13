
import React from 'react';
import { StrategyPyramidIcon } from '../components/icons';
// FIX: Corrected import path for LearningModule type
import type { LearningModule } from '../types';

const MARKETING_FRAMEWORKS_IMAGE = "https://scontent.fdel1-1.fna.fbcdn.net/v/t39.30808-6/438722253_122162624508002512_1849184511211116283_n.jpg";

export const MARKETING_MODULES: LearningModule[] = [
  {
    id: 'marketing-frameworks',
    title: 'Marketing Frameworks',
    description: 'Explore essential frameworks and models used by top marketers to build successful strategies.',
    icon: StrategyPyramidIcon,
    content: `
# Marketing Frameworks

Learn about powerful frameworks that drive modern marketing.

![Marketing Frameworks Infographic](${MARKETING_FRAMEWORKS_IMAGE})
`
  },
];