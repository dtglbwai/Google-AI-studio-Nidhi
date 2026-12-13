
import React from 'react';
import { BuildIcon, SparklesIcon } from '../components/icons';
// FIX: Corrected import path for LearningModule type
import type { LearningModule } from '../types';

const CONTENT_CREATOR_IMAGE = "https://scontent.fdel1-1.fna.fbcdn.net/v/t39.30808-6/448825821_122191500362002512_2731557053538965620_n.jpg";
const VIRAL_CONTENT_IMAGE = "https://scontent.fdel1-2.fna.fbcdn.net/v/t39.30808-6/448434509_122188616238002512_3345155466471830591_n.jpg";

export const CONTENT_CREATION_MODULES: LearningModule[] = [
  {
    id: 'content-creator-roadmap',
    title: 'Content Creator Roadmap',
    description: 'A step-by-step guide to starting and growing your career as a content creator.',
    icon: BuildIcon,
    content: `
# Content Creator Roadmap

Follow this roadmap to build your presence as a successful content creator.

![Content Creator Roadmap Infographic](${CONTENT_CREATOR_IMAGE})
`
  },
  {
    id: 'viral-content-guide',
    title: 'How to Create Viral Content',
    description: 'Learn the secrets and strategies behind creating content that gets shared.',
    icon: SparklesIcon,
    content: `
# How to Create Viral Content

A guide to crafting content with the potential to go viral.

![How to Create Viral Content Infographic](${VIRAL_CONTENT_IMAGE})
`
  },
];