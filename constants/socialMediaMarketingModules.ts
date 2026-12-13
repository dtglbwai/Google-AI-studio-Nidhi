
import React from 'react';
import { StrategyPyramidIcon } from '../components/icons';
// FIX: Corrected import path for LearningModule type
import type { LearningModule } from '../types';

const AI_SOCIAL_MEDIA_IMAGE = "https://i.postimg.cc/85q7zJgC/ai-social-media.jpg";

export const SOCIAL_MEDIA_MARKETING_MODULES: LearningModule[] = [
  {
    id: 'ai-social-media-marketing',
    title: 'AI in Social Media Marketing',
    description: 'Learn how AI is revolutionizing social media strategy, from content creation to performance analytics.',
    icon: StrategyPyramidIcon,
    content: `
# AI in Social Media Marketing: The Modern Playbook

This guide explores how artificial intelligence is transforming every aspect of social media marketing, enabling brands to work smarter, not harder.

![AI in Social Media Marketing Infographic](${AI_SOCIAL_MEDIA_IMAGE})

---

## 1. Content Creation & Curation

AI tools can generate high-quality text, images, and even videos, dramatically speeding up the content creation process.

*   **Generative Text:** Use AI to write engaging captions, blog post snippets, and ad copy. Tools can adapt to your brand's tone of voice.
*   **AI Image Generation:** Create stunning, unique visuals for your posts without needing a graphic designer. Describe what you want, and the AI builds it.
*   **Content Curation:** AI can analyze trends and suggest relevant articles, news, and user-generated content to share with your audience, keeping your feed fresh and valuable.

---

## 2. Optimal Scheduling & Posting

Instead of guessing the best time to post, AI can analyze your audience's activity patterns to determine the optimal schedule for maximum reach and engagement.

*   **Predictive Scheduling:** AI platforms predict when your followers are most likely to be online and active.
*   **Automated Publishing:** Schedule a week's or month's worth of content in advance, letting the AI publish it at the perfect times.

---

## 3. Advanced Audience Analytics

AI goes beyond simple metrics like likes and shares to provide deep insights into your audience and content performance.

*   **Sentiment Analysis:** AI can read comments and mentions to gauge the overall sentiment (positive, negative, neutral) towards your brand.
*   **Image Recognition:** Identify when your brand's logo appears in images, even if you're not tagged.
*   **Audience Segmentation:** AI can identify distinct subgroups within your followers, allowing you to create more targeted and personalized content.

---

## 4. Hyper-Personalization

AI enables you to deliver personalized experiences at scale, making each follower feel seen and understood.

*   **Personalized Content Feeds:** Some platforms use AI to show users content they're most likely to enjoy.
*   **Dynamic Ad Creative:** AI can automatically test thousands of combinations of images, headlines, and calls-to-action to find the best-performing ad for different audience segments.

---

## 5. Chatbots & Conversational AI

Automate customer service and engagement with AI-powered chatbots that can handle common questions and issues 24/7.

*   **Instant Responses:** Provide immediate answers to frequently asked questions about orders, shipping, or services.
*   **Lead Generation:** Chatbots can qualify leads by asking questions and collecting contact information.
*   **Seamless Handoff:** When a query is too complex, the chatbot can smoothly transfer the conversation to a human agent.
`
  },
];