import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FaEye, FaEyeSlash, FaExclamationCircle } from 'react-icons/fa';

const Input = ({
  label,
  name,
  type = 'text',
  value,
  onChange,
  onBlur,
  error,
  touched,
  placeholder = '',
  required = false,
  disabled = false,
  readOnly = false,
  className = '',
  containerClassName = '',
  labelClassName = '',
  icon = null,
  iconPosition = 'left',
  maxLength,
  showCharCount = false,
  rows = 3,
  autoResize = false,
  ...props
}) => {
  const [showPassword, setShowPassword] = useState(false);
  const [isFocused, setIsFocused] = useState(false);
  const [charCount, setCharCount] = useState(0);
  const textareaRef = useRef(null);

  // Determine input type based on showPassword state
  const inputType = type === 'password' && showPassword ? 'text' : type;

  // Handle character count
  useEffect(() => {
    if (value && typeof value === 'string') {
      setCharCount(value.length);
    } else {
      setCharCount(0);
    }
  }, [value]);

  // Auto-resize textarea
  useEffect(() => {
    if (autoResize && textareaRef.current && type === 'textarea') {
      textareaRef.current.style.height = 'auto';
      textareaRef.current.style.height = `${textareaRef.current.scrollHeight}px`;
    }
  }, [value, autoResize, type]);

  // Base input styles
  const baseInputStyles = `
    w-full px-4 py-2.5 
    bg-white/50 dark:bg-gray-800/50 
    backdrop-blur-sm
    border-2 
    rounded-lg 
    text-gray-900 dark:text-white
    placeholder-gray-500 dark:placeholder-gray-400
    transition-all duration-200
    focus:outline-none
    disabled:opacity-60 disabled:cursor-not-allowed
    read-only:opacity-70 read-only:cursor-default
  `;

  // State-based styles
  const stateStyles = error && touched
    ? 'border-red-500 dark:border-red-400 focus:ring-2 focus:ring-red-500/50 focus:border-red-500'
    : isFocused
    ? 'border-blue-500 dark:border-blue-400 focus:ring-2 focus:ring-blue-500/50 focus:border-blue-500'
    : 'border-gray-300 dark:border-gray-600 hover:border-gray-400 dark:hover:border-gray-500';

  // Icon padding styles
  const iconPadding = icon ? (iconPosition === 'left' ? 'pl-11' : 'pr-11') : '';
  const passwordPadding = type === 'password' ? 'pr-11' : '';

  // Combine input styles
  const inputStyles = `
    ${baseInputStyles}
    ${stateStyles}
    ${iconPadding}
    ${passwordPadding}
    ${className}
  `;

  // Textarea specific styles
  const textareaStyles = type === 'textarea' ? 'resize-none min-h-[80px]' : '';

  // Error animation variants
  const errorVariants = {
    initial: { opacity: 0, y: -10, height: 0 },
    animate: { opacity: 1, y: 0, height: 'auto' },
    exit: { opacity: 0, y: -10, height: 0 },
  };

  // Label animation variants
  const labelVariants = {
    initial: { opacity: 0, y: -5 },
    animate: { opacity: 1, y: 0 },
  };

  // Handle input change
  const handleChange = (e) => {
    const newValue = e.target.value;
    if (maxLength && newValue.length > maxLength) return;
    if (onChange) {
      onChange(e);
    }
  };

  // Toggle password visibility
  const togglePasswordVisibility = () => {
    setShowPassword(!showPassword);
  };

  // Render input element
  const renderInput = () => {
   const commonProps = {
  id: name,
  name,
  onChange: handleChange,
  onBlur: (e) => {
    setIsFocused(false);
    if (onBlur) onBlur(e);
  },
  onFocus: () => setIsFocused(true),
  placeholder,
  disabled,
  readOnly,
  required,
  maxLength,
  ...(value !== undefined ? { value } : {}),
  ...props,
};

    if (type === 'textarea') {
      return (
        <textarea
          ref={textareaRef}
          rows={rows}
          className={`${inputStyles} ${textareaStyles}`}
          {...commonProps}
        />
      );
    }

    if (type === 'password') {
      return (
        <div className="relative w-full">
          <input
            type={inputType}
            className={inputStyles}
            {...commonProps}
          />
          <button
            type="button"
            onClick={togglePasswordVisibility}
            className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-300 transition-colors duration-200 focus:outline-none"
            tabIndex={-1}
            aria-label={showPassword ? 'Hide password' : 'Show password'}
          >
            {showPassword ? <FaEyeSlash size={18} /> : <FaEye size={18} />}
          </button>
        </div>
      );
    }

    return (
      <div className="relative w-full">
        {icon && iconPosition === 'left' && (
          <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500 dark:text-gray-400">
            {icon}
          </span>
        )}
        <input type={type} className={inputStyles} {...commonProps} />
        {icon && iconPosition === 'right' && (
          <span className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 dark:text-gray-400">
            {icon}
          </span>
        )}
      </div>
    );
  };

  return (
    <motion.div
      className={`w-full ${containerClassName}`}
      initial="initial"
      animate="animate"
      exit="exit"
    >
      {/* Label */}
      {label && (
        <motion.label
          variants={labelVariants}
          htmlFor={name}
          className={`
            block text-sm font-medium mb-1.5
            text-gray-700 dark:text-gray-300
            ${labelClassName}
          `}
        >
          {label}
          {required && (
            <span className="ml-1 text-red-500 dark:text-red-400" aria-hidden="true">
              *
            </span>
          )}
        </motion.label>
      )}

      {/* Input wrapper */}
      <div className="relative">
        {renderInput()}

        {/* Error icon */}
        {error && touched && (
          <div className="absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none">
            <FaExclamationCircle className="text-red-500 dark:text-red-400" size={18} />
          </div>
        )}

        {/* Character counter */}
        {showCharCount && maxLength && (
          <div className="absolute bottom-1 right-3 text-xs text-gray-500 dark:text-gray-400 pointer-events-none">
            {charCount}/{maxLength}
          </div>
        )}
      </div>

      {/* Error message */}
      <AnimatePresence>
        {error && touched && (
          <motion.div
            variants={errorVariants}
            initial="initial"
            animate="animate"
            exit="exit"
            transition={{ duration: 0.2 }}
            className="mt-1.5"
          >
            <p
              id={`${name}-error`}
              className="text-sm text-red-500 dark:text-red-400 flex items-center gap-1"
              role="alert"
            >
              <span className="inline-block w-1 h-1 rounded-full bg-red-500 dark:bg-red-400" />
              {error}
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
};

Input.displayName = 'Input';

export default Input;