
import React from 'react';
import { DocsIcon, ImageIcon, CodeIcon, AnalyticsIcon, MegaphoneIcon, MailIcon, StrategyPyramidIcon, BookOpenIcon, UserIcon, ClipboardListIcon, ClockIcon, ReceiptIcon, MonitorIcon } from '../components/icons';
import type { PromptTemplate } from '../types';

export const TOOL_CATEGORIES = {
  TEXT: 'text',
  IMAGE: 'image',
  CODE: 'code',
  SEO_MARKETING: 'seo',
  MARKETING_SALES: 'marketing',
  BUSINESS_STRATEGY: 'business',
  PRODUCTIVITY: 'productivity',
  OFFICE: 'office', // New Category
};

export interface Tool {
  id: string;
  title: string; // Now a translation key
  description: string; // Now a translation key
  icon: React.ElementType;
  category: string;
  template?: PromptTemplate | null;
  view?: string;
}

export const TOOLS: Tool[] = [
  // Text & Content
  {
    id: 'summarizer',
    title: 'tools.summarizer.title',
    description: 'tools.summarizer.description',
    icon: DocsIcon,
    category: TOOL_CATEGORIES.TEXT,
    template: {
      title: 'Saaransh Lekhak',
      description: 'Saaransh prapt karne ke liye apna lekh neeche paste karein.',
      prompt: 'Kripya nimnalikhit lekh ka saaransh prastut karein:\n\n',
    },
  },
  {
    id: 'paraphraser',
    title: 'tools.paraphraser.title',
    description: 'tools.paraphraser.description',
    icon: DocsIcon,
    category: TOOL_CATEGORIES.TEXT,
    template: {
      title: 'Paribhashak',
      description: 'Ise paraphrase karne ke liye apna lekh neeche paste karein.',
      prompt: 'Kripya nimnalikhit lekh ko doosre shabdon mein likhein:\n\n',
    },
  },
  {
    id: 'grammar-checker',
    title: 'tools.grammar.title',
    description: 'tools.grammar.description',
    icon: DocsIcon,
    category: TOOL_CATEGORIES.TEXT,
    template: {
      title: 'Vyakaran Jaanch',
      description: 'Iski vyakaran jaanchne ke liye apna lekh neeche paste karein.',
      prompt: 'Kripya nimnalikhit lekh mein kisi bhi vyakaran aur vartani ki galtiyon ko sudharein:\n\n',
    },
  },
   {
    id: 'translator',
    title: 'tools.translator.title',
    description: 'tools.translator.description',
    icon: DocsIcon,
    category: TOOL_CATEGORIES.TEXT,
    template: {
      title: 'Anuvadak',
      description: 'Nimnalikhit lekh ko [LAKSHYA BHASHA] mein anuvad karein.',
      prompt: 'Nimnalikhit lekh ko Hindi mein anuvad karein:\n\n',
    },
  },
  // Image Generation
  {
    id: 'image-generator',
    title: 'tools.imageGen.title',
    description: 'tools.imageGen.description',
    icon: ImageIcon,
    category: TOOL_CATEGORIES.IMAGE,
    template: {
      title: 'Chhavi Janरेटर',
      description: 'Aap jo chhavi banana chahte hain uska varnan karein.',
      prompt: '/chhavi ',
    },
  },
  // Coding & IT
  {
    id: 'code-generator',
    title: 'tools.codeGen.title',
    description: 'tools.codeGen.description',
    icon: CodeIcon,
    category: TOOL_CATEGORIES.CODE,
    template: {
      title: 'Code Janरेटर',
      description: 'Aapko jis code ki avashyakta hai uska varnan karein.',
      prompt: 'Python mein ek function likhein jo...\n\n',
    },
  },
    {
    id: 'regex-generator',
    title: 'tools.regexGen.title',
    description: 'tools.regexGen.description',
    icon: CodeIcon,
    category: TOOL_CATEGORIES.CODE,
    template: {
      title: 'Regex Janरेटर',
      description: 'Aap jis pattern ko milana chahte hain uska varnan karein.',
      prompt: 'Ek regular expression banayein jo mel khata ho...\n\n',
    },
  },
  // SEO & Marketing
  {
    id: 'seo-audit',
    title: 'tools.seoAudit.title',
    description: 'tools.seoAudit.description',
    icon: AnalyticsIcon,
    category: TOOL_CATEGORIES.SEO_MARKETING,
    view: 'seoParikshan',
  },
  // Marketing & Sales
  {
    id: 'fb-ad-copy',
    title: 'tools.fbAd.title',
    description: 'tools.fbAd.description',
    icon: MegaphoneIcon,
    category: TOOL_CATEGORIES.MARKETING_SALES,
    template: {
      title: 'Facebook Ad Copy',
      description: 'Generate compelling ad copy for Facebook.',
      prompt: 'Act as an expert copywriter. Generate Facebook ad copy for the following product.\n\nProduct Name: [Your Product Name]\nTarget Audience: [Your Target Audience]\nKey Benefit: [Main benefit of your product]\n\nPlease provide:\n1. Primary Text (2-3 variations)\n2. Headline (3-5 variations)\n3. Description (1-2 variations)',
    },
  },
  {
    id: 'email-subject',
    title: 'tools.emailSubject.title',
    description: 'tools.emailSubject.description',
    icon: MailIcon,
    category: TOOL_CATEGORIES.MARKETING_SALES,
    template: {
      title: 'Email Subject Lines',
      description: 'Generate catchy and effective email subject lines.',
      prompt: 'Act as an email marketing expert. Generate 10 catchy and effective email subject lines for an email about the following topic.\n\nTopic: [Describe your email content, e.g., "A 20% off sale on winter jackets"]\n\nDesired Tone: [e.g., Urgent, Curious, Friendly, Professional]',
    },
  },
  {
    id: 'funnel-outline',
    title: 'tools.funnelOutline.title',
    description: 'tools.funnelOutline.description',
    icon: StrategyPyramidIcon,
    category: TOOL_CATEGORIES.MARKETING_SALES,
    template: {
      title: 'Sales Funnel Outline',
      description: 'Generate a strategic outline for a sales funnel.',
      prompt: 'Act as a marketing strategist. Create a sales funnel outline using the AIDA (Awareness, Interest, Desire, Action) model for the following product.\n\nProduct: [Your Product or Service]\nTarget Audience: [Your Target Audience]\n\nFor each stage of the funnel, suggest:\n1. The primary goal.\n2. Key marketing channels/platforms to use.\n3. Content ideas or offers.',
    },
  },
  {
    id: 'course-outline',
    title: 'tools.courseOutline.title',
    description: 'tools.courseOutline.description',
    icon: BookOpenIcon,
    category: TOOL_CATEGORIES.MARKETING_SALES,
    template: {
      title: 'Course Outline Generator',
      description: 'Generate a curriculum outline for an online course.',
      prompt: 'Act as an expert instructional designer. Create a detailed course outline for an online course on the following topic.\n\nCourse Topic: [Your Course Topic]\nTarget Audience: [e.g., Beginners, Intermediate developers]\n\nThe outline should include:\n1. A catchy course title.\n2. A brief course description.\n3. A list of 3-5 learning objectives.\n4. A breakdown of the curriculum into modules, with 3-5 lesson titles under each module.',
    },
  },
  // Business & Strategy
  {
    id: 'persona-generator',
    title: 'tools.personaGen.title',
    description: 'tools.personaGen.description',
    icon: UserIcon,
    category: TOOL_CATEGORIES.BUSINESS_STRATEGY,
    template: {
      title: 'User Persona Generator',
      description: 'Describe your product to generate a detailed user persona.',
      prompt: 'Act as an expert market researcher and strategist. Based on the product description below, generate a detailed user persona.\n\nProduct/Service: [Describe your product, its features, and target market]\n\nThe persona should be presented in Markdown and include the following sections:\n- **Photo:** Suggest a descriptive Unsplash search term for a representative photo.\n- **Name & Quote:** A name and a short, impactful quote that summarizes their mindset.\n- **Bio:** A brief narrative about their life, career, and personality.\n- **Demographics:** Age, Location, Occupation, Income Level, Family Status.\n- **Goals:** 3-5 goals relevant to your product.\n- **Frustrations/Pain Points:** 3-5 frustrations your product can solve.\n- **Motivations:** What drives their decisions? (e.g., efficiency, status, creativity).\n- **Tech Stack:** What apps, tools, and social media platforms do they use daily?',
    },
  },
  {
    id: 'swot-analysis',
    title: 'tools.swot.title',
    description: 'tools.swot.description',
    icon: AnalyticsIcon,
    category: TOOL_CATEGORIES.BUSINESS_STRATEGY,
    template: {
      title: 'SWOT Analysis Generator',
      description: 'Describe your company or product for a full SWOT analysis.',
      prompt: 'Act as a senior business analyst. Conduct a comprehensive SWOT analysis for the company or product described below.\n\nCompany/Product: [Describe the company, product, or idea here]\n\nPresent the analysis in Markdown format with four distinct sections: Strengths, Weaknesses, Opportunities, and Threats.\nFor each section, provide at least 3-5 clear, concise, and insightful bullet points.',
    },
  },
  // Productivity & Planning
  {
    id: 'project-timeline',
    title: 'tools.projectTimeline.title',
    description: 'tools.projectTimeline.description',
    icon: ClipboardListIcon,
    category: TOOL_CATEGORIES.PRODUCTIVITY,
    template: {
      title: 'Project Timeline Generator',
      description: 'Generate a phased project timeline with milestones.',
      prompt: 'Act as an experienced Project Manager. Create a detailed timeline for the project described below.\n\nProject Name: [Project Name]\nStart Date: [Start Date]\nDescription: [Brief description of goals and scope]\n\nPlease provide a structured timeline broken down by phases or weeks. Include key milestones, deliverables for each phase, and a suggested duration for each task.',
    },
  },
  {
    id: 'daily-schedule',
    title: 'tools.dailySchedule.title',
    description: 'tools.dailySchedule.description',
    icon: ClockIcon,
    category: TOOL_CATEGORIES.PRODUCTIVITY,
    template: {
      title: 'Daily Schedule Creator',
      description: 'Organize your tasks into a time-blocked daily plan.',
      prompt: 'Act as a productivity coach. I have the following list of tasks to complete today. Please create an optimized daily schedule for me using Time Blocking principles.\n\nMy Tasks:\n- [Task 1]\n- [Task 2]\n- [Task 3]\n\nWork Hours: [e.g., 9 AM - 5 PM]\n\nPlease prioritize the most important tasks and include breaks. Present the schedule in a clear, hour-by-hour table format.',
    },
  },
  // OFFICE PRODUCTIVITY (New)
  {
    id: 'excel-formula-bot',
    title: 'tools.excelFormula.title',
    description: 'tools.excelFormula.description',
    icon: ReceiptIcon,
    category: TOOL_CATEGORIES.OFFICE,
    template: {
      title: 'Excel Formula Generator',
      description: 'Translate plain English into complex Excel/Google Sheets formulas.',
      prompt: 'Act as an Excel Expert. I need a formula to [Describe what you want to calculate, e.g., "Sum column A if Column B is greater than 100"].\n\nPlease provide:\n1. The Formula.\n2. A brief explanation of how it works.',
    },
  },
  {
    id: 'ppt-outline-gen',
    title: 'tools.pptOutline.title',
    description: 'tools.pptOutline.description',
    icon: MonitorIcon,
    category: TOOL_CATEGORIES.OFFICE,
    template: {
      title: 'Presentation Outline Generator',
      description: 'Create a structured outline for your next presentation.',
      prompt: 'Act as a communication expert. Create a detailed presentation outline for the following topic.\n\nTopic: [Presentation Topic]\nAudience: [Target Audience]\nDuration: [e.g., 20 mins]\n\nPlease provide a slide-by-slide breakdown, including the key message and visual ideas for each slide.',
    },
  },
  {
    id: 'meeting-summarizer',
    title: 'tools.meetingNotes.title',
    description: 'tools.meetingNotes.description',
    icon: ClipboardListIcon,
    category: TOOL_CATEGORIES.OFFICE,
    template: {
      title: 'Meeting Minutes Generator',
      description: 'Convert raw notes into professional meeting minutes.',
      prompt: 'Act as a professional executive assistant. Summarize the following raw meeting notes into structured meeting minutes.\n\nRaw Notes:\n[Paste notes here]\n\nPlease include:\n- Attendees (if mentioned)\n- Key Discussion Points\n- Action Items (with owners if mentioned)\n- Next Steps',
    },
  },
];
