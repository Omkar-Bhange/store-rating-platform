import React, { useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  FaExclamationTriangle, 
  FaExclamationCircle, 
  FaCheckCircle, 
  FaInfoCircle,
  FaTimes 
} from 'react-icons/fa';
import { createPortal } from 'react-dom';
import Button from './Button';

const ConfirmDialog = ({
  isOpen = false,
  onClose = null,
  onConfirm = null,
  title = 'Confirm Action',
  message = 'Are you sure you want to proceed?',
  variant = 'warning',
  confirmLabel = 'Confirm',
  cancelLabel = 'Cancel',
  confirmButtonVariant = 'danger',
  isLoading = false,
  icon = null,
  className = '',
  showCloseButton = true,
  closeOnBackdropClick = true,
  closeOnEsc = true,
  ...props
}) => {
  const confirmButtonRef = useRef(null);
  const cancelButtonRef = useRef(null);
  const dialogRef = useRef(null);
  const previousFocusRef = useRef(null);

  // Variant configurations
  const variants = {
    danger: {
      icon: FaExclamationCircle,
      color: 'text-red-500 dark:text-red-400',
      bgColor: 'bg-red-100 dark:bg-red-900/20',
      borderColor: 'border-red-200 dark:border-red-800',
      confirmVariant: 'danger',
    },
    warning: {
      icon: FaExclamationTriangle,
      color: 'text-yellow-500 dark:text-yellow-400',
      bgColor: 'bg-yellow-100 dark:bg-yellow-900/20',
      borderColor: 'border-yellow-200 dark:border-yellow-800',
      confirmVariant: 'warning',
    },
    success: {
      icon: FaCheckCircle,
      color: 'text-green-500 dark:text-green-400',
      bgColor: 'bg-green-100 dark:bg-green-900/20',
      borderColor: 'border-green-200 dark:border-green-800',
      confirmVariant: 'success',
    },
    info: {
      icon: FaInfoCircle,
      color: 'text-blue-500 dark:text-blue-400',
      bgColor: 'bg-blue-100 dark:bg-blue-900/20',
      borderColor: 'border-blue-200 dark:border-blue-800',
      confirmVariant: 'primary',
    },
  };

  const currentVariant = variants[variant] || variants.warning;
  const IconComponent = icon || currentVariant.icon;

  // Handle ESC key
  useEffect(() => {
    const handleEsc = (event) => {
      if (closeOnEsc && event.key === 'Escape' && isOpen) {
        handleClose();
      }
    };

    if (isOpen) {
      document.addEventListener('keydown', handleEsc);
      // Store current focused element
      previousFocusRef.current = document.activeElement;
      // Focus the confirm button after a delay
      setTimeout(() => {
        if (confirmButtonRef.current) {
          confirmButtonRef.current.focus();
        } else if (dialogRef.current) {
          dialogRef.current.focus();
        }
      }, 100);
      // Prevent body scroll
      document.body.style.overflow = 'hidden';
    }

    return () => {
      document.removeEventListener('keydown', handleEsc);
      // Restore focus
      if (previousFocusRef.current) {
        previousFocusRef.current.focus();
      }
      // Restore body scroll
      document.body.style.overflow = '';
    };
  }, [isOpen, closeOnEsc]);

  // Handle backdrop click
  const handleBackdropClick = (e) => {
    if (closeOnBackdropClick && e.target === e.currentTarget) {
      handleClose();
    }
  };

  // Handle close
  const handleClose = () => {
    if (!isLoading && onClose) {
      onClose();
    }
  };

  // Handle confirm
  const handleConfirm = () => {
    if (!isLoading && onConfirm) {
      onConfirm();
    }
  };

  // Handle keyboard events for Enter key
  const handleKeyDown = (e) => {
    if (e.key === 'Enter' && !isLoading) {
      handleConfirm();
    }
  };

  // Animation variants
  const backdropVariants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1 },
  };

  const dialogVariants = {
    hidden: {
      opacity: 0,
      scale: 0.9,
      y: 20,
      transition: { duration: 0.2 },
    },
    visible: {
      opacity: 1,
      scale: 1,
      y: 0,
      transition: {
        type: 'spring',
        damping: 25,
        stiffness: 300,
      },
    },
    exit: {
      opacity: 0,
      scale: 0.9,
      y: 20,
      transition: { duration: 0.2 },
    },
  };

  // If dialog is not open, don't render
  if (!isOpen) return null;

  // Dialog content
  const dialogContent = (
    <AnimatePresence mode="wait">
      <motion.div
        className="fixed inset-0 z-50 flex items-center justify-center p-4"
        initial="hidden"
        animate="visible"
        exit="hidden"
        variants={backdropVariants}
        onClick={handleBackdropClick}
        role="dialog"
        aria-modal="true"
        aria-labelledby="confirm-dialog-title"
        aria-describedby="confirm-dialog-message"
      >
        {/* Backdrop with glassmorphism */}
        <div className="absolute inset-0 bg-black/50 dark:bg-black/70 backdrop-blur-sm" />

        {/* Dialog Container */}
        <motion.div
          ref={dialogRef}
          className={`
            relative
            w-full
            max-w-md
            bg-white/95 dark:bg-gray-900/95
            backdrop-blur-xl
            rounded-2xl
            shadow-2xl
            border border-white/20 dark:border-gray-700/30
            overflow-hidden
            ${className}
          `}
          variants={dialogVariants}
          initial="hidden"
          animate="visible"
          exit="exit"
          tabIndex={-1}
          onKeyDown={handleKeyDown}
        >
          {/* Close button */}
          {showCloseButton && (
            <button
              onClick={handleClose}
              className="
                absolute top-4 right-4
                p-1.5
                rounded-lg
                text-gray-400 dark:text-gray-500
                hover:text-gray-600 dark:hover:text-gray-300
                hover:bg-gray-100 dark:hover:bg-gray-800
                transition-colors duration-200
                focus:outline-none focus:ring-2 focus:ring-blue-500
                z-10
              "
              aria-label="Close dialog"
              disabled={isLoading}
            >
              <FaTimes size={18} />
            </button>
          )}

          {/* Content */}
          <div className="p-6">
            {/* Icon */}
            <div className="flex items-center justify-center mb-4">
              <div className={`
                p-3
                rounded-full
                ${currentVariant.bgColor}
                ${currentVariant.color}
                border-2 ${currentVariant.borderColor}
              `}>
                <IconComponent size={32} />
              </div>
            </div>

            {/* Title */}
            <h3
              id="confirm-dialog-title"
              className="
                text-xl font-semibold
                text-center
                text-gray-900 dark:text-white
                mb-2
              "
            >
              {title}
            </h3>

            {/* Message */}
            <p
              id="confirm-dialog-message"
              className="
                text-center
                text-gray-600 dark:text-gray-400
                leading-relaxed
              "
            >
              {message}
            </p>
          </div>

          {/* Actions */}
          <div className="
            px-6 py-4
            bg-gray-50/50 dark:bg-gray-800/30
            border-t border-gray-200/50 dark:border-gray-700/50
            flex flex-col sm:flex-row items-center justify-end gap-3
          ">
            <Button
              ref={cancelButtonRef}
              variant="ghost"
              size="md"
              onClick={handleClose}
              disabled={isLoading}
              className="w-full sm:w-auto"
            >
              {cancelLabel}
            </Button>
            <Button
              ref={confirmButtonRef}
              variant={confirmButtonVariant || currentVariant.confirmVariant}
              size="md"
              onClick={handleConfirm}
              isLoading={isLoading}
              disabled={isLoading}
              className="w-full sm:w-auto"
            >
              {isLoading ? 'Processing...' : confirmLabel}
            </Button>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );

  // Use createPortal to render dialog at root level
  return createPortal(dialogContent, document.body);
};

ConfirmDialog.displayName = 'ConfirmDialog';

export default ConfirmDialog;