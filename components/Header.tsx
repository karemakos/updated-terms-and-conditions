
import React, { useState } from 'react';
import { useLanguage } from '../context/LanguageContext';
import type { Page } from '../types';
import { GoldBarIcon, MenuIcon, XIcon } from './icons';

interface HeaderProps {
    currentPage: Page;
    setPage: (page: Page) => void;
}

const Header: React.FC<HeaderProps> = ({ currentPage, setPage }) => {
    const { t } = useLanguage();
    const [isMenuOpen, setIsMenuOpen] = useState(false);

    const navItems: { key: Page, label: string }[] = [
        { key: 'home', label: t('home') },
        { key: 'about', label: t('about') },
        { key: 'terms', label: t('terms') },
    ];
    
    const NavLink: React.FC<{ page: Page, children: React.ReactNode }> = ({ page, children }) => (
        <button
            onClick={() => { setPage(page); setIsMenuOpen(false); }}
            className={`px-3 py-2 rounded-md text-sm font-medium transition-all duration-300 ${
                currentPage === page 
                ? 'bg-dark-orange text-white' 
                : 'text-text-secondary hover:text-white hover:bg-white/10'
            }`}
        >
            {children}
        </button>
    );

    return (
        <header className="bg-light-bg/80 backdrop-blur-sm sticky top-0 z-50 shadow-lg shadow-black/20">
            <div className="container mx-auto px-4">
                <div className="flex items-center justify-between h-16">
                    <div className="flex items-center">
                        <GoldBarIcon className="h-8 w-8 text-dark-orange" />
                        <span className="text-white text-xl font-bold ml-2">{t('appName')}</span>
                    </div>
                    <div className="hidden md:block">
                        <div className="ml-10 flex items-baseline space-x-4">
                            {navItems.map(item => <NavLink key={item.key} page={item.key}>{item.label}</NavLink>)}
                        </div>
                    </div>
                    <div className="md:hidden">
                        <button onClick={() => setIsMenuOpen(!isMenuOpen)} className="p-2 rounded-md text-gray-400 hover:text-white hover:bg-gray-700">
                            {isMenuOpen ? <XIcon className="h-6 w-6" /> : <MenuIcon className="h-6 w-6" />}
                        </button>
                    </div>
                </div>
            </div>
            {isMenuOpen && (
                <div className="md:hidden">
                    <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
                        {navItems.map(item => <NavLink key={item.key} page={item.key}>{item.label}</NavLink>)}
                    </div>
                </div>
            )}
        </header>
    );
};

export default Header;
