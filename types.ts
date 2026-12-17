
import React from 'react';

export interface AppUser {
  username: string;
  email: string;
}

export type ActiveView = 
  | 'mukhyaPatal' | 'varta' | 'agentStudio' | 'manavSansadhanKendra' 
  | 'grahakKendra' | 'karyaPatal' | 'karyakshamataGuru' | 'ekagrataGuru' 
  | 'pratinidhitvaGuru' | 'rananitiGuru' | 'marketingGuru' | 'uiuxGuru' 
  | 'brandingGuru' | 'auzaar' | 'sahayog' | 'sanketak' | 'gyanKendra' 
  | 'gyanAnsh' | 'webSevaen' | 'sevaen' | 'seoParikshan' | 'th3inspector' 
  | 'businessInsights' | 'publicApis' | 'samvadSetu' | 'yantraSamvad' | 'devTools'
  | 'chitraShala' | 'veoShala' | 'swapnaDarshak' | 'liveVarta' | 'appBuilder'
  | 'guruKendra' | 'sadhanKendra' | 'jigyasaEngine' | 'vipananKendra' | 'vyaparKendra' | 'officeHub'
  | 'productDemo' | 'marketplace' | 'globalServices' | 'b2bServices' | 'infocruit' | 'scyllaDb' | 'cursorProduct' | 'gibbon' | 'veda2win' | 'hrOne' | 'ecommerceGuide' | 'quickRef' | 'manvueHRMS' | 'softwareHub' | 'romHub' | 'gameHub' | 'movieHub' | 'insightsArchive' | 'apkgstore' | 'sarathiPos' | 'pixnova' | 'keygenNinja' | 'topAITools' | 'talentSkillDevelopment' | 'heliumAI' | 'heyGen' | 'elevenLabs' | 'pixzens' | 'whatsMyName' | 'securityLab' | 'webVM' | 'openVPN' | 'flowGPT' | 'digitalGrowth' | 'studyMonkey' | 'dola' | 'googleAiHub' | 'magicRoll' | 'fmhy' | 'last30days' | 'glm52' | 'tinaCMS' | 'ciscoConfig' | 'parsecHub' | 'bcloudaiMai' | 'blaDefense' | 'bhaidroid' | 'bhasfcs' | 'xtool' | 'skydive' | 'rustyFiles' | 'freeLlms' | 'baihubnet' | 'bharatLuminaries' | 'kaggleHub' | 'blinkproof' | 'contextHarness';


export type ProductType = 
  | 'school' | 'hospital' | 'hotel' | 'transport' | 'realEstate' 
  | 'billing' | 'sms' | 'hosting' | 'domain' | 'payment';

export interface AttachedFile {
  name: string;
  type: string;
  base64: string;
  previewUrl?: string;
}

export interface Source {
  uri: string;
  title: string;
}

export interface GroundingChunk {
  web?: { uri: string; title: string };
  maps?: { uri: string; title: string };
}

export interface Conversation {
  userQuery: string;
  aiResponse: string;
  sources: Source[];
  files: AttachedFile[];
  generatedImage?: string;
  error?: string;
}

export type PromptType = 'varta' | 'mukt';

export interface PromptTemplate {
  title: string;
  description: string;
  prompt: string;
}

export interface ModelConfig {
  model: string;
  temperature: number;
  maxOutputTokens: number;
  topP?: number;
  topK?: number;
  systemInstruction?: string;
  tools?: ('googleSearch' | 'googleMaps')[];
  thinkingBudget?: number;
}

export interface Agent {
  id: string;
  name: string;
  description: string;
  icon: React.ElementType;
  systemInstruction: string;
  tools: ('googleSearch')[];
}

export interface LearningModule {
  id: string;
  title: string;
  description: string;
  icon: React.ElementType;
  content?: string;
  component?: React.ComponentType;
  relatedApiCategories?: string[];
}

// Updated Task Interface for Bordio-like features
export interface Project {
  id: string;
  name: string;
  color: string; // Hex code or Tailwind class
}

export interface Task {
  id: string;
  title: string;
  estimatedMinutes: number;
  completed: boolean;
  projectId: string; // Links to Project
  dueDate?: string; // ISO Date string (YYYY-MM-DD)
  description?: string;
}

export interface PlannerState {
  projects: Project[];
  waitingList: Task[]; // Unscheduled tasks
  dailyTasks: Record<string, Task[]>; // Keyed by YYYY-MM-DD
}

export interface TeamMember {
  id: number;
  name: string;
  role: string;
  avatar: string;
  email: string;
  joinDate: string;
  status: 'available' | 'on_leave' | 'working';
}

export interface Interaction {
  id: string;
  date: string;
  type: 'note' | 'email' | 'call' | 'meeting';
  text: string;
}

export interface Client {
  id: string;
  name: string;
  company: string;
  email: string;
  phone: string;
  status: 'lead' | 'active' | 'past';
  lastContacted: string;
  interactions: Interaction[];
}

export interface DreamInterpretation {
  mood: string;
  summary: string;
  symbols: { symbol: string; meaning: string }[];
  psychologicalInsight: string;
}

export interface DreamEntry {
  id: string;
  timestamp: number;
  description: string;
  interpretation: DreamInterpretation;
  imageUrl: string;
}

// HRMS Specific Types
export interface Candidate {
  id: string;
  name: string;
  role: string;
  stage: 'Applied' | 'Screening' | 'Interview' | 'Offer' | 'Hired';
  rating: number; // 1-5
  appliedDate: string;
}

export interface PerformanceGoal {
  id: string;
  title: string;
  progress: number; // 0-100
  dueDate: string;
  status: 'On Track' | 'At Risk' | 'Completed';
}

export interface PayrollEntry {
  id: string;
  month: string;
  year: number;
  netPay: string;
  status: 'Paid' | 'Processing';
  downloadUrl: string;
}

// Jigyasa Engine Types
export interface KeywordData {
  branch: string; // e.g., "what", "how", "why"
  queries: string[];
}

export interface SearchVolumeData {
  keyword: string;
  volume: string; // Simulated volume (e.g. "High", "Medium")
  cpc: string;    // Simulated CPC
}
