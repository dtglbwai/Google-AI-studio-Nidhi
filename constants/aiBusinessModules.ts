
import React from 'react';
import { BuildIcon } from '../components/icons';
// FIX: Corrected import path for LearningModule type
import type { LearningModule } from '../types';

const WEBSITE_BUILDERS_IMAGE = "https://scontent.fdel1-1.fna.fbcdn.net/v/t39.30808-6/447814424_122185209778002512_8231908920197479803_n.jpg?_nc_cat=111&ccb=1-7&_nc_sid=5f2048";
const ECOMMERCE_TOOLS_IMAGE = "https://scontent.fdel1-4.fna.fbcdn.net/v/t39.30808-6/441899144_122173541162002512_8033285623091485906_n.jpg?_nc_cat=107&ccb=1-7&_nc_sid=5f2048";

export const AI_BUSINESS_MODULES: LearningModule[] = [
  {
    id: 'ai-website-builders',
    title: 'AI Website Builders',
    description: 'Explore top AI-powered platforms to build professional websites quickly and efficiently.',
    icon: BuildIcon,
    content: `
# AI Website Builders

Discover the new wave of website creation with these AI tools.

![AI Website Builders Infographic](${WEBSITE_BUILDERS_IMAGE})
`
  },
  {
    id: 'ai-ecommerce-tools',
    title: '20 AI Tools for E-commerce',
    description: 'Boost your online store with AI tools for marketing, customer service, operations, and more.',
    icon: BuildIcon,
    content: `
# 20 AI Tools for E-commerce

Supercharge your e-commerce business with these AI solutions.

![20 AI Tools for E-commerce Infographic](${ECOMMERCE_TOOLS_IMAGE})
`
  },
];