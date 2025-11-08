
import React, { useState, useEffect } from 'react';
import { LanguageProvider, useLanguage } from './context/LanguageContext';
import LanguageSelector from './components/LanguageSelector';
import Header from './components/Header';
import Footer from './components/Footer';
import HomePage from './pages/HomePage';
import AboutPage from './pages/AboutPage';
import TermsPage from './pages/TermsPage';
import type { Page } from './types';

const AppContent: React.FC = () => {
    const [page, setPage] = useState<Page>('home');
    const [isLanguageSelected, setIsLanguageSelected] = useState(false);
    const [hasSelectedLanguageOnce, setHasSelectedLanguageOnce] = useState(false);
    const { language, setLanguage } = useLanguage();

    // Effect to update HTML dir attribute for RTL languages
    useEffect(() => {
        if (language === 'ar') {
            document.documentElement.setAttribute('dir', 'rtl');
        } else {
            document.documentElement.setAttribute('dir', 'ltr');
        }
    }, [language]);

    const handleLanguageSelect = (lang: string) => {
        setLanguage(lang);
        setIsLanguageSelected(true);
        if (!hasSelectedLanguageOnce) {
            setHasSelectedLanguageOnce(true);
        }
    };

    const showLanguageSelector = () => {
      setIsLanguageSelected(false);
    }
    
    if (!isLanguageSelected) {
        return <LanguageSelector onSelect={handleLanguageSelect} onBack={hasSelectedLanguageOnce ? () => setIsLanguageSelected(true) : undefined} />;
    }

    const renderPage = () => {
        switch(page) {
            case 'home':
                return <HomePage />;
            case 'analytics': // Analytics can be part of home for this simple app
                 return <HomePage />;
            case 'about':
                return <AboutPage />;
            case 'terms':
                return <TermsPage />;
            default:
                return <HomePage />;
        }
    }

    return (
        <div className="flex flex-col min-h-screen bg-dark-bg">
            <Header currentPage={page} setPage={setPage} />
            <main className="flex-grow container mx-auto px-4 py-8">
                {renderPage()}
            </main>
            <Footer showLanguageSelector={showLanguageSelector} />
        </div>
    );
};

const App: React.FC = () => {
  return (
    <LanguageProvider>
      <AppContent />
    </LanguageProvider>
  );
};

export default App;
