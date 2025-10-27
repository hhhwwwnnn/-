
import React from 'react';
import type { Page, Language } from '../types';
import { LANGUAGES, UI_TEXTS } from '../constants';

interface HeaderProps {
  currentPage: Page;
  setCurrentPage: (page: Page) => void;
  language: Language;
  setLanguage: (language: Language) => void;
}

const Header: React.FC<HeaderProps> = ({ currentPage, setCurrentPage, language, setLanguage }) => {

  const handleLanguageChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const selectedLang = LANGUAGES.find(lang => lang.code === e.target.value);
    if (selectedLang) {
      setLanguage(selectedLang);
    }
  };

  const navButtonClasses = (page: Page) =>
    `px-4 py-2 rounded-md text-sm md:text-base font-medium transition-colors duration-300 ${
      currentPage === page
        ? 'bg-green-600 text-white shadow-md'
        : 'text-green-800 hover:bg-green-100'
    }`;
    
  const LeafIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-green-600" viewBox="0 0 20 20" fill="currentColor">
      <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-10.293a1 1 0 00-1.414-1.414L9 9.586 7.707 8.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
      <path d="M15.732 4.268A8.002 8.002 0 0118 10a8 8 0 11-8.268-7.732A5.963 5.963 0 0110 2c2.296 0 4.35.99 5.732 2.268z" />
    </svg>
  );


  return (
    <header className="bg-white/80 backdrop-blur-md shadow-sm sticky top-0 z-10 p-4">
      <div className="container mx-auto flex justify-between items-center">
        <div className="flex items-center gap-2">
           <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-green-600" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M14.828 14.828a4 4 0 01-5.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            <path strokeLinecap="round" strokeLinejoin="round" d="M13 16V6a1 1 0 00-1-1H9a1 1 0 00-1 1v10" />
            <path d="M9 12h2" />
          </svg>
          <h1 className="text-xl md:text-2xl font-bold text-green-800">
            {UI_TEXTS.analyzerTitle[language.code]}
          </h1>
        </div>
        <nav className="flex items-center gap-2 md:gap-4 bg-green-50 p-1 rounded-lg">
          <button
            onClick={() => setCurrentPage('analyzer')}
            className={navButtonClasses('analyzer')}
          >
            {UI_TEXTS.analyzer[language.code]}
          </button>
          <button
            onClick={() => setCurrentPage('dictionary')}
            className={navButtonClasses('dictionary')}
          >
            {UI_TEXTS.dictionary[language.code]}
          </button>
        </nav>
        <div>
          <select
            value={language.code}
            onChange={handleLanguageChange}
            className="bg-white border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-green-500 focus:border-green-500 block w-full p-2.5 transition"
          >
            {LANGUAGES.map(lang => (
              <option key={lang.code} value={lang.code}>
                {lang.name}
              </option>
            ))}
          </select>
        </div>
      </div>
    </header>
  );
};

export default Header;
