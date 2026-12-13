import React from 'react';
import { 
    UserIcon, RefreshCwIcon, UsersIcon, BrainCircuitIcon, RobotIcon, ReactLogoIcon, SettingsIcon,
    WrenchScrewdriverIcon, CodeIcon, WifiIcon, CodeXmlIcon, ServerIcon, DesktopIcon,
    GitHubIcon, SlackIcon, PostgresqlIcon, GoogleDriveIcon, GlobeIcon, SparklesIcon
} from '../icons';

const SectionTitle: React.FC<{ children: React.ReactNode, className?: string }> = ({ children, className }) => (
  <h2 className={`text-3xl font-bold text-center mb-6 ${className}`}>{children}</h2>
);

const Node: React.FC<{ icon: React.ElementType, text: string, iconColor: string, textColor: string, bgColor: string, small?: boolean }> = ({ icon: Icon, text, iconColor, textColor, bgColor, small=false }) => (
  <div className="flex flex-col items-center text-center w-28">
    <div className={`flex items-center justify-center rounded-lg ${bgColor} ${small ? 'w-12 h-12' : 'w-16 h-16'}`}>
      <Icon className={`${iconColor} ${small ? 'w-6 h-6' : 'w-8 h-8'}`} />
    </div>
    <p className={`mt-2 font-semibold ${textColor} ${small ? 'text-sm' : 'text-base'}`}>{text}</p>
  </div>
);

const ToolNode: React.FC<{ icon: React.ElementType, text: string }> = ({ icon: Icon, text }) => (
    <div className="flex flex-col items-center text-center w-24">
        <Icon className="w-8 h-8 text-purple-600" />
        <p className="mt-1 text-sm font-medium text-purple-800">{text}</p>
    </div>
);

const DashedLineVertical: React.FC<{height?: string}> = ({height = 'h-8'}) => (
    <div className={`w-px ${height} border-l-2 border-dashed border-slate-400`}></div>
);

const DashedLineHorizontal: React.FC<{width?: string}> = ({width = 'w-8'}) => (
    <div className={`h-px ${width} border-t-2 border-dashed border-slate-400`}></div>
);


export const AIAgentVsMCP: React.FC = () => {
  return (
    <div className="bg-slate-50 p-4 sm:p-6 md:p-8 font-sans">
      <div className="max-w-7xl mx-auto">
        <header className="text-center mb-8">
          <h1 className="text-4xl sm:text-5xl font-bold text-slate-800 tracking-tight">AI Agent <span className="text-red-500">vs</span> MCP</h1>
          <div className="mt-4 inline-flex items-center bg-white border border-slate-200 rounded-full px-4 py-2 shadow-sm">
              <img src="https://ca.slack-edge.com/T06A4204963-U06AK101D9D-995f25b84c20-512" alt="Sandeep Bonagiri" className="w-8 h-8 rounded-full mr-3" />
              <div>
                <p className="font-semibold text-slate-700">Sandeep Bonagiri</p>
                <p className="text-xs text-slate-500">Tech Career Coach</p>
              </div>
          </div>
        </header>

        <div className="grid lg:grid-cols-2 gap-8 items-start">
            {/* AI Agent Column */}
            <div className="border-4 border-purple-300 bg-purple-50/50 rounded-2xl p-6">
                <SectionTitle className="text-purple-800">AI Agent</SectionTitle>
                <div className="flex flex-col items-center space-y-2">
                    <Node icon={UserIcon} text="Human Control" iconColor="text-purple-600" textColor="text-purple-900" bgColor="bg-purple-200" />
                    <DashedLineVertical />
                    <Node icon={RefreshCwIcon} text="Autonomous Action" iconColor="text-purple-600" textColor="text-purple-900" bgColor="bg-purple-200" />
                    
                    <div className="relative w-full h-20 flex justify-center">
                        <div className="absolute top-0 w-px h-8 border-l-2 border-dashed border-slate-400"></div>
                        <div className="absolute top-8 h-px w-2/3 border-t-2 border-dashed border-slate-400"></div>
                        <div className="absolute top-8 left-[16.66%] w-px h-6 border-l-2 border-dashed border-slate-400"></div>
                        <div className="absolute top-8 right-[16.66%] w-px h-6 border-l-2 border-dashed border-slate-400"></div>
                    </div>

                    <div className="flex justify-around w-full">
                        <div className="flex flex-col items-center">
                            <Node icon={UsersIcon} text="Delegate Tasks" iconColor="text-purple-600" textColor="text-purple-900" bgColor="bg-purple-200" />
                        </div>
                        <div className="flex flex-col items-center -mt-16">
                            <Node icon={RobotIcon} text="AI Agent" iconColor="text-purple-600" textColor="text-purple-900" bgColor="bg-purple-200" />
                        </div>
                    </div>
                     <div className="relative w-full h-12 flex justify-center">
                        <div className="absolute top-0 w-px h-6 border-l-2 border-dashed border-slate-400"></div>
                        <div className="absolute top-6 h-px w-1/2 border-t-2 border-dashed border-slate-400"></div>
                        <div className="absolute top-6 left-1/4 w-px h-6 border-l-2 border-dashed border-slate-400"></div>
                        <div className="absolute top-6 right-1/4 w-px h-6 border-l-2 border-dashed border-slate-400"></div>
                    </div>

                    <div className="flex justify-around w-full items-start">
                         <Node icon={BrainCircuitIcon} text="Memory" iconColor="text-purple-600" textColor="text-purple-900" bgColor="bg-purple-200" />
                         <Node icon={ReactLogoIcon} text="Reactivity" iconColor="text-cyan-500" textColor="text-purple-900" bgColor="bg-purple-200" />
                    </div>

                    <div className="flex w-full">
                        <div className="w-1/2"></div>
                        <div className="w-1/2 flex flex-col items-center">
                             <DashedLineVertical />
                             <Node icon={SettingsIcon} text="Environment" iconColor="text-purple-600" textColor="text-purple-900" bgColor="bg-purple-200" />
                        </div>
                    </div>
                     <DashedLineVertical />
                     <div className="bg-purple-200 border-2 border-purple-400 rounded-2xl p-4 w-full">
                        <h3 className="text-xl font-bold text-center text-purple-800 bg-purple-300 rounded-lg py-1">Tool</h3>
                        <div className="flex justify-around items-center mt-4">
                            <ToolNode icon={CodeIcon} text="API Calls" />
                            <ToolNode icon={WifiIcon} text="Access Internet" />
                            <ToolNode icon={CodeXmlIcon} text="Interpret Code" />
                        </div>
                     </div>
                </div>
            </div>

            {/* MCP Column */}
            <div className="border-4 border-blue-300 bg-blue-50/50 rounded-2xl p-6">
                <SectionTitle className="text-blue-800">MCP</SectionTitle>
                <div className="flex flex-col items-center space-y-4">
                    <div className="bg-blue-200 border-2 border-blue-400 rounded-2xl p-4 w-full">
                        <h3 className="text-xl font-bold text-center text-blue-800">MCP Host</h3>
                        <div className="flex justify-around items-center mt-4">
                           <Node icon={DesktopIcon} text="Claude Desktop" iconColor="text-blue-600" textColor="text-blue-900" bgColor="bg-white" small/>
                           <Node icon={DesktopIcon} text="IDE" iconColor="text-blue-600" textColor="text-blue-900" bgColor="bg-white" small/>
                           <Node icon={SparklesIcon} text="AI Tools" iconColor="text-blue-600" textColor="text-blue-900" bgColor="bg-white" small/>
                        </div>
                    </div>
                    <DashedLineVertical />
                    <div className="flex justify-around w-full">
                         <Node icon={UserIcon} text="MCP Client" iconColor="text-blue-600" textColor="text-blue-900" bgColor="bg-blue-200" />
                         <Node icon={UserIcon} text="MCP Client" iconColor="text-blue-600" textColor="text-blue-900" bgColor="bg-blue-200" />
                         <Node icon={UserIcon} text="MCP Client" iconColor="text-blue-600" textColor="text-blue-900" bgColor="bg-blue-200" />
                    </div>
                    <div className="flex justify-around w-full">
                        <DashedLineVertical />
                        <DashedLineVertical />
                        <DashedLineVertical />
                    </div>
                     <div className="flex justify-around w-full">
                         <Node icon={ServerIcon} text="MCP Server A" iconColor="text-blue-600" textColor="text-blue-900" bgColor="bg-blue-200" />
                         <Node icon={ServerIcon} text="MCP Server B" iconColor="text-blue-600" textColor="text-blue-900" bgColor="bg-blue-200" />
                         <Node icon={ServerIcon} text="MCP Server C" iconColor="text-blue-600" textColor="text-blue-900" bgColor="bg-blue-200" />
                    </div>
                    <div className="flex justify-around w-full">
                        <DashedLineVertical />
                        <DashedLineVertical />
                        <DashedLineVertical />
                    </div>
                    <p className="text-sm font-semibold text-blue-700 -my-2">Web APIs</p>
                    <div className="flex justify-around w-full pt-2">
                        <DashedLineVertical />
                        <DashedLineVertical />
                        <DashedLineVertical />
                    </div>
                     <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 w-full">
                        <Node icon={GitHubIcon} text="GitHub" iconColor="text-gray-800" textColor="text-blue-900" bgColor="bg-white" small/>
                        <Node icon={SlackIcon} text="Slack" iconColor="text-pink-600" textColor="text-blue-900" bgColor="bg-white" small/>
                        <Node icon={PostgresqlIcon} text="PostgreSQL DB" iconColor="text-blue-700" textColor="text-blue-900" bgColor="bg-white" small/>
                        <Node icon={GoogleDriveIcon} text="Google Drive" iconColor="text-green-600" textColor="text-blue-900" bgColor="bg-white" small/>
                        <Node icon={GlobeIcon} text="Internet" iconColor="text-blue-600" textColor="text-blue-900" bgColor="bg-white" small/>
                    </div>
                </div>
            </div>
        </div>
        <footer className="text-center mt-12 py-4 border-t-2 border-slate-200">
            <p className="text-lg font-semibold text-blue-800">Helping you escape the 4-8 LPA trap | Link in comment section</p>
        </footer>
      </div>
    </div>
  );
};
