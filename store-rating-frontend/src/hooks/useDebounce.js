import { useState, useEffect, useCallback, useRef } from 'react';

/**
 * A custom hook that debounces a value with configurable delay and options.
 * 
 * @param {*} value - The value to debounce
 * @param {number} delay - The debounce delay in milliseconds (default: 500)
 * @param {Object} options - Configuration options
 * @param {boolean} options.leading - Whether to execute the function on the leading edge (default: false)
 * @param {boolean} options.trailing - Whether to execute the function on the trailing edge (default: true)
 * @param {number} options.maxWait - The maximum time to wait before executing (default: null)
 * 
 * @returns {Object} - An object containing the debounced value and utility functions
 * @returns {*} debouncedValue - The debounced value
 * @returns {function} cancel - Function to cancel the pending debounce
 * @returns {function} flush - Function to immediately execute the pending debounce
 * @returns {boolean} isPending - Whether there is a pending debounce
 */
const useDebounce = (value, delay = 500, options = {}) => {
  const {
    leading = false,
    trailing = true,
    maxWait = null,
  } = options;

  const [debouncedValue, setDebouncedValue] = useState(value);
  const [isPending, setIsPending] = useState(false);
  
  const timerRef = useRef(null);
  const maxTimerRef = useRef(null);
  const leadingRef = useRef(true);
  const valueRef = useRef(value);
  const callbackRef = useRef(null);

  // Update value ref
  useEffect(() => {
    valueRef.current = value;
  }, [value]);

  // Clear all timers
  const clearTimers = useCallback(() => {
    if (timerRef.current) {
      clearTimeout(timerRef.current);
      timerRef.current = null;
    }
    if (maxTimerRef.current) {
      clearTimeout(maxTimerRef.current);
      maxTimerRef.current = null;
    }
    setIsPending(false);
  }, []);

  // Cancel function
  const cancel = useCallback(() => {
    clearTimers();
    leadingRef.current = true;
    if (callbackRef.current) {
      callbackRef.current.cancel?.();
      callbackRef.current = null;
    }
  }, [clearTimers]);

  // Flush function - immediately execute the pending debounce
  const flush = useCallback(() => {
    if (timerRef.current) {
      // Execute trailing
      if (trailing) {
        setDebouncedValue(valueRef.current);
        setIsPending(false);
      }
      clearTimers();
      leadingRef.current = true;
    } else if (leadingRef.current && leading) {
      // Execute leading if it hasn't been executed yet
      setDebouncedValue(valueRef.current);
      leadingRef.current = false;
    }
  }, [trailing, leading, clearTimers]);

  // Main debounce effect
  useEffect(() => {
    // Don't debounce if delay is 0
    if (delay === 0) {
      setDebouncedValue(value);
      setIsPending(false);
      return () => {};
    }

    // Handle leading edge
    if (leading && leadingRef.current) {
      leadingRef.current = false;
      setDebouncedValue(value);
      setIsPending(false);
      
      // Clear any pending trailing debounce
      if (timerRef.current) {
        clearTimeout(timerRef.current);
        timerRef.current = null;
      }
      return () => {};
    }

    // Set pending state
    setIsPending(true);

    // Clear existing timer
    if (timerRef.current) {
      clearTimeout(timerRef.current);
      timerRef.current = null;
    }

    // Create new timer
    timerRef.current = setTimeout(() => {
      if (trailing) {
        setDebouncedValue(valueRef.current);
        setIsPending(false);
      }
      timerRef.current = null;
      leadingRef.current = true;
      
      // Clear max timer if it exists
      if (maxTimerRef.current) {
        clearTimeout(maxTimerRef.current);
        maxTimerRef.current = null;
      }
    }, delay);

    // Handle maxWait
    if (maxWait && !maxTimerRef.current) {
      maxTimerRef.current = setTimeout(() => {
        if (timerRef.current) {
          clearTimeout(timerRef.current);
          timerRef.current = null;
          if (trailing) {
            setDebouncedValue(valueRef.current);
            setIsPending(false);
          }
          leadingRef.current = true;
        }
        maxTimerRef.current = null;
      }, maxWait);
    }

    // Cleanup function
    return () => {
      if (timerRef.current) {
        clearTimeout(timerRef.current);
        timerRef.current = null;
      }
      if (maxTimerRef.current) {
        clearTimeout(maxTimerRef.current);
        maxTimerRef.current = null;
      }
      // Reset leading ref on unmount
      leadingRef.current = true;
    };
  }, [value, delay, leading, trailing, maxWait]);

  // Return debounced value and utility functions
  return {
    debouncedValue,
    cancel,
    flush,
    isPending,
  };
};

/**
 * A specialized version of useDebounce that returns a debounced callback function.
 * 
 * @param {Function} callback - The callback function to debounce
 * @param {number} delay - The debounce delay in milliseconds
 * @param {Object} options - Configuration options
 * @param {boolean} options.leading - Whether to execute on leading edge (default: false)
 * @param {boolean} options.trailing - Whether to execute on trailing edge (default: true)
 * 
 * @returns {Function} - The debounced callback function
 */
export const useDebouncedCallback = (callback, delay = 500, options = {}) => {
  const {
    leading = false,
    trailing = true,
  } = options;

  const timerRef = useRef(null);
  const leadingRef = useRef(true);
  const callbackRef = useRef(callback);
  const argsRef = useRef(null);

  // Update callback ref
  useEffect(() => {
    callbackRef.current = callback;
  }, [callback]);

  // Clear timer
  const clearTimer = useCallback(() => {
    if (timerRef.current) {
      clearTimeout(timerRef.current);
      timerRef.current = null;
    }
  }, []);

  // Cancel function
  const cancel = useCallback(() => {
    clearTimer();
    leadingRef.current = true;
    argsRef.current = null;
  }, [clearTimer]);

  // Debounced function
  const debouncedFn = useCallback((...args) => {
    argsRef.current = args;

    // Handle leading edge
    if (leading && leadingRef.current) {
      leadingRef.current = false;
      callbackRef.current(...args);
      clearTimer();
      return;
    }

    // Clear existing timer
    clearTimer();

    // Create new timer
    timerRef.current = setTimeout(() => {
      if (trailing) {
        callbackRef.current(...argsRef.current);
      }
      timerRef.current = null;
      leadingRef.current = true;
      argsRef.current = null;
    }, delay);
  }, [delay, leading, trailing, clearTimer]);

  // Cleanup
  useEffect(() => {
    return () => {
      clearTimer();
      leadingRef.current = true;
      argsRef.current = null;
    };
  }, [clearTimer]);

  // Return debounced function with cancel method
  const debounced = useCallback((...args) => {
    debouncedFn(...args);
  }, [debouncedFn]);

  debounced.cancel = cancel;
  debounced.flush = () => {
    if (timerRef.current && trailing && argsRef.current) {
      callbackRef.current(...argsRef.current);
      clearTimer();
      leadingRef.current = true;
      argsRef.current = null;
    }
  };

  return debounced;
};

export default useDebounce;