
import React from 'react';
import { PaintBrushIcon, WrenchScrewdriverIcon, StrategyPyramidIcon, ImageIcon, Volume2Icon, ExternalLinkIcon } from '../components/icons';
// FIX: Corrected import path for LearningModule type
import type { LearningModule } from '../types';

const DIGITAL_ART_JOURNEY_IMAGE = "https://scontent.fhyd1-2.fna.fbcdn.net/v/t39.30808-6/441065993_122170366962002512_1399476902251021415_n.jpg?_nc_cat=104&ccb=1-7&_nc_sid=5f2048&_nc_ohc=sB1n9Qh8k5sQ7kNvgHj5gX8&_nc_ht=scontent.fhyd1-2.fna&oh=00_AYBqGj5g9YhYk0j-H0tX9s4oK-n1X_X8h5H-h0W-z2q2uQ&oe=669E589B";

export const DIGITAL_ART_MODULES: LearningModule[] = [
  {
    id: 'digital-art-intro',
    title: 'Introduction to Digital Art',
    description: 'Understand the world of digital art, the tools involved, and how to set up your workspace.',
    icon: PaintBrushIcon,
    content: `
# Module 1: Introduction to Digital Art

This module provides a gateway into the vibrant world of digital art, covering the essential tools and concepts to get you started.

![The Digital Artist's Journey Infographic](${DIGITAL_ART_JOURNEY_IMAGE})
`
  },
  {
    id: 'digital-art-drawing-fundamentals',
    title: 'Fundamentals of Drawing',
    description: 'Learn the core principles of drawing—line, shape, form, and perspective—in a digital context.',
    icon: WrenchScrewdriverIcon,
    content: `
# Module 2: Fundamentals of Drawing

This module translates the timeless principles of drawing into the digital medium, forming the bedrock of your artistic skills.

![The Digital Artist's Journey Infographic](${DIGITAL_ART_JOURNEY_IMAGE})
`
  },
  {
    id: 'digital-art-color-theory',
    title: 'Color Theory in Digital Art',
    description: 'Explore the power of color, from basic theory to advanced digital coloring techniques.',
    icon: Volume2Icon,
    content: `
# Module 3: Color Theory in Digital Art

This module explores how to use color effectively to evoke emotion, create harmony, and bring your artwork to life.

![The Digital Artist's Journey Infographic](${DIGITAL_ART_JOURNEY_IMAGE})
`
  },
    {
    id: 'digital-art-painting-techniques',
    title: 'Digital Painting Techniques',
    description: 'Dive into the process of painting digitally, from custom brushes to blending and texturing.',
    icon: ImageIcon,
    content: `
# Module 4: Digital Painting Techniques

This module covers the practical "how-to" of creating a finished painting, moving from flat colors to a fully rendered piece.

![The Digital Artist's Journey Infographic](${DIGITAL_ART_JOURNEY_IMAGE})
`
  },
  {
    id: 'digital-art-composition',
    title: 'Composition and Storytelling',
    description: 'Learn how to arrange elements in your artwork to guide the viewer\'s eye and tell a story.',
    icon: StrategyPyramidIcon,
    content: `
# Module 5: Composition and Storytelling

A great piece of art is more than just technical skill; it's about what you communicate. This module focuses on the art of composition.

![The Digital Artist's Journey Infographic](${DIGITAL_ART_JOURNEY_IMAGE})
`
  },
  {
    id: 'digital-art-sharing',
    title: 'Finalizing and Sharing Your Art',
    description: 'Prepare your finished artwork for the world, whether for print, web, or your portfolio.',
    icon: ExternalLinkIcon,
    content: `
# Module 6: Finalizing and Sharing Your Art

This final module covers the essential steps to take after your artwork is complete.

![The Digital Artist's Journey Infographic](${DIGITAL_ART_JOURNEY_IMAGE})
`
  },
];