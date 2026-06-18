import React from 'react';
import { motion } from 'framer-motion';
import { 
  FaExclamationCircle, 
  FaExclamationTriangle, 
  FaInfoCircle,
  FaFrown,
  FaWifi,
  FaServer,
  FaLock,
  FaSync 
} from 'react-icons/fa';
import Button from './Button';

const ErrorState = ({
  title = 'Something went wrong',
  description = 'We encountered an error while processing your request. Please try again.',
  variant = 'error',
  errorCode = null,
  icon = null,
  onRetry = null,
  retryLabel = 'Try Again',
  isLoading = false,
  size = 'md',
  className = '',
  iconClassName = '',
  titleClassName = '',
  descriptionClassName = '',
  actionClassName = '',
  bordered = false,
  glass = false,
  showRetry = true,
  actions = null,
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
      code: 'text-xs',
    },
    md: {
      container: 'p-8',
      icon: 'text-6xl',
      title: 'text-xl',
      description: 'text-base',
      spacing: 'gap-4',
      code: 'text-sm',
    },
    lg: {
      container: 'p-12',
      icon: 'text-8xl',
      title: 'text-2xl',
      description: 'text-lg',
      spacing: 'gap-6',
      code: 'text-base',
    },
  };

  // Variant configurations
  const variants = {
    error: {
      icon: FaExclamationCircle,
      color: 'text-red-500 dark:text-red-400',
      bgColor: 'bg-red-50/50 dark:bg-red-900/10',
      borderColor: 'border-red-200 dark:border-red-800',
      iconBg: 'bg-red-100 dark:bg-red-900/20',
      buttonVariant: 'danger',
    },
    warning: {
      icon: FaExclamationTriangle,
      color: 'text-yellow-500 dark:text-yellow-400',
      bgColor: 'bg-yellow-50/50 dark:bg-yellow-900/10',
      borderColor: 'border-yellow-200 dark:border-yellow-800',
      iconBg: 'bg-yellow-100 dark:bg-yellow-900/20',
      buttonVariant: 'warning',
    },
    info: {
      icon: FaInfoCircle,
      color: 'text-blue-500 dark:text-blue-400',
      bgColor: 'bg-blue-50/50 dark:bg-blue-900/10',
      borderColor: 'border-blue-200 dark:border-blue-800',
      iconBg: 'bg-blue-100 dark:bg-blue-900/20',
      buttonVariant: 'primary',
    },
    '404': {
      icon: FaFrown,
      color: 'text-gray-500 dark:text-gray-400',
      bgColor: 'bg-gray-50/50 dark:bg-gray-900/10',
      borderColor: 'border-gray-200 dark:border-gray-700',
      iconBg: 'bg-gray-100 dark:bg-gray-800/20',
      buttonVariant: 'primary',
    },
    network: {
      icon: FaWifi,
      color: 'text-orange-500 dark:text-orange-400',
      bgColor: 'bg-orange-50/50 dark:bg-orange-900/10',
      borderColor: 'border-orange-200 dark:border-orange-800',
      iconBg: 'bg-orange-100 dark:bg-orange-900/20',
      buttonVariant: 'warning',
    },
    server: {
      icon: FaServer,
      color: 'text-purple-500 dark:text-purple-400',
      bgColor: 'bg-purple-50/50 dark:bg-purple-900/10',
      borderColor: 'border-purple-200 dark:border-purple-800',
      iconBg: 'bg-purple-100 dark:bg-purple-900/20',
      buttonVariant: 'primary',
    },
    permission: {
      icon: FaLock,
      color: 'text-red-500 dark:text-red-400',
      bgColor: 'bg-red-50/50 dark:bg-red-900/10',
      borderColor: 'border-red-200 dark:border-red-800',
      iconBg: 'bg-red-100 dark:bg-red-900/20',
      buttonVariant: 'danger',
    },
  };

  const currentVariant = variants[variant] || variants.error;
  const IconComponent = icon || currentVariant.icon;

  // Error messages for common error codes
  const errorMessages = {
    400: 'Bad Request',
    401: 'Unauthorized',
    403: 'Forbidden',
    404: 'Not Found',
    408: 'Request Timeout',
    429: 'Too Many Requests',
    500: 'Internal Server Error',
    502: 'Bad Gateway',
    503: 'Service Unavailable',
    504: 'Gateway Timeout',
  };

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

  const shakeAnimation = {
    x: [0, -10, 10, -10, 10, 0],
    transition: {
      duration: 0.6,
      delay: 0.3,
    },
  };

  const floatAnimation = {
    y: [0, -8, 0],
    transition: {
      duration: 2.5,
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

  // Get error display code
  const displayErrorCode = errorCode || (variant === '404' ? '404' : null);

  return (
    <motion.div
      variants={containerVariants}
      initial="hidden"
      animate="visible"
      className={`
        flex flex-col items-center justify-center text-center
        ${currentSize.container}
        ${currentSize.spacing}
        ${currentVariant.bgColor}
        ${bordered ? `border-2 ${currentVariant.borderColor} rounded-2xl` : ''}
        ${glass ? 'bg-white/20 dark:bg-gray-800/20 backdrop-blur-xl rounded-2xl border border-white/30 dark:border-gray-700/30' : ''}
        ${className}
      `}
      {...props}
    >
      {/* Icon */}
      <motion.div
        variants={iconVariants}
        animate="visible"
        className="relative"
      >
        <motion.div
          animate={[floatAnimation, shakeAnimation]}
          className={`
            ${currentSize.icon}
            ${currentVariant.color}
            ${iconClassName}
            transition-colors duration-200
          `}
        >
          <div className="relative">
            <IconComponent />
            {/* Decorative circle behind icon */}
            <div className={`
              absolute -inset-4
              rounded-full
              ${currentVariant.iconBg}
              -z-10
              blur-sm
            `} />
          </div>
        </motion.div>
      </motion.div>

      {/* Error Code */}
      {displayErrorCode && (
        <motion.div
          variants={contentVariants}
          className={`
            px-3 py-1
            rounded-full
            bg-gray-100 dark:bg-gray-800
            text-gray-600 dark:text-gray-400
            font-mono font-medium
            ${currentSize.code}
          `}
        >
          Error {displayErrorCode}
          {errorMessages[displayErrorCode] && (
            <span className="ml-2 font-normal text-gray-500 dark:text-gray-500">
              - {errorMessages[displayErrorCode]}
            </span>
          )}
        </motion.div>
      )}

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

      {/* Actions */}
      {(showRetry || actions) && (
        <motion.div
          variants={actionVariants}
          className={`
            flex flex-col sm:flex-row items-center gap-3
            mt-2
            ${actionClassName}
          `}
        >
          {showRetry && onRetry && (
            <Button
              variant={currentVariant.buttonVariant}
              size={size === 'sm' ? 'sm' : size === 'lg' ? 'lg' : 'md'}
              onClick={onRetry}
              isLoading={isLoading}
              disabled={isLoading}
              leftIcon={<FaSync className={isLoading ? 'animate-spin' : ''} />}
              className="min-w-[140px]"
            >
              {isLoading ? 'Retrying...' : retryLabel}
            </Button>
          )}

          {/* Custom actions */}
          {actions && actions.map((action, index) => (
            <Button
              key={index}
              variant={action.variant || 'outline'}
              size={size === 'sm' ? 'sm' : size === 'lg' ? 'lg' : 'md'}
              onClick={action.onClick}
              disabled={action.disabled || false}
              isLoading={action.isLoading || false}
              className={action.className || ''}
            >
              {action.label}
            </Button>
          ))}
        </motion.div>
      )}
    </motion.div>
  );
};

ErrorState.displayName = 'ErrorState';

export default ErrorState;