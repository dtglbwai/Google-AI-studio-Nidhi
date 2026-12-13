
import React, { createContext, useState, useContext, useCallback, useEffect } from 'react';

export type Language = 'en' | 'hi' | 'ta' | 'bn' | 'mr' | 'te' | 'gu' | 'kn' | 'ml' | 'pa' | 'ur' | 'or' | 'as' | 'brx' | 'mni' | 'kha' | 'grt' | 'lus' | 'ne' | 'trp';

export const languageNames: Record<Language, string> = {
    en: 'English',
    hi: 'हिन्दी',
    ta: 'தமிழ்',
    bn: 'বাংলা',
    mr: 'मराठी',
    te: 'తెలుగు',
    gu: 'ગુજરાતી',
    kn: 'ಕನ್ನಡ',
    ml: 'മലയാളം',
    pa: 'ਪੰਜਾਬੀ',
    ur: 'اردو',
    or: 'ଓଡ଼ିଆ',
    as: 'অসমীয়া',
    brx: 'बोड़ो',
    mni: 'মৈতৈলোন্',
    kha: 'Khasi',
    grt: 'Garo',
    lus: 'Mizo ṭawng',
    ne: 'नेपाली',
    trp: 'Kokborok'
};

interface LanguageContextType {
  language: Language;
  changeLanguage: (lang: Language) => void;
  t: (key: string, replacements?: Record<string, string | number>) => string;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

const LoadingSpinner: React.FC = () => {
    const style = { display: 'flex', justifyContent: 'center', alignItems: 'center', height: '100vh', backgroundColor: '#f1f5f9' };
    const spinnerStyle = {
        width: '40px',
        height: '40px',
        border: '4px solid #e2e8f0',
        borderTopColor: '#4f46e5',
        borderRadius: '50%',
        animation: 'spin 1s linear infinite'
    };
    const keyframes = '@keyframes spin { to { transform: rotate(360deg); } }';

    return React.createElement('div', { style }, 
        React.createElement('style', null, keyframes),
        React.createElement('div', { style: spinnerStyle })
    );
};

export const LanguageProvider: React.FC<{children: React.ReactNode}> = ({ children }) => {
    const [language, setLanguage] = useState<Language>(() => {
        const storedLang = localStorage.getItem('language') as Language;
        return storedLang && Object.keys(languageNames).includes(storedLang) ? storedLang : 'hi';
    });
    
    const [translations, setTranslations] = useState<Record<string, any> | null>(null);
    const [enTranslations, setEnTranslations] = useState<Record<string, any> | null>(null);

    useEffect(() => {
        const fetchTranslations = async () => {
            try {
                // Fetch English translations once as a fallback, if not already loaded
                if (!enTranslations) {
                    const enRes = await fetch('/locales/en.json');
                    if (!enRes.ok) throw new Error('Could not load fallback language file.');
                    const enData = await enRes.json();
                    setEnTranslations(enData);
                }

                // Fetch current language
                const response = await fetch(`/locales/${language}.json`);
                if (!response.ok) {
                    throw new Error(`Could not load language file: ${language}`);
                }
                const data = await response.json();
                setTranslations(data);
            } catch (error) {
                console.error("Translation file error:", error);
                // If the selected language fails, we'll rely on the English fallback.
                setTranslations(enTranslations);
            }
        };

        fetchTranslations();
    }, [language, enTranslations]);


    const changeLanguage = useCallback((lang: Language) => {
        setTranslations(null); // Set to loading state while fetching new language
        setLanguage(lang);
    }, []);

    const t = useCallback((key: string, replacements?: Record<string, string | number>): string => {
        if (!translations || !enTranslations) return key;

        const keys = key.split('.');
        
        let translation = keys.reduce((acc, currentKey) => acc?.[currentKey], translations);
        
        if (translation === undefined) {
            translation = keys.reduce((acc, currentKey) => acc?.[currentKey], enTranslations);
        }
        
        if (translation === undefined || typeof translation !== 'string') {
            return key;
        }

        let finalString: any = translation;
        if (replacements) {
            Object.keys(replacements).forEach(placeholder => {
                const value = (replacements as any)[placeholder];
                finalString = finalString.replace(`{${placeholder}}`, String(value));
            });
        }

        return finalString;
    }, [translations, enTranslations]);

    if (!translations) {
        return React.createElement(LoadingSpinner);
    }

    return React.createElement(LanguageContext.Provider, { value: { language, changeLanguage, t } }, children);
};

export const useTranslation = (): LanguageContextType => {
    const context = useContext(LanguageContext);
    if (!context) {
        throw new Error('useTranslation must be used within a LanguageProvider');
    }
    return context;
};
