
import React from 'react';
import { SettingsIcon, GlobeIcon, BrainCircuitIcon } from './icons';
import { AVAILABLE_MODELS } from '../constants';
import type { ModelConfig, Agent } from '../types';
import { useTranslation } from '../hooks/useTranslation';

interface DakshinPattikaProps {
    isOpen: boolean;
    modelConfig: ModelConfig;
    onModelConfigChange: (config: Partial<ModelConfig>) => void;
    activeAgent: Agent | null;
}

const ConfigItem: React.FC<{label: string, description: string, children: React.ReactNode}> = ({ label, description, children }) => (
    <section>
        <label className="block text-sm font-bold text-text-primary uppercase tracking-wider text-[10px] mb-1">{label}</label>
        <p className="text-[11px] text-text-secondary mb-3 leading-tight">{description}</p>
        {children}
    </section>
);

export const DakshinPattika: React.FC<DakshinPattikaProps> = ({ 
    isOpen, 
    modelConfig,
    onModelConfigChange,
    activeAgent
}) => {
    const { t } = useTranslation();

    const handleToolChange = (tool: 'googleSearch' | 'googleMaps', checked: boolean) => {
        const currentTools = modelConfig.tools || [];
        let newTools: ('googleSearch' | 'googleMaps')[];
        if (checked) {
            newTools = [...new Set([...currentTools, tool])];
        } else {
            newTools = currentTools.filter(t => t !== tool);
        }
        onModelConfigChange({ tools: newTools });
    };

    return (
        <aside className={`bg-surface border-l border-border-primary flex-shrink-0
            transition-all duration-300 ease-in-out
            ${isOpen ? 'w-80' : 'w-0'} 
            overflow-hidden hidden lg:block`}
        >
            <div className="flex flex-col h-full bg-surface shadow-[-10px_0_30px_rgba(0,0,0,0.03)]">
                <div className="flex items-center h-20 border-b border-border-primary px-6 flex-shrink-0">
                    <SettingsIcon className="w-6 h-6 mr-3 text-accent" />
                    <h2 className="text-lg font-black text-primary uppercase tracking-tighter">{t('rightSidebar.title')}</h2>
                </div>
                
                {activeAgent && (
                    <div className="p-6 border-b border-border-primary bg-app/50">
                        <h3 className="text-[10px] font-black uppercase text-tertiary tracking-[0.2em] mb-4">Active Agent</h3>
                        <div className="flex items-center space-x-4 p-4 bg-white rounded-2xl border border-border-primary shadow-sm">
                            <div className="w-12 h-12 bg-accent-light rounded-xl flex items-center justify-center flex-shrink-0">
                                <activeAgent.icon className="w-6 h-6 text-accent" />
                            </div>
                            <div className="overflow-hidden">
                                <p className="font-bold text-primary truncate">{activeAgent.name}</p>
                                <p className="text-[11px] text-secondary line-clamp-1">{activeAgent.description}</p>
                            </div>
                        </div>
                    </div>
                )}

                <div className="p-6 space-y-10 overflow-y-auto custom-scrollbar">
                    <ConfigItem label={t('rightSidebar.model.label')} description={t('rightSidebar.model.description')}>
                        <select 
                            value={modelConfig.model} 
                            onChange={(e) => onModelConfigChange({ model: e.target.value })}
                            className="w-full bg-app border-none rounded-xl px-4 py-3 text-text-primary focus:ring-2 focus:ring-accent text-sm font-bold shadow-inner"
                        >
                            {AVAILABLE_MODELS.map(m => <option key={m} value={m}>{m}</option>)}
                        </select>
                    </ConfigItem>

                    {/* Reasoning / Thinking Config (non-Gemini-4 models only) */}
                    {!modelConfig.model.includes('gemini-4') && (modelConfig.model.includes('gemini-3') || modelConfig.model.includes('gemini-2.5')) && (
                        <ConfigItem label="Thinking Budget" description="Higher budget allows for detailed reasoning on complex tasks.">
                            <div className="space-y-4">
                                <div className="flex items-center space-x-3 p-3 bg-app rounded-xl border border-border-primary">
                                    <BrainCircuitIcon className="w-5 h-5 text-accent" />
                                    <input
                                        type="range"
                                        min="0"
                                        max="32000"
                                        step="1000"
                                        value={modelConfig.thinkingBudget || 0}
                                        onChange={(e) => onModelConfigChange({ thinkingBudget: parseInt(e.target.value) })}
                                        className="flex-grow accent-accent"
                                    />
                                </div>
                                <div className="flex justify-between items-center text-[10px] font-black text-tertiary uppercase tracking-widest px-1">
                                    <span>Tokens: {modelConfig.thinkingBudget || 0}</span>
                                    <span>Max: 32K</span>
                                </div>
                            </div>
                        </ConfigItem>
                    )}

                     <ConfigItem label={t('rightSidebar.systemInstruction.label')} description={t('rightSidebar.systemInstruction.description')}>
                         <textarea
                            value={modelConfig.systemInstruction}
                            onChange={(e) => onModelConfigChange({ systemInstruction: e.target.value })}
                            placeholder={t('rightSidebar.systemInstruction.placeholder')}
                            className="w-full bg-app border-none rounded-xl px-4 py-3 text-text-primary focus:ring-2 focus:ring-accent text-sm font-medium resize-none disabled:opacity-50 disabled:cursor-not-allowed shadow-inner"
                            rows={4}
                            disabled={!!activeAgent}
                         />
                    </ConfigItem>

                    <ConfigItem label="Tools" description="Enable capabilities for the model to access real-time data.">
                        <div className="space-y-3">
                            <label className="flex items-center p-4 bg-app rounded-2xl border border-border-primary has-[:checked]:border-accent has-[:checked]:bg-accent-light cursor-pointer transition-all hover:bg-slate-50">
                                <GlobeIcon className="w-5 h-5 text-secondary mr-3" />
                                <span className="flex-grow text-sm font-bold text-primary">Google Search</span>
                                <input 
                                    type="checkbox" 
                                    checked={modelConfig.tools?.includes('googleSearch') ?? false} 
                                    onChange={(e) => handleToolChange('googleSearch', e.target.checked)} 
                                    className="h-5 w-5 text-accent border-border-secondary rounded-lg focus:ring-accent" 
                                    disabled={!!activeAgent}
                                />
                            </label>
                        </div>
                    </ConfigItem>

                    <ConfigItem label={t('rightSidebar.temperature.label')} description={t('rightSidebar.temperature.description')}>
                        <div className="flex items-center space-x-4">
                            <input
                                type="range"
                                min="0"
                                max="1"
                                step="0.1"
                                value={modelConfig.temperature}
                                onChange={(e) => onModelConfigChange({ temperature: parseFloat(e.target.value) })}
                                className="flex-grow accent-accent"
                            />
                            <span className="w-10 text-right text-xs font-black text-accent">{modelConfig.temperature}</span>
                        </div>
                    </ConfigItem>

                    <ConfigItem label={t('rightSidebar.maxOutputTokens.label')} description={t('rightSidebar.maxOutputTokens.description')}>
                        <div className="flex items-center space-x-4">
                            <input
                                type="range"
                                min="1"
                                max="8192"
                                step="1"
                                value={modelConfig.maxOutputTokens}
                                onChange={(e) => onModelConfigChange({ maxOutputTokens: parseInt(e.target.value, 10) })}
                                className="flex-grow accent-accent"
                            />
                            <span className="w-12 text-right text-[10px] font-black text-accent">{modelConfig.maxOutputTokens}</span>
                        </div>
                    </ConfigItem>
                </div>
            </div>
        </aside>
    );
};
