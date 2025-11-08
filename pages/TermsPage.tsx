import React from 'react';
import { useLanguage } from '../context/LanguageContext';

const Section: React.FC<{ title: string; children: React.ReactNode }> = ({ title, children }) => (
    <div className="mb-6">
        <h2 className="text-2xl font-semibold mb-3 text-petroleum-green">{title}</h2>
        <p className="text-text-secondary leading-relaxed">{children}</p>
    </div>
);


const TermsPage: React.FC = () => {
    const { t } = useLanguage();
    const termsLink = "https://sites.google.com/view/goldyme/home";

    return (
        <div className="bg-light-bg p-6 md:p-8 rounded-xl shadow-lg border border-white/10 max-w-4xl mx-auto">
            <h1 className="text-3xl font-bold mb-4 text-dark-orange">{t('termsTitle')}</h1>
            <p className="text-text-secondary mb-8">{t('termsIntro')}</p>

            <div className="mb-8 p-4 bg-dark-bg/50 rounded-lg border border-petroleum-green/50">
                <p className="text-text-secondary">
                    {t('fullTermsLinkPrompt')}{' '}
                    <a href={termsLink} target="_blank" rel="noopener noreferrer" className="text-dark-orange hover:underline break-all">
                        {termsLink}
                    </a>
                </p>
            </div>
            
            <div className="space-y-6">
                <Section title={t('informationalPurpose')}>{t('informationalPurposeText')}</Section>
                <Section title={t('dataPrivacy')}>{t('dataPrivacyText')}</Section>
                <Section title={t('dataAccuracy')}>{t('dataAccuracyText')}</Section>
                <Section title={t('userResponsibility')}>{t('userResponsibilityText')}</Section>
                <Section title={t('googlePolicy')}>{t('googlePolicyText')}</Section>
            </div>
        </div>
    );
};

export default TermsPage;