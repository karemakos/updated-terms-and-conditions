import React from 'react';
import { useLanguage } from '../context/LanguageContext';

interface FooterProps {
  showLanguageSelector: () => void;
}

const Footer: React.FC<FooterProps> = ({ showLanguageSelector }) => {
    const { t } = useLanguage();
    return (
        <footer className="bg-light-bg/50 border-t border-petroleum-green/20 mt-12">
            <div className="container mx-auto py-6 px-4 text-center text-text-secondary">
                <div className="flex justify-center space-x-4 md:space-x-6 mb-4">
                    <a href="#" className="hover:text-dark-orange transition-colors">{t('privacyPolicy')}</a>
                    <a href="mailto:karimakos@me.com" className="hover:text-dark-orange transition-colors">{t('contact')}</a>
                    <button onClick={showLanguageSelector} className="hover:text-dark-orange transition-colors">{t('languageSettings')}</button>
                </div>
                <p>{t('footerText')}</p>
            </div>
        </footer>
    );
};

export default Footer;