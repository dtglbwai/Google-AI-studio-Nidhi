
import React from 'react';
import { ReceiptIcon, MonitorIcon, ClipboardListIcon, TrendingUpIcon } from '../components/icons';
import type { LearningModule } from '../types';

const EXCEL_AI_IMAGE = "https://images.unsplash.com/photo-1543286386-713df548e9cc?auto=format&fit=crop&q=80&w=1000";
const POWERBI_AI_IMAGE = "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&q=80&w=1000";

export const OFFICE_MASTERY_MODULES: LearningModule[] = [
  {
    id: 'excel-ai-mastery',
    title: 'Mastering Excel with AI',
    description: 'Learn how to use AI to generate complex formulas, analyze data, and automate sheets.',
    icon: ReceiptIcon,
    content: `
# Mastering Excel with AI

Stop struggling with complex formulas. Learn how to use AI tools (like ChatGPT and Gemini) to become an Excel wizard instantly.

## 1. Generating Formulas
AI can understand plain English and convert it into Excel syntax.

**Prompt Example:**
> "I have a table with 'Sales' in Column A and 'Region' in Column B. Write an Excel formula to sum the total sales for the 'North' region."

**Result:** \`=SUMIF(B:B, "North", A:A)\`

## 2. Explaining Complex Sheets
Inherited a messy spreadsheet? Paste the formula into AI and ask it to explain what it does in simple terms.

## 3. Data Cleaning
Use AI to write macros or suggest steps to clean messy data (e.g., separating names, formatting dates).

![Excel AI Visualization](${EXCEL_AI_IMAGE})
`
  },
  {
    id: 'powerbi-ai-integration',
    title: 'PowerBI & AI Analytics',
    description: 'Integrate AI into your dashboards to uncover hidden insights and trends.',
    icon: TrendingUpIcon,
    content: `
# PowerBI & AI Analytics

Take your business intelligence to the next level by leveraging AI features within PowerBI.

## Key AI Features in PowerBI
*   **Q&A Visual:** Allow users to ask questions about your data in natural language and get instant charts.
*   **Key Influencers:** Use AI to analyze what factors influence a specific metric (e.g., what drives customer churn?).
*   **Decomposition Tree:** Visualize data across multiple dimensions to find the root cause of trends.

## Building Smart Dashboards
Learn to design dashboards that not only show *what* happened but explain *why* it happened using AI narratives.

![PowerBI Dashboard](${POWERBI_AI_IMAGE})
`
  },
  {
    id: 'ppt-ai-storytelling',
    title: 'Creating Presentations with AI',
    description: '10x your slide creation speed. From outline to design using AI tools.',
    icon: MonitorIcon,
    content: `
# Creating Presentations with AI

Presentations are crucial, but they take hours to build. AI can cut that time by 90%.

## The AI Workflow
1.  **Ideation & Outline:** Use our **Presentation Outline Generator** tool to structure your talk.
2.  **Content Generation:** Ask AI to write the bullet points for each slide.
3.  **Design:** Use tools like Gamma or Beautiful.ai (or even PowerPoint's own Designer) to automatically layout your slides.
4.  **Image Generation:** Use ChitraShala to create custom, royalty-free visuals for your deck.

## Tips for AI Presentations
*   Always review and refine the AI's output.
*   Focus on storytelling, not just bullet points.
*   Use high-quality prompts to get the specific tone (e.g., "Professional," "Persuasive," "Educational").
`
  },
  {
    id: 'office-productivity-hacks',
    title: 'Office Productivity Hacks',
    description: 'Save 2 hours every day with these AI-driven workflow improvements.',
    icon: ClipboardListIcon,
    content: `
# Office Productivity Hacks

Small changes in your workflow can compound into massive time savings.

## 1. Email Mastery
*   Use AI to draft difficult emails in seconds.
*   Summarize long email threads to get the gist instantly.

## 2. Meeting Minutes
*   Don't take notes manually. Record meetings and use AI to transcribe and summarize them into action items.

## 3. Document Analysis
*   Upload PDFs or reports to AI and "chat" with the document to extract answers without reading every page.

## 4. Automation
*   Learn to use tools like Zapier or n8n to connect your apps (e.g., "Save email attachments to Google Drive automatically").
`
  }
];
