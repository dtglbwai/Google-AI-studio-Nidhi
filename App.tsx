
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
import { BrowserView } from './components/BrowserView';
import { BCloudAIMaiView } from './components/BCloudAIMaiView';
import { BLADefenseView } from './components/BLADefenseView';
import { BhaiDroidView } from './components/BhaiDroidView';
import { BhaSFCSView } from './components/BhaSFCSView';
import { XtoolView } from './components/XtoolView';
import { SkydiveView } from './components/SkydiveView';
import { RustyFilesView } from './components/RustyFilesView';
import { FreeLLMsView } from './components/FreeLLMsView';
import { BAIhubnetView } from './components/BAIhubnetView';
import { BharatLuminariesView } from './components/BharatLuminariesView';
import { KaggleView } from './components/KaggleView';
import { BlinkproofView } from './components/BlinkproofView';
import { ContextHarnessView } from './components/ContextHarnessView';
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
  const [browserUrl, setBrowserUrl] = useState<string | null>(null);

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

  const openInBrowser = useCallback((url: string) => setBrowserUrl(url), []);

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

  const renderModuleView = useCallback(
    (view: ActiveView, productOverride?: ProductType, onBackOverride?: () => void): React.ReactNode => {
      const backHandler = onBackOverride || handleGoBack;
      const productToRender = productOverride || activeProduct;

      switch (view) {
        case 'varta':
          return (
            <Karyakshetra
              promptType={promptType}
              setPromptType={setPromptType}
              modelConfig={modelConfig}
              initialPrompt={draftPrompt}
              setInitialPrompt={setDraftPrompt}
              openInBrowser={openInBrowser}
              activeAgent={activeAgent}
              activeTemplate={activeTemplate}
            />
          );
        case 'agentStudio':
          return (
            <AgentStudioView
              agents={agents}
              onSelectAgent={handleSelectAgent}
              onNewAgent={() => setIsAgentModalOpen(true)}
            />
          );
        case 'manavSansadhanKendra':
          return <HRHubView />;
        case 'grahakKendra':
          return <ClientHubView />;
        case 'karyaPatal':
          return <TaskBoardView />;
        case 'guruKendra':
          return <GuruHubView setActiveView={setActiveView} />;
        case 'officeHub':
          return <OfficeHubView onSelectTool={handleSelectTool} onSelectModule={handleSelectModule} />;
        case 'sadhanKendra':
          return <UtilityHubView />;
        case 'jigyasaEngine':
          return <JigyasaEngineView />;
        case 'karyakshamataGuru':
          return <ProductivityCoach openInBrowser={openInBrowser} />;
        case 'ekagrataGuru':
          return <DeepFocusCoach openInBrowser={openInBrowser} />;
        case 'pratinidhitvaGuru':
          return <DelegationCoach openInBrowser={openInBrowser} />;
        case 'rananitiGuru':
          return <StrategyCoach openInBrowser={openInBrowser} />;
        case 'marketingGuru':
          return <MarketingFunnelCoach openInBrowser={openInBrowser} />;
        case 'uiuxGuru':
          return <UIUXCoach openInBrowser={openInBrowser} />;
        case 'brandingGuru':
          return <BrandingCoach openInBrowser={openInBrowser} />;
        case 'auzaar':
          return <AuzaarDrishti onSelectTool={handleSelectTool} />;
        case 'sahayog':
          return <GitHubView />;
        case 'sanketak':
          return <CursorView />;
        case 'gyanKendra':
          return <LearningHubView onSelectModule={handleSelectModule} />;
        case 'gyanAnsh':
          return activeModule ? (
            <LearningModuleView module={activeModule} onBack={() => setActiveView('gyanKendra')} />
          ) : null;
        case 'webSevaen':
          return <WebServicesView />;
        case 'sevaen':
          return <ServicesView onBookDemo={() => setIsDemoModalOpen(true)} />;
        case 'seoParikshan':
          return <SEOAuditView openInBrowser={openInBrowser} />;
        case 'th3inspector':
          return <InspectorView openInBrowser={openInBrowser} />;
        case 'businessInsights':
          return <BusinessInsightsHub openInBrowser={openInBrowser} />;
        case 'publicApis':
          return <PublicApiExplorerView />;
        case 'samvadSetu':
          return <CommunicationHubView />;
        case 'yantraSamvad':
          return <BotBuilderView />;
        case 'devTools':
          return <DevToolsView />;
        case 'chitraShala':
          return <ChitraShalaView />;
        case 'veoShala':
          return <VeoShalaView />;
        case 'swapnaDarshak':
          return <DreamInterpretView onSave={handleSaveDream} />;
        case 'liveVarta':
          return <LiveVarta />;
        case 'appBuilder':
          return <AppBuilderView />;
        case 'productDemo':
          return <ProductDemoView productType={productToRender} onBack={backHandler} />;
        case 'marketplace':
          return <MarketplaceView />;
        case 'globalServices':
          return <GlobalServicesView />;
        case 'b2bServices':
          return <B2BServicesView />;
        case 'infocruit':
          return <InfocruitView />;
        case 'scyllaDb':
          return <ScyllaDBView />;
        case 'cursorProduct':
          return <CursorProductView />;
        case 'gibbon':
          return <GibbonView />;
        case 'veda2win':
          return <Veda2WinView />;
        case 'hrOne':
          return <HROneView />;
        case 'ecommerceGuide':
          return <ECommerceAIToolsGuide />;
        case 'quickRef':
          return <QuickRefView onBack={backHandler} />;
        case 'manvueHRMS':
          return <ManVueHRMSView onBack={backHandler} />;
        case 'softwareHub':
          return <SoftwareHubView onBack={backHandler} />;
        case 'romHub':
          return <ROMHubView onBack={backHandler} />;
        case 'gameHub':
          return <GameHubView onBack={backHandler} />;
        case 'movieHub':
          return <MovieHubView onBack={backHandler} />;
        case 'insightsArchive':
          return <InsightsArchiveView onBack={backHandler} />;
        case 'apkgstore':
          return <APKGStoreView onBack={backHandler} />;
        case 'sarathiPos':
          return <SarathiPOSView onBack={backHandler} />;
        case 'pixnova':
          return <PixnovaView onBack={backHandler} />;
        case 'keygenNinja':
          return <KeygenNinjaView onBack={backHandler} />;
        case 'topAITools':
          return <TopAIToolsView onBack={backHandler} />;
        case 'talentSkillDevelopment':
          return <TalentSkillDevelopmentView onBack={backHandler} />;
        case 'heliumAI':
          return <HeliumAIView onBack={backHandler} />;
        case 'heyGen':
          return <HeyGenView onBack={backHandler} />;
        case 'elevenLabs':
          return <ElevenLabsView onBack={backHandler} />;
        case 'pixzens':
          return <PixzensView onBack={backHandler} />;
        case 'whatsMyName':
          return <WhatsMyNameView onBack={backHandler} />;
        case 'securityLab':
          return <SecurityLabView onBack={backHandler} />;
        case 'webVM':
          return <WebVMView onBack={backHandler} />;
        case 'openVPN':
          return <OpenVPNView onBack={backHandler} />;
        case 'flowGPT':
          return <FlowGPTView onBack={backHandler} />;
        case 'digitalGrowth':
          return <DigitalGrowthView onBack={backHandler} />;
        case 'studyMonkey':
          return <StudyMonkeyView onBack={backHandler} />;
        case 'dola':
          return <DolaAssistantView onBack={backHandler} />;
        case 'googleAiHub':
          return <GoogleAiHubView onBack={backHandler} />;
        case 'magicRoll':
          return <MagicRollView onBack={backHandler} />;
        case 'fmhy':
          return <FMHYView onBack={backHandler} />;
        case 'last30days':
          return <Last30DaysView onBack={backHandler} />;
        case 'glm52':
          return <GLMView onBack={backHandler} />;
        case 'tinaCMS':
          return <TinaCMSView onBack={backHandler} />;
        case 'ciscoConfig':
          return <CiscoConfigView onBack={backHandler} />;
        case 'parsecHub':
          return <ParsecView onBack={backHandler} />;
        case 'bcloudaiMai':
          return <BCloudAIMaiView onBack={backHandler} />;
        case 'blaDefense':
          return <BLADefenseView onBack={backHandler} />;
        case 'bhaidroid':
          return <BhaiDroidView onBack={backHandler} />;
        case 'bhasfcs':
          return <BhaSFCSView onBack={backHandler} />;
        case 'xtool':
          return <XtoolView onBack={backHandler} />;
        case 'skydive':
          return <SkydiveView onBack={backHandler} />;
        case 'rustyFiles':
          return <RustyFilesView onBack={backHandler} />;
        case 'freeLlms':
          return <FreeLLMsView onBack={backHandler} />;
        case 'baihubnet':
          return <BAIhubnetView onBack={backHandler} />;
        case 'bharatLuminaries':
          return <BharatLuminariesView onBack={backHandler} />;
        case 'kaggleHub':
          return <KaggleView onBack={backHandler} />;
        case 'blinkproof':
          return <BlinkproofView onBack={backHandler} />;
        case 'contextHarness':
          return <ContextHarnessView onBack={backHandler} />;
        default:
          return null;
      }
    },
    [
      activeAgent,
      activeModule,
      activeProduct,
      activeTemplate,
      agents,
      draftPrompt,
      handleGoBack,
      modelConfig,
      promptType,
      setActiveView,
    ]
  );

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
          {activeView === 'mukhyaPatal' ? (
            <Dashboard
              setActiveView={setActiveView}
              openInBrowser={openInBrowser}
              setInitialPrompt={setDraftPrompt}
              onSelectProduct={handleSelectProduct}
              renderModuleView={renderModuleView}
            />
          ) : (
            renderModuleView(activeView)
          )}
        </main>
        <DakshinPattika isOpen={isRightSidebarOpen} modelConfig={modelConfig} onModelConfigChange={handleModelConfigChange} activeAgent={activeAgent} />
      </div>
       <PradarshanAnurodh isOpen={isDemoModalOpen} onClose={() => setIsDemoModalOpen(false)} />
       <AgentModal isOpen={isAgentModalOpen} onClose={() => setIsAgentModalOpen(false)} onSave={handleSaveAgent} agentToEdit={agentToEdit} />
       {browserUrl && (
         <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4" onClick={() => setBrowserUrl(null)}>
           <div className="w-full max-w-5xl h-[82vh] rounded-2xl overflow-hidden shadow-2xl border border-border-primary bg-surface" onClick={(e) => e.stopPropagation()}>
             <BrowserView initialUrl={browserUrl} onClose={() => setBrowserUrl(null)} />
           </div>
         </div>
       )}
    </div>
  );
};

export default App;
