import { useLayoutEffect, useMemo, useState } from 'react';
import { ThemeContext } from './theme';

// index.html sets the `dark` class before first paint, so read it from there.
// Colours live in index.css as CSS variables; components never pick them in JS.
export const ThemeProvider = ({ children }) => {
  const [isDark, setIsDark] = useState(() => document.documentElement.classList.contains('dark'));

  useLayoutEffect(() => {
    const root = document.documentElement;
    if (root.classList.contains('dark') === isDark) return;
    root.classList.add('theme-switching');
    root.classList.toggle('dark', isDark);
    root.getBoundingClientRect(); // Apply the new colours before transitions return.
    const timer = setTimeout(() => root.classList.remove('theme-switching'), 50);
    return () => clearTimeout(timer);
  }, [isDark]);

  const value = useMemo(() => ({
    isDark,
    toggleTheme: () => {
      localStorage.setItem('theme', isDark ? 'light' : 'dark');
      setIsDark(!isDark);
    },
  }), [isDark]);

  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>;
};
