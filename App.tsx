
import React, { useState } from 'react';
import Header from './components/Header';
import PlantAnalyzer from './components/PlantAnalyzer';
import PlantDictionary from './components/PlantDictionary';
import type { Page, Language } from './types';
import { LANGUAGES } from './constants';

const App: React.FC = () => {
  const [currentPage, setCurrentPage] = useState<Page>('analyzer');
  const [language, setLanguage] = useState<Language>(LANGUAGES[0]);

  return (
    <div className="min-h-screen bg-green-50 font-sans text-gray-800">
      <Header
        currentPage={currentPage}
        setCurrentPage={setCurrentPage}
        language={language}
        setLanguage={setLanguage}
      />
      <main className="p-4 md:p-8">
        {currentPage === 'analyzer' && <PlantAnalyzer language={language} />}
        {currentPage === 'dictionary' && <PlantDictionary language={language} />}
      </main>
       <footer className="text-center p-4 text-gray-500 text-sm">
        <p>Powered by Gemini API</p>
      </footer>
    </div>
  );
};

export default App;
