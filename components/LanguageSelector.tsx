
import React from 'react';
import { useLanguage } from '../context/LanguageContext';
import { ArrowLeftIcon } from './icons';

interface LanguageSelectorProps {
    onSelect: (language: string) => void;
    onBack?: () => void;
}

const LanguageSelector: React.FC<LanguageSelectorProps> = ({ onSelect, onBack }) => {
    const { t } = useLanguage();

    const languages = [
        { code: 'en', name: 'English' },
        { code: 'es', name: 'Español' },
        { code: 'ar', name: 'العربية' },
        { code: 'hi', name: 'हिन्दी' },
    ];

    return (
        <div className="fixed inset-0 bg-dark-bg z-50 flex flex-col items-center justify-center p-4">
            <div className="text-center">
                <h1 className="text-3xl md:text-4xl font-bold text-white mb-8">{t('selectLanguage')}</h1>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 max-w-md mx-auto">
                    {languages.map(lang => (
                        <button
                            key={lang.code}
                            onClick={() => onSelect(lang.code)}
                            className="bg-petroleum-green text-white text-lg font-semibold py-4 px-8 rounded-lg
                                       hover:bg-dark-orange transform hover:-translate-y-1 transition-all duration-300
                                       focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-dark-bg focus:ring-dark-orange"
                        >
                            {lang.name}
                        </button>
                    ))}
                </div>
                 {onBack && (
                    <button
                        onClick={onBack}
                        className="mt-12 flex items-center gap-2 text-text-secondary hover:text-white transition-colors text-lg mx-auto"
                    >
                        <ArrowLeftIcon className="w-5 h-5" />
                        {t('back')}
                    </button>
                )}
            </div>
        </div>
    );
};

export default LanguageSelector;
