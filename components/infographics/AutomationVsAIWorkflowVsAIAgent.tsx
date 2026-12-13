
import React from 'react';
import { AutomationFlowIcon, AIWorkflowFlowIcon, AIAgentIcon } from '../icons';

const InfographicHeader: React.FC = () => (
    <div className="mb-8 text-center">
        <div className="inline-flex items-center space-x-2 mb-4">
            <div className="w-6 h-6 bg-red-600"></div>
            <span className="text-sm font-bold tracking-widest text-secondary">DEFINITIONS</span>
        </div>
        <h1 className="text-3xl md:text-4xl font-bold text-primary tracking-tight">
            AUTOMATION VS. AI WORKFLOW VS. AI AGENT
        </h1>
    </div>
);

const TableCell: React.FC<{ children?: React.ReactNode, className?: string, header?: boolean }> = ({ children, className = '', header = false }) => (
    <div className={`p-4 md:p-6 border-border-primary ${className} ${header ? 'font-bold' : ''}`}>
        {children}
    </div>
);

export const AutomationVsAIWorkflowVsAIAgent: React.FC = () => {
    const rows = [
        {
            title: 'Definition',
            automation: {
                icon: <AutomationFlowIcon className="h-8 w-auto mx-auto mb-2 text-primary" />,
                text: 'A program that executes predefined, rule-based tasks automatically'
            },
            aiWorkflow: {
                icon: <AIWorkflowFlowIcon className="h-8 w-auto mx-auto mb-2 text-primary" />,
                text: 'A program that calls an LLM via API for one or more tasks'
            },
            aiAgent: {
                icon: <AIAgentIcon className="h-8 w-8 mx-auto mb-2 text-primary" />,
                text: 'A program designed to perform non-deterministic tasks autonomously'
            }
        },
        {
            title: 'Core foundations',
            automation: 'Boolean Logic',
            aiWorkflow: 'Boolean Logic & Fuzzy Logic',
            aiAgent: 'Fuzzy logic & Autonomy'
        },
        {
            title: 'Tasks',
            automation: 'Deterministic, predefined tasks',
            aiWorkflow: 'Deterministic tasks requiring flexibility',
            aiAgent: 'Non-deterministic, adaptive tasks'
        },
        {
            title: 'Strengths',
            automation: ['Delivers reliable outcomes', 'Fast to execute'],
            aiWorkflow: ['Better handling of complex rules', 'Great for pattern recognition'],
            aiAgent: ['Highly adaptive to new variables', 'Simulates human-like behaviour and reasoning']
        },
        {
            title: 'Weaknesses',
            automation: ['Limited to tasks explicitly programmed', 'Cannot adapt to new scenarios', 'Struggles with complexity'],
            aiWorkflow: ['Requires data to train models effectively', 'Harder to debug and interpret'],
            aiAgent: ['Less reliable, may produce unpredictable undesired outcomes', 'Slower to execute']
        },
        {
            title: 'Example',
            automation: 'Send a Slack notification every time a new lead signs up on our website',
            aiWorkflow: 'Analyze, score and route every website inbound lead using ChatGPT',
            aiAgent: 'Perform a full internet search on every inbound lead and update infos'
        },
    ];

    const renderCellContent = (content: any) => {
        if (typeof content === 'string') {
            return <p className="text-secondary">{content}</p>;
        }
        if (Array.isArray(content)) {
            return (
                <ul className="list-disc list-inside space-y-2 text-secondary">
                    {content.map((item, index) => <li key={index}>{item}</li>)}
                </ul>
            );
        }
        if (typeof content === 'object' && content !== null && content.icon) {
            return (
                <div className="text-center text-primary">
                    {content.icon}
                    <p>{content.text}</p>
                </div>
            );
        }
        return null;
    };

    return (
        <div className="bg-surface text-primary p-4 md:p-8 font-sans border border-border-primary rounded-3xl shadow-lg">
            <div className="max-w-6xl mx-auto">
                <InfographicHeader />

                <div className="overflow-x-auto">
                    <div className="grid grid-cols-[1fr,1fr,1fr,1fr] min-w-[700px] border-t border-l border-border-primary">
                        {/* Header Row */}
                        <TableCell header className="border-b border-r" />
                        <TableCell header className="border-b border-r text-center text-accent">Automation</TableCell>
                        <TableCell header className="border-b border-r text-center text-accent">AI Workflow</TableCell>
                        <TableCell header className="border-b border-r text-center text-accent">AI Agent</TableCell>

                        {/* Data Rows */}
                        {rows.map((row, rowIndex) => (
                            <React.Fragment key={rowIndex}>
                                <TableCell header className="border-b border-r flex items-center">{row.title}</TableCell>
                                <TableCell className="border-b border-r">{renderCellContent(row.automation)}</TableCell>
                                <TableCell className="border-b border-r">{renderCellContent(row.aiWorkflow)}</TableCell>
                                <TableCell className="border-b border-r">{renderCellContent(row.aiAgent)}</TableCell>
                            </React.Fragment>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
};
