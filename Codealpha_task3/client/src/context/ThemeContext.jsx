import React, { createContext, useState, useEffect, useContext } from 'react';

const ThemeContext = createContext();

export const ThemeProvider = ({ children }) => {
  const [darkMode, setDarkMode] = useState(() => {
    try {
      const saved = localStorage.getItem('zensprint_dark_mode');
      return saved !== null && saved !== 'undefined' ? JSON.parse(saved) : true;
    } catch (e) {
      return true;
    }
  });

  const [accentColor, setAccentColor] = useState(() => {
    try {
      return localStorage.getItem('zensprint_accent_color') || '#4F46E5';
    } catch (e) {
      return '#4F46E5';
    }
  });

  const [bgTheme, setBgTheme] = useState(() => {
    try {
      return localStorage.getItem('zensprint_bg_theme') || 'sapphire';
    } catch (e) {
      return 'sapphire';
    }
  });

  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [soundEnabled, setSoundEnabled] = useState(true);

  useEffect(() => {
    localStorage.setItem('zensprint_dark_mode', JSON.stringify(darkMode));
    if (darkMode) {
      document.documentElement.classList.add('dark');
      document.documentElement.classList.remove('light');
    } else {
      document.documentElement.classList.remove('dark');
      document.documentElement.classList.add('light');
    }
  }, [darkMode]);

  useEffect(() => {
    localStorage.setItem('zensprint_accent_color', accentColor);
    document.documentElement.style.setProperty('--accent-color', accentColor);
  }, [accentColor]);

  useEffect(() => {
    localStorage.setItem('zensprint_bg_theme', bgTheme);
  }, [bgTheme]);

  const toggleDarkMode = () => setDarkMode(prev => !prev);
  const toggleSidebar = () => setSidebarCollapsed(prev => !prev);

  return (
    <ThemeContext.Provider value={{
      darkMode,
      toggleDarkMode,
      accentColor,
      setAccentColor,
      bgTheme,
      setBgTheme,
      sidebarCollapsed,
      toggleSidebar,
      soundEnabled,
      setSoundEnabled
    }}>
      {children}
    </ThemeContext.Provider>
  );
};

export const useTheme = () => useContext(ThemeContext);
