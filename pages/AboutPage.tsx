
import React from 'react';
import { useLanguage } from '../context/LanguageContext';

const AboutPage: React.FC = () => {
    const { t } = useLanguage();

    return (
        <div className="bg-light-bg p-6 md:p-8 rounded-xl shadow-lg border border-white/10 max-w-4xl mx-auto">
            <h1 className="text-3xl font-bold mb-6 text-dark-orange">{t('aboutTitle')}</h1>
            <div className="space-y-4 text-text-secondary leading-relaxed">
                <p>{t('aboutText1')}</p>
                <p>{t('aboutText2')}</p>
            </div>
        </div>
    );
};

export default AboutPage;
