import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  FaSearch,
  FaTimes,
  FaFilter,
  FaClock,
  FaHistory,
  FaArrowRight
} from 'react-icons/fa';
import useDebounce from "../../hooks/useDebounce";

const SearchBar = ({
  value = '',
  onChange = null,
  onSearch = null,
  onClear = null,
  placeholder = 'Search...',
  className = '',
  inputClassName = '',
  suggestions = [],
  onSuggestionClick = null,
  showSuggestions = true,
  showFilters = false,
  filters = [],
  onFilterChange = null,
  isLoading = false,
  autoFocus = false,
  debounceDelay = 300,
  recentSearches = [],
  maxRecentSearches = 5,
  saveRecentSearch = true,
  size = 'md',
  ...props
}) => {
  const [searchValue, setSearchValue] = useState(value);
  const [isFocused, setIsFocused] = useState(false);
  const [showSuggestionsDropdown, setShowSuggestionsDropdown] = useState(false);
  const [showFiltersDrawer, setShowFiltersDrawer] = useState(false);
  const [activeFilters, setActiveFilters] = useState({});
  const [recentItems, setRecentItems] = useState(recentSearches);

  const inputRef = useRef(null);
  const containerRef = useRef(null);
  const debouncedSearch = useDebounce(searchValue, debounceDelay);

  // Size configurations
  const sizes = {
    sm: {
      input: 'px-8 py-1.5 text-sm',
      icon: 'text-sm left-2.5',
      clear: 'text-sm right-2.5',
    },
    md: {
      input: 'px-10 py-2.5 text-base',
      icon: 'text-base left-3.5',
      clear: 'text-base right-3.5',
    },
    lg: {
      input: 'px-12 py-3.5 text-lg',
      icon: 'text-lg left-4',
      clear: 'text-lg right-4',
    },
  };

  // Handle search value change
  const handleChange = (e) => {
    const newValue = e.target.value;
    setSearchValue(newValue);
    if (onChange) {
      onChange(newValue);
    }
    if (newValue.length > 0) {
      setShowSuggestionsDropdown(true);
    } else {
      setShowSuggestionsDropdown(false);
    }
  };

  // Handle clear
  const handleClear = () => {
    setSearchValue('');
    if (onClear) {
      onClear();
    }
    if (onChange) {
      onChange('');
    }
    setShowSuggestionsDropdown(false);
    if (inputRef.current) {
      inputRef.current.focus();
    }
  };

  // Handle search submit
  const handleSearch = (e) => {
    e.preventDefault();
    if (onSearch && searchValue.trim()) {
      onSearch(searchValue.trim());
      // Save to recent searches
      if (saveRecentSearch && searchValue.trim()) {
        saveRecentSearchItem(searchValue.trim());
      }
    }
    setShowSuggestionsDropdown(false);
  };

  // Handle suggestion click
  const handleSuggestionClick = (suggestion) => {
    if (onSuggestionClick) {
      onSuggestionClick(suggestion);
    } else if (typeof suggestion === 'string') {
      setSearchValue(suggestion);
      if (onSearch) {
        onSearch(suggestion);
      }
      if (saveRecentSearch) {
        saveRecentSearchItem(suggestion);
      }
    }
    setShowSuggestionsDropdown(false);
  };

  // Save recent search
  const saveRecentSearchItem = (term) => {
    const updated = [term, ...recentItems.filter(item => item !== term)].slice(0, maxRecentSearches);
    setRecentItems(updated);
    // Could also save to localStorage here
    localStorage.setItem('recentSearches', JSON.stringify(updated));
  };

  // Load recent searches from localStorage
  useEffect(() => {
    const saved = localStorage.getItem('recentSearches');
    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        setRecentItems(parsed);
      } catch (e) {
        // Ignore
      }
    }
  }, []);

  // Handle debounced search
  useEffect(() => {
    if (debouncedSearch && onSearch && !showSuggestions) {
      onSearch(debouncedSearch);
    }
  }, [debouncedSearch, onSearch, showSuggestions]);

  // Handle click outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (containerRef.current && !containerRef.current.contains(event.target)) {
        setShowSuggestionsDropdown(false);
        setShowFiltersDrawer(false);
        setIsFocused(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  // Keyboard shortcuts
  useEffect(() => {
    const handleKeyDown = (e) => {
      // Ctrl+K or Cmd+K to focus search
      if ((e.ctrlKey || e.metaKey) && e.key === 'k') {
        e.preventDefault();
        if (inputRef.current) {
          inputRef.current.focus();
        }
      }
      // Escape to clear and blur
      if (e.key === 'Escape' && isFocused) {
        if (searchValue) {
          handleClear();
        } else {
          inputRef.current?.blur();
        }
      }
      // / to focus search
      if (e.key === '/' && !isFocused && !e.ctrlKey && !e.metaKey) {
        const activeElement = document.activeElement;
        if (!activeElement || (activeElement.tagName !== 'INPUT' && activeElement.tagName !== 'TEXTAREA')) {
          e.preventDefault();
          inputRef.current?.focus();
        }
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [isFocused, searchValue]);

  // Auto focus
  useEffect(() => {
    if (autoFocus && inputRef.current) {
      inputRef.current.focus();
    }
  }, [autoFocus]);

  // Handle filter toggle
  const handleFilterToggle = (filterKey, value) => {
    const updated = { ...activeFilters };
    if (updated[filterKey] === value) {
      delete updated[filterKey];
    } else {
      updated[filterKey] = value;
    }
    setActiveFilters(updated);
    if (onFilterChange) {
      onFilterChange(updated);
    }
  };

  // Get filtered suggestions
  const filteredSuggestions = suggestions.filter(suggestion =>
    typeof suggestion === 'string'
      ? suggestion.toLowerCase().includes(searchValue.toLowerCase())
      : suggestion.label?.toLowerCase().includes(searchValue.toLowerCase())
  );

  // Suggestions dropdown variants
  const dropdownVariants = {
    hidden: { opacity: 0, y: -10, scale: 0.95 },
    visible: {
      opacity: 1,
      y: 0,
      scale: 1,
      transition: {
        type: 'spring',
        damping: 20,
        stiffness: 300,
      },
    },
    exit: {
      opacity: 0,
      y: -10,
      scale: 0.95,
      transition: { duration: 0.2 },
    },
  };

  // Filter drawer variants
  const filterVariants = {
    hidden: { opacity: 0, x: -20 },
    visible: { opacity: 1, x: 0 },
    exit: { opacity: 0, x: -20 },
  };

  return (
    <div ref={containerRef} className={`relative ${className}`}>
      <form onSubmit={handleSearch} className="relative">
        {/* Search Icon */}
        <FaSearch
          className={`
            absolute top-1/2 -translate-y-1/2 
            text-gray-400 dark:text-gray-500
            ${sizes[size].icon}
            pointer-events-none
          `}
        />

        {/* Search Input */}
        <input
          ref={inputRef}
          type="text"
          value={searchValue}
          onChange={handleChange}
          onFocus={() => {
            setIsFocused(true);
            if (searchValue.length > 0) {
              setShowSuggestionsDropdown(true);
            }
          }}
          placeholder={placeholder}
          className={`
            w-full 
            bg-white/90 dark:bg-gray-800/90
            backdrop-blur-sm
            border-2 
            rounded-xl
            ${isFocused
              ? 'border-blue-500 dark:border-blue-400 ring-2 ring-blue-500/20'
              : 'border-gray-200 dark:border-gray-700 hover:border-gray-300 dark:hover:border-gray-600'
            }
            text-gray-900 dark:text-white
            placeholder-gray-500 dark:placeholder-gray-400
            transition-all duration-200
            focus:outline-none
            ${sizes[size].input}
            ${inputClassName}
          `}
          {...props}
        />

        {/* Loading Spinner */}
        {isLoading && (
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
            className={`
              absolute top-1/2 -translate-y-1/2
              ${sizes[size].clear}
            `}
          >
            <div className="w-4 h-4 border-2 border-blue-500 border-t-transparent rounded-full" />
          </motion.div>
        )}

        {/* Clear Button */}
        {searchValue && !isLoading && (
          <motion.button
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.8 }}
            type="button"
            onClick={handleClear}
            className={`
              absolute top-1/2 -translate-y-1/2
              text-gray-400 dark:text-gray-500
              hover:text-gray-600 dark:hover:text-gray-300
              transition-colors duration-200
              ${sizes[size].clear}
            `}
            aria-label="Clear search"
          >
            <FaTimes />
          </motion.button>
        )}

        {/* Filter Button */}
        {showFilters && (
          <button
            type="button"
            onClick={() => setShowFiltersDrawer(!showFiltersDrawer)}
            className={`
  absolute top-1/2 -translate-y-1/2
  ${searchValue || isLoading ? "right-12" : "right-3"}
`}
            aria-label="Toggle filters"
          >
            <FaFilter />
            {Object.keys(activeFilters).length > 0 && (
              <span className="absolute -top-1 -right-1 w-2 h-2 bg-blue-500 rounded-full" />
            )}
          </button>
        )}

        {/* Keyboard shortcut hint */}
        {!isFocused && !searchValue && (
          <span className="
            absolute right-3 top-1/2 -translate-y-1/2
            px-2 py-0.5
            text-xs font-mono
            text-gray-400 dark:text-gray-500
            bg-gray-100 dark:bg-gray-700
            rounded
          ">
            ⌘K
          </span>
        )}
      </form>

      {/* Suggestions Dropdown */}
      <AnimatePresence>
        {showSuggestionsDropdown && (searchValue.length > 0 || recentItems.length > 0) && (
          <motion.div
            variants={dropdownVariants}
            initial="hidden"
            animate="visible"
            exit="exit"
            className="
              absolute top-full left-0 right-0 mt-2
              bg-white/95 dark:bg-gray-800/95
              backdrop-blur-xl
              rounded-xl
              border border-gray-200/50 dark:border-gray-700/50
              shadow-2xl
              overflow-hidden
              z-50
              max-h-80
              overflow-y-auto
              custom-scrollbar
            "
          >
            {/* Recent Searches */}
            {searchValue.length === 0 && recentItems.length > 0 && (
              <div className="p-2">
                <div className="flex items-center gap-2 px-3 py-2 text-xs font-medium text-gray-500 dark:text-gray-400">
                  <FaHistory size={12} />
                  <span>Recent Searches</span>
                </div>
                {recentItems.slice(0, maxRecentSearches).map((item, index) => (
                  <button
                    key={index}
                    onClick={() => handleSuggestionClick(item)}
                    className="
                      w-full px-3 py-2
                      flex items-center gap-2
                      text-sm text-gray-700 dark:text-gray-300
                      hover:bg-gray-100 dark:hover:bg-gray-700
                      rounded-lg
                      transition-colors duration-200
                    "
                  >
                    <FaClock size={12} className="text-gray-400" />
                    <span>{item}</span>
                  </button>
                ))}
              </div>
            )}

            {/* Suggestions */}
            {searchValue.length > 0 && filteredSuggestions.length > 0 && (
              <div className="p-2">
                {filteredSuggestions.map((suggestion, index) => {
                  const label = typeof suggestion === 'string' ? suggestion : suggestion.label;
                  const icon = typeof suggestion === 'string' ? null : suggestion.icon;
                  return (
                    <button
                      key={index}
                      onClick={() => handleSuggestionClick(suggestion)}
                      className="
                        w-full px-3 py-2
                        flex items-center gap-2
                        text-sm text-gray-700 dark:text-gray-300
                        hover:bg-gray-100 dark:hover:bg-gray-700
                        rounded-lg
                        transition-colors duration-200
                      "
                    >
                      {icon || <FaSearch size={12} className="text-gray-400" />}
                      <span>{label}</span>
                      <FaArrowRight size={10} className="ml-auto text-gray-400" />
                    </button>
                  );
                })}
              </div>
            )}

            {/* No results */}
            {searchValue.length > 0 && filteredSuggestions.length === 0 && (
              <div className="px-4 py-3 text-sm text-gray-500 dark:text-gray-400 text-center">
                No suggestions found
              </div>
            )}
          </motion.div>
        )}
      </AnimatePresence>

      {/* Filters Drawer */}
      <AnimatePresence>
        {showFiltersDrawer && showFilters && (
          <motion.div
            variants={filterVariants}
            initial="hidden"
            animate="visible"
            exit="exit"
            className="
              absolute top-full left-0 right-0 mt-2
              bg-white/95 dark:bg-gray-800/95
              backdrop-blur-xl
              rounded-xl
              border border-gray-200/50 dark:border-gray-700/50
              shadow-2xl
              p-4
              z-50
            "
          >
            <div className="space-y-3">
              {filters.map((filter) => (
                <div key={filter.key} className="space-y-1">
                  <label className="text-sm font-medium text-gray-700 dark:text-gray-300">
                    {filter.label}
                  </label>
                  <div className="flex flex-wrap gap-2">
                    {filter.options.map((option) => (
                      <button
                        key={option.value}
                        onClick={() => handleFilterToggle(filter.key, option.value)}
                        className={`
                          px-3 py-1.5
                          text-sm
                          rounded-lg
                          transition-all duration-200
                          ${activeFilters[filter.key] === option.value
                            ? 'bg-blue-600 text-white shadow-lg shadow-blue-500/30'
                            : 'bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-600'
                          }
                        `}
                      >
                        {option.label}
                      </button>
                    ))}
                  </div>
                </div>
              ))}
              {Object.keys(activeFilters).length > 0 && (
                <button
                  onClick={() => {
                    setActiveFilters({});
                    if (onFilterChange) {
                      onFilterChange({});
                    }
                  }}
                  className="
                    text-sm text-blue-600 dark:text-blue-400
                    hover:text-blue-700 dark:hover:text-blue-300
                    transition-colors duration-200
                  "
                >
                  Clear all filters
                </button>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

SearchBar.displayName = 'SearchBar';

export default SearchBar;