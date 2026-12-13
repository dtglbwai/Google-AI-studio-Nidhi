
import React from 'react';
import { BookOpenIcon, RobotIcon } from '../components/icons';
// FIX: Corrected import path for LearningModule type
import type { LearningModule } from '../types';

const AI_WRITING_IMAGE = "https://scontent.fdel1-2.fna.fbcdn.net/v/t39.30808-6/440474438_122167199042002512_726002273678731140_n.jpg?_nc_cat=109&ccb=1-7&_nc_sid=5f2048";
const AI_MODELS_IMAGE = "https://scontent.fdel1-1.fna.fbcdn.net/v/t39.30808-6/441951953_122174304854002512_1821430910077977699_n.jpg?_nc_cat=108&ccb=1-7&_nc_sid=5f2048";

export const AI_GUIDES_MODULES: LearningModule[] = [
  {
    id: 'ai-writing-guide',
    title: 'The AI Writing Guide',
    description: 'Learn how to leverage AI for writing, from brainstorming and drafting to editing and polishing.',
    icon: BookOpenIcon,
    content: `
# The AI Writing Guide

Master the art of writing with artificial intelligence.

![The AI Writing Guide Infographic](${AI_WRITING_IMAGE})
`
  },
  {
    id: 'ai-models-guide',
    title: 'AI Models for Every Task',
    description: 'Discover the right AI model for your specific needs, from text generation to image analysis.',
    icon: RobotIcon,
    content: `
# AI Models for Every Task

A guide to choosing the best AI model for any job.

![AI Models for Every Task Infographic](${AI_MODELS_IMAGE})
`
  },
];