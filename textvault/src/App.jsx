// src/App.jsx
import React, { useState, useEffect } from 'react';

import LandingPage from './pages/LandingPage';
import Dashboard from './pages/Dashboard';
import VerifyEmail from './pages/VerifyEmail'; // <-- Import komponennya
import ResetPassword from './pages/ResetPassword';

import ToastContainer from './components/common/ToastContainer';
import PublicPage from './pages/PublicPage';

export default function App() {
  const [isDarkMode, setIsDarkMode] = useState(() => {
    if (typeof window !== 'undefined') {
      return localStorage.getItem('theme') === 'dark' || 
        (!('theme' in localStorage) && window.matchMedia('(prefers-color-scheme: dark)').matches);
    }
    return false;
  });

  useEffect(() => {
    const root = document.documentElement;
    if (isDarkMode) {
      root.classList.add('dark');
      localStorage.setItem('theme', 'dark');
    } else {
      root.classList.remove('dark');
      localStorage.setItem('theme', 'light');
    }
  }, [isDarkMode]);

  const getHashPath = () => {
    const hash = window.location.hash.replace(/^#/, '');
    return hash || '/';
  };

  const toggleTheme = () => setIsDarkMode(prev => !prev);
  const [currentPath, setCurrentPath] = useState(getHashPath);

  useEffect(() => {
    const handleLocationChange = () => {
      setCurrentPath(getHashPath());
    };

    window.addEventListener('hashchange', handleLocationChange);
    return () => {
      window.removeEventListener('hashchange', handleLocationChange);
    };
  }, []);

  const renderPage = () => {
    if (currentPath === '/dashboard') {
      return <Dashboard isDarkMode={isDarkMode} toggleTheme={toggleTheme} />;
    }

    if (currentPath.startsWith('/public')) {
      // Sangat bersih, tidak ada lagi split URL di sini!
      return <PublicPage isDarkMode={isDarkMode} toggleTheme={toggleTheme} />;
    }

    if (currentPath.startsWith('/auth/verify-email/')) {
      const token = currentPath.split('/verify-email/')[1];
      return <VerifyEmail token={token} />;
    }

    if (currentPath.startsWith('/auth/reset-password/')) {
      const token = currentPath.split('/reset-password/')[1];
      return <ResetPassword token={token} />;
    }

    // Default route
    return <LandingPage isDarkMode={isDarkMode} toggleTheme={toggleTheme} />;
  };

  return (
    <>
      <ToastContainer />
      {renderPage()}
    </>
  );
}