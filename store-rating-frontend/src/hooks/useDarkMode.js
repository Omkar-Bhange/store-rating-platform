import { useEffect, useState, useCallback } from "react";

const STORAGE_KEY = "store-rating-theme";

const getSystemTheme = () => {
  if (typeof window === "undefined") return "light";

  return window.matchMedia("(prefers-color-scheme: dark)").matches
    ? "dark"
    : "light";
};

const getInitialTheme = () => {
  if (typeof window === "undefined") return "light";

  const savedTheme = localStorage.getItem(STORAGE_KEY);

  if (savedTheme === "dark" || savedTheme === "light") {
    return savedTheme;
  }

  return getSystemTheme();
};

const useDarkMode = () => {
  const [theme, setTheme] = useState(getInitialTheme);

  const applyTheme = useCallback((mode) => {
    const root = document.documentElement;

    if (mode === "dark") {
      root.classList.add("dark");
    } else {
      root.classList.remove("dark");
    }

    localStorage.setItem(STORAGE_KEY, mode);
  }, []);

  useEffect(() => {
    applyTheme(theme);
  }, [theme, applyTheme]);

  useEffect(() => {
    const mediaQuery = window.matchMedia(
      "(prefers-color-scheme: dark)"
    );

    const handleSystemThemeChange = (event) => {
      const savedTheme = localStorage.getItem(STORAGE_KEY);

      if (!savedTheme) {
        setTheme(event.matches ? "dark" : "light");
      }
    };

    mediaQuery.addEventListener(
      "change",
      handleSystemThemeChange
    );

    return () => {
      mediaQuery.removeEventListener(
        "change",
        handleSystemThemeChange
      );
    };
  }, []);

  const toggleTheme = useCallback(() => {
    setTheme((prev) =>
      prev === "dark" ? "light" : "dark"
    );
  }, []);

  const setDarkMode = useCallback(() => {
    setTheme("dark");
  }, []);

  const setLightMode = useCallback(() => {
    setTheme("light");
  }, []);

  return {
    theme,
    isDark: theme === "dark",
    isLight: theme === "light",
    toggleTheme,
    setDarkMode,
    setLightMode,
  };
};

export default useDarkMode;