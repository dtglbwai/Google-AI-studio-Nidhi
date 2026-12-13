
import React from 'react';
import { BrainCircuitIcon } from '../components/icons';
// FIX: Corrected import path for LearningModule type
import type { LearningModule } from '../types';

const PSYCHOLOGY_CONCEPTS_IMAGE = "https://scontent.fdel1-4.fna.fbcdn.net/v/t39.30808-6/435198089_122155093156002512_4517392949704771298_n.jpg";

export const PSYCHOLOGY_MODULES: LearningModule[] = [
  {
    id: 'psychology-concepts',
    title: '12 Important Psychology Concepts',
    description: 'Understand key psychological concepts that explain human behavior and decision-making.',
    icon: BrainCircuitIcon,
    content: `
# 12 Important Psychology Concepts

A guide to fundamental concepts in psychology.

![12 Important Psychology Concepts Infographic](${PSYCHOLOGY_CONCEPTS_IMAGE})
`
  },
];