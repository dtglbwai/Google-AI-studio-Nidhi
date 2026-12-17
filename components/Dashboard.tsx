import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  ApiIcon,
  ArrowLeftIcon,
  BookOpenIcon,
  BrainCircuitIcon,
  BriefcaseIcon,
  BuildingIcon,
  CalculatorIcon,
  CalendarIcon,
  CheckCircleIcon,
  ClockIcon,
  CloudIcon,
  CodeIcon,
  CompassIcon,
  CreditCardIcon,
  DatabaseIcon,
  DownloadIcon,
  EditIcon,
  FilmIcon,
  FlowIcon,
  GamepadIcon,
  GiftIcon,
  GlobeIcon,
  GraduationCapIcon,
  HomeIcon,
  ImageIcon,
  InspectIcon,
  KeyIcon,
  MegaphoneIcon,
  MessageSquareIcon,
  MicIcon,
  MonitorIcon,
  NetworkIcon,
  NewspaperIcon,
  PaintBrushIcon,
  PlayIcon,
  PuzzleIcon,
  ReceiptIcon,
  RobotIcon,
  SearchIcon,
  ServerIcon,
  ShieldIcon,
  ShoppingBagIcon,
  SmartphoneIcon,
  SparklesIcon,
  StarIcon,
  TagIcon,
  TerminalIcon,
  TrendingUpIcon,
  TruckIcon,
  UsersIcon,
  VideoIcon,
  ZapIcon,
} from './icons';
import { TrophyIcon, CpuIcon, FolderIcon } from 'lucide-react';
import type { ActiveView, ProductType } from '../types';

const BRAND_LOGO_URL = '/assets/aistudio/file_00000000d9b88211873374e6a7ad32f5_32f47ea0.png';

interface DashboardProps {
  setActiveView: (view: ActiveView) => void;
  openInBrowser: (url: string) => void;
  setInitialPrompt: (prompt: string) => void;
  onSelectProduct?: (product: ProductType) => void;
  renderModuleView?: (
    view: ActiveView,
    product?: ProductType,
    onBackOverride?: () => void
  ) => React.ReactNode;
}

interface ModuleItem {
  id: string;
  label: string;
  subLabel?: string;
  icon: React.ElementType;
  accentBg: string;
  iconColor: string;
  view?: ActiveView;
  product?: ProductType;
  action: () => void;
}

interface ModuleSection {
  id: string;
  index: string;
  title: string;
  groupTag: 'ai' | 'enterprise' | 'labs' | 'media' | 'dev';
  items: ModuleItem[];
}

interface DialEntry extends ModuleItem {
  sectionId: string;
  sectionIndex: string;
  sectionTitle: string;
  globalIndex: number;
}

const HERITAGE_ACCENTS = [
  { name: 'Kesari Saffron', hex: '#D9580A', soft: 'rgba(217, 88, 10, 0.09)' },
  { name: 'Rajput Indigo', hex: '#1D4ED8', soft: 'rgba(29, 78, 216, 0.09)' },
  { name: 'Peacock Emerald', hex: '#047857', soft: 'rgba(4, 120, 87, 0.09)' },
  { name: 'Sindoor Crimson', hex: '#BE123C', soft: 'rgba(190, 18, 60, 0.09)' },
];

const KolamCorner: React.FC<{ className?: string }> = ({ className = '' }) => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    aria-hidden="true"
    className={`w-4 h-4 text-amber-700/45 dark:text-amber-400/40 pointer-events-none ${className}`}
  >
    <path
      d="M2 16V4C2 2.9 2.9 2 4 2H16M6 12V6H12"
      stroke="currentColor"
      strokeWidth="1.4"
      strokeLinecap="round"
    />
    <circle cx="4" cy="4" r="1" fill="currentColor" />
  </svg>
);

const KamalDividerIcon: React.FC<{ className?: string }> = ({ className = '' }) => (
  <svg
    viewBox="0 0 20 20"
    fill="none"
    aria-hidden="true"
    className={`w-3.5 h-3.5 text-amber-700/75 dark:text-amber-400/80 shrink-0 ${className}`}
  >
    <path
      d="M10 3C11.8 6 12.2 9.2 10 13C7.8 9.2 8.2 6 10 3Z"
      stroke="currentColor"
      strokeWidth="1.3"
    />
    <path
      d="M4.5 7.5C7 8 8.8 10.2 9.6 13.4C6.5 12.8 4.8 10.6 4.5 7.5Z"
      stroke="currentColor"
      strokeWidth="1.2"
    />
    <path
      d="M15.5 7.5C13 8 11.2 10.2 10.4 13.4C13.5 12.8 15.2 10.6 15.5 7.5Z"
      stroke="currentColor"
      strokeWidth="1.2"
    />
    <path d="M5 16H15" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" />
  </svg>
);

const PARABOLA_APEX_Y = 56;
const PARABOLA_K = 0.00028;
const PARABOLA_SPACING = 88;

export const Dashboard: React.FC<DashboardProps> = ({
  setActiveView,
  setInitialPrompt,
  onSelectProduct,
  renderModuleView,
}) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedSectionId, setSelectedSectionId] = useState<string | null>(null);
  const [activeAccent, setActiveAccent] = useState(HERITAGE_ACCENTS[0].hex);

  // Rotary Tape-Recorder Volume Dial state
  const [dialAngle, setDialAngle] = useState(0);
  const [hoveredDialIndex, setHoveredDialIndex] = useState<number | null>(null);
  const [isDraggingDial, setIsDraggingDial] = useState(false);
  const [selectedModuleId, setSelectedModuleId] = useState<string>('varta');

  const commandInputRef = useRef<HTMLInputElement>(null);
  const knobRef = useRef<HTMLDivElement>(null);
  const moduleStageRef = useRef<HTMLElement>(null);
  const scrollContainerRef = useRef<HTMLDivElement>(null);
  const dialAngleRef = useRef<number>(0);
  const animRafRef = useRef<number | null>(null);
  const dragStateRef = useRef<{
    mode: 'knob' | 'arc' | null;
    lastPointerDeg: number;
    lastX: number;
    startX: number;
    startY: number;
    moved: boolean;
  }>({
    mode: null,
    lastPointerDeg: 0,
    lastX: 0,
    startX: 0,
    startY: 0,
    moved: false,
  });

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        commandInputRef.current?.focus();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const handleProduct = useCallback(
    (product: ProductType) => {
      if (onSelectProduct) onSelectProduct(product);
    },
    [onSelectProduct]
  );

  const applyAccentToken = (hex: string, soft: string) => {
    setActiveAccent(hex);
    document.documentElement.style.setProperty('--accent', hex);
    document.documentElement.style.setProperty('--accent-light', soft);
  };

  const sections: ModuleSection[] = useMemo(
    () => [
      {
        id: 'sec-cognitive',
        index: '01',
        title: 'Bodhi Core',
        groupTag: 'ai',
        items: [
          {
            id: 'varta',
            label: 'Varta Samvad',
            subLabel: 'Multimodal Dialogue',
            icon: SparklesIcon,
            accentBg: 'bg-orange-500/12',
            iconColor: 'text-orange-600 dark:text-orange-400',
            view: 'varta',
            action: () => setActiveView('varta'),
          },
          {
            id: 'samvadSetu',
            label: 'Samvad Setu',
            subLabel: 'Chat · Video · SIP',
            icon: MessageSquareIcon,
            accentBg: 'bg-emerald-500/12',
            iconColor: 'text-emerald-700 dark:text-emerald-400',
            view: 'samvadSetu',
            action: () => setActiveView('samvadSetu'),
          },
          {
            id: 'liveVarta',
            label: 'Swara Live',
            subLabel: 'Realtime Voice',
            icon: MicIcon,
            accentBg: 'bg-rose-500/12',
            iconColor: 'text-rose-600 dark:text-rose-400',
            view: 'liveVarta',
            action: () => setActiveView('liveVarta'),
          },
          {
            id: 'chitraShala',
            label: 'Chitra Shala',
            subLabel: 'Visual Art Studio',
            icon: ImageIcon,
            accentBg: 'bg-amber-500/12',
            iconColor: 'text-amber-700 dark:text-amber-400',
            view: 'chitraShala',
            action: () => setActiveView('chitraShala'),
          },
          {
            id: 'veoShala',
            label: 'Chalachitra Shala',
            subLabel: 'Cinema Render',
            icon: VideoIcon,
            accentBg: 'bg-indigo-500/12',
            iconColor: 'text-indigo-700 dark:text-indigo-400',
            view: 'veoShala',
            action: () => setActiveView('veoShala'),
          },
          {
            id: 'agentStudio',
            label: 'Yantra Studio',
            subLabel: 'Autonomous Agents',
            icon: RobotIcon,
            accentBg: 'bg-sky-500/12',
            iconColor: 'text-sky-700 dark:text-sky-400',
            view: 'agentStudio',
            action: () => setActiveView('agentStudio'),
          },
          {
            id: 'yantraSamvad',
            label: 'Yantra Samvad',
            subLabel: 'Flow Automation',
            icon: FlowIcon,
            accentBg: 'bg-teal-500/12',
            iconColor: 'text-teal-700 dark:text-teal-400',
            view: 'yantraSamvad',
            action: () => setActiveView('yantraSamvad'),
          },
        ],
      },
      {
        id: 'sec-enterprise',
        index: '02',
        title: 'Samrajya Suite',
        groupTag: 'enterprise',
        items: [
          { id: 'school', label: 'Vidyalaya ERP', subLabel: 'Campus Suite', icon: BuildingIcon, accentBg: 'bg-orange-500/12', iconColor: 'text-orange-600 dark:text-orange-400', view: 'productDemo', product: 'school', action: () => handleProduct('school') },
          { id: 'hospital', label: 'Arogya Kendra', subLabel: 'Hospital System', icon: BriefcaseIcon, accentBg: 'bg-rose-500/12', iconColor: 'text-rose-600 dark:text-rose-400', view: 'productDemo', product: 'hospital', action: () => handleProduct('hospital') },
          { id: 'hotel', label: 'Atithi Bhavan', subLabel: 'Hospitality', icon: BuildingIcon, accentBg: 'bg-amber-500/12', iconColor: 'text-amber-700 dark:text-amber-400', view: 'productDemo', product: 'hotel', action: () => handleProduct('hotel') },
          { id: 'realEstate', label: 'Vastu Kshetra', subLabel: 'Real Estate', icon: HomeIcon, accentBg: 'bg-emerald-500/12', iconColor: 'text-emerald-700 dark:text-emerald-400', view: 'productDemo', product: 'realEstate', action: () => handleProduct('realEstate') },
          { id: 'transport', label: 'Vahan Marg', subLabel: 'Fleet & Logistics', icon: TruckIcon, accentBg: 'bg-slate-500/12', iconColor: 'text-slate-700 dark:text-slate-300', view: 'productDemo', product: 'transport', action: () => handleProduct('transport') },
          { id: 'billing', label: 'Lekha POS', subLabel: 'Smart Billing', icon: ReceiptIcon, accentBg: 'bg-green-500/12', iconColor: 'text-green-700 dark:text-green-400', view: 'productDemo', product: 'billing', action: () => handleProduct('billing') },
          { id: 'sarathiPos', label: 'Sarathi POS', subLabel: 'Retail Counter', icon: ReceiptIcon, accentBg: 'bg-emerald-500/12', iconColor: 'text-emerald-700 dark:text-emerald-400', view: 'sarathiPos', action: () => setActiveView('sarathiPos') },
          { id: 'hrOne', label: 'Karmik One', subLabel: 'People Ops', icon: UsersIcon, accentBg: 'bg-teal-500/12', iconColor: 'text-teal-700 dark:text-teal-400', view: 'hrOne', action: () => setActiveView('hrOne') },
          { id: 'manvueHRMS', label: 'Manav Chakra', subLabel: 'HR Management', icon: ShieldIcon, accentBg: 'bg-indigo-500/12', iconColor: 'text-indigo-700 dark:text-indigo-400', view: 'manvueHRMS', action: () => setActiveView('manvueHRMS') },
          { id: 'grahakKendra', label: 'Grahak Kendra', subLabel: 'Client CRM', icon: BriefcaseIcon, accentBg: 'bg-cyan-500/12', iconColor: 'text-cyan-700 dark:text-cyan-400', view: 'grahakKendra', action: () => setActiveView('grahakKendra') },
          { id: 'infocruit', label: 'Pratibha Talent', subLabel: 'Recruitment', icon: BriefcaseIcon, accentBg: 'bg-blue-500/12', iconColor: 'text-blue-700 dark:text-blue-400', view: 'infocruit', action: () => setActiveView('infocruit') },
          { id: 'officeHub', label: 'Karyalaya Hub', subLabel: 'Office Suite', icon: ReceiptIcon, accentBg: 'bg-emerald-500/12', iconColor: 'text-emerald-700 dark:text-emerald-400', view: 'officeHub', action: () => setActiveView('officeHub') },
          { id: 'sms', label: 'Sandesh Bulk', subLabel: 'SMS Dispatch', icon: MessageSquareIcon, accentBg: 'bg-blue-500/12', iconColor: 'text-blue-700 dark:text-blue-400', view: 'productDemo', product: 'sms', action: () => handleProduct('sms') },
        ],
      },
      {
        id: 'sec-labs',
        index: '03',
        title: 'Navachar Labs',
        groupTag: 'labs',
        items: [
          { id: 'freeLlms', label: 'Free LLMs Router', subLabel: 'Zero-Cost API Directory & Failover', icon: BrainCircuitIcon, accentBg: 'bg-emerald-500/12', iconColor: 'text-emerald-700 dark:text-emerald-400', view: 'freeLlms', action: () => setActiveView('freeLlms') },
          { id: 'contextHarness', label: 'Context Harness', subLabel: 'Folder-First Prompts, Tools & Data (No Agents)', icon: FolderIcon, accentBg: 'bg-amber-500/12', iconColor: 'text-amber-700 dark:text-amber-400', view: 'contextHarness', action: () => setActiveView('contextHarness') },
          { id: 'blinkproof', label: 'Blinkproof AI', subLabel: 'Text-to-Hardware & PCB Prototyping', icon: CpuIcon, accentBg: 'bg-amber-500/12', iconColor: 'text-amber-700 dark:text-amber-400', view: 'blinkproof', action: () => setActiveView('blinkproof') },
          { id: 'kaggleHub', label: 'Google Kaggle', subLabel: 'ML Competitions, GPU Kernels & Datasets', icon: TrophyIcon, accentBg: 'bg-sky-500/12', iconColor: 'text-sky-700 dark:text-sky-400', view: 'kaggleHub', action: () => setActiveView('kaggleHub') },
          { id: 'bharatLuminaries', label: 'Bharat Luminaries', subLabel: 'Kalam, Ramanujan, JC Bose, CV Raman Labs', icon: SparklesIcon, accentBg: 'bg-amber-500/12', iconColor: 'text-amber-700 dark:text-amber-400', view: 'bharatLuminaries', action: () => setActiveView('bharatLuminaries') },
          { id: 'baihubnet', label: 'BAIhubnet Distributed', subLabel: 'Decentralized AI Network & Swarm Cluster', icon: GlobeIcon, accentBg: 'bg-blue-500/12', iconColor: 'text-blue-700 dark:text-blue-400', view: 'baihubnet', action: () => setActiveView('baihubnet') },
          { id: 'rustyFiles', label: 'RustyFiles Explorer', subLabel: 'Never-Wait Async Explorer & rarchive', icon: ServerIcon, accentBg: 'bg-orange-500/12', iconColor: 'text-orange-600 dark:text-orange-400', view: 'rustyFiles', action: () => setActiveView('rustyFiles') },
          { id: 'xtool', label: 'xtool iOS Studio', subLabel: 'Cross-Platform Xcode Replacement', icon: CodeIcon, accentBg: 'bg-sky-500/12', iconColor: 'text-sky-700 dark:text-sky-400', view: 'xtool', action: () => setActiveView('xtool') },
          { id: 'skydive', label: 'Skydive Analyzer', subLabel: 'Network Topology & Gremlin Flows', icon: NetworkIcon, accentBg: 'bg-amber-500/12', iconColor: 'text-amber-700 dark:text-amber-400', view: 'skydive', action: () => setActiveView('skydive') },
          { id: 'bhasfcs', label: 'BhaSFCS Cyber & AI Labs', subLabel: 'Enterprise Security & Quantum Vault', icon: ShieldIcon, accentBg: 'bg-indigo-500/12', iconColor: 'text-indigo-700 dark:text-indigo-400', view: 'bhasfcs', action: () => setActiveView('bhasfcs') },
          { id: 'bhaidroid', label: 'BhaiDroid iOS Engine', subLabel: 'Native iOS on Android Userspace', icon: SmartphoneIcon, accentBg: 'bg-indigo-500/12', iconColor: 'text-indigo-700 dark:text-indigo-400', view: 'bhaidroid', action: () => setActiveView('bhaidroid') },
          { id: 'bcloudaiMai', label: 'bcloudai mai', subLabel: 'Edge Cloud & Defense', icon: ShieldIcon, accentBg: 'bg-emerald-500/12', iconColor: 'text-emerald-700 dark:text-emerald-400', view: 'bcloudaiMai', action: () => setActiveView('bcloudaiMai') },
          { id: 'blaDefense', label: 'BLA Agent Trap', subLabel: 'Anti-REA Defense (qybaihe/bla)', icon: TerminalIcon, accentBg: 'bg-rose-500/12', iconColor: 'text-rose-600 dark:text-rose-400', view: 'blaDefense', action: () => setActiveView('blaDefense') },
          { id: 'flowGPT', label: 'Pravah Kendra', subLabel: 'Prompt Flows', icon: ZapIcon, accentBg: 'bg-amber-500/12', iconColor: 'text-amber-700 dark:text-amber-400', view: 'flowGPT', action: () => setActiveView('flowGPT') },
          { id: 'openVPN', label: 'Suraksha Setu', subLabel: 'Encrypted Tunnel', icon: GlobeIcon, accentBg: 'bg-indigo-500/12', iconColor: 'text-indigo-700 dark:text-indigo-400', view: 'openVPN', action: () => setActiveView('openVPN') },
          { id: 'webVM', label: 'YantraVM Core', subLabel: 'Cloud Sandbox', icon: ServerIcon, accentBg: 'bg-emerald-500/12', iconColor: 'text-emerald-700 dark:text-emerald-400', view: 'webVM', action: () => setActiveView('webVM') },
          { id: 'securityLab', label: 'Kavach Lab', subLabel: 'Cyber Defense', icon: ShieldIcon, accentBg: 'bg-blue-500/12', iconColor: 'text-blue-700 dark:text-blue-400', view: 'securityLab', action: () => setActiveView('securityLab') },
          { id: 'whatsMyName', label: 'Parichay Trace', subLabel: 'Identity Lookup', icon: TerminalIcon, accentBg: 'bg-cyan-500/12', iconColor: 'text-cyan-700 dark:text-cyan-400', view: 'whatsMyName', action: () => setActiveView('whatsMyName') },
          { id: 'pixzens', label: 'Kalpana Vision', subLabel: 'Design Studio', icon: SparklesIcon, accentBg: 'bg-orange-500/12', iconColor: 'text-orange-600 dark:text-orange-400', view: 'pixzens', action: () => setActiveView('pixzens') },
          { id: 'heyGen', label: 'Avtar Studio', subLabel: 'Video Persona', icon: VideoIcon, accentBg: 'bg-rose-500/12', iconColor: 'text-rose-600 dark:text-rose-400', view: 'heyGen', action: () => setActiveView('heyGen') },
          { id: 'elevenLabs', label: 'Swara Synthesis', subLabel: 'Voice Craft', icon: MicIcon, accentBg: 'bg-emerald-500/12', iconColor: 'text-emerald-700 dark:text-emerald-400', view: 'elevenLabs', action: () => setActiveView('elevenLabs') },
          { id: 'talent', label: 'Kaushal Kendra', subLabel: 'Skill Mastery', icon: GraduationCapIcon, accentBg: 'bg-cyan-500/12', iconColor: 'text-cyan-700 dark:text-cyan-400', view: 'talentSkillDevelopment', action: () => setActiveView('talentSkillDevelopment') },
          { id: 'heliumAI', label: 'Prana AI', subLabel: 'Fast Companion', icon: ZapIcon, accentBg: 'bg-blue-500/12', iconColor: 'text-blue-700 dark:text-blue-400', view: 'heliumAI', action: () => setActiveView('heliumAI') },
          { id: 'topAITools', label: 'Shreshtha AI', subLabel: 'Tool Directory', icon: CompassIcon, accentBg: 'bg-indigo-500/12', iconColor: 'text-indigo-700 dark:text-indigo-400', view: 'topAITools', action: () => setActiveView('topAITools') },
          { id: 'googleAiHub', label: 'Gyan Kosh Hub', subLabel: 'Open AI Suite', icon: SparklesIcon, accentBg: 'bg-sky-500/12', iconColor: 'text-sky-700 dark:text-sky-400', view: 'googleAiHub', action: () => setActiveView('googleAiHub') },
          { id: 'magicRoll', label: 'Katha Reels', subLabel: 'Short Stories', icon: VideoIcon, accentBg: 'bg-indigo-500/12', iconColor: 'text-indigo-700 dark:text-indigo-400', view: 'magicRoll', action: () => setActiveView('magicRoll') },
          { id: 'fmhy', label: 'Mukt Vidya', subLabel: 'Knowledge Wiki', icon: GlobeIcon, accentBg: 'bg-rose-500/12', iconColor: 'text-rose-600 dark:text-rose-400', view: 'fmhy', action: () => setActiveView('fmhy') },
          { id: 'last30days', label: 'Navin Samay', subLabel: 'Latest Releases', icon: ClockIcon, accentBg: 'bg-cyan-500/12', iconColor: 'text-cyan-700 dark:text-cyan-400', view: 'last30days', action: () => setActiveView('last30days') },
          { id: 'glm52', label: 'Buddhi Neural', subLabel: 'Frontier Engine', icon: BrainCircuitIcon, accentBg: 'bg-amber-500/12', iconColor: 'text-amber-700 dark:text-amber-400', view: 'glm52', action: () => setActiveView('glm52') },
          { id: 'parsecHub', label: 'Door-Drishti', subLabel: 'Remote Desk', icon: MonitorIcon, accentBg: 'bg-red-500/12', iconColor: 'text-red-600 dark:text-red-400', view: 'parsecHub', action: () => setActiveView('parsecHub') },
          { id: 'ciscoConfig', label: 'Jaal-Niyantran', subLabel: 'Net Config', icon: TerminalIcon, accentBg: 'bg-emerald-500/12', iconColor: 'text-emerald-700 dark:text-emerald-400', view: 'ciscoConfig', action: () => setActiveView('ciscoConfig') },
          { id: 'tinaCMS', label: 'Rachana CMS', subLabel: 'Visual Publishing', icon: EditIcon, accentBg: 'bg-orange-500/12', iconColor: 'text-orange-600 dark:text-orange-400', view: 'tinaCMS', action: () => setActiveView('tinaCMS') },
          { id: 'dola', label: 'Kaal-Sathi', subLabel: 'Smart Planner', icon: CalendarIcon, accentBg: 'bg-indigo-500/12', iconColor: 'text-indigo-700 dark:text-indigo-400', view: 'dola', action: () => setActiveView('dola') },
          { id: 'pixnova', label: 'Chitrakala AI', subLabel: 'Art Synthesis', icon: SparklesIcon, accentBg: 'bg-amber-500/12', iconColor: 'text-amber-700 dark:text-amber-400', view: 'pixnova', action: () => setActiveView('pixnova') },
          { id: 'veda2win', label: 'Veda Samarth', subLabel: 'Wisdom Portal', icon: GlobeIcon, accentBg: 'bg-orange-500/12', iconColor: 'text-orange-600 dark:text-orange-400', view: 'veda2win', action: () => setActiveView('veda2win') },
          { id: 'gibbon', label: 'Nalanda Edu', subLabel: 'Learning Cloud', icon: SmartphoneIcon, accentBg: 'bg-indigo-500/12', iconColor: 'text-indigo-700 dark:text-indigo-400', view: 'gibbon', action: () => setActiveView('gibbon') },
          { id: 'studyMonkey', label: 'Gurukul Mitra', subLabel: 'AI Acharya', icon: GraduationCapIcon, accentBg: 'bg-amber-500/12', iconColor: 'text-amber-700 dark:text-amber-400', view: 'studyMonkey', action: () => setActiveView('studyMonkey') },
          { id: 'insightsArchive', label: 'Drishti Archive', subLabel: 'Briefings', icon: NewspaperIcon, accentBg: 'bg-slate-500/12', iconColor: 'text-slate-700 dark:text-slate-300', view: 'insightsArchive', action: () => setActiveView('insightsArchive') },
        ],
      },
      {
        id: 'sec-media',
        index: '04',
        title: 'Kala & Madhyam',
        groupTag: 'media',
        items: [
          { id: 'marketplace', label: 'Bazaar Kendra', subLabel: 'App Marketplace', icon: ShoppingBagIcon, accentBg: 'bg-rose-500/12', iconColor: 'text-rose-600 dark:text-rose-400', view: 'marketplace', action: () => setActiveView('marketplace') },
          { id: 'softwareHub', label: 'Sutra Hub', subLabel: 'Software Vault', icon: DownloadIcon, accentBg: 'bg-blue-500/12', iconColor: 'text-blue-700 dark:text-blue-400', view: 'softwareHub', action: () => setActiveView('softwareHub') },
          { id: 'apkgstore', label: 'AppKosh', subLabel: 'Mobile Packages', icon: SmartphoneIcon, accentBg: 'bg-emerald-500/12', iconColor: 'text-emerald-700 dark:text-emerald-400', view: 'apkgstore', action: () => setActiveView('apkgstore') },
          { id: 'romHub', label: 'YantraROM', subLabel: 'System Builds', icon: PlayIcon, accentBg: 'bg-rose-500/12', iconColor: 'text-rose-600 dark:text-rose-400', view: 'romHub', action: () => setActiveView('romHub') },
          { id: 'gameHub', label: 'Krida Archive', subLabel: 'Interactive Play', icon: GamepadIcon, accentBg: 'bg-emerald-500/12', iconColor: 'text-emerald-700 dark:text-emerald-400', view: 'gameHub', action: () => setActiveView('gameHub') },
          { id: 'movieHub', label: 'Rangmanch Hub', subLabel: 'Cinema Archive', icon: FilmIcon, accentBg: 'bg-amber-500/12', iconColor: 'text-amber-700 dark:text-amber-400', view: 'movieHub', action: () => setActiveView('movieHub') },
          { id: 'keygenNinja', label: 'Kunji Rakshak', subLabel: 'License Vault', icon: KeyIcon, accentBg: 'bg-orange-500/12', iconColor: 'text-orange-600 dark:text-orange-400', view: 'keygenNinja', action: () => setActiveView('keygenNinja') },
        ],
      },
      {
        id: 'sec-b2b',
        index: '05',
        title: 'Setu FinTech',
        groupTag: 'dev',
        items: [
          { id: 'b2b-all', label: 'Setu B2B Hub', subLabel: 'Unified Stack', icon: PuzzleIcon, accentBg: 'bg-indigo-500/12', iconColor: 'text-indigo-700 dark:text-indigo-400', view: 'b2bServices', action: () => setActiveView('b2bServices') },
          { id: 'b2b-aeps', label: 'Aadhaar Pay', subLabel: 'AEPS Settlement', icon: CreditCardIcon, accentBg: 'bg-blue-500/12', iconColor: 'text-blue-700 dark:text-blue-400', view: 'b2bServices', action: () => setActiveView('b2bServices') },
          { id: 'b2b-recharge', label: 'Tarang API', subLabel: 'Utility Recharge', icon: SmartphoneIcon, accentBg: 'bg-orange-500/12', iconColor: 'text-orange-600 dark:text-orange-400', view: 'b2bServices', action: () => setActiveView('b2bServices') },
          { id: 'b2b-dmt', label: 'Dhan Setu', subLabel: 'Instant Transfer', icon: TrendingUpIcon, accentBg: 'bg-emerald-500/12', iconColor: 'text-emerald-700 dark:text-emerald-400', view: 'b2bServices', action: () => setActiveView('b2bServices') },
          { id: 'b2b-bbps', label: 'Bharat BillPay', subLabel: 'BBPS Rail', icon: ReceiptIcon, accentBg: 'bg-cyan-500/12', iconColor: 'text-cyan-700 dark:text-cyan-400', view: 'b2bServices', action: () => setActiveView('b2bServices') },
          { id: 'b2b-pan', label: 'Pahchan Center', subLabel: 'KYC Services', icon: BriefcaseIcon, accentBg: 'bg-slate-500/12', iconColor: 'text-slate-700 dark:text-slate-300', view: 'b2bServices', action: () => setActiveView('b2bServices') },
          { id: 'b2b-matm', label: 'Sukshma ATM', subLabel: 'Micro Terminal', icon: CreditCardIcon, accentBg: 'bg-slate-500/12', iconColor: 'text-slate-700 dark:text-slate-300', view: 'b2bServices', action: () => setActiveView('b2bServices') },
          { id: 'b2b-wl', label: 'Swadeshi Partner', subLabel: 'White Label', icon: TagIcon, accentBg: 'bg-amber-500/12', iconColor: 'text-amber-700 dark:text-amber-400', view: 'b2bServices', action: () => setActiveView('b2bServices') },
        ],
      },
      {
        id: 'sec-global',
        index: '06',
        title: 'Vishwa Seva',
        groupTag: 'enterprise',
        items: [
          { id: 'gs-all', label: 'Sarva Seva', subLabel: 'All Advisory', icon: StarIcon, accentBg: 'bg-orange-500/12', iconColor: 'text-orange-600 dark:text-orange-400', view: 'globalServices', action: () => setActiveView('globalServices') },
          { id: 'gs-edu', label: 'Acharya Tutors', subLabel: 'Mentorship', icon: BookOpenIcon, accentBg: 'bg-amber-500/12', iconColor: 'text-amber-700 dark:text-amber-400', view: 'globalServices', action: () => setActiveView('globalServices') },
          { id: 'gs-music', label: 'Sangeet Kala', subLabel: 'Music Guidance', icon: MicIcon, accentBg: 'bg-rose-500/12', iconColor: 'text-rose-600 dark:text-rose-400', view: 'globalServices', action: () => setActiveView('globalServices') },
          { id: 'gs-legal', label: 'Nyaya Desk', subLabel: 'Legal Advisory', icon: ShieldIcon, accentBg: 'bg-blue-500/12', iconColor: 'text-blue-700 dark:text-blue-400', view: 'globalServices', action: () => setActiveView('globalServices') },
          { id: 'gs-wed', label: 'Utsav Planner', subLabel: 'Celebrations', icon: GiftIcon, accentBg: 'bg-rose-500/12', iconColor: 'text-rose-600 dark:text-rose-400', view: 'globalServices', action: () => setActiveView('globalServices') },
          { id: 'gs-travel', label: 'Yatra Desk', subLabel: 'Travel Concierge', icon: GlobeIcon, accentBg: 'bg-sky-500/12', iconColor: 'text-sky-700 dark:text-sky-400', view: 'globalServices', action: () => setActiveView('globalServices') },
          { id: 'gs-fin', label: 'Artha Guru', subLabel: 'Finance Desk', icon: TrendingUpIcon, accentBg: 'bg-green-500/12', iconColor: 'text-green-700 dark:text-green-400', view: 'globalServices', action: () => setActiveView('globalServices') },
          { id: 'gs-sec', label: 'Rakshak Desk', subLabel: 'Risk Advisory', icon: ShieldIcon, accentBg: 'bg-slate-500/12', iconColor: 'text-slate-700 dark:text-slate-300', view: 'globalServices', action: () => setActiveView('globalServices') },
          { id: 'gs-place', label: 'Rojgar Setu', subLabel: 'Placements', icon: BriefcaseIcon, accentBg: 'bg-indigo-500/12', iconColor: 'text-indigo-700 dark:text-indigo-400', view: 'globalServices', action: () => setActiveView('globalServices') },
          { id: 'gs-fit', label: 'Vyayam Kendra', subLabel: 'Fitness Plans', icon: TrendingUpIcon, accentBg: 'bg-emerald-500/12', iconColor: 'text-emerald-700 dark:text-emerald-400', view: 'globalServices', action: () => setActiveView('globalServices') },
          { id: 'gs-beauty', label: 'Shringar Studio', subLabel: 'Artisan Care', icon: PaintBrushIcon, accentBg: 'bg-rose-500/12', iconColor: 'text-rose-600 dark:text-rose-400', view: 'globalServices', action: () => setActiveView('globalServices') },
          { id: 'gs-well', label: 'Ayur Wellness', subLabel: 'Holistic Care', icon: SparklesIcon, accentBg: 'bg-amber-500/12', iconColor: 'text-amber-700 dark:text-amber-400', view: 'globalServices', action: () => setActiveView('globalServices') },
        ],
      },
      {
        id: 'sec-ecom',
        index: '07',
        title: 'Vanijya Marg',
        groupTag: 'enterprise',
        items: [
          { id: 'ec-amz', label: 'Vyapar Guide', subLabel: 'Marketplace Play', icon: ShoppingBagIcon, accentBg: 'bg-orange-500/12', iconColor: 'text-orange-600 dark:text-orange-400', view: 'ecommerceGuide', action: () => setActiveView('ecommerceGuide') },
          { id: 'ec-2cr', label: '₹2Cr Sankalp', subLabel: 'Revenue Blueprint', icon: TrendingUpIcon, accentBg: 'bg-amber-500/12', iconColor: 'text-amber-700 dark:text-amber-400', view: 'ecommerceGuide', action: () => setActiveView('ecommerceGuide') },
          { id: 'ec-2hr', label: '2hr Sadhana', subLabel: 'Daily Workflow', icon: ClockIcon, accentBg: 'bg-blue-500/12', iconColor: 'text-blue-700 dark:text-blue-400', view: 'ecommerceGuide', action: () => setActiveView('ecommerceGuide') },
          { id: 'ec-prof', label: 'Vishwa Labh', subLabel: 'Export Margin', icon: GlobeIcon, accentBg: 'bg-emerald-500/12', iconColor: 'text-emerald-700 dark:text-emerald-400', view: 'ecommerceGuide', action: () => setActiveView('ecommerceGuide') },
          { id: 'ec-succ', label: 'Siddhi Proof', subLabel: 'Case Benchmarks', icon: CheckCircleIcon, accentBg: 'bg-indigo-500/12', iconColor: 'text-indigo-700 dark:text-indigo-400', view: 'ecommerceGuide', action: () => setActiveView('ecommerceGuide') },
          { id: 'ec-risk', label: 'Nischint Scale', subLabel: 'Risk Controls', icon: ShieldIcon, accentBg: 'bg-rose-500/12', iconColor: 'text-rose-600 dark:text-rose-400', view: 'ecommerceGuide', action: () => setActiveView('ecommerceGuide') },
          { id: 'ec-fast', label: 'Tivra Gati', subLabel: 'Rapid Launch', icon: ZapIcon, accentBg: 'bg-amber-500/12', iconColor: 'text-amber-700 dark:text-amber-400', view: 'ecommerceGuide', action: () => setActiveView('ecommerceGuide') },
          { id: 'ec-ment', label: 'Margdarshan', subLabel: 'Seller Mentors', icon: UsersIcon, accentBg: 'bg-cyan-500/12', iconColor: 'text-cyan-700 dark:text-cyan-400', view: 'ecommerceGuide', action: () => setActiveView('ecommerceGuide') },
        ],
      },
      {
        id: 'sec-digital',
        index: '08',
        title: 'Prasar Digital',
        groupTag: 'enterprise',
        items: [
          { id: 'ds-growth', label: 'Prasar Growth', subLabel: 'New Delhi Studio', icon: TrendingUpIcon, accentBg: 'bg-blue-500/12', iconColor: 'text-blue-700 dark:text-blue-400', view: 'digitalGrowth', action: () => setActiveView('digitalGrowth') },
          { id: 'ds-web', label: 'Jala-Vastu Web', subLabel: 'Web Engineering', icon: GlobeIcon, accentBg: 'bg-blue-500/12', iconColor: 'text-blue-700 dark:text-blue-400', view: 'webSevaen', action: () => setActiveView('webSevaen') },
          { id: 'ds-app', label: 'Anuprayog Apps', subLabel: 'Mobile Build', icon: SmartphoneIcon, accentBg: 'bg-indigo-500/12', iconColor: 'text-indigo-700 dark:text-indigo-400', view: 'sevaen', action: () => setActiveView('sevaen') },
          { id: 'ds-host', label: 'Megh Hosting', subLabel: 'Sovereign Cloud', icon: CloudIcon, accentBg: 'bg-sky-500/12', iconColor: 'text-sky-700 dark:text-sky-400', view: 'productDemo', product: 'hosting', action: () => handleProduct('hosting') },
          { id: 'ds-dom', label: 'Kshetra Domains', subLabel: 'DNS Registry', icon: GlobeIcon, accentBg: 'bg-indigo-500/12', iconColor: 'text-indigo-700 dark:text-indigo-400', view: 'productDemo', product: 'domain', action: () => handleProduct('domain') },
          { id: 'ds-mkt', label: 'Prachar Studio', subLabel: 'Growth Campaigns', icon: MegaphoneIcon, accentBg: 'bg-rose-500/12', iconColor: 'text-rose-600 dark:text-rose-400', view: 'marketingGuru', action: () => setActiveView('marketingGuru') },
          { id: 'ds-seo', label: 'Khoj Audit', subLabel: 'Search Ranking', icon: SearchIcon, accentBg: 'bg-amber-500/12', iconColor: 'text-amber-700 dark:text-amber-400', view: 'seoParikshan', action: () => setActiveView('seoParikshan') },
          { id: 'ds-pay', label: 'Mudra Pay', subLabel: 'UPI & Cards', icon: CreditCardIcon, accentBg: 'bg-green-500/12', iconColor: 'text-green-700 dark:text-green-400', view: 'productDemo', product: 'payment', action: () => handleProduct('payment') },
        ],
      },
      {
        id: 'sec-dev',
        index: '09',
        title: 'Shilpa Dev',
        groupTag: 'dev',
        items: [
          { id: 'cursorProduct', label: 'LipiCode Studio', subLabel: 'AI Code Editor', icon: SparklesIcon, accentBg: 'bg-indigo-500/12', iconColor: 'text-indigo-700 dark:text-indigo-400', view: 'cursorProduct', action: () => setActiveView('cursorProduct') },
          { id: 'devTools', label: 'Shilpa Workbench', subLabel: 'Code Utilities', icon: CodeIcon, accentBg: 'bg-slate-500/12', iconColor: 'text-slate-700 dark:text-slate-300', view: 'devTools', action: () => setActiveView('devTools') },
          { id: 'scyllaDb', label: 'KoshDB Engine', subLabel: 'Distributed Data', icon: DatabaseIcon, accentBg: 'bg-orange-500/12', iconColor: 'text-orange-600 dark:text-orange-400', view: 'scyllaDb', action: () => setActiveView('scyllaDb') },
          { id: 'sahayog', label: 'Sangrah Repo', subLabel: 'Source Control', icon: UsersIcon, accentBg: 'bg-zinc-500/12', iconColor: 'text-zinc-700 dark:text-zinc-300', view: 'sahayog', action: () => setActiveView('sahayog') },
          { id: 'publicApis', label: 'Setu API Explorer', subLabel: 'Open Endpoints', icon: ApiIcon, accentBg: 'bg-red-500/12', iconColor: 'text-red-600 dark:text-red-400', view: 'publicApis', action: () => setActiveView('publicApis') },
          { id: 'th3inspector', label: 'Anveshak Trace', subLabel: 'Domain Audit', icon: InspectIcon, accentBg: 'bg-orange-500/12', iconColor: 'text-orange-600 dark:text-orange-400', view: 'th3inspector', action: () => setActiveView('th3inspector') },
          { id: 'sadhanKendra', label: 'Sadhan Kendra', subLabel: 'Daily Calculators', icon: CalculatorIcon, accentBg: 'bg-lime-500/12', iconColor: 'text-lime-700 dark:text-lime-400', view: 'sadhanKendra', action: () => setActiveView('sadhanKendra') },
          { id: 'jigyasaEngine', label: 'Jigyasa Trends', subLabel: 'Market Pulse', icon: NetworkIcon, accentBg: 'bg-amber-500/12', iconColor: 'text-amber-700 dark:text-amber-400', view: 'jigyasaEngine', action: () => setActiveView('jigyasaEngine') },
          { id: 'quickRef', label: 'Sutra Reference', subLabel: 'Cheat Sheets', icon: BookOpenIcon, accentBg: 'bg-teal-500/12', iconColor: 'text-teal-700 dark:text-teal-400', view: 'quickRef', action: () => setActiveView('quickRef') },
        ],
      },
    ],
    [setActiveView, handleProduct]
  );

  // Flatten ALL module icons onto the wide curved rotatable volume dial
  const { allDialItems, sectionStartIndex } = useMemo(() => {
    const flat: DialEntry[] = [];
    const starts: Record<string, number> = {};
    sections.forEach((sec) => {
      starts[sec.id] = flat.length;
      sec.items.forEach((item) => {
        flat.push({
          ...item,
          sectionId: sec.id,
          sectionIndex: sec.index,
          sectionTitle: sec.title,
          globalIndex: flat.length,
        });
      });
    });
    return { allDialItems: flat, sectionStartIndex: starts };
  }, [sections]);

  const totalToolsCount = allDialItems.length;

  // Determine which icon currently rests closest to the 12 o'clock top-center needle
  const centerDialIndex = useMemo(() => {
    if (allDialItems.length === 0) return 0;
    const step = 360 / allDialItems.length;
    let bestIdx = 0;
    let bestAbs = 999;
    allDialItems.forEach((_, idx) => {
      const base = idx * step;
      const norm = (((base + dialAngle) % 360) + 540) % 360 - 180;
      const abs = Math.abs(norm);
      if (abs < bestAbs) {
        bestAbs = abs;
        bestIdx = idx;
      }
    });
    return bestIdx;
  }, [allDialItems, dialAngle]);

  const focusedDialItem =
    allDialItems[hoveredDialIndex ?? centerDialIndex] || allDialItems[0];

  const activeStageItem = useMemo(
    () => allDialItems.find((it) => it.id === selectedModuleId) || allDialItems[0],
    [allDialItems, selectedModuleId]
  );

  const cancelDialAnimation = useCallback(() => {
    if (animRafRef.current !== null) {
      cancelAnimationFrame(animRafRef.current);
      animRafRef.current = null;
    }
  }, []);

  const setDialAngleImmediate = useCallback(
    (nextOrUpdater: number | ((prev: number) => number)) => {
      cancelDialAnimation();
      const next =
        typeof nextOrUpdater === 'function'
          ? nextOrUpdater(dialAngleRef.current)
          : nextOrUpdater;
      dialAngleRef.current = next;
      setDialAngle(next);
    },
    [cancelDialAnimation]
  );

  const animateDialTo = useCallback(
    (targetAngle: number, useShortestPath = true) => {
      cancelDialAnimation();
      const start = dialAngleRef.current;
      const delta = useShortestPath
        ? ((((targetAngle - start) % 360) + 540) % 360) - 180
        : targetAngle - start;
      if (Math.abs(delta) < 0.05) {
        dialAngleRef.current = start + delta;
        setDialAngle(start + delta);
        return;
      }
      const duration = 320;
      const startTime = performance.now();
      const stepFrame = (now: number) => {
        const t = Math.min(1, (now - startTime) / duration);
        const eased = 1 - Math.pow(1 - t, 3);
        const current = start + delta * eased;
        dialAngleRef.current = current;
        setDialAngle(current);
        if (t < 1) {
          animRafRef.current = requestAnimationFrame(stepFrame);
        } else {
          animRafRef.current = null;
        }
      };
      animRafRef.current = requestAnimationFrame(stepFrame);
    },
    [cancelDialAnimation]
  );

  useEffect(() => () => cancelDialAnimation(), [cancelDialAnimation]);

  const rotateToSection = (secId: string) => {
    const idx = sectionStartIndex[secId] ?? 0;
    const step = 360 / allDialItems.length;
    animateDialTo(-idx * step, true);
    setSelectedSectionId(secId);
  };

  const rotateToItemIndex = useCallback(
    (idx: number) => {
      const step = 360 / allDialItems.length;
      animateDialTo(-idx * step, true);
    },
    [allDialItems.length, animateDialTo]
  );

  const selectModuleForStage = useCallback(
    (item: DialEntry, scrollIntoStage = true) => {
      setSelectedModuleId(item.id);
      rotateToItemIndex(item.globalIndex);
      if (!renderModuleView) {
        item.action();
        return;
      }
      if (scrollIntoStage) {
        requestAnimationFrame(() => {
          moduleStageRef.current?.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
        });
      }
    },
    [renderModuleView, rotateToItemIndex]
  );

  const stepStageModule = (delta: number) => {
    if (!activeStageItem || allDialItems.length === 0) return;
    const nextIdx =
      (activeStageItem.globalIndex + delta + allDialItems.length) % allDialItems.length;
    selectModuleForStage(allDialItems[nextIdx], false);
  };

  // Real-time matching results across modules, aliases, and security topics
  const matchingSearchResults = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return [];
    return allDialItems.filter(
      (it) =>
        it.label.toLowerCase().includes(q) ||
        (it.subLabel && it.subLabel.toLowerCase().includes(q)) ||
        it.sectionTitle.toLowerCase().includes(q) ||
        (it.id === 'blaDefense' &&
          (q.includes('bla') ||
            q.includes('rea') ||
            q.includes('trap') ||
            q.includes('harden') ||
            q.includes('copy') ||
            q.includes('lasik') ||
            q.includes('claude'))) ||
        (it.id === 'bcloudaiMai' &&
          (q.includes('mai') ||
            q.includes('akamai') ||
            q.includes('waf') ||
            q.includes('cdn') ||
            q.includes('purge') ||
            q.includes('edge'))) ||
        (it.id === 'bhaidroid' &&
          (q.includes('bhaidroid') ||
            q.includes('idroid') ||
            q.includes('idriod') ||
            q.includes('ios') ||
            q.includes('iphone') ||
            q.includes('ipad') ||
            q.includes('xnu') ||
            q.includes('bkernel') ||
            q.includes('ikernel') ||
            q.includes('springboard') ||
            q.includes('seccomp') ||
            q.includes('fwprep') ||
            q.includes('metal') ||
            q.includes('ipa'))) ||
        (it.id === 'bhasfcs' &&
          (q.includes('bhasfcs') ||
            q.includes('softure') ||
            q.includes('csa') ||
            q.includes('labs') ||
            q.includes('security') ||
            q.includes('quantum') ||
            q.includes('sast') ||
            q.includes('sbom') ||
            q.includes('compliance'))) ||
        (it.id === 'xtool' &&
          (q.includes('xtool') ||
            q.includes('swiftpm') ||
            q.includes('xcode') ||
            q.includes('usbmuxd') ||
            q.includes('darwin') ||
            q.includes('zsign') ||
            q.includes('swift') ||
            q.includes('ipa'))) ||
        (it.id === 'skydive' &&
          (q.includes('skydive') ||
            q.includes('gremlin') ||
            q.includes('topology') ||
            q.includes('ebpf') ||
            q.includes('vxlan') ||
            q.includes('pcap') ||
            q.includes('flows') ||
            q.includes('packet'))) ||
        (it.id === 'rustyFiles' &&
          (q.includes('rusty') ||
            q.includes('rustyfiles') ||
            q.includes('rarchive') ||
            q.includes('ferry') ||
            q.includes('explorer') ||
            q.includes('quicklook') ||
            q.includes('bulk') ||
            q.includes('tus') ||
            q.includes('files'))) ||
        (it.id === 'freeLlms' &&
          (q.includes('free') ||
            q.includes('llm') ||
            q.includes('openrouter') ||
            q.includes('groq') ||
            q.includes('cerebras') ||
            q.includes('litellm') ||
            q.includes('failover') ||
            q.includes('rpm'))) ||
        (it.id === 'baihubnet' &&
          (q.includes('baihubnet') ||
            q.includes('swarm') ||
            q.includes('decentralized') ||
            q.includes('mesh') ||
            q.includes('nodes') ||
            q.includes('cluster'))) ||
        (it.id === 'bharatLuminaries' &&
          (q.includes('kalam') ||
            q.includes('aerospace') ||
            q.includes('ramanujan') ||
            q.includes('calculator') ||
            q.includes('bose') ||
            q.includes('jcbose') ||
            q.includes('sound') ||
            q.includes('recorder') ||
            q.includes('crescograph') ||
            q.includes('raman') ||
            q.includes('spectroscopy') ||
            q.includes('bhabha') ||
            q.includes('thorium') ||
            q.includes('luminaries') ||
            q.includes('pioneers'))) ||
        (it.id === 'kaggleHub' &&
          (q.includes('kaggle') ||
            q.includes('competition') ||
            q.includes('dataset') ||
            q.includes('notebook') ||
            q.includes('kernel') ||
            q.includes('grandmaster') ||
            q.includes('leaderboard') ||
            q.includes('titanic') ||
            q.includes('gemma'))) ||
        (it.id === 'blinkproof' &&
          (q.includes('blinkproof') ||
            q.includes('hardware') ||
            q.includes('breadboard') ||
            q.includes('pcb') ||
            q.includes('circuit') ||
            q.includes('gerber') ||
            q.includes('firmware') ||
            q.includes('webserial') ||
            q.includes('esp32') ||
            q.includes('arduino') ||
            q.includes('pico'))) ||
        (it.id === 'contextHarness' &&
          (q.includes('context') ||
            q.includes('harness') ||
            q.includes('unix') ||
            q.includes('engelbart') ||
            q.includes('claude') ||
            q.includes('codex') ||
            q.includes('folders') ||
            q.includes('prompts') ||
            q.includes('agents')))
    );
  }, [allDialItems, searchQuery]);

  // Smoothly glide parabola dial and auto-select matching module in the stage below
  useEffect(() => {
    if (matchingSearchResults.length === 0) return;
    const topMatch = matchingSearchResults[0];
    const step = 360 / allDialItems.length;
    animateDialTo(-topMatch.globalIndex * step, true);
    setSelectedModuleId(topMatch.id);
  }, [matchingSearchResults, allDialItems.length, animateDialTo]);

  const handleSearchSubmit = useCallback(
    (rawQuery: string) => {
      const q = rawQuery.trim();
      if (!q) return;
      if (matchingSearchResults.length > 0) {
        const top = matchingSearchResults[0];
        selectModuleForStage(top, true);
        return;
      }
      setInitialPrompt(q);
      setActiveView('varta');
    },
    [matchingSearchResults, selectModuleForStage, setInitialPrompt, setActiveView]
  );

  // Global pointer drag & native wheel handlers for the vintage tape-recorder volume knob & parabolic track
  useEffect(() => {
    const handlePointerMove = (e: PointerEvent) => {
      const state = dragStateRef.current;
      if (!state.mode) return;

      if (Math.hypot(e.clientX - state.startX, e.clientY - state.startY) > 4) {
        state.moved = true;
      }

      if (state.mode === 'knob' && knobRef.current) {
        const rect = knobRef.current.getBoundingClientRect();
        const cx = rect.left + rect.width / 2;
        const cy = rect.top + rect.height / 2;
        const dxCenter = e.clientX - cx;
        const dyCenter = e.clientY - cy;
        const distFromCenter = Math.hypot(dxCenter, dyCenter);
        const curDeg = (Math.atan2(dyCenter, dxCenter) * 180) / Math.PI;
        const dxStep = e.clientX - state.lastX;

        let deltaDeg = 0;
        if (distFromCenter >= 18) {
          deltaDeg = curDeg - state.lastPointerDeg;
          if (deltaDeg > 180) deltaDeg -= 360;
          if (deltaDeg < -180) deltaDeg += 360;
        } else {
          deltaDeg = dxStep * 0.75;
        }

        state.lastPointerDeg = curDeg;
        state.lastX = e.clientX;
        if (deltaDeg !== 0) {
          setDialAngleImmediate((prev) => prev + deltaDeg);
        }
      } else if (state.mode === 'arc') {
        const dxStep = e.clientX - state.lastX;
        state.lastX = e.clientX;
        if (dxStep !== 0) {
          setDialAngleImmediate((prev) => prev + dxStep * 0.22);
        }
      }
    };

    const handlePointerUp = () => {
      if (dragStateRef.current.mode) {
        dragStateRef.current.mode = null;
        setIsDraggingDial(false);
        setTimeout(() => {
          dragStateRef.current.moved = false;
        }, 50);
      }
    };

    window.addEventListener('pointermove', handlePointerMove);
    window.addEventListener('pointerup', handlePointerUp);
    window.addEventListener('pointercancel', handlePointerUp);
    return () => {
      window.removeEventListener('pointermove', handlePointerMove);
      window.removeEventListener('pointerup', handlePointerUp);
      window.removeEventListener('pointercancel', handlePointerUp);
    };
  }, [setDialAngleImmediate]);

  useEffect(() => {
    const knobEl = knobRef.current;
    if (!knobEl) return;
    const onKnobWheel = (e: WheelEvent) => {
      e.preventDefault();
      const delta = Math.abs(e.deltaX) > Math.abs(e.deltaY) ? e.deltaX : e.deltaY;
      setDialAngleImmediate((prev) => prev - delta * 0.25);
    };
    knobEl.addEventListener('wheel', onKnobWheel, { passive: false });
    return () => knobEl.removeEventListener('wheel', onKnobWheel);
  }, [setDialAngleImmediate]);

  const startKnobDrag = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!knobRef.current) return;
    e.preventDefault();
    cancelDialAnimation();
    try {
      e.currentTarget.setPointerCapture(e.pointerId);
    } catch {
      // ignore if capture is unsupported
    }
    const rect = knobRef.current.getBoundingClientRect();
    const cx = rect.left + rect.width / 2;
    const cy = rect.top + rect.height / 2;
    const pointerDeg = (Math.atan2(e.clientY - cy, e.clientX - cx) * 180) / Math.PI;
    dragStateRef.current = {
      mode: 'knob',
      lastPointerDeg: pointerDeg,
      lastX: e.clientX,
      startX: e.clientX,
      startY: e.clientY,
      moved: false,
    };
    setIsDraggingDial(true);
  };

  const startArcDrag = (e: React.PointerEvent<HTMLDivElement>) => {
    cancelDialAnimation();
    dragStateRef.current = {
      mode: 'arc',
      lastPointerDeg: 0,
      lastX: e.clientX,
      startX: e.clientX,
      startY: e.clientY,
      moved: false,
    };
    setIsDraggingDial(true);
  };

  const normalizedSearch = searchQuery.trim().toLowerCase();

  return (
    <div className="flex h-full w-full overflow-hidden bg-bg-app text-primary">
      {/* Slim Swadeshi Collection Index Rail */}
      <aside className="hidden lg:flex w-60 shrink-0 flex-col border-r border-border-primary bg-surface">
        <div className="p-3 border-b border-border-primary">
          <div className="relative flex items-center">
            <SearchIcon className="w-3.5 h-3.5 text-tertiary absolute left-2.5 pointer-events-none" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === 'Enter') handleSearchSubmit(searchQuery);
              }}
              placeholder="Search Sangrah (e.g. BLA, REA)..."
              className="w-full pl-8 pr-3 py-1.5 text-xs rounded-lg border border-border-primary bg-bg-app text-primary placeholder:text-tertiary focus:outline-none focus:border-accent"
            />
          </div>
        </div>

        <div className="flex-1 overflow-y-auto px-2.5 py-3 space-y-5">
          {/* Pinned Studios */}
          <div className="space-y-1">
            <div className="px-2 text-[11px] font-semibold text-tertiary">Pratham Studios</div>
            {[
              { label: 'Free LLMs Router', icon: BrainCircuitIcon, color: 'text-emerald-700 dark:text-emerald-400', onClick: () => setActiveView('freeLlms') },
              { label: 'Context Harness', icon: FolderIcon, color: 'text-amber-700 dark:text-amber-400', onClick: () => setActiveView('contextHarness') },
              { label: 'Blinkproof AI', icon: CpuIcon, color: 'text-amber-600 dark:text-amber-400', onClick: () => setActiveView('blinkproof') },
              { label: 'Google Kaggle', icon: TrophyIcon, color: 'text-sky-600 dark:text-sky-400', onClick: () => setActiveView('kaggleHub') },
              { label: 'Bharat Luminaries', icon: SparklesIcon, color: 'text-amber-600 dark:text-amber-400', onClick: () => setActiveView('bharatLuminaries') },
              { label: 'BAIhubnet Swarm', icon: GlobeIcon, color: 'text-blue-700 dark:text-blue-400', onClick: () => setActiveView('baihubnet') },
              { label: 'RustyFiles Explorer', icon: ServerIcon, color: 'text-orange-600 dark:text-orange-400', onClick: () => setActiveView('rustyFiles') },
              { label: 'xtool iOS Studio', icon: CodeIcon, color: 'text-sky-700 dark:text-sky-400', onClick: () => setActiveView('xtool') },
              { label: 'Skydive Analyzer', icon: NetworkIcon, color: 'text-amber-700 dark:text-amber-400', onClick: () => setActiveView('skydive') },
              { label: 'BhaSFCS Security', icon: ShieldIcon, color: 'text-indigo-700 dark:text-indigo-400', onClick: () => setActiveView('bhasfcs') },
              { label: 'BhaiDroid iOS', icon: SmartphoneIcon, color: 'text-indigo-700 dark:text-indigo-400', onClick: () => setActiveView('bhaidroid') },
              { label: 'BLA Agent Trap', icon: TerminalIcon, color: 'text-rose-600 dark:text-rose-400', onClick: () => setActiveView('blaDefense') },
              { label: 'bcloudai mai', icon: ShieldIcon, color: 'text-emerald-700 dark:text-emerald-400', onClick: () => setActiveView('bcloudaiMai') },
              { label: 'Varta Samvad', icon: SparklesIcon, color: 'text-orange-600 dark:text-orange-400', onClick: () => setActiveView('varta') },
              { label: 'Samvad Setu', icon: MessageSquareIcon, color: 'text-emerald-700 dark:text-emerald-400', onClick: () => setActiveView('samvadSetu') },
              { label: 'Swara Live', icon: MicIcon, color: 'text-rose-600 dark:text-rose-400', onClick: () => setActiveView('liveVarta') },
              { label: 'Yantra Studio', icon: RobotIcon, color: 'text-indigo-700 dark:text-indigo-400', onClick: () => setActiveView('agentStudio') },
              { label: 'Shilpa Workbench', icon: CodeIcon, color: 'text-sky-700 dark:text-sky-400', onClick: () => setActiveView('devTools') },
            ].map((item) => {
              const Icon = item.icon;
              return (
                <button
                  key={item.label}
                  onClick={item.onClick}
                  className="w-full flex items-center gap-2.5 px-2.5 py-1.5 rounded-lg text-xs font-medium text-secondary hover:text-primary hover:bg-hover-subtle transition-colors"
                >
                  <Icon className={`w-3.5 h-3.5 shrink-0 ${item.color}`} />
                  <span className="truncate">{item.label}</span>
                </button>
              );
            })}
          </div>

          {/* Heritage Chapters */}
          <div className="space-y-0.5">
            <div className="px-2 pb-1 flex items-center justify-between">
              <span className="text-[11px] font-semibold text-tertiary">Sangrah Chapters</span>
              {selectedSectionId && (
                <button
                  onClick={() => setSelectedSectionId(null)}
                  className="text-[11px] font-medium text-accent hover:underline"
                >
                  Show All
                </button>
              )}
            </div>

            <button
              onClick={() => {
                setSelectedSectionId(null);
                animateDialTo(0, true);
              }}
              className={`w-full flex items-center justify-between px-2.5 py-1.5 rounded-lg text-xs transition-colors ${
                !selectedSectionId
                  ? 'bg-accent-light text-accent font-semibold'
                  : 'text-secondary hover:text-primary hover:bg-hover-subtle'
              }`}
            >
              <span>Sarva Modules</span>
              <span className="font-mono tabular-nums text-[11px]">{totalToolsCount}</span>
            </button>

            {sections.map((sec) => {
              const isSelected = selectedSectionId === sec.id;
              return (
                <button
                  key={sec.id}
                  onClick={() => rotateToSection(sec.id)}
                  className={`w-full flex items-center justify-between px-2.5 py-1.5 rounded-lg text-xs transition-colors ${
                    isSelected
                      ? 'bg-accent-light text-accent font-semibold'
                      : 'text-secondary hover:text-primary hover:bg-hover-subtle'
                  }`}
                >
                  <span className="truncate">{sec.title}</span>
                  <span className="font-mono tabular-nums text-[11px] text-tertiary">
                    {sec.items.length}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Heritage Pigment Swatch Selector */}
        <div className="px-3.5 py-3 border-t border-border-primary flex items-center justify-between">
          <span className="text-[11px] font-medium text-secondary">Rang Accent</span>
          <div className="flex items-center gap-1.5">
            {HERITAGE_ACCENTS.map((tok) => (
              <button
                key={tok.hex}
                onClick={() => applyAccentToken(tok.hex, tok.soft)}
                className={`w-4 h-4 rounded-full transition-transform ${
                  activeAccent === tok.hex
                    ? 'scale-110 ring-2 ring-offset-2 ring-accent ring-offset-surface'
                    : 'opacity-75 hover:opacity-100 hover:scale-105'
                }`}
                style={{ backgroundColor: tok.hex }}
                title={tok.name}
              />
            ))}
          </div>
        </div>
      </aside>

      {/* Main Indian Heritage Exhibition & Wide Rotary Tape-Recorder Console */}
      <div
        ref={scrollContainerRef}
        className="flex-1 overflow-y-auto heritage-jaali-bg px-3 py-3 lg:px-5 lg:py-4"
      >
        <div className="w-full space-y-4">
          {/* TOP-CENTER OFFICIAL LOGO CREST + DOWNWARD POINTER */}
          <section className="max-w-[1320px] mx-auto flex flex-col items-center text-center">
            <div className="relative jharokha-arch bg-white border border-amber-700/30 px-6 pt-2.5 pb-2 shadow-sm">
              <KolamCorner className="absolute top-2 left-2.5 opacity-60" />
              <KolamCorner className="absolute top-2 right-2.5 rotate-90 opacity-60" />
              <img
                src={BRAND_LOGO_URL}
                alt="Bharatcloudai — Innovate, Empower, Transform"
                referrerPolicy="no-referrer"
                className="h-12 sm:h-14 w-auto object-contain mx-auto"
              />
            </div>

            <div className="mt-1 flex items-center gap-2 text-[11px] font-medium text-secondary">
              <KamalDividerIcon />
              <span>Swadeshi Rotary Command Deck</span>
              <span aria-hidden="true">·</span>
              <span className="font-mono tabular-nums">{totalToolsCount} Modules</span>
            </div>

            {/* Center Brass Indicator Stem Pointing Straight Into the Wide Rotary Dial */}
            <div className="mt-1 flex flex-col items-center" aria-hidden="true">
              <div className="w-[2px] h-2 bg-gradient-to-b from-amber-700/40 to-accent" />
              <svg viewBox="0 0 18 10" className="w-3.5 h-2 text-accent">
                <path d="M9 10L0 0H18L9 10Z" fill="currentColor" />
              </svg>
            </div>
          </section>

          {/* WIDE CURVED ROTATABLE TAPE-RECORDER VOLUME DIAL CONSOLE */}
          <section className="max-w-[1320px] mx-auto relative rounded-3xl border border-border-primary bg-surface shadow-sm overflow-hidden">
            <KolamCorner className="absolute top-3 left-3 z-20" />
            <KolamCorner className="absolute top-3 right-3 rotate-90 z-20" />

            {/* Top Readout & Search Strip */}
            <div className="relative z-20 flex flex-wrap items-center justify-between gap-3 px-4 sm:px-6 pt-4 pb-2 border-b border-border-primary/70 bg-surface/90 backdrop-blur-sm">
              <div className="flex items-center gap-2 min-w-0">
                <button
                  onClick={() => animateDialTo(dialAngleRef.current + 22, false)}
                  className="p-2 rounded-lg border border-border-primary bg-bg-app text-secondary hover:text-primary hover:border-accent transition-colors"
                  title="Rotate Dial Left"
                >
                  <ArrowLeftIcon className="w-3.5 h-3.5" />
                </button>
                <button
                  onClick={() => animateDialTo(dialAngleRef.current - 22, false)}
                  className="p-2 rounded-lg border border-border-primary bg-bg-app text-secondary hover:text-primary hover:border-accent transition-colors"
                  title="Rotate Dial Right"
                >
                  <ArrowLeftIcon className="w-3.5 h-3.5 rotate-180" />
                </button>
                <button
                  onClick={() => {
                    animateDialTo(0, true);
                    setSelectedSectionId(null);
                  }}
                  className="px-2.5 py-1.5 rounded-lg border border-border-primary bg-bg-app text-[11px] font-mono text-secondary hover:text-primary transition-colors whitespace-nowrap"
                >
                  0° Reset
                </button>
              </div>

              {/* Active Center Needle Module Readout */}
              {focusedDialItem && (
                <button
                  onClick={() => selectModuleForStage(focusedDialItem)}
                  className="flex items-center gap-3 px-4 py-1.5 rounded-xl border border-border-primary bg-bg-app hover:border-accent transition-colors min-w-0 max-w-full sm:max-w-[400px] group"
                  title={`Display ${focusedDialItem.label} below`}
                >
                  <span
                    className={`w-9 h-9 rounded-xl flex items-center justify-center shrink-0 ${focusedDialItem.accentBg}`}
                  >
                    <focusedDialItem.icon className={`w-5 h-5 ${focusedDialItem.iconColor}`} />
                  </span>
                  <div className="text-left min-w-0">
                    <div className="text-xs font-bold text-primary truncate">
                      {focusedDialItem.label}
                    </div>
                    <div className="text-[10px] text-tertiary truncate">
                      {focusedDialItem.sectionIndex}. {focusedDialItem.sectionTitle}
                      {focusedDialItem.subLabel ? ` · ${focusedDialItem.subLabel}` : ''}
                    </div>
                  </div>
                  <span className="text-[11px] font-semibold text-accent shrink-0 ml-1 group-hover:translate-y-0.5 transition-transform">
                    Display ↓
                  </span>
                </button>
              )}

              {/* Compact Command Search */}
              <div className="flex items-center rounded-lg border border-border-primary bg-bg-app px-2.5 py-1.5 focus-within:border-accent w-full sm:w-64">
                <SearchIcon className="w-3.5 h-3.5 text-tertiary shrink-0 mr-2" />
                <input
                  ref={commandInputRef}
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Find module (e.g. BLA, REA)..."
                  className="w-full bg-transparent text-xs text-primary placeholder:text-tertiary focus:outline-none"
                  onKeyDown={(e) => {
                    if (e.key === 'Enter') {
                      e.preventDefault();
                      handleSearchSubmit(searchQuery);
                    }
                  }}
                />
                <kbd className="hidden md:inline-block shrink-0 ml-1.5 px-1 py-0.5 text-[10px] font-mono text-tertiary border border-border-primary rounded bg-surface">
                  ⌘K
                </kbd>
              </div>
            </div>

            {/* Live Search Matches Chips Bar */}
            {normalizedSearch.length > 0 && (
              <div className="relative z-25 px-4 sm:px-6 py-2 border-b border-border-primary bg-surface-muted/80 flex items-center gap-2 overflow-x-auto text-xs">
                <span className="font-semibold text-primary whitespace-nowrap shrink-0">
                  {matchingSearchResults.length} match{matchingSearchResults.length === 1 ? '' : 'es'}:
                </span>
                {matchingSearchResults.slice(0, 6).map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => selectModuleForStage(item, true)}
                    className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md border border-border-primary bg-surface hover:border-accent text-primary text-xs whitespace-nowrap shrink-0 transition-colors"
                  >
                    <item.icon className={`w-3.5 h-3.5 ${item.iconColor}`} />
                    <span className="font-medium">{item.label}</span>
                    <span className="text-[10px] text-accent">Show ↓</span>
                  </button>
                ))}
              </div>
            )}

            {/* WIDE PARABOLIC ROTATABLE ICON STAGE */}
            <div
              onPointerDown={startArcDrag}
              className={`relative w-full h-[355px] sm:h-[385px] select-none overflow-hidden touch-pan-y ${
                isDraggingDial ? 'cursor-grabbing' : 'cursor-grab'
              }`}
            >
              {/* True Mathematical SVG Parabolic Brass Guide Rails & Moving Ticks */}
              <svg
                width="1520"
                height="260"
                viewBox="0 0 1520 260"
                aria-hidden="true"
                className="absolute left-1/2 top-0 -translate-x-1/2 pointer-events-none text-amber-700/30 dark:text-amber-400/25"
              >
                {/* Outer Parabolic Brass Guide */}
                <path
                  d="M 0 169.73 Q 760 -153.73 1520 169.73"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.2"
                />
                {/* Center Parabolic Spine (Exact Path of Icons) */}
                <path
                  d="M 0 217.73 Q 760 -105.73 1520 217.73"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.2"
                  strokeDasharray="4 6"
                />
                {/* Inner Parabolic Brass Guide */}
                <path
                  d="M 0 265.73 Q 760 -57.73 1520 265.73"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.2"
                />
                {/* Moving Engraved Brass Ticks Gliding Along the Parabola */}
                {(() => {
                  const total = Math.max(1, allDialItems.length);
                  const stepDeg = 360 / total;
                  const slotShift = (dialAngle / stepDeg) % 1;
                  return Array.from({ length: 38 }).map((_, i) => {
                    const slot = -9.25 + i * 0.5 + slotShift;
                    const dx = slot * PARABOLA_SPACING;
                    if (Math.abs(dx) > 750) return null;
                    const py = PARABOLA_APEX_Y + PARABOLA_K * dx * dx;
                    const slope = 2 * PARABOLA_K * dx;
                    const angleDeg = (Math.atan(slope) * 180) / Math.PI;
                    const isMajor = i % 2 === 0;
                    return (
                      <line
                        key={i}
                        x1={760 + dx}
                        y1={py + (isMajor ? 34 : 38)}
                        x2={760 + dx}
                        y2={py + 46}
                        stroke="currentColor"
                        strokeWidth={isMajor ? '1.8' : '1'}
                        transform={`rotate(${angleDeg} ${760 + dx} ${py})`}
                      />
                    );
                  });
                })()}
              </svg>

              {/* All 83 Module Icons Traveling Smoothly Along the Parabola */}
              {allDialItems.map((item, idx) => {
                const Icon = item.icon;
                const total = allDialItems.length;
                const stepDeg = 360 / total;
                const normDeg = ((((idx * stepDeg + dialAngle) % 360) + 540) % 360) - 180;
                const slotOffset = normDeg / stepDeg;
                if (Math.abs(slotOffset) > 10.5) return null;

                const dx = slotOffset * PARABOLA_SPACING;
                const py = PARABOLA_APEX_Y + PARABOLA_K * dx * dx;
                const tangentDeg = (Math.atan(2 * PARABOLA_K * dx) * 180) / Math.PI;
                const absSlots = Math.abs(slotOffset);
                const fadeOpacity =
                  absSlots <= 7.5 ? 1 : Math.max(0.15, 1 - (absSlots - 7.5) * 0.35);

                const isCenterFocus = idx === centerDialIndex;
                const isSearchMatch =
                  normalizedSearch.length > 0 &&
                  (item.label.toLowerCase().includes(normalizedSearch) ||
                    (item.subLabel && item.subLabel.toLowerCase().includes(normalizedSearch)));

                return (
                  <button
                    key={item.id}
                    type="button"
                    aria-label={`${item.label}${item.subLabel ? ` — ${item.subLabel}` : ''}`}
                    title={`${item.label}${item.subLabel ? ` · ${item.subLabel}` : ''}`}
                    onPointerDown={(e) => e.stopPropagation()}
                    onMouseEnter={() => setHoveredDialIndex(idx)}
                    onMouseLeave={() => setHoveredDialIndex(null)}
                    onClick={() => {
                      if (dragStateRef.current.moved) return;
                      selectModuleForStage(item);
                    }}
                    style={{
                      left: `calc(50% + ${dx}px)`,
                      top: `${py}px`,
                      opacity: fadeOpacity,
                      transform: `translate(-50%, -50%) rotate(${tangentDeg}deg) scale(${
                        item.id === activeStageItem?.id || isCenterFocus
                          ? 1.14
                          : isSearchMatch
                          ? 1.09
                          : 1
                      })`,
                    }}
                    className={`absolute w-16 h-16 sm:w-[74px] sm:h-[74px] rounded-2xl flex items-center justify-center transition-[box-shadow,border-color] duration-200 ${
                      item.id === activeStageItem?.id
                        ? 'bg-surface border-2 border-accent shadow-lg ring-4 ring-accent/25 z-20'
                        : isCenterFocus
                        ? 'bg-surface border-2 border-amber-600/80 shadow-md z-15'
                        : isSearchMatch
                        ? 'bg-surface border-2 border-amber-500 shadow-md z-10'
                        : 'bg-surface border border-border-primary hover:border-accent shadow-sm'
                    }`}
                  >
                    <span
                      className={`w-12 h-12 sm:w-14 sm:h-14 rounded-xl flex items-center justify-center ${item.accentBg}`}
                    >
                      <Icon className={`w-7 h-7 sm:w-9 sm:h-9 ${item.iconColor}`} />
                    </span>
                  </button>
                );
              })}

              {/* Parabolic Vertex Active Icon Title Label */}
              {focusedDialItem && (
                <button
                  type="button"
                  onPointerDown={(e) => e.stopPropagation()}
                  onClick={() => selectModuleForStage(focusedDialItem)}
                  className="absolute left-1/2 top-[106px] sm:top-[112px] -translate-x-1/2 z-20 text-center px-4 py-1 rounded-xl hover:bg-surface-muted/70 transition-colors group"
                  title={`Display ${focusedDialItem.label} in bottom stage`}
                >
                  <div className="font-heritage text-lg sm:text-xl font-bold text-primary leading-tight group-hover:text-accent transition-colors">
                    {focusedDialItem.label}
                  </div>
                  <div className="text-[11px] font-mono text-tertiary">
                    {focusedDialItem.sectionIndex}. {focusedDialItem.sectionTitle}
                    {focusedDialItem.subLabel ? ` · ${focusedDialItem.subLabel}` : ''}
                    <span className="ml-1.5 text-accent font-sans font-semibold">
                      {focusedDialItem.id === activeStageItem?.id ? 'Displayed ↓' : 'Show Below ↓'}
                    </span>
                  </div>
                </button>
              )}

              {/* CENTRAL VINTAGE TAPE-RECORDER KNURLED VOLUME CONTROL KNOB */}
              <div className="absolute left-1/2 top-[160px] sm:top-[168px] -translate-x-1/2 z-30 flex items-center gap-3 sm:gap-5">
                {/* Tactile Left Step Button */}
                <button
                  type="button"
                  onPointerDown={(e) => e.stopPropagation()}
                  onClick={() => animateDialTo(dialAngleRef.current + 16, false)}
                  className="w-12 h-12 rounded-full border border-border-primary bg-surface/95 text-secondary hover:text-primary hover:border-accent shadow-sm flex items-center justify-center transition-colors"
                  title="Turn Volume Dial Left"
                  aria-label="Rotate volume dial counter-clockwise"
                >
                  <ArrowLeftIcon className="w-5 h-5" />
                </button>

                <div className="relative flex items-center justify-center">
                  {/* Outer Fixed Brass Etched Bezel */}
                  <div className="w-[180px] h-[180px] sm:w-[198px] sm:h-[198px] rounded-full border border-amber-700/40 dark:border-amber-400/35 bg-surface-muted/95 shadow-inner flex items-center justify-center">
                    {/* Fixed Top Notch Reference */}
                    <span
                      aria-hidden="true"
                      className="absolute -top-1.5 w-2.5 h-3.5 rounded-sm bg-accent shadow-sm pointer-events-none"
                    />

                    {/* Draggable & Scrollable Knurled Volume Knob */}
                    <div
                      ref={knobRef}
                      role="slider"
                      tabIndex={0}
                      aria-label="Volume control module dial"
                      aria-valuemin={0}
                      aria-valuemax={360}
                      aria-valuenow={Math.round(((dialAngle % 360) + 360) % 360)}
                      onKeyDown={(e) => {
                        if (e.key === 'ArrowLeft') {
                          e.preventDefault();
                          animateDialTo(dialAngleRef.current + 12, false);
                        } else if (e.key === 'ArrowRight') {
                          e.preventDefault();
                          animateDialTo(dialAngleRef.current - 12, false);
                        } else if (e.key === 'Enter' && focusedDialItem) {
                          e.preventDefault();
                          selectModuleForStage(focusedDialItem);
                        }
                      }}
                      onPointerDown={(e) => {
                        e.stopPropagation();
                        startKnobDrag(e);
                      }}
                      className="relative touch-none select-none w-[150px] h-[150px] sm:w-[168px] sm:h-[168px] rounded-full cursor-grab active:cursor-grabbing shadow-[0_14px_30px_-8px_rgba(22,30,49,0.48),inset_0_2px_4px_rgba(255,255,255,0.35)] border-2 border-amber-700/55 dark:border-amber-400/50 flex items-center justify-center focus:outline-none focus:ring-2 focus:ring-accent"
                      style={{
                        background:
                          'repeating-conic-gradient(from 0deg, #2A3650 0deg 4deg, #151E30 4deg 8deg)',
                        transform: `rotate(${dialAngle}deg)`,
                      }}
                      title="Drag circularly, drag left/right, or scroll wheel to turn dial"
                    >
                      {/* Brushed Antique Brass Inner Cap (pointer-events-none so entire knob surface drags smoothly) */}
                      <div className="pointer-events-none w-[114px] h-[114px] sm:w-[128px] sm:h-[128px] rounded-full bg-gradient-to-b from-[#FAF5EA] via-[#EDE1CA] to-[#D4BE96] dark:from-[#1E293B] dark:via-[#141C2B] dark:to-[#0B101B] border border-amber-700/45 shadow-[inset_0_2px_6px_rgba(255,255,255,0.55)] flex flex-col items-center justify-center relative">
                        {/* Rotating Brass Volume Index Needle */}
                        <span
                          aria-hidden="true"
                          className="absolute top-2.5 w-2 h-5 rounded-full bg-accent shadow-sm"
                        />

                        {/* Upright Center Telemetry Readout */}
                        <div
                          className="pointer-events-none flex flex-col items-center justify-center text-center px-2 py-1"
                          style={{ transform: `rotate(${-dialAngle}deg)` }}
                        >
                          <KamalDividerIcon className="w-4 h-4 mb-0.5" />
                          <span className="font-mono text-[11px] font-bold tabular-nums text-primary">
                            {Math.round(((dialAngle % 360) + 360) % 360)}°
                          </span>
                          <span className="text-[10px] font-semibold text-accent">
                            Drag / Scroll
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Tactile Right Step Button */}
                <button
                  type="button"
                  onPointerDown={(e) => e.stopPropagation()}
                  onClick={() => animateDialTo(dialAngleRef.current - 16, false)}
                  className="w-12 h-12 rounded-full border border-border-primary bg-surface/95 text-secondary hover:text-primary hover:border-accent shadow-sm flex items-center justify-center transition-colors"
                  title="Turn Volume Dial Right"
                  aria-label="Rotate volume dial clockwise"
                >
                  <ArrowLeftIcon className="w-5 h-5 rotate-180" />
                </button>
              </div>
            </div>

            {/* Bottom Vintage Tuner Chapter Detent Bar */}
            <div className="relative z-20 border-t border-border-primary bg-surface-muted/65 px-4 py-2.5 flex items-center gap-1.5 overflow-x-auto">
              <button
                onClick={() => {
                  setSelectedSectionId(null);
                  animateDialTo(0, true);
                }}
                className={`whitespace-nowrap shrink-0 px-2.5 py-1 rounded-md text-[11px] font-semibold transition-colors ${
                  !selectedSectionId
                    ? 'bg-accent text-white'
                    : 'text-secondary hover:text-primary hover:bg-surface'
                }`}
              >
                All ({totalToolsCount})
              </button>
              {sections.map((sec) => (
                <button
                  key={sec.id}
                  onClick={() => rotateToSection(sec.id)}
                  className={`whitespace-nowrap shrink-0 px-2.5 py-1 rounded-md text-[11px] font-medium transition-colors ${
                    selectedSectionId === sec.id
                      ? 'bg-accent text-white font-semibold'
                      : 'text-secondary hover:text-primary hover:bg-surface'
                  }`}
                >
                  {sec.index}. {sec.title}
                </button>
              ))}
            </div>
          </section>

          {/* FULL-VIEW BOTTOM MODULE DISPLAY STAGE DIRECTLY BELOW THE VOLUME CONTROL BUTTON */}
          {activeStageItem && renderModuleView && (
            <section
              ref={moduleStageRef}
              aria-label={`Selected Module: ${activeStageItem.label}`}
              className="w-full relative rounded-2xl border border-border-primary bg-surface shadow-sm overflow-hidden flex flex-col"
            >
              {/* Heritage Stage Header Bar */}
              <div className="flex flex-wrap items-center justify-between gap-3 px-4 sm:px-6 py-3 border-b border-border-primary bg-surface-muted/60">
                <div className="flex items-center gap-3 min-w-0">
                  <span
                    className={`w-12 h-12 rounded-xl border border-border-primary flex items-center justify-center shrink-0 ${activeStageItem.accentBg}`}
                  >
                    <activeStageItem.icon className={`w-7 h-7 ${activeStageItem.iconColor}`} />
                  </span>
                  <div className="min-w-0">
                    <div className="flex items-center gap-2">
                      <span className="text-[11px] font-mono text-tertiary">
                        {activeStageItem.sectionIndex}. {activeStageItem.sectionTitle}
                      </span>
                      {activeStageItem.subLabel && (
                        <>
                          <span className="text-tertiary" aria-hidden="true">·</span>
                          <span className="text-[11px] text-secondary truncate">
                            {activeStageItem.subLabel}
                          </span>
                        </>
                      )}
                    </div>
                    <h2 className="font-heritage text-xl sm:text-2xl font-bold text-primary leading-tight truncate">
                      {activeStageItem.label}
                    </h2>
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-2">
                  {focusedDialItem && focusedDialItem.id !== activeStageItem.id && (
                    <button
                      type="button"
                      onClick={() => selectModuleForStage(focusedDialItem, false)}
                      className="whitespace-nowrap shrink-0 px-3 py-1.5 rounded-lg border border-accent/40 bg-accent-light text-accent text-xs font-semibold hover:bg-accent hover:text-white transition-colors"
                    >
                      Load {focusedDialItem.label} ↓
                    </button>
                  )}

                  <div className="inline-flex items-center rounded-lg border border-border-primary bg-bg-app p-0.5">
                    <button
                      type="button"
                      onClick={() => stepStageModule(-1)}
                      className="p-1.5 rounded-md text-secondary hover:text-primary hover:bg-surface transition-colors"
                      title="Previous Module"
                      aria-label="Display previous module"
                    >
                      <ArrowLeftIcon className="w-4 h-4" />
                    </button>
                    <span className="px-2 text-[11px] font-mono tabular-nums text-tertiary">
                      {activeStageItem.globalIndex + 1} / {totalToolsCount}
                    </span>
                    <button
                      type="button"
                      onClick={() => stepStageModule(1)}
                      className="p-1.5 rounded-md text-secondary hover:text-primary hover:bg-surface transition-colors"
                      title="Next Module"
                      aria-label="Display next module"
                    >
                      <ArrowLeftIcon className="w-4 h-4 rotate-180" />
                    </button>
                  </div>

                  <button
                    type="button"
                    onClick={activeStageItem.action}
                    className="whitespace-nowrap shrink-0 px-3.5 py-1.5 rounded-lg heritage-cta text-xs font-semibold"
                  >
                    Full Screen ↗
                  </button>
                </div>
              </div>

              {/* Full-View Live Rendered Module Workspace */}
              <div
                key={activeStageItem.id}
                className="w-full min-h-[calc(100vh-110px)] h-[calc(100vh-92px)] flex flex-col overflow-y-auto bg-bg-app relative"
              >
                {renderModuleView(
                  activeStageItem.view || 'productDemo',
                  activeStageItem.product,
                  () => {
                    scrollContainerRef.current?.scrollTo({ top: 0, behavior: 'smooth' });
                  }
                )}
              </div>
            </section>
          )}
        </div>
      </div>
    </div>
  );
};
