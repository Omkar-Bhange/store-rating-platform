import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FaSpinner } from 'react-icons/fa';

const Loader = ({
  type = 'circular',
  size = 'md',
  color = 'primary',
  label = '',
  labelPosition = 'bottom',
  overlay = false,
  fullPage = false,
  className = '',
  progress = null,
  isVisible = true,
  ...props
}) => {
  // Size configurations
  const sizes = {
    sm: {
      container: 'w-6 h-6',
      dot: 'w-1.5 h-1.5',
      text: 'text-sm',
    },
    md: {
      container: 'w-10 h-10',
      dot: 'w-2.5 h-2.5',
      text: 'text-base',
    },
    lg: {
      container: 'w-14 h-14',
      dot: 'w-3.5 h-3.5',
      text: 'text-lg',
    },
    xl: {
      container: 'w-20 h-20',
      dot: 'w-5 h-5',
      text: 'text-xl',
    },
  };

  // Color configurations
  const colors = {
    primary: 'text-blue-600 dark:text-blue-400',
    secondary: 'text-gray-600 dark:text-gray-400',
    success: 'text-green-600 dark:text-green-400',
    danger: 'text-red-600 dark:text-red-400',
    warning: 'text-yellow-600 dark:text-yellow-400',
    white: 'text-white',
  };

  const currentSize = sizes[size] || sizes.md;
  const currentColor = colors[color] || colors.primary;

  // Circular spinner
  const CircularLoader = () => (
    <motion.div
      className={`relative ${currentSize.container}`}
      animate={{ rotate: 360 }}
      transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
    >
      <FaSpinner className={`w-full h-full ${currentColor}`} />
      {progress !== null && (
        <div className="absolute inset-0 flex items-center justify-center">
          <span className={`text-xs font-semibold ${currentColor}`}>
            {Math.round(progress)}%
          </span>
        </div>
      )}
    </motion.div>
  );

  // Dots loader
  const DotsLoader = () => {
    const dotVariants = {
      initial: { scale: 0, opacity: 0 },
      animate: (i) => ({
        scale: [0, 1, 0],
        opacity: [0, 1, 0],
        transition: {
          duration: 1.2,
          repeat: Infinity,
          delay: i * 0.2,
          ease: 'easeInOut',
        },
      }),
    };

    return (
      <div className="flex items-center gap-2">
        {[0, 1, 2].map((i) => (
          <motion.div
            key={i}
            custom={i}
            initial="initial"
            animate="animate"
            variants={dotVariants}
            className={`rounded-full ${currentSize.dot} ${currentColor} bg-current`}
          />
        ))}
      </div>
    );
  };

  // Pulse loader
  const PulseLoader = () => (
    <motion.div
      className={`${currentSize.container} rounded-full ${currentColor} bg-current`}
      animate={{
        scale: [1, 1.2, 1],
        opacity: [0.5, 1, 0.5],
      }}
      transition={{
        duration: 1.5,
        repeat: Infinity,
        ease: 'easeInOut',
      }}
    />
  );

  // Ripple loader
  const RippleLoader = () => (
    <div className={`relative ${currentSize.container}`}>
      <motion.div
        className={`absolute inset-0 rounded-full border-2 ${currentColor} border-current`}
        animate={{
          scale: [1, 2],
          opacity: [1, 0],
        }}
        transition={{
          duration: 1.5,
          repeat: Infinity,
          ease: 'easeOut',
        }}
      />
      <motion.div
        className={`absolute inset-0 rounded-full border-2 ${currentColor} border-current`}
        animate={{
          scale: [1, 2],
          opacity: [1, 0],
        }}
        transition={{
          duration: 1.5,
          repeat: Infinity,
          ease: 'easeOut',
          delay: 0.75,
        }}
      />
    </div>
  );

  // Skeleton loader
  const SkeletonLoader = () => {
    const lines = Array.from({ length: 4 }, (_, i) => i);
    return (
      <div className="w-full space-y-3">
        {lines.map((i) => (
          <motion.div
            key={i}
            className="h-4 bg-gray-200 dark:bg-gray-700 rounded"
            style={{
              width: `${Math.random() * 40 + 60}%`,
            }}
            animate={{
              opacity: [0.5, 1, 0.5],
            }}
            transition={{
              duration: 1.5,
              repeat: Infinity,
              ease: 'easeInOut',
              delay: i * 0.1,
            }}
          />
        ))}
      </div>
    );
  };

  // Render appropriate loader
  const renderLoader = () => {
    switch (type) {
      case 'dots':
        return <DotsLoader />;
      case 'pulse':
        return <PulseLoader />;
      case 'ripple':
        return <RippleLoader />;
      case 'skeleton':
        return <SkeletonLoader />;
      default:
        return <CircularLoader />;
    }
  };

  // Loader content
  const loaderContent = (
    <div className={`flex flex-col items-center ${className}`}>
      {renderLoader()}
      {label && (
        <motion.p
          initial={{ opacity: 0, y: 5 }}
          animate={{ opacity: 1, y: 0 }}
          className={`
            ${currentSize.text}
            ${currentColor}
            ${labelPosition === 'top' ? 'mb-2 order-first' : 'mt-3 order-last'}
          `}
        >
          {label}
        </motion.p>
      )}
    </div>
  );

  // Overlay or full page wrapper
  if (overlay || fullPage) {
    return (
      <AnimatePresence>
        {isVisible && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className={`
              fixed inset-0 z-50
              flex items-center justify-center
              ${fullPage ? 'bg-white/90 dark:bg-gray-900/90 backdrop-blur-sm' : 'bg-black/30 backdrop-blur-sm'}
            `}
            onClick={(e) => e.stopPropagation()}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              transition={{ type: 'spring', damping: 20 }}
            >
              {loaderContent}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    );
  }

  // Regular loader with visibility control
  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.9 }}
          transition={{ duration: 0.2 }}
          className="inline-flex"
        >
          {loaderContent}
        </motion.div>
      )}
    </AnimatePresence>
  );
};

Loader.displayName = 'Loader';

export default Loader;