
import React, { useState } from 'react';
import type { Client, Interaction } from '../types';
import { XIcon, MailIcon, PhoneIcon, BuildingIcon, EditIcon, Trash2Icon, PlusIcon } from './icons';

interface ClientDetailPanelProps {
    client: Client | null;
    onClose: () => void;
    onEdit: (client: Client) => void;
    onDelete: (clientId: string) => void;
    onAddInteraction: (clientId: string, interaction: Omit<Interaction, 'id'>) => void;
}

const InteractionForm: React.FC<{
    clientId: string;
    onAddInteraction: (clientId: string, interaction: Omit<Interaction, 'id'>) => void;
}> = ({ clientId, onAddInteraction }) => {
    const [text, setText] = useState('');
    // FIX: Changed state type and values to be lowercase to match Interaction['type'].
    const [type, setType] = useState<Interaction['type']>('note');

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (!text.trim()) return;
        onAddInteraction(clientId, {
            text,
            type,
            date: new Date().toISOString().split('T')[0],
        });
        setText('');
        setType('note');
    };

    return (
        <form onSubmit={handleSubmit} className="mt-4 p-3 bg-app rounded-lg">
            <textarea
                value={text}
                onChange={(e) => setText(e.target.value)}
                placeholder="Add a new note, email, or call log..."
                className="w-full bg-surface border border-border-secondary rounded-md p-2 text-sm focus:outline-none focus:ring-2 focus:ring-accent"
                rows={3}
            />
            <div className="flex justify-between items-center mt-2">
                <select value={type} onChange={(e) => setType(e.target.value as Interaction['type'])} className="bg-surface border border-border-secondary rounded-md px-2 py-1 text-xs">
                    <option value="note">Note</option>
                    <option value="email">Email</option>
                    <option value="call">Call</option>
                    <option value="meeting">Meeting</option>
                </select>
                <button type="submit" className="bg-accent text-white font-semibold py-1 px-3 text-sm rounded-md hover:bg-accent-hover">
                    Add Log
                </button>
            </div>
        </form>
    );
};


export const ClientDetailPanel: React.FC<ClientDetailPanelProps> = ({ client, onClose, onEdit, onDelete, onAddInteraction }) => {
    if (!client) {
        return (
            <aside className="w-96 flex-shrink-0 bg-surface border-l border-border-primary transition-transform translate-x-full"></aside>
        );
    }
    
    return (
        <aside className="w-96 flex-shrink-0 bg-surface border-l border-border-primary flex flex-col transition-transform">
            <header className="p-4 border-b border-border-primary flex justify-between items-center flex-shrink-0">
                <h2 className="font-semibold text-primary text-lg truncate">{client.name}</h2>
                <button onClick={onClose} className="p-1 text-secondary hover:text-primary hover:bg-hover-subtle rounded-full"><XIcon className="w-5 h-5" /></button>
            </header>
            
            <div className="flex-grow overflow-y-auto p-4">
                <div className="flex items-center justify-end space-x-2 mb-4">
                     <button onClick={() => onEdit(client)} className="flex items-center text-xs text-secondary hover:text-primary bg-hover-subtle px-2 py-1 rounded-md"><EditIcon className="w-3 h-3 mr-1" /> Edit</button>
                    <button onClick={() => onDelete(client.id)} className="flex items-center text-xs text-red-600 hover:text-red-800 bg-red-50 px-2 py-1 rounded-md"><Trash2Icon className="w-3 h-3 mr-1" /> Delete</button>
                </div>
                
                <section className="space-y-3 text-sm">
                    <div className="flex items-center">
                        <BuildingIcon className="w-4 h-4 text-secondary mr-3" />
                        <span className="text-primary">{client.company}</span>
                    </div>
                     <div className="flex items-center">
                        <MailIcon className="w-4 h-4 text-secondary mr-3" />
                        <a href={`mailto:${client.email}`} className="text-accent hover:underline truncate">{client.email}</a>
                    </div>
                     <div className="flex items-center">
                        <PhoneIcon className="w-4 h-4 text-secondary mr-3" />
                        <span className="text-primary">{client.phone}</span>
                    </div>
                </section>

                <section className="mt-6">
                    <h3 className="text-sm font-semibold text-secondary mb-3 uppercase tracking-wider">Interaction History</h3>
                    <InteractionForm clientId={client.id} onAddInteraction={onAddInteraction} />
                    <div className="mt-4 space-y-4">
                        {client.interactions.length > 0 ? client.interactions.map(int => (
                            <div key={int.id} className="text-sm">
                                <div className="flex justify-between items-center">
                                    <p className="font-semibold text-primary capitalize">{int.type}</p>
                                    <p className="text-xs text-tertiary">{int.date}</p>
                                </div>
                                <p className="text-secondary mt-1 whitespace-pre-wrap">{int.text}</p>
                            </div>
                        )) : (
                            <p className="text-sm text-center text-secondary py-4">No interactions logged yet.</p>
                        )}
                    </div>
                </section>
            </div>
        </aside>
    );
};