import { createContext, useContext, useState } from 'react';

const ThemeContext = createContext(null);

export const THEMES = {
  dark: {
    name: 'Dark',
    bg: '#020510',
    accent: '#00d4ff',
    class: 'theme-dark',
  },
  neon: {
    name: 'Neon',
    bg: '#0a0a0f',
    accent: '#39ff14',
    class: 'theme-neon',
  },
  light: {
    name: 'Light',
    bg: '#f0f4ff',
    accent: '#3b82f6',
    class: 'theme-light',
  },
};

export function ThemeProvider({ children }) {
  const [theme, setTheme] = useState('dark');
  return (
    <ThemeContext.Provider value={{ theme, setTheme, themes: THEMES }}>
      <div className={`theme-${theme}`}>{children}</div>
    </ThemeContext.Provider>
  );
}

export const useTheme = () => useContext(ThemeContext);
