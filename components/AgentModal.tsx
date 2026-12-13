
import React, { useState, useEffect } from 'react';
import { XIcon } from './icons';
import type { Agent } from '../types';

interface AgentModalProps {
    isOpen: boolean;
    onClose: () => void;
    onSave: (agentData: Omit<Agent, 'id' | 'icon'>, id?: string) => void;
    agentToEdit: Agent | null;
}

export const AgentModal: React.FC<AgentModalProps> = ({ isOpen, onClose, onSave, agentToEdit }) => {
    const [formData, setFormData] = useState<{
        name: string;
        description: string;
        systemInstruction: string;
        tools: ('googleSearch')[];
    }>({
        name: '',
        description: '',
        systemInstruction: '',
        tools: [],
    });

    useEffect(() => {
        if (isOpen) {
            if (agentToEdit) {
                setFormData({
                    name: agentToEdit.name,
                    description: agentToEdit.description,
                    systemInstruction: agentToEdit.systemInstruction,
                    tools: agentToEdit.tools,
                });
            } else {
                setFormData({
                    name: '',
                    description: '',
                    systemInstruction: '',
                    tools: [],
                });
            }
        }
    }, [agentToEdit, isOpen]);

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        setFormData(prev => ({ ...prev, [e.target.name]: e.target.value }));
    };

    const handleToolChange = (tool: 'googleSearch') => {
        setFormData(prev => {
            const newTools = prev.tools.includes(tool)
                ? prev.tools.filter(t => t !== tool)
                : [...prev.tools, tool];
            return { ...prev, tools: newTools };
        });
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        onSave(formData, agentToEdit?.id);
    };

    if (!isOpen) return null;

    return (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-4" onClick={onClose}>
            <div className="bg-surface rounded-2xl shadow-2xl w-full max-w-2xl max-h-[90vh] flex flex-col" onClick={e => e.stopPropagation()}>
                <header className="flex items-center justify-between p-4 border-b border-border-primary flex-shrink-0">
                    <h2 className="text-lg font-semibold text-primary">{agentToEdit ? 'Edit Agent' : 'Create New Agent'}</h2>
                    <button onClick={onClose} className="p-1 text-secondary hover:text-primary hover:bg-hover-subtle rounded-full" aria-label="Close">
                        <XIcon className="w-5 h-5" />
                    </button>
                </header>
                <form onSubmit={handleSubmit} className="p-6 space-y-4 overflow-y-auto">
                    <div>
                        <label htmlFor="name" className="block text-sm font-medium text-secondary mb-1">Agent Name</label>
                        <input type="text" name="name" id="name" value={formData.name} onChange={handleChange} className="input-field" required />
                    </div>
                     <div>
                        <label htmlFor="description" className="block text-sm font-medium text-secondary mb-1">Description</label>
                        <input type="text" name="description" id="description" value={formData.description} onChange={handleChange} className="input-field" required />
                    </div>
                    <div>
                        <label htmlFor="systemInstruction" className="block text-sm font-medium text-secondary mb-1">System Instruction / Goal</label>
                        <textarea name="systemInstruction" id="systemInstruction" value={formData.systemInstruction} onChange={handleChange} className="input-field" rows={8} required />
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-secondary mb-2">Tools</label>
                        <div className="space-y-2">
                           <label className="flex items-center p-3 bg-app rounded-lg border border-border-primary has-[:checked]:border-accent has-[:checked]:bg-accent-light cursor-pointer">
                             <input type="checkbox" checked={formData.tools.includes('googleSearch')} onChange={() => handleToolChange('googleSearch')} className="h-4 w-4 text-accent border-border-secondary rounded focus:ring-accent" />
                             <span className="ml-3 text-sm font-medium text-primary">Google Search</span>
                           </label>
                        </div>
                    </div>
                    <footer className="flex justify-end space-x-3 pt-4">
                        <button type="button" onClick={onClose} className="px-4 py-2 text-sm font-medium text-text-secondary bg-hover-subtle hover:bg-border-primary rounded-lg">Cancel</button>
                        <button type="submit" className="px-4 py-2 text-sm font-medium text-white bg-accent hover:bg-accent-hover rounded-lg">Save Agent</button>
                    </footer>
                </form>
            </div>
             <style>{`
                  .input-field {
                      width: 100%;
                      background-color: var(--bg-app);
                      border: 1px solid var(--border-secondary);
                      color: var(--text-primary);
                      border-radius: 0.5rem;
                      padding: 0.75rem 1rem;
                      font-size: 0.875rem;
                      transition: border-color 0.2s, box-shadow 0.2s;
                  }
                  .input-field:focus {
                      outline: none;
                      border-color: var(--accent);
                      box-shadow: 0 0 0 2px var(--accent-light);
                  }
              `}</style>
        </div>
    );
};
