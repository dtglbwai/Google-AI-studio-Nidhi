
import React, { useState, useEffect, useCallback } from 'react';
import { Shirshak } from './components/Header';
import { Dashboard } from './components/Dashboard';
import { Karyakshetra } from './components/Workspace';
import { ProductivityCoach } from './components/ProductivityCoach';
import { DeepFocusCoach } from './components/DeepFocusCoach';
import { DelegationCoach } from './components/DelegationCoach';
import { StrategyCoach } from './components/StrategyCoach';
import { MarketingFunnelCoach } from './components/MarketingFunnelCoach';
import { UIUXCoach } from './components/UIUXCoach';
import { BrandingCoach } from './components/BrandingCoach';
import { DakshinPattika } from './components/RightSidebar';
import { AuzaarDrishti } from './components/ToolsView';
import { GitHubView } from './components/GitHubView';
import { CursorView } from './components/CursorView';
import { LearningHubView } from './components/LearningHubView';
import { LearningModuleView } from './components/LearningModuleView';
import { PradarshanAnurodh } from './components/BookDemoModal';
import { TaskBoardView } from './components/TaskBoardView';
import { HRHubView } from './components/HRHubView';
import { ClientHubView } from './components/ClientHubView';
import { WebServicesView } from './components/WebServicesView';
import { ServicesView } from './components/ServicesView';
import { SEOAuditView } from './components/SEOAuditView';
import { InspectorView } from './components/InspectorView';
import { BusinessInsightsHub } from './components/BusinessInsightsHub';
import { PublicApiExplorerView } from './components/PublicApiExplorerView';
import { AgentStudioView } from './components/AgentStudioView';
import { CommunicationHubView } from './components/CommunicationHubView';
import { BotBuilderView } from './components/BotBuilderView';
import { AgentModal } from './components/AgentModal';
import { DevToolsView } from './components/DevToolsView';
import { DreamInterpretView } from './components/DreamInterpretView';
import { ChitraShalaView } from './components/ChitraShalaView';
import { VeoShalaView } from './components/VeoShalaView';
import { LiveVarta } from './components/LiveConversation';
import { AppBuilderView } from './components/AppBuilderView';
import { GuruHubView } from './components/GuruHubView';
import { UtilityHubView } from './components/UtilityHubView';
import { JigyasaEngineView } from './components/JigyasaEngineView';
import { OfficeHubView } from './components/OfficeHubView';
import { ProductDemoView } from './components/ProductDemoView';
import { MarketplaceView } from './components/MarketplaceView';
import { GlobalServicesView } from './components/GlobalServicesView';
import { B2BServicesView } from './components/B2BServicesView';
import { InfocruitView } from './components/InfocruitView';
import { ScyllaDBView } from './components/ScyllaDBView';
import { CursorProductView } from './components/CursorProductView';
import { GibbonView } from './components/GibbonView';
import { Veda2WinView } from './components/Veda2WinView';
import { HROneView } from './components/HROneView';
import { ECommerceAIToolsGuide } from './components/ECommerceAIToolsGuide';
import { QuickRefView } from './components/QuickRefView';
import { ManVueHRMSView } from './components/ManVueHRMSView';
import { SoftwareHubView } from './components/SoftwareHubView';
import { ROMHubView } from './components/ROMHubView';
import { GameHubView } from './components/GameHubView';
import { MovieHubView } from './components/MovieHubView';
import { InsightsArchiveView } from './components/InsightsArchiveView';
import { APKGStoreView } from './components/APKGStoreView';
import { SarathiPOSView } from './components/SarathiPOSView';
import { PixnovaView } from './components/PixnovaView';
import { KeygenNinjaView } from './components/KeygenNinjaView';
import { TopAIToolsView } from './components/TopAIToolsView';
import { TalentSkillDevelopmentView } from './components/TalentSkillDevelopmentView';
import { HeliumAIView } from './components/HeliumAIView';
import { HeyGenView } from './components/HeyGenView';
import { ElevenLabsView } from './components/ElevenLabsView';
import { PixzensView } from './components/PixzensView';
import { WhatsMyNameView } from './components/WhatsMyNameView';
import { SecurityLabView } from './components/SecurityLabView';
import { WebVMView } from './components/WebVMView';
import { OpenVPNView } from './components/OpenVPNView';
import { FlowGPTView } from './components/FlowGPTView';
import { DigitalGrowthView } from './components/DigitalGrowthView';
import { StudyMonkeyView } from './components/StudyMonkeyView';
import { DolaAssistantView } from './components/DolaAssistantView';
import { GoogleAiHubView } from './components/GoogleAiHubView';
import { MagicRollView } from './components/MagicRollView';
import { FMHYView } from './components/FMHYView';
import { Last30DaysView } from './components/Last30DaysView';
import { GLMView } from './components/GLMView';
import { TinaCMSView } from './components/TinaCMSView';
import { CiscoConfigView } from './components/CiscoConfigView';
import { ParsecView } from './components/ParsecView';
import type { AppUser, PromptType, ModelConfig, PromptTemplate, Agent, ActiveView, DreamEntry, ProductType } from './types';
import type { Tool } from './constants/tools';
import { GEMINI_MODEL_FLASH } from './constants';
import { useTranslation } from './hooks/useTranslation';
import { LEARNING_MODULES } from './constants/learningModules';
import { AGENTIC_AI_MODULES } from './constants/agenticAiModules';
import { OFFICE_MASTERY_MODULES } from './constants/officeMasteryModules';
import { INITIAL_AGENTS } from './constants/agents';
import { RobotIcon } from './components/icons';

const App: React.FC = () => {
  const { language, changeLanguage } = useTranslation();
  const [currentUser] = useState<AppUser>({
    username: 'Sandeep',
    email: 'sandeep.b@bharatcloudai.in',
  });
  
  const [isRightSidebarOpen, setIsRightSidebarOpen] = useState(false);
  const [isDemoModalOpen, setIsDemoModalOpen] = useState(false);
  const [promptType, setPromptType] = useState<PromptType>('varta');
  const [activeTemplate, setActiveTemplate] = useState<PromptTemplate | null>(null);
  
  const [modelConfig, setModelConfig] = useState<ModelConfig>({
    model: GEMINI_MODEL_FLASH,
    temperature: 0.9,
    topP: 1,
    topK: 1,
    maxOutputTokens: 8192,
    systemInstruction: '',
  });

  const [activeView, _setActiveView] = useState<ActiveView>('mukhyaPatal');
  const [viewHistory, setViewHistory] = useState<ActiveView[]>([]);
  const [activeModuleId, setActiveModuleId] = useState<string | null>(null);
  const [theme, setTheme] = useState<'light' | 'dark'>('light');

  // New State for Product Demos
  const [activeProduct, setActiveProduct] = useState<ProductType>('school');

  const [agents, setAgents] = useState<Agent[]>(INITIAL_AGENTS);
  const [isAgentModalOpen, setIsAgentModalOpen] = useState(false);
  const [agentToEdit, setAgentToEdit] = useState<Agent | null>(null);
  const [activeAgent, setActiveAgent] = useState<Agent | null>(null);
  
  const [draftPrompt, setDraftPrompt] = useState('');
  const [dreamJournal, setDreamJournal] = useState<DreamEntry[]>([]);

  const setActiveView = useCallback((newView: ActiveView) => {
    if (newView === activeView) return;
    setViewHistory(prev => [...prev, activeView]);
    _setActiveView(newView);
  }, [activeView]);

  const handleGoBack = useCallback(() => {
    if (viewHistory.length > 0) {
      const newHistory = [...viewHistory];
      const prevView = newHistory.pop();
      setViewHistory(newHistory);
      if (prevView) _setActiveView(prevView);
    } else if (activeView !== 'mukhyaPatal') {
       _setActiveView('mukhyaPatal');
    }
  }, [viewHistory, activeView]);

  useEffect(() => {
    const storedTheme = localStorage.getItem('theme') as 'light' | 'dark' | null;
    if (storedTheme) setTheme(storedTheme);
  }, []);

  useEffect(() => {
    document.documentElement.className = theme;
    localStorage.setItem('theme', theme);
  }, [theme]);

  const handleThemeChange = () => setTheme(prev => prev === 'light' ? 'dark' : 'light');

  const handleModelConfigChange = (config: Partial<ModelConfig>) => {
      setModelConfig(prev => ({ ...prev, ...config }));
  };

  const openInBrowser = (url: string) => window.open(url, '_blank', 'noopener,noreferrer');

  const handleSelectTool = (tool: Tool) => {
    if (tool.view) setActiveView(tool.view as ActiveView);
    else if (tool.template) {
      setActiveTemplate(tool.template);
      setDraftPrompt(tool.template.prompt);
      setPromptType('varta');
      setActiveView('varta');
    }
  };

  const handleSelectModule = (moduleId: string) => {
    setActiveModuleId(moduleId);
    setActiveView('gyanAnsh');
  };
  
  const handleSelectAgent = (agent: Agent) => {
    setModelConfig(prev => ({
        ...prev,
        systemInstruction: agent.systemInstruction,
        tools: agent.tools.length > 0 ? agent.tools : undefined,
    }));
    setActiveAgent(agent);
    setPromptType('varta');
    setActiveView('varta');
  };

  const handleSaveAgent = (agentData: Omit<Agent, 'id' | 'icon'>, id?: string) => {
    if (id) setAgents(prev => prev.map(a => a.id === id ? { ...a, ...agentData } : a));
    else {
        const newAgent: Agent = { ...agentData, id: `agent-${Date.now()}`, icon: RobotIcon };
        setAgents(prev => [...prev, newAgent]);
    }
    setIsAgentModalOpen(false);
  };

  const handleSaveDream = (entry: DreamEntry) => {
    setDreamJournal(prev => [entry, ...prev]);
  };

  // Handler for Product Selection
  const handleSelectProduct = (product: ProductType) => {
    setActiveProduct(product);
    setActiveView('productDemo');
  };

  const allModules = [...LEARNING_MODULES, ...AGENTIC_AI_MODULES, ...OFFICE_MASTERY_MODULES];
  const activeModule = activeModuleId ? allModules.find(m => m.id === activeModuleId) : null;

  return (
    <div className="flex flex-col h-screen bg-app text-primary overflow-hidden">
      <Shirshak 
        currentUser={currentUser}
        activeView={activeView}
        setActiveView={setActiveView}
        onToggleRightSidebar={() => setIsRightSidebarOpen(!isRightSidebarOpen)}
        openInBrowser={openInBrowser}
        theme={theme}
        onThemeChange={handleThemeChange}
        onBookDemo={() => setIsDemoModalOpen(true)}
        language={language}
        changeLanguage={changeLanguage}
        onBack={handleGoBack}
        canGoBack={activeView !== 'mukhyaPatal'}
      />
      <div className="flex flex-grow overflow-hidden pro-grid-background relative">
        <main className="flex-grow flex flex-col overflow-y-auto transition-all duration-300 relative z-10">
          {activeView === 'mukhyaPatal' && <Dashboard setActiveView={setActiveView} openInBrowser={openInBrowser} setInitialPrompt={setDraftPrompt} onSelectProduct={handleSelectProduct} />}
          {activeView === 'varta' && <Karyakshetra promptType={promptType} setPromptType={setPromptType} modelConfig={modelConfig} initialPrompt={draftPrompt} setInitialPrompt={setDraftPrompt} openInBrowser={openInBrowser} activeAgent={activeAgent} activeTemplate={activeTemplate} />}
          {activeView === 'agentStudio' && <AgentStudioView agents={agents} onSelectAgent={handleSelectAgent} onNewAgent={() => setIsAgentModalOpen(true)} />}
          {activeView === 'manavSansadhanKendra' && <HRHubView />}
          {activeView === 'grahakKendra' && <ClientHubView />}
          {activeView === 'karyaPatal' && <TaskBoardView />}
          {activeView === 'guruKendra' && <GuruHubView setActiveView={setActiveView} />}
          {activeView === 'officeHub' && <OfficeHubView onSelectTool={handleSelectTool} onSelectModule={handleSelectModule} />}
          {activeView === 'sadhanKendra' && <UtilityHubView />}
          {activeView === 'jigyasaEngine' && <JigyasaEngineView />}
          {activeView === 'karyakshamataGuru' && <ProductivityCoach openInBrowser={openInBrowser} />}
          {activeView === 'ekagrataGuru' && <DeepFocusCoach openInBrowser={openInBrowser} />}
          {activeView === 'pratinidhitvaGuru' && <DelegationCoach openInBrowser={openInBrowser} />}
          {activeView === 'rananitiGuru' && <StrategyCoach openInBrowser={openInBrowser} />}
          {activeView === 'marketingGuru' && <MarketingFunnelCoach openInBrowser={openInBrowser} />}
          {activeView === 'uiuxGuru' && <UIUXCoach openInBrowser={openInBrowser} />}
          {activeView === 'brandingGuru' && <BrandingCoach openInBrowser={openInBrowser} />}
          {activeView === 'auzaar' && <AuzaarDrishti onSelectTool={handleSelectTool} />}
          {activeView === 'sahayog' && <GitHubView />}
          {activeView === 'sanketak' && <CursorView />}
          {activeView === 'gyanKendra' && <LearningHubView onSelectModule={handleSelectModule} />}
          {activeView === 'gyanAnsh' && activeModule && <LearningModuleView module={activeModule} onBack={() => setActiveView('gyanKendra')} />}
          {activeView === 'webSevaen' && <WebServicesView />}
          {activeView === 'sevaen' && <ServicesView onBookDemo={() => setIsDemoModalOpen(true)} />}
          {activeView === 'seoParikshan' && <SEOAuditView openInBrowser={openInBrowser} />}
          {activeView === 'th3inspector' && <InspectorView openInBrowser={openInBrowser} />}
          {activeView === 'businessInsights' && <BusinessInsightsHub openInBrowser={openInBrowser} />}
          {activeView === 'publicApis' && <PublicApiExplorerView />}
          {activeView === 'samvadSetu' && <CommunicationHubView />}
          {activeView === 'yantraSamvad' && <BotBuilderView />}
          {activeView === 'devTools' && <DevToolsView />}
          {activeView === 'chitraShala' && <ChitraShalaView />}
          {activeView === 'veoShala' && <VeoShalaView />}
          {activeView === 'swapnaDarshak' && <DreamInterpretView onSave={handleSaveDream} />}
          {activeView === 'liveVarta' && <LiveVarta />}
          {activeView === 'appBuilder' && <AppBuilderView />}
          
          {/* Product Demos & Marketplace */}
          {activeView === 'productDemo' && <ProductDemoView productType={activeProduct} onBack={handleGoBack} />}
          {activeView === 'marketplace' && <MarketplaceView />}
          {activeView === 'globalServices' && <GlobalServicesView />}
          {activeView === 'b2bServices' && <B2BServicesView />}
          {activeView === 'infocruit' && <InfocruitView />}
          {activeView === 'scyllaDb' && <ScyllaDBView />}
          {activeView === 'cursorProduct' && <CursorProductView />}
          {activeView === 'gibbon' && <GibbonView />}
          {activeView === 'veda2win' && <Veda2WinView />}
          {activeView === 'hrOne' && <HROneView />}
          {activeView === 'ecommerceGuide' && <ECommerceAIToolsGuide />}
          {activeView === 'quickRef' && <QuickRefView onBack={handleGoBack} />}
          {activeView === 'manvueHRMS' && <ManVueHRMSView onBack={handleGoBack} />}
          {activeView === 'softwareHub' && <SoftwareHubView onBack={handleGoBack} />}
          {activeView === 'romHub' && <ROMHubView onBack={handleGoBack} />}
          {activeView === 'gameHub' && <GameHubView onBack={handleGoBack} />}
          {activeView === 'movieHub' && <MovieHubView onBack={handleGoBack} />}
          {activeView === 'insightsArchive' && <InsightsArchiveView onBack={handleGoBack} />}
          {activeView === 'apkgstore' && <APKGStoreView onBack={handleGoBack} />}
          {activeView === 'sarathiPos' && <SarathiPOSView onBack={handleGoBack} />}
          {activeView === 'pixnova' && <PixnovaView onBack={handleGoBack} />}
          {activeView === 'keygenNinja' && <KeygenNinjaView onBack={handleGoBack} />}
          {activeView === 'topAITools' && <TopAIToolsView onBack={handleGoBack} />}
          {activeView === 'talentSkillDevelopment' && <TalentSkillDevelopmentView onBack={handleGoBack} />}
          {activeView === 'heliumAI' && <HeliumAIView onBack={handleGoBack} />}
          {activeView === 'heyGen' && <HeyGenView onBack={handleGoBack} />}
          {activeView === 'elevenLabs' && <ElevenLabsView onBack={handleGoBack} />}
          {activeView === 'pixzens' && <PixzensView onBack={handleGoBack} />}
          {activeView === 'whatsMyName' && <WhatsMyNameView onBack={handleGoBack} />}
          {activeView === 'securityLab' && <SecurityLabView onBack={handleGoBack} />}
          {activeView === 'webVM' && <WebVMView onBack={handleGoBack} />}
          {activeView === 'openVPN' && <OpenVPNView onBack={handleGoBack} />}
          {activeView === 'flowGPT' && <FlowGPTView onBack={handleGoBack} />}
          {activeView === 'digitalGrowth' && <DigitalGrowthView onBack={handleGoBack} />}
          {activeView === 'studyMonkey' && <StudyMonkeyView onBack={handleGoBack} />}
          {activeView === 'dola' && <DolaAssistantView onBack={handleGoBack} />}
          {activeView === 'googleAiHub' && <GoogleAiHubView onBack={handleGoBack} />}
          {activeView === 'magicRoll' && <MagicRollView onBack={handleGoBack} />}
          {activeView === 'fmhy' && <FMHYView onBack={handleGoBack} />}
          {activeView === 'last30days' && <Last30DaysView onBack={handleGoBack} />}
          {activeView === 'glm52' && <GLMView onBack={handleGoBack} />}
          {activeView === 'tinaCMS' && <TinaCMSView onBack={handleGoBack} />}
          {activeView === 'ciscoConfig' && <CiscoConfigView onBack={handleGoBack} />}
          {activeView === 'parsecHub' && <ParsecView onBack={handleGoBack} />}
        </main>
        <DakshinPattika isOpen={isRightSidebarOpen} modelConfig={modelConfig} onModelConfigChange={handleModelConfigChange} activeAgent={activeAgent} />
      </div>
       <PradarshanAnurodh isOpen={isDemoModalOpen} onClose={() => setIsDemoModalOpen(false)} />
       <AgentModal isOpen={isAgentModalOpen} onClose={() => setIsAgentModalOpen(false)} onSave={handleSaveAgent} agentToEdit={agentToEdit} />
    </div>
  );
};

export default App;
