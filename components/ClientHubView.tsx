import React, { useState, useMemo } from 'react';
import { CrmIcon, PlusIcon, EditIcon, Trash2Icon } from './icons';
import type { Client, Interaction } from '../types';
import { ClientDetailPanel } from './ClientDetailPanel';
import { ClientModal } from './ClientModal';
import { useTranslation } from '../hooks/useTranslation';

const initialClients: Client[] = [
    { id: '1', name: 'Innovate Corp', company: 'Innovate Corp', email: 'contact@innovate.com', phone: '555-0101', status: 'active', lastContacted: '2024-07-20', interactions: [{id: 'i1', date: '2024-07-20', type: 'email', text: 'Sent proposal for Q3 project.'}] },
    { id: '2', name: 'Data Dynamics', company: 'Data Dynamics', email: 'hello@datadynamics.io', phone: '555-0102', status: 'lead', lastContacted: '2024-07-18', interactions: [{id: 'i2', date: '2024-07-18', type: 'call', text: 'Initial discovery call. Scheduled follow-up.'}] },
    { id: '3', name: 'Quantum Solutions', company: 'Quantum Solutions', email: 'info@quantum.dev', phone: '555-0103', status: 'active', lastContacted: '2024-07-21', interactions: [] },
    { id: '4', name: 'Synergy Systems', company: 'Synergy Systems', email: 'support@synergy.com', phone: '555-0104', status: 'past', lastContacted: '2023-12-15', interactions: [] },
    { id: '5', name: 'NextGen Innovations', company: 'NextGen Innovations', email: 'contact@nextgen.tech', phone: '555-0105', status: 'lead', lastContacted: '2024-07-22', interactions: [] },
];

const StatusBadge: React.FC<{ status: Client['status'] }> = ({ status }) => {
  const { t } = useTranslation();
  const statusStyles: Record<Client['status'], string> = {
    'lead': 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900/50 dark:text-yellow-300',
    'active': 'bg-green-100 text-green-800 dark:bg-green-900/50 dark:text-green-300',
    'past': 'bg-slate-100 text-slate-800 dark:bg-slate-700 dark:text-slate-300',
  };
  return (
    <span className={`px-2 py-1 text-xs font-medium rounded-full ${statusStyles[status]}`}>
      {t(`status.${status}`)}
    </span>
  );
};

export const ClientHubView: React.FC = () => {
    const [clients, setClients] = useState<Client[]>(() => {
        try {
            const saved = localStorage.getItem('bharatcloud_clients_v1');
            if (saved) return JSON.parse(saved);
        } catch {
            // ignore
        }
        return initialClients;
    });
    const [searchTerm, setSearchTerm] = useState('');
    const [selectedClient, setSelectedClient] = useState<Client | null>(null);
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [clientToEdit, setClientToEdit] = useState<Client | null>(null);
    const [confirmDeleteId, setConfirmDeleteId] = useState<string | null>(null);
    const { t } = useTranslation();

    React.useEffect(() => {
        try {
            localStorage.setItem('bharatcloud_clients_v1', JSON.stringify(clients));
        } catch {
            // ignore
        }
    }, [clients]);

    const filteredClients = useMemo(() => {
        return clients.filter(client =>
            client.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
            client.company.toLowerCase().includes(searchTerm.toLowerCase()) ||
            client.email.toLowerCase().includes(searchTerm.toLowerCase())
        );
    }, [clients, searchTerm]);

    const handleAddClient = () => {
        setClientToEdit(null);
        setIsModalOpen(true);
    };
    
    const handleEditClient = (client: Client) => {
        setClientToEdit(client);
        setIsModalOpen(true);
    };

    const handleDeleteClient = (clientId: string) => {
        setConfirmDeleteId(clientId);
    };

    const confirmDeleteClient = () => {
        if (!confirmDeleteId) return;
        setClients(prev => prev.filter(c => c.id !== confirmDeleteId));
        if (selectedClient?.id === confirmDeleteId) setSelectedClient(null);
        setConfirmDeleteId(null);
    };
    
    const handleSaveClient = (clientData: Omit<Client, 'id' | 'interactions' | 'lastContacted'>, id?: string) => {
        if (id) {
            // Update
            setClients(prev => prev.map(c => c.id === id ? { ...c, ...clientData } : c));
        } else {
            // Create
            const newClient: Client = {
                ...clientData,
                id: `client-${Date.now()}`,
                interactions: [],
                lastContacted: new Date().toISOString().split('T')[0],
            };
            setClients(prev => [...prev, newClient]);
        }
        setIsModalOpen(false);
        setClientToEdit(null);
    };

    const handleAddInteraction = (clientId: string, interaction: Omit<Interaction, 'id'>) => {
        const newInteraction: Interaction = {
            ...interaction,
            id: `int-${Date.now()}`
        };
        const updatedClients = clients.map(c => {
            if (c.id === clientId) {
                return {
                    ...c,
                    interactions: [newInteraction, ...c.interactions],
                    lastContacted: new Date().toISOString().split('T')[0]
                };
            }
            return c;
        });
        setClients(updatedClients);
        setSelectedClient(updatedClients.find(c => c.id === clientId) || null);
    };

    return (
        <div className="flex-grow flex flex-col h-full bg-app overflow-hidden">
            <header className="flex-shrink-0 p-4 border-b border-border-primary bg-surface flex justify-between items-center">
                <div className="flex items-center space-x-3">
                    <CrmIcon className="w-8 h-8 text-accent" />
                    <div>
                        <h1 className="text-xl font-bold text-text-primary tracking-tight">{t('clientHub.title')}</h1>
                        <p className="text-sm text-secondary">{t('clientHub.subtitle')}</p>
                    </div>
                </div>
            </header>
            <main className="flex-grow flex overflow-hidden">
                <div className="flex-1 flex flex-col overflow-y-auto">
                    <div className="p-4 flex-shrink-0">
                        <div className="flex justify-between items-center">
                            <input
                                type="text"
                                placeholder={t('clientHub.search')}
                                value={searchTerm}
                                onChange={(e) => setSearchTerm(e.target.value)}
                                className="w-full max-w-sm bg-surface border border-border-secondary rounded-lg px-4 py-2 text-sm"
                            />
                            <button
                                onClick={handleAddClient}
                                className="bg-accent hover:bg-accent-hover text-white font-medium py-2 px-4 rounded-lg flex items-center space-x-2 transition-colors"
                            >
                                <PlusIcon className="w-5 h-5" />
                                <span>{t('clientHub.addClient')}</span>
                            </button>
                        </div>
                    </div>

                    <div className="flex-grow overflow-x-auto">
                        <table className="min-w-full divide-y divide-border-primary">
                            <thead className="bg-app">
                                <tr>
                                    <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-secondary uppercase tracking-wider">{t('clientHub.name')}</th>
                                    <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-secondary uppercase tracking-wider">{t('clientHub.email')}</th>
                                    <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-secondary uppercase tracking-wider">{t('clientHub.status')}</th>
                                    <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-secondary uppercase tracking-wider">{t('clientHub.lastContacted')}</th>
                                    <th scope="col" className="relative px-6 py-3"><span className="sr-only">{t('clientHub.actions')}</span></th>
                                </tr>
                            </thead>
                            <tbody className="bg-surface divide-y divide-border-primary">
                                {filteredClients.map(client => (
                                    <tr key={client.id} onClick={() => setSelectedClient(client)} className="hover:bg-hover-subtle cursor-pointer">
                                        <td className="px-6 py-4 whitespace-nowrap">
                                            <div className="text-sm font-medium text-primary">{client.name}</div>
                                            <div className="text-xs text-secondary">{client.company}</div>
                                        </td>
                                        <td className="px-6 py-4 whitespace-nowrap text-sm text-secondary">{client.email}</td>
                                        <td className="px-6 py-4 whitespace-nowrap"><StatusBadge status={client.status} /></td>
                                        <td className="px-6 py-4 whitespace-nowrap text-sm text-secondary">{client.lastContacted}</td>
                                        <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                                            <button onClick={(e) => { e.stopPropagation(); handleEditClient(client); }} className="text-accent hover:text-accent-hover p-1"><EditIcon className="w-4 h-4" /></button>
                                            <button onClick={(e) => { e.stopPropagation(); handleDeleteClient(client.id); }} className="text-red-500 hover:text-red-700 p-1 ml-2"><Trash2Icon className="w-4 h-4" /></button>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>

                <ClientDetailPanel
                    client={selectedClient}
                    onClose={() => setSelectedClient(null)}
                    onEdit={handleEditClient}
                    onDelete={handleDeleteClient}
                    onAddInteraction={handleAddInteraction}
                />
            </main>
            
             <ClientModal
                isOpen={isModalOpen}
                onClose={() => setIsModalOpen(false)}
                onSave={handleSaveClient}
                clientToEdit={clientToEdit}
            />
            {confirmDeleteId && (
                <div className="fixed inset-0 z-50 bg-black/50 backdrop-blur-sm flex items-center justify-center p-4" onClick={() => setConfirmDeleteId(null)}>
                    <div className="bg-surface border border-border-primary rounded-2xl p-6 max-w-sm w-full space-y-4 shadow-2xl" onClick={(e) => e.stopPropagation()}>
                        <h3 className="text-lg font-bold text-primary">Delete Client?</h3>
                        <p className="text-sm text-secondary">This removes the client and their interaction history from your CRM workspace.</p>
                        <div className="flex justify-end gap-2">
                            <button onClick={() => setConfirmDeleteId(null)} className="px-4 py-2 text-sm font-semibold rounded-lg bg-app text-secondary">Cancel</button>
                            <button onClick={confirmDeleteClient} className="px-4 py-2 text-sm font-semibold rounded-lg bg-red-600 text-white hover:bg-red-700">Delete</button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};