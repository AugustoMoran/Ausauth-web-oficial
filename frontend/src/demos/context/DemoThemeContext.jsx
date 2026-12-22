import { createContext, useContext, useEffect, useState } from 'react';
import { DEMO_THEMES } from '../config/demoConfig';

const DemoThemeContext = createContext(null);

export const DemoThemeProvider = ({ demoId, children }) => {
  const theme = DEMO_THEMES[demoId] || DEMO_THEMES.ecommerce;
  const [isDark, setIsDark] = useState(true);

  useEffect(() => {
    const root = document.documentElement;
    const colors = theme.colors;
    root.style.setProperty('--demo-primary', colors.primary);
    root.style.setProperty('--demo-primary-dark', colors.primaryDark);
    root.style.setProperty('--demo-secondary', colors.secondary);
    root.style.setProperty('--demo-accent', colors.accent);
    root.style.setProperty('--demo-bg', isDark ? colors.bg : '#FFFFFF');
    root.style.setProperty('--demo-bg-card', isDark ? colors.bgCard : '#F9FAFB');
    root.style.setProperty('--demo-text', isDark ? colors.text : '#111827');
    root.style.setProperty('--demo-text-muted', isDark ? colors.textMuted : '#6B7280');
    root.style.setProperty('--demo-border', isDark ? colors.border : 'rgba(0,0,0,0.08)');
  }, [theme, isDark]);

  return (
    <DemoThemeContext.Provider value={{ theme, isDark, setIsDark, demoId }}>
      {children}
    </DemoThemeContext.Provider>
  );
};

export const useDemoTheme = () => {
  const ctx = useContext(DemoThemeContext);
  if (!ctx) throw new Error('useDemoTheme must be used within DemoThemeProvider');
  return ctx;
};

export const useDemoThemeOptional = () => useContext(DemoThemeContext);
