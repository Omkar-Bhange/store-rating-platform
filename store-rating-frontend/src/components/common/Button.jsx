import React from 'react';
import { motion } from 'framer-motion';
import { FaSpinner } from 'react-icons/fa';

const Button = ({
  children,
  variant = 'primary',
  size = 'md',
  type = 'button',
  isLoading = false,
  isDisabled = false,
  leftIcon = null,
  rightIcon = null,
  className = '',
  onClick,
  fullWidth = false,
  as = 'button',
  href,
  target,
  rel,
  ...props
}) => {
  // Base styles
  const baseStyles =
    'inline-flex items-center justify-center font-medium transition-all duration-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed';

  // Variant styles
  const variants = {
    primary: `
      bg-gradient-to-r from-blue-600 to-blue-700 
      text-white 
      hover:from-blue-700 hover:to-blue-800 
      shadow-lg shadow-blue-500/30 hover:shadow-blue-500/40 
      focus:ring-blue-500 
      dark:from-blue-500 dark:to-blue-600 
      dark:hover:from-blue-600 dark:hover:to-blue-700
    `,
    secondary: `
      bg-gradient-to-r from-gray-600 to-gray-700 
      text-white 
      hover:from-gray-700 hover:to-gray-800 
      shadow-lg shadow-gray-500/30 hover:shadow-gray-500/40 
      focus:ring-gray-500 
      dark:from-gray-500 dark:to-gray-600 
      dark:hover:from-gray-600 dark:hover:to-gray-700
    `,
    outline: `
      bg-transparent 
      text-blue-600 dark:text-blue-400 
      border-2 border-blue-600 dark:border-blue-400 
      hover:bg-blue-50 dark:hover:bg-blue-950/30 
      focus:ring-blue-500 
      hover:scale-105
    `,
    ghost: `
      bg-transparent 
      text-gray-700 dark:text-gray-300 
      hover:bg-gray-100 dark:hover:bg-gray-800 
      focus:ring-gray-400 
      hover:scale-105
    `,
    danger: `
      bg-gradient-to-r from-red-600 to-red-700 
      text-white 
      hover:from-red-700 hover:to-red-800 
      shadow-lg shadow-red-500/30 hover:shadow-red-500/40 
      focus:ring-red-500 
      dark:from-red-500 dark:to-red-600 
      dark:hover:from-red-600 dark:hover:to-red-700
    `,
    success: `
      bg-gradient-to-r from-green-600 to-green-700 
      text-white 
      hover:from-green-700 hover:to-green-800 
      shadow-lg shadow-green-500/30 hover:shadow-green-500/40 
      focus:ring-green-500 
      dark:from-green-500 dark:to-green-600 
      dark:hover:from-green-600 dark:hover:to-green-700
    `,
    glass: `
      bg-white/20 dark:bg-gray-800/20 
      backdrop-blur-lg 
      text-gray-900 dark:text-white 
      border border-white/30 dark:border-gray-700/30 
      hover:bg-white/30 dark:hover:bg-gray-800/30 
      focus:ring-blue-500 
      hover:scale-105
    `,
  };

  // Size styles
  const sizes = {
    sm: 'px-3 py-1.5 text-sm gap-1.5',
    md: 'px-5 py-2.5 text-base gap-2',
    lg: 'px-7 py-3.5 text-lg gap-2.5',
  };

  // Width styles
  const widthStyles = fullWidth ? 'w-full' : '';

  // Combine all styles
  const combinedClassName = `
    ${baseStyles}
    ${variants[variant] || variants.primary}
    ${sizes[size] || sizes.md}
    ${widthStyles}
    ${className}
  `;

  // Loading spinner animation
  const spinnerVariants = {
    animate: {
      rotate: 360,
      transition: {
        duration: 1,
        repeat: Infinity,
        ease: 'linear',
      },
    },
  };

  // Button content
  const content = (
    <>
      {isLoading && (
        <motion.span
          variants={spinnerVariants}
          animate="animate"
          className="inline-flex"
        >
          <FaSpinner className="text-current" />
        </motion.span>
      )}
      {!isLoading && leftIcon && <span className="inline-flex">{leftIcon}</span>}
      <span className="inline-flex">{children}</span>
      {!isLoading && rightIcon && <span className="inline-flex">{rightIcon}</span>}
    </>
  );

  // If rendering as link
  if (as === 'a') {
    return (
      <motion.a
        href={href}
        target={target}
        rel={rel}
        className={combinedClassName}
        whileHover={{ scale: 1.02 }}
        whileTap={{ scale: 0.98 }}
        onClick={onClick}
        {...props}
      >
        {content}
      </motion.a>
    );
  }

  // Default button rendering
  return (
    <motion.button
      type={type}
      className={combinedClassName}
      disabled={isDisabled || isLoading}
      whileHover={!isDisabled && !isLoading ? { scale: 1.02 } : {}}
      whileTap={!isDisabled && !isLoading ? { scale: 0.98 } : {}}
      onClick={onClick}
      {...props}
    >
      {content}
    </motion.button>
  );
};

Button.displayName = 'Button';

export default Button;