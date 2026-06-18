import { useState, useEffect, useCallback, useContext, createContext } from 'react';

// Create Theme Context
const ThemeContext = createContext(null);

// Theme types
const THEMES = {
  LIGHT: 'light',
  DARK: 'dark',
  SYSTEM: 'system',
};

// Theme Provider component
export const ThemeProvider = ({ children, defaultTheme = THEMES.SYSTEM }) => {
  const [theme, setTheme] = useState(() => {
    // Check localStorage first
    const savedTheme = localStorage.getItem('theme');
    if (savedTheme && Object.values(THEMES).includes(savedTheme)) {
      return savedTheme;
    }
    return defaultTheme;
  });

  const [resolvedTheme, setResolvedTheme] = useState(THEMES.LIGHT);
  const [isTransitioning, setIsTransitioning] = useState(false);

  // Detect system preference
  const getSystemTheme = useCallback(() => {
    if (window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches) {
      return THEMES.DARK;
    }
    return THEMES.LIGHT;
  }, []);

  // Resolve actual theme based on user preference
  const resolveTheme = useCallback((selectedTheme) => {
    if (selectedTheme === THEMES.SYSTEM) {
      return getSystemTheme();
    }
    return selectedTheme;
  }, [getSystemTheme]);

  // Apply theme to document
  const applyTheme = useCallback((newTheme, shouldTransition = true) => {
    const resolved = resolveTheme(newTheme);
    
    // Add transition class for smooth switching
    if (shouldTransition) {
      setIsTransitioning(true);
      document.documentElement.classList.add('theme-transitioning');
    }

    // Remove old theme class
    document.documentElement.classList.remove(THEMES.LIGHT, THEMES.DARK);
    
    // Add new theme class
    document.documentElement.classList.add(resolved);
    
    // Update meta theme-color
    const metaThemeColor = document.querySelector('meta[name="theme-color"]');
    if (metaThemeColor) {
      metaThemeColor.content = resolved === THEMES.DARK ? '#111827' : '#ffffff';
    }

    // Set CSS variables for theme
    if (resolved === THEMES.DARK) {
      document.documentElement.style.setProperty('--bg-primary', '#111827');
      document.documentElement.style.setProperty('--bg-secondary', '#1f2937');
      document.documentElement.style.setProperty('--text-primary', '#f9fafb');
      document.documentElement.style.setProperty('--text-secondary', '#d1d5db');
      document.documentElement.style.setProperty('--border-color', '#374151');
    } else {
      document.documentElement.style.setProperty('--bg-primary', '#ffffff');
      document.documentElement.style.setProperty('--bg-secondary', '#f3f4f6');
      document.documentElement.style.setProperty('--text-primary', '#111827');
      document.documentElement.style.setProperty('--text-secondary', '#4b5563');
      document.documentElement.style.setProperty('--border-color', '#e5e7eb');
    }

    setResolvedTheme(resolved);

    // Remove transition class after animation
    if (shouldTransition) {
      setTimeout(() => {
        setIsTransitioning(false);
        document.documentElement.classList.remove('theme-transitioning');
      }, 300);
    }
  }, [resolveTheme]);

  // Set theme and save to localStorage
  const setThemeWithPersistence = useCallback((newTheme) => {
    setTheme(newTheme);
    localStorage.setItem('theme', newTheme);
    applyTheme(newTheme);
  }, [applyTheme]);

  // Toggle between light and dark
  const toggleTheme = useCallback(() => {
    const currentResolved = resolveTheme(theme);
    const newTheme = currentResolved === THEMES.LIGHT ? THEMES.DARK : THEMES.LIGHT;
    setThemeWithPersistence(newTheme);
  }, [theme, resolveTheme, setThemeWithPersistence]);

  // Set specific theme
  const setThemeByName = useCallback((themeName) => {
    if (Object.values(THEMES).includes(themeName)) {
      setThemeWithPersistence(themeName);
    }
  }, [setThemeWithPersistence]);

  // Initialize theme on mount and listen for system changes
  useEffect(() => {
    // Apply initial theme
    applyTheme(theme, false);

    // Listen for system theme changes
    const mediaQuery = window.matchMedia('(prefers-color-scheme: dark)');
    const handleSystemThemeChange = () => {
      if (theme === THEMES.SYSTEM) {
        applyTheme(THEMES.SYSTEM);
      }
    };

    mediaQuery.addEventListener('change', handleSystemThemeChange);

    // Listen for storage changes (for cross-tab sync)
    const handleStorageChange = (event) => {
      if (event.key === 'theme' && event.newValue) {
        const newTheme = event.newValue;
        if (Object.values(THEMES).includes(newTheme)) {
          setTheme(newTheme);
          applyTheme(newTheme);
        }
      }
    };

    window.addEventListener('storage', handleStorageChange);

    return () => {
      mediaQuery.removeEventListener('change', handleSystemThemeChange);
      window.removeEventListener('storage', handleStorageChange);
    };
  }, [theme, applyTheme]);

  // Get current theme information
  const getThemeInfo = useCallback(() => {
    const resolved = resolveTheme(theme);
    return {
      current: theme,
      resolved: resolved,
      isDark: resolved === THEMES.DARK,
      isLight: resolved === THEMES.LIGHT,
      isSystem: theme === THEMES.SYSTEM,
    };
  }, [theme, resolveTheme]);

  // Context value
  const value = {
    theme,
    resolvedTheme,
    setTheme: setThemeByName,
    toggleTheme,
    isDark: resolvedTheme === THEMES.DARK,
    isLight: resolvedTheme === THEMES.LIGHT,
    isSystem: theme === THEMES.SYSTEM,
    isTransitioning,
    getThemeInfo,
    THEMES,
  };

  return (
    <ThemeContext.Provider value={value}>
      {children}
    </ThemeContext.Provider>
  );
};

// Custom hook to use theme context
export const useTheme = () => {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error('useTheme must be used within a ThemeProvider');
  }
  return context;
};

// Utility function to get current theme class
export const getThemeClass = (theme) => {
  return theme === THEMES.DARK ? 'dark' : '';
};

// Utility function to get opposite theme
export const getOppositeTheme = (theme) => {
  return theme === THEMES.LIGHT ? THEMES.DARK : THEMES.LIGHT;
};

export default useTheme;