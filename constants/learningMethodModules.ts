
import React from 'react';
import { BrainCircuitIcon } from '../components/icons';
// FIX: Corrected import path for LearningModule type
import type { LearningModule } from '../types';

const LEARN_FASTER_IMAGE = "https://scontent.fdel1-2.fna.fbcdn.net/v/t39.30808-6/448833158_122192080362002512_5464500980486603582_n.jpg?_nc_cat=106&ccb=1-7&_nc_sid=5f2048&_nc_ohc=2NnSg6r_U1sQ7kNvgE65p6Z&_nc_ht=scontent.fdel1-2.fna&oh=00_AYDBuUa25q8G-T3T4M6i-B7eQ7R-Y6M6d1G5E-k5G-o5rQ&oe=669F2C79";

export const LEARNING_METHOD_MODULES: LearningModule[] = [
  {
    id: 'learn-anything-faster',
    title: 'How to Learn Anything Faster',
    description: 'Discover scientifically-backed techniques to accelerate your learning process.',
    icon: BrainCircuitIcon,
    content: `
# How to Learn Anything Faster

This guide provides proven methods to enhance your ability to learn new skills and information quickly.

![How to Learn Anything Faster Infographic](${LEARN_FASTER_IMAGE})
`
  },
  {
    id: 'learn-anything-xyz',
    title: 'Learn Anything XYZ',
    description: 'Explore interactive mind maps and learning paths on any topic with Learn Anything XYZ.',
    icon: BrainCircuitIcon,
    content: `
# Learn Anything XYZ

This module introduces [Learn Anything](https://learn-anything.xyz), a powerful platform for discovering and organizing learning paths on any topic imaginable.

## What is Learn Anything?

Learn Anything is a website that provides comprehensive, interactive mind maps for thousands of topics. It's designed to help you understand the connections between concepts and find the best resources to learn them.

### Key Features:
*   **Interactive Mind Maps:** Visualize topics and their sub-topics to get a clear overview.
*   **Curated Resources:** Find links to the best articles, videos, courses, and tools for learning.
*   **Community-Driven:** The maps and resources are constantly updated by a global community of learners and experts.
*   **Personalized Learning:** Create your own learning paths and track your progress.

---

## How to Use It

1.  **Visit the website:** [https://learn-anything.xyz](https://learn-anything.xyz)
2.  **Search for a topic:** Enter anything you want to learn, from "JavaScript" to "History of Philosophy".
3.  **Explore the map:** Navigate through the mind map to see the structure of the topic.
4.  **Discover resources:** Click on nodes to find curated learning materials.

It's an excellent tool for self-directed learners who want a structured yet flexible way to explore new subjects.
`
  },
  {
    id: 'feynman-technique',
    title: 'The Feynman Technique',
    description: 'Master any topic by explaining it in simple terms, identifying knowledge gaps, and simplifying your explanation.',
    icon: BrainCircuitIcon,
    content: `
# The Feynman Technique: The Best Way to Learn Anything

The Feynman Technique, developed by Nobel laureate physicist Richard Feynman, is a mental model for learning and retaining complex information effectively. It's based on the principle that if you can't explain something simply, you don't understand it well enough.

---

## The Four Steps

### Step 1: Choose a Concept
Select a topic you want to learn. Read about it, watch videos, and gather your source material. Don't just skim; try to understand it as best you can initially.

### Step 2: Teach it to a Child
Take a blank piece of paper and write down everything you know about the concept as if you were teaching it to a 12-year-old. Use simple language, avoid jargon, and focus on clarity. This step forces you to confront what you *actually* know versus what you *think* you know.

*   Use analogies and simple examples.
*   If you're using complex terms, can you break them down?
*   Is your explanation clear and concise?

### Step 3: Identify Gaps & Go Back
As you try to explain the concept, you will inevitably hit points where you get stuck, where your explanation is fuzzy, or where you have to use complex language. These are your knowledge gaps. This is the most important part of the process.

*   Mark these areas clearly.
*   Go back to your source material (books, articles, notes).
*   Study until you can explain that specific point in simple terms.

### Step 4: Review and Simplify
Now, review your simplified explanation. Read it out loud. Does it sound convoluted? Are there any parts that are not simple enough?

*   Refine your explanation until it's a smooth, simple narrative.
*   Use powerful analogies that make the concept intuitive.
*   The goal is to have a single page of notes that is so clear, anyone can understand it.

By following this process, you move from passive reading to active learning, transforming shallow understanding into deep, lasting knowledge.
`
  },
];