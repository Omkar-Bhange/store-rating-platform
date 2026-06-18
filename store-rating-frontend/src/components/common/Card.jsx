import React from 'react';
import { motion } from 'framer-motion';
import { FaSpinner } from 'react-icons/fa';

const Card = ({
  children,
  variant = 'default',
  size = 'md',
  className = '',
  headerClassName = '',
  bodyClassName = '',
  footerClassName = '',
  header = null,
  footer = null,
  icon = null,
  badge = null,
  onClick = null,
  isLoading = false,
  isHoverable = false,
  isClickable = false,
  padding = true,
  ...props
}) => {
  // Variant styles
  const variants = {
    default: `
      bg-white dark:bg-gray-800
      shadow-sm hover:shadow-md
      border border-gray-200/50 dark:border-gray-700/50
    `,
    glass: `
      bg-white/20 dark:bg-gray-800/20
      backdrop-blur-xl
      border border-white/30 dark:border-gray-700/30
      shadow-lg
    `,
    bordered: `
      bg-white dark:bg-gray-800
      border-2 border-gray-200 dark:border-gray-700
      shadow-none
    `,
    elevated: `
      bg-white dark:bg-gray-800
      shadow-xl hover:shadow-2xl
      border border-gray-100/50 dark:border-gray-700/50
    `,
    gradient: `
      bg-gradient-to-br from-blue-50 to-indigo-50 dark:from-gray-800 dark:to-gray-900
      border border-gray-200/50 dark:border-gray-700/50
      shadow-lg
    `,
  };

  // Size padding styles
  const sizes = {
    sm: 'p-3',
    md: 'p-5',
    lg: 'p-7',
  };

  // Hover styles
  const hoverStyles = isHoverable || isClickable
    ? 'hover:scale-[1.02] hover:shadow-xl transition-all duration-300'
    : '';

  // Clickable styles
  const clickableStyles = isClickable
    ? 'cursor-pointer hover:ring-2 hover:ring-blue-500/50 active:scale-[0.98]'
    : '';

  // Loading overlay
  const loadingOverlay = isLoading && (
    <div className="absolute inset-0 bg-white/70 dark:bg-gray-900/70 backdrop-blur-sm rounded-xl flex items-center justify-center z-10">
      <motion.div
        animate={{ rotate: 360 }}
        transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
      >
        <FaSpinner className="text-blue-500 dark:text-blue-400 text-3xl" />
      </motion.div>
    </div>
  );

  // Combine all styles
  const cardStyles = `
    relative
    rounded-xl
    overflow-hidden
    ${variants[variant] || variants.default}
    ${padding ? sizes[size] || sizes.md : ''}
    ${hoverStyles}
    ${clickableStyles}
    ${className}
  `;

  // Header styles
  const headerStyles = `
    flex items-center justify-between
    mb-3
    ${headerClassName}
  `;

  // Body styles
  const bodyStyles = `
    ${bodyClassName}
  `;

  // Footer styles
  const footerStyles = `
    mt-3
    pt-3
    border-t border-gray-200/50 dark:border-gray-700/50
    ${footerClassName}
  `;

  // Ripple effect for clickable cards
  const RippleEffect = ({ event }) => {
    const rippleContainer = event.currentTarget;
    const rect = rippleContainer.getBoundingClientRect();
    const size = Math.max(rect.width, rect.height);
    const x = event.clientX - rect.left - size / 2;
    const y = event.clientY - rect.top - size / 2;

    return (
      <span
        className="absolute rounded-full bg-blue-500/30 dark:bg-blue-400/30 animate-ripple pointer-events-none"
        style={{
          width: size,
          height: size,
          left: x,
          top: y,
        }}
      />
    );
  };

  // Handle click with ripple
  const handleClick = (e) => {
    if (isClickable && onClick) {
      // Create ripple
      const ripple = document.createElement('span');
      const rect = e.currentTarget.getBoundingClientRect();
      const size = Math.max(rect.width, rect.height);
      const x = e.clientX - rect.left - size / 2;
      const y = e.clientY - rect.top - size / 2;
      
      ripple.className = 'absolute rounded-full bg-blue-500/30 dark:bg-blue-400/30 pointer-events-none';
      ripple.style.width = `${size}px`;
      ripple.style.height = `${size}px`;
      ripple.style.left = `${x}px`;
      ripple.style.top = `${y}px`;
      ripple.style.animation = 'ripple 0.6s ease-out forwards';
      
      e.currentTarget.appendChild(ripple);
      setTimeout(() => ripple.remove(), 600);
      
      onClick(e);
    } else if (onClick) {
      onClick(e);
    }
  };

  // Animation variants
  const cardVariants = {
    initial: { opacity: 0, y: 20 },
    animate: { 
      opacity: 1, 
      y: 0,
      transition: {
        duration: 0.3,
        ease: 'easeOut',
      },
    },
    hover: isHoverable ? {
      y: -4,
      transition: {
        duration: 0.2,
        ease: 'easeOut',
      },
    } : {},
  };

  return (
    <motion.div
      className={cardStyles}
      variants={cardVariants}
      initial="initial"
      animate="animate"
      whileHover={isHoverable ? 'hover' : undefined}
      onClick={handleClick}
      role={isClickable ? 'button' : undefined}
      tabIndex={isClickable ? 0 : undefined}
      onKeyDown={(e) => {
        if (isClickable && (e.key === 'Enter' || e.key === ' ') && onClick) {
          e.preventDefault();
          onClick(e);
        }
      }}
      {...props}
    >
      {loadingOverlay}

      {/* Header */}
      {header && (
        <div className={headerStyles}>
         <div className="flex items-center gap-2">
  {icon && (
    <span className="text-blue-500 dark:text-blue-400">
      {icon}
    </span>
  )}
  {typeof header === "string" ? (
    <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
      {header}
    </h3>
  ) : (
    header
  )}
</div>
          {badge && (
            <span className="
              px-2.5 py-0.5
              text-xs font-medium
              bg-blue-100 dark:bg-blue-900/50
              text-blue-700 dark:text-blue-300
              rounded-full
            ">
              {badge}
            </span>
          )}
        </div>
      )}

      {/* Body */}
      <div className={bodyStyles}>
        {children}
      </div>

      {/* Footer */}
      {footer && (
        <div className={footerStyles}>
          {footer}
        </div>
      )}
    </motion.div>
  );
};

Card.displayName = 'Card';

export default Card;