import React, { useState, useEffect } from 'react';
import { XIcon } from './icons';
import type { Client } from '../types';
import { useTranslation } from '../hooks/useTranslation';

interface ClientModalProps {
    isOpen: boolean;
    onClose: () => void;
    onSave: (clientData: Omit<Client, 'id' | 'interactions' | 'lastContacted'>, id?: string) => void;
    clientToEdit: Client | null;
}

export const ClientModal: React.FC<ClientModalProps> = ({ isOpen, onClose, onSave, clientToEdit }) => {
    const { t } = useTranslation();
    const [formData, setFormData] = useState({
        name: '',
        company: '',
        email: '',
        phone: '',
        status: 'lead' as Client['status'],
    });

    useEffect(() => {
        if (clientToEdit) {
            setFormData({
                name: clientToEdit.name,
                company: clientToEdit.company,
                email: clientToEdit.email,
                phone: clientToEdit.phone,
                status: clientToEdit.status,
            });
        } else {
            setFormData({
                name: '',
                company: '',
                email: '',
                phone: '',
                status: 'lead',
            });
        }
    }, [clientToEdit, isOpen]);

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
        setFormData(prev => ({ ...prev, [e.target.name]: e.target.value }));
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        onSave(formData, clientToEdit?.id);
    };

    if (!isOpen) return null;

    return (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-4" onClick={onClose}>
            <div className="bg-surface rounded-2xl shadow-2xl w-full max-w-lg" onClick={e => e.stopPropagation()}>
                <header className="flex items-center justify-between p-4 border-b border-border-primary">
                    <h2 className="text-lg font-semibold text-primary">{clientToEdit ? 'Edit Client' : 'Add New Client'}</h2>
                    <button onClick={onClose} className="p-1 text-secondary hover:text-primary hover:bg-hover-subtle rounded-full" aria-label="Close">
                        <XIcon className="w-5 h-5" />
                    </button>
                </header>
                <form onSubmit={handleSubmit} className="p-6 space-y-4">
                    <div>
                        <label htmlFor="name" className="block text-sm font-medium text-secondary mb-1">Client Name</label>
                        <input type="text" name="name" id="name" value={formData.name} onChange={handleChange} className="input-field" required />
                    </div>
                     <div>
                        <label htmlFor="company" className="block text-sm font-medium text-secondary mb-1">Company</label>
                        <input type="text" name="company" id="company" value={formData.company} onChange={handleChange} className="input-field" required />
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div>
                            <label htmlFor="email" className="block text-sm font-medium text-secondary mb-1">Email</label>
                            <input type="email" name="email" id="email" value={formData.email} onChange={handleChange} className="input-field" required />
                        </div>
                         <div>
                            <label htmlFor="phone" className="block text-sm font-medium text-secondary mb-1">Phone</label>
                            <input type="tel" name="phone" id="phone" value={formData.phone} onChange={handleChange} className="input-field" />
                        </div>
                    </div>
                     <div>
                        <label htmlFor="status" className="block text-sm font-medium text-secondary mb-1">Status</label>
                        <select name="status" id="status" value={formData.status} onChange={handleChange} className="input-field">
                            <option value="lead">{t('status.lead')}</option>
                            <option value="active">{t('status.active')}</option>
                            <option value="past">{t('status.past')}</option>
                        </select>
                    </div>
                    <footer className="flex justify-end space-x-3 pt-2">
                        <button type="button" onClick={onClose} className="px-4 py-2 text-sm font-medium text-text-secondary bg-hover-subtle hover:bg-border-primary rounded-lg">Cancel</button>
                        <button type="submit" className="px-4 py-2 text-sm font-medium text-white bg-accent hover:bg-accent-hover rounded-lg">Save Client</button>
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