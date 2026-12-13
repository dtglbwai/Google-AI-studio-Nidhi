
import React from 'react';
import { DelegationIcon } from '../components/icons';
// FIX: Corrected import path for LearningModule type
import type { LearningModule } from '../types';

const UNBREAKABLE_TEAMS_IMAGE = "https://i.postimg.cc/138Lp13J/image.jpg";

export const TEAMWORK_MODULES: LearningModule[] = [
  {
    id: 'unbreakable-teams',
    title: 'Unbreakable Teams: Stronger Together',
    description: 'Learn the steps, foundations, and daily practices for building resilient and high-performing teams.',
    icon: DelegationIcon,
    content: `
# Unbreakable Teams: How to Be Stronger Together, No Matter What

This guide explores the essential components of building a resilient and effective team, based on the "Unbreakable Teams" framework.

![Unbreakable Teams Infographic](${UNBREAKABLE_TEAMS_IMAGE})

---

## 7 Steps to Team Strength

These are the core pillars that build a strong team foundation.

*   **Clarity:** Everyone knows their roles, goals, and expectations.
*   **Adaptability:** Adjust plans and roles fast when changes happen.
*   **Communication:** Open dialogue where everyone feels heard and informed.
*   **Trust:** Team members rely on each other without hesitation.
*   **Support:** Support each other in tough times to grow together.
*   **Accountability:** Owning results and learning from mistakes, openly.
*   **Commitment:** Team members stay focused and dedicated, even under pressure.

---

## Foundations of Team Resilience

These five elements create a resilient team culture, capable of weathering any challenge.

*   **Learning:** Create space to learn from successes and failures openly.
*   **Vision:** Set clear, inspiring goals that guide team actions.
*   **Awareness:** Recognize and address team strengths and weaknesses honestly.
*   **Connection:** Strengthen bonds within the team through regular check-ins and collaboration.
*   **Balance:** Encourage team members to manage stress by taking breaks and pacing themselves.

---

## 6 Daily Practices for Unbreakable Teams

Incorporate these simple habits into your daily routine to maintain team strength.

1.  **Daily Check-Ins:** Quick team meetings to align, solve issues fast, and maintain momentum.
2.  **Celebrate Small Wins:** Recognize team progress regularly to keep motivation high.
3.  **Share Challenges Openly:** Make it normal to discuss setbacks and find solutions together.
4.  **Limit Distractions:** Remove unnecessary tasks or meetings that drain team energy and focus.
5.  **Clarify Priorities Often:** Revisit and clearly communicate what's important and urgent.
6.  **Encourage Experimentation:** Allow team members freedom to try new ideas and learn from them.
`
  },
];