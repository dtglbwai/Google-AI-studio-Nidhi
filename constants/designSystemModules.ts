
import React from 'react';
import { PaintBrushIcon } from '../components/icons';
import type { LearningModule } from '../types';
import { IconGrid } from '../components/IconGrid';

export const DESIGN_SYSTEM_MODULES: LearningModule[] = [
  {
    id: 'icon-library',
    title: 'Icon Library',
    description: 'Browse all icons available in the BharatAI design system.',
    icon: PaintBrushIcon,
    component: IconGrid,
  },
];
