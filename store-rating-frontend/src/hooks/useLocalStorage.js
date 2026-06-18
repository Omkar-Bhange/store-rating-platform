import { useState, useEffect, useCallback } from "react";

const useLocalStorage = (key, initialValue) => {
  const readValue = useCallback(() => {
    if (typeof window === "undefined") {
      return initialValue;
    }

    try {
      const storedValue = window.localStorage.getItem(key);

      if (storedValue === null) {
        return initialValue;
      }

      return JSON.parse(storedValue);
    } catch (error) {
      console.error(
        `Error reading localStorage key "${key}":`,
        error
      );
      return initialValue;
    }
  }, [key, initialValue]);

  const [storedValue, setStoredValue] = useState(readValue);

  const setValue = useCallback(
    (value) => {
      try {
        const valueToStore =
          value instanceof Function
            ? value(storedValue)
            : value;

        setStoredValue(valueToStore);

        if (typeof window !== "undefined") {
          window.localStorage.setItem(
            key,
            JSON.stringify(valueToStore)
          );
        }
      } catch (error) {
        console.error(
          `Error setting localStorage key "${key}":`,
          error
        );
      }
    },
    [key, storedValue]
  );

  const removeValue = useCallback(() => {
    try {
      if (typeof window !== "undefined") {
        window.localStorage.removeItem(key);
      }

      setStoredValue(initialValue);
    } catch (error) {
      console.error(
        `Error removing localStorage key "${key}":`,
        error
      );
    }
  }, [key, initialValue]);

  useEffect(() => {
    const handleStorageChange = (event) => {
      if (event.key === key) {
        setStoredValue(readValue());
      }
    };

    window.addEventListener(
      "storage",
      handleStorageChange
    );

    return () => {
      window.removeEventListener(
        "storage",
        handleStorageChange
      );
    };
  }, [key, readValue]);

  return [
    storedValue,
    setValue,
    removeValue,
  ];
};

export default useLocalStorage;