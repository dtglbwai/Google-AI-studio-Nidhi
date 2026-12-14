
import React, { useState, useEffect } from 'react';
import { XIcon, CheckCircleIcon, UserCheckIcon, LightbulbIcon, ThumbsUpIcon, SparklesIcon } from './icons';
import { useTranslation } from '../hooks/useTranslation';

interface PradarshanAnurodhProps {
  isOpen: boolean;
  onClose: () => void;
}

const InfoPanel: React.FC = () => {
    const { t } = useTranslation();
    return (
        <div className="hidden md:flex flex-col justify-between w-2/5 bg-gradient-to-br from-indigo-600 to-purple-600 dark:from-indigo-700 dark:to-purple-700 p-8 rounded-l-2xl text-white">
            <div>
                <SparklesIcon className="w-10 h-10 mb-4" />
                <h2 className="text-3xl font-bold mb-4">{t('bookDemo.title')}</h2>
                <p className="text-indigo-200 mb-8">{t('bookDemo.subtitle')}</p>
                <ul className="space-y-4">
                    <li className="flex items-start">
                        <UserCheckIcon className="w-6 h-6 mr-3 mt-1 text-indigo-300 flex-shrink-0" />
                        <div>
                            <h3 className="font-semibold">{t('bookDemo.walkthroughTitle')}</h3>
                            <p className="text-sm text-indigo-200">{t('bookDemo.walkthroughDesc')}</p>
                        </div>
                    </li>
                    <li className="flex items-start">
                        <LightbulbIcon className="w-6 h-6 mr-3 mt-1 text-indigo-300 flex-shrink-0" />
                        <div>
                            <h3 className="font-semibold">{t('bookDemo.consultationTitle')}</h3>
                            <p className="text-sm text-indigo-200">{t('bookDemo.consultationDesc')}</p>
                        </div>
                    </li>
                    <li className="flex items-start">
                        <ThumbsUpIcon className="w-6 h-6 mr-3 mt-1 text-indigo-300 flex-shrink-0" />
                        <div>
                            <h3 className="font-semibold">{t('bookDemo.noObligationTitle')}</h3>
                            <p className="text-sm text-indigo-200">{t('bookDemo.noObligationDesc')}</p>
                        </div>
                    </li>
                </ul>
            </div>
            <p className="text-xs text-indigo-300">{t('bookDemo.copyright', { year: new Date().getFullYear() })}</p>
        </div>
    );
};
const FormPanel: React.FC<{
    onClose: () => void;
    setIsSuccess: (success: boolean) => void;
}> = ({ onClose, setIsSuccess }) => {
    const { t } = useTranslation();
    const [formData, setFormData] = useState({
        fullName: '',
        workEmail: '',
        companyName: '',
        phone: '',
        interest: '',
        goal: '',
    });
    const [errors, setErrors] = useState<{ [key: string]: string }>({});
    const [isLoading, setIsLoading] = useState(false);

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
        if (errors[name]) {
            setErrors(prev => ({ ...prev, [name]: '' }));
        }
    };

    const validate = () => {
        const newErrors: { [key: string]: string } = {};
        if (!formData.fullName.trim()) newErrors.fullName = t('bookDemo.fullNameError');
        if (!formData.workEmail.trim()) {
            newErrors.workEmail = t('bookDemo.emailErrorReq');
        } else if (!/\S+@\S+\.\S+/.test(formData.workEmail)) {
            newErrors.workEmail = t('bookDemo.emailErrorInvalid');
        }
        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (!validate()) return;

        setIsLoading(true);
        try {
            const existing = JSON.parse(localStorage.getItem('bharatcloud_demo_requests_v1') || '[]');
            existing.unshift({
                id: `DEMO-${Date.now().toString().slice(-6)}`,
                ...formData,
                submittedAt: new Date().toISOString(),
            });
            localStorage.setItem('bharatcloud_demo_requests_v1', JSON.stringify(existing.slice(0, 20)));
        } catch {
            // ignore storage errors
        }
        setIsLoading(false);
        setIsSuccess(true);
    };

    return (
        <div className="w-full md:w-3/5 bg-surface p-8 rounded-r-2xl rounded-l-2xl md:rounded-l-none relative">
            <button
                onClick={onClose}
                className="absolute top-4 right-4 p-2 text-text-secondary hover:text-text-primary hover:bg-hover-subtle rounded-full transition-colors"
                aria-label="Close modal"
            >
                <XIcon className="w-5 h-5" />
            </button>
            <h3 className="text-2xl font-bold text-text-primary mb-6">{t('bookDemo.formTitle')}</h3>
            <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                        <label htmlFor="fullName" className="block text-sm font-medium text-text-secondary mb-1">{t('bookDemo.fullNameLabel')}</label>
                        <input type="text" id="fullName" name="fullName" value={formData.fullName} onChange={handleChange} className={`input-field ${errors.fullName ? 'border-red-500' : ''}`} />
                        {errors.fullName && <p className="text-red-500 text-xs mt-1">{errors.fullName}</p>}
                    </div>
                    <div>
                        <label htmlFor="workEmail" className="block text-sm font-medium text-text-secondary mb-1">{t('bookDemo.workEmailLabel')}</label>
                        <input type="email" id="workEmail" name="workEmail" value={formData.workEmail} onChange={handleChange} className={`input-field ${errors.workEmail ? 'border-red-500' : ''}`} />
                         {errors.workEmail && <p className="text-red-500 text-xs mt-1">{errors.workEmail}</p>}
                    </div>
                </div>
                 <div>
                    <label htmlFor="companyName" className="block text-sm font-medium text-text-secondary mb-1">{t('bookDemo.companyNameLabel')}</label>
                    <input type="text" id="companyName" name="companyName" value={formData.companyName} onChange={handleChange} className="input-field" />
                </div>
                 <div>
                    <label htmlFor="phone" className="block text-sm font-medium text-text-secondary mb-1">{t('bookDemo.phoneLabel')}</label>
                    <input type="tel" id="phone" name="phone" value={formData.phone} onChange={handleChange} className="input-field" />
                </div>
                <div>
                    <label htmlFor="interest" className="block text-sm font-medium text-text-secondary mb-1">{t('bookDemo.howHeardLabel')}</label>
                    <select id="interest" name="interest" value={formData.interest} onChange={handleChange} className="input-field appearance-none">
                        <option value="">{t('bookDemo.selectOption')}</option>
                        <option value="social">{t('bookDemo.socialMedia')}</option>
                        <option value="search">{t('bookDemo.searchEngine')}</option>
                        <option value="referral">{t('bookDemo.referral')}</option>
                        <option value="other">{t('bookDemo.other')}</option>
                    </select>
                </div>
                <div>
                    <label htmlFor="goal" className="block text-sm font-medium text-text-secondary mb-1">{t('bookDemo.goalLabel')}</label>
                    <textarea id="goal" name="goal" value={formData.goal} onChange={handleChange} className="input-field" rows={3}></textarea>
                </div>
                <button
                    type="submit"
                    disabled={isLoading}
                    className="w-full bg-accent hover:bg-accent-hover text-white font-semibold py-3 px-4 rounded-lg transition-colors flex items-center justify-center disabled:bg-slate-400"
                >
                    {isLoading ? (
                        <>
                            <div className="w-5 h-5 border-2 border-t-transparent border-white rounded-full animate-spin mr-2"></div>
                            {t('bookDemo.submittingButton')}
                        </>
                    ) : t('bookDemo.submitButton')}
                </button>
            </form>
        </div>
    );
};

const SuccessView: React.FC<{ onClose: () => void }> = ({ onClose }) => {
    const { t } = useTranslation();
    return (
        <div className="w-full md:w-3/5 bg-surface p-8 rounded-r-2xl rounded-l-2xl md:rounded-l-none flex flex-col items-center justify-center text-center">
             <div className="w-16 h-16 bg-green-100 dark:bg-green-900/50 rounded-full flex items-center justify-center mb-4">
                <CheckCircleIcon className="w-10 h-10 text-green-500" />
            </div>
            <h2 className="text-2xl font-bold text-text-primary mb-2">{t('bookDemo.successTitle')}</h2>
            <p className="text-text-secondary mb-6 max-w-sm">{t('bookDemo.successMessage')}</p>
            <button
                onClick={onClose}
                className="bg-accent hover:bg-accent-hover text-white font-semibold py-2.5 px-6 rounded-lg transition-colors"
            >
                {t('bookDemo.doneButton')}
            </button>
        </div>
    );
};

export const PradarshanAnurodh: React.FC<PradarshanAnurodhProps> = ({ isOpen, onClose }) => {
    const [isSuccess, setIsSuccess] = useState(false);

    useEffect(() => {
        if (!isOpen) {
            // Reset state when modal closes
            setTimeout(() => setIsSuccess(false), 300);
        }
    }, [isOpen]);

    useEffect(() => {
        const handleKeyDown = (event: KeyboardEvent) => {
            if (event.key === 'Escape') {
                onClose();
            }
        };
        document.addEventListener('keydown', handleKeyDown);
        return () => document.removeEventListener('keydown', handleKeyDown);
    }, [onClose]);

    if (!isOpen) return null;

    return (
        <div 
            className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-4 transition-opacity duration-300" 
            onClick={onClose}
            role="dialog"
            aria-modal="true"
        >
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
            <div 
                className="w-full max-w-4xl flex max-h-[90vh] overflow-y-auto"
                onClick={(e) => e.stopPropagation()}
            >
                <InfoPanel />
                {isSuccess ? (
                    <SuccessView onClose={onClose} />
                ) : (
                    <FormPanel onClose={onClose} setIsSuccess={setIsSuccess} />
                )}
            </div>
        </div>
    );
};
