import React from 'react';
import { motion } from 'framer-motion';
import { FaSearch, FaStore, FaUsers, FaStar, FaBoxOpen } from 'react-icons/fa';
import Button from './Button';

const EmptyState = ({
  title = 'No data available',
  description = 'There is no data to display at the moment.',
  icon = null,
  illustration = null,
  actionLabel = null,
  onAction = null,
  actionVariant = 'primary',
  size = 'md',
  className = '',
  iconClassName = '',
  titleClassName = '',
  descriptionClassName = '',
  actionClassName = '',
  bordered = false,
  glass = false,
  ...props
}) => {
  // Size configurations
  const sizes = {
    sm: {
      container: 'p-6',
      icon: 'text-4xl',
      title: 'text-base',
      description: 'text-sm',
      spacing: 'gap-3',
    },
    md: {
      container: 'p-8',
      icon: 'text-6xl',
      title: 'text-xl',
      description: 'text-base',
      spacing: 'gap-4',
    },
    lg: {
      container: 'p-12',
      icon: 'text-8xl',
      title: 'text-2xl',
      description: 'text-lg',
      spacing: 'gap-6',
    },
  };

  // Default icons based on common use cases
  const defaultIcons = {
    search: FaSearch,
    store: FaStore,
    users: FaUsers,
    star: FaStar,
    box: FaBoxOpen,
  };

  // Determine which icon to use
  let IconComponent = icon;
  if (typeof icon === 'string' && defaultIcons[icon]) {
    IconComponent = defaultIcons[icon];
  } else if (!icon) {
    IconComponent = defaultIcons.box;
  }

  const currentSize = sizes[size] || sizes.md;

  // Animation variants
  const containerVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { 
      opacity: 1, 
      y: 0,
      transition: {
        duration: 0.5,
        ease: 'easeOut',
        staggerChildren: 0.1,
      },
    },
  };

  const iconVariants = {
    hidden: { scale: 0, rotate: -180 },
    visible: {
      scale: 1,
      rotate: 0,
      transition: {
        type: 'spring',
        damping: 12,
        stiffness: 100,
        delay: 0.1,
      },
    },
  };

  const floatAnimation = {
    y: [0, -10, 0],
    transition: {
      duration: 3,
      repeat: Infinity,
      ease: 'easeInOut',
    },
  };

  const contentVariants = {
    hidden: { opacity: 0, y: 10 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.4,
        delay: 0.2,
      },
    },
  };

  const actionVariants = {
    hidden: { opacity: 0, scale: 0.8 },
    visible: {
      opacity: 1,
      scale: 1,
      transition: {
        type: 'spring',
        damping: 15,
        stiffness: 120,
        delay: 0.3,
      },
    },
  };

  // Render illustration if provided
  const renderIllustration = () => {
    if (!illustration) return null;

    if (typeof illustration === 'string') {
      // If it's a URL or SVG string
      if (illustration.startsWith('<svg')) {
        return (
          <div 
            className="w-32 h-32 md:w-48 md:h-48"
            dangerouslySetInnerHTML={{ __html: illustration }}
          />
        );
      }
      // If it's an image URL
      return (
        <img 
          src={illustration} 
          alt="Empty state illustration" 
          className="w-32 h-32 md:w-48 md:h-48 object-contain"
        />
      );
    }

    // If it's a React component
    return illustration;
  };

  return (
    <motion.div
      variants={containerVariants}
      initial="hidden"
      animate="visible"
      className={`
        flex flex-col items-center justify-center text-center
        ${currentSize.container}
        ${currentSize.spacing}
        ${bordered ? 'border-2 border-dashed border-gray-300 dark:border-gray-700 rounded-2xl' : ''}
        ${glass ? 'bg-white/20 dark:bg-gray-800/20 backdrop-blur-xl rounded-2xl border border-white/30 dark:border-gray-700/30' : ''}
        ${className}
      `}
      {...props}
    >
      {/* Icon or Illustration */}
      <div className="relative">
        {renderIllustration() || (
          <motion.div
            variants={iconVariants}
            animate="visible"
            className={`
              ${currentSize.icon}
              ${iconClassName}
              text-gray-300 dark:text-gray-600
              transition-colors duration-200
            `}
          >
            {IconComponent && (
              <motion.div
                animate={floatAnimation}
                className="relative"
              >
                <IconComponent />
                {/* Decorative circle behind icon */}
                <div className="
                  absolute -inset-4
                  rounded-full
                  bg-gradient-to-br from-blue-100/30 to-purple-100/30 
                  dark:from-blue-900/20 dark:to-purple-900/20
                  -z-10
                  blur-sm
                " />
              </motion.div>
            )}
          </motion.div>
        )}
      </div>

      {/* Title */}
      <motion.h3
        variants={contentVariants}
        className={`
          font-semibold
          text-gray-900 dark:text-white
          ${currentSize.title}
          ${titleClassName}
        `}
      >
        {title}
      </motion.h3>

      {/* Description */}
      {description && (
        <motion.p
          variants={contentVariants}
          className={`
            text-gray-500 dark:text-gray-400
            max-w-sm
            ${currentSize.description}
            ${descriptionClassName}
          `}
        >
          {description}
        </motion.p>
      )}

      {/* Action Button */}
      {actionLabel && onAction && (
        <motion.div
          variants={actionVariants}
          className={`mt-2 ${actionClassName}`}
        >
          <Button
            variant={actionVariant}
            size={size === 'sm' ? 'sm' : size === 'lg' ? 'lg' : 'md'}
            onClick={onAction}
            className="min-w-[140px]"
          >
            {actionLabel}
          </Button>
        </motion.div>
      )}
    </motion.div>
  );
};

EmptyState.displayName = 'EmptyState';

export default EmptyState;