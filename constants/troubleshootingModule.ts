
import React from 'react';
import { WrenchScrewdriverIcon } from '../components/icons';
// FIX: Corrected import path for LearningModule type
import type { LearningModule } from '../types';

const TROUBLESHOOT_IMAGE = "https://scontent.fdel1-2.fna.fbcdn.net/v/t39.30808-6/435882645_122156820546002512_3980387556943003290_n.jpg?_nc_cat=102&ccb=1-7&_nc_sid=5f2048";

export const TROUBLESHOOTING_MODULES: LearningModule[] = [
  {
    id: 'troubleshoot-anything',
    title: 'How to Troubleshoot Anything',
    description: 'A systematic guide to identifying and solving any problem, from tech issues to complex challenges.',
    icon: WrenchScrewdriverIcon,
    content: `
# How to Troubleshoot Anything

This guide provides a universal framework for troubleshooting.

![How to Troubleshoot Anything Infographic](${TROUBLESHOOT_IMAGE})
`
  },
];