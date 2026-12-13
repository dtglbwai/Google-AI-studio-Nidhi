
import React from 'react';
import { CodeIcon } from '../components/icons';
// FIX: Corrected import path for LearningModule type
import type { LearningModule } from '../types';

const PROMPT_FORMULA_IMAGE = "https://scontent.fdel1-4.fna.fbcdn.net/v/t39.30808-6/441492589_122171120286002512_504620022646252277_n.jpg";

export const PROMPT_ENGINEERING_MODULES: LearningModule[] = [
  {
    id: 'perfect-prompt-formula',
    title: 'The Perfect Prompt Formula',
    description: 'Master the art of prompt engineering to get the best results from any AI model.',
    icon: CodeIcon,
    content: `
# The Perfect Prompt Formula

Use this formula to craft effective prompts for generative AI.

![The Perfect Prompt Formula Infographic](${PROMPT_FORMULA_IMAGE})
`
  },
];