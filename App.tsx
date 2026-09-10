import React, { useState, useEffect } from 'react';
import Header from './components/Header';
import Footer from './components/Footer';
import HomePage from './pages/HomePage';
import FocusAreaDetails, { FocusAreaId } from './pages/FocusAreaDetails';

export type ViewState = 'home' | FocusAreaId;

const App: React.FC = () => {
  const [currentView, setCurrentView] = useState<ViewState>('home');
  const [isDarkMode, setIsDarkMode] = useState(false);

  useEffect(() => {
    // Check system preference or local storage on mount
    if (localStorage.theme === 'dark' || (!('theme' in localStorage) && window.matchMedia('(prefers-color-scheme: dark)').matches)) {
      setIsDarkMode(true);
      document.documentElement.classList.add('dark');
    } else {
      setIsDarkMode(false);
      document.documentElement.classList.remove('dark');
    }
  }, []);

  const toggleTheme = () => {
    if (isDarkMode) {
      document.documentElement.classList.remove('dark');
      localStorage.theme = 'light';
      setIsDarkMode(false);
    } else {
      document.documentElement.classList.add('dark');
      localStorage.theme = 'dark';
      setIsDarkMode(true);
    }
  };

  const handleNavigate = (view: ViewState) => {
    setCurrentView(view);
    if (view === 'home') {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  return (
    <div className="bg-deep-green text-soft-beige font-sans min-h-screen transition-colors duration-300">
      <Header 
        onNavigate={handleNavigate} 
        currentView={currentView} 
        toggleTheme={toggleTheme}
        isDarkMode={isDarkMode}
      />
      <main>
        {currentView === 'home' ? (
            <HomePage onNavigate={handleNavigate} />
        ) : (
            <FocusAreaDetails id={currentView} onNavigate={handleNavigate} />
        )}
      </main>
      <Footer />
    </div>
  );
};

export default App;