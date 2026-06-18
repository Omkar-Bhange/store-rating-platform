import React, { useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FaTimes } from 'react-icons/fa';
import { createPortal } from 'react-dom';

const Modal = ({
  isOpen,
  onClose,
  title,
  children,
  size = 'md',
  showCloseButton = true,
  closeOnBackdropClick = true,
  closeOnEsc = true,
  className = '',
  headerClassName = '',
  bodyClassName = '',
  footerClassName = '',
  footer = null,
  initialFocusRef = null,
}) => {
  const modalRef = useRef(null);
  const previousFocusRef = useRef(null);

  // Size configurations
  const sizes = {
    sm: 'max-w-md',
    md: 'max-w-lg',
    lg: 'max-w-2xl',
    xl: 'max-w-4xl',
    full: 'max-w-[90vw] max-h-[90vh]',
  };

  // Handle ESC key
  useEffect(() => {
    const handleEsc = (event) => {
      if (closeOnEsc && event.key === 'Escape' && isOpen) {
        onClose();
      }
    };

    if (isOpen) {
      document.addEventListener('keydown', handleEsc);
      // Store current focused element
      previousFocusRef.current = document.activeElement;
      // Focus the modal
      setTimeout(() => {
        if (initialFocusRef?.current) {
          initialFocusRef.current.focus();
        } else if (modalRef.current) {
          modalRef.current.focus();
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
  }, [isOpen, onClose, closeOnEsc, initialFocusRef]);

  // Handle backdrop click
  const handleBackdropClick = (e) => {
    if (closeOnBackdropClick && e.target === e.currentTarget) {
      onClose();
    }
  };

  // Animation variants
  const backdropVariants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1 },
  };

  const modalVariants = {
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

  // If modal is not open, don't render
  if (!isOpen) return null;

  // Modal content
  const modalContent = (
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
        aria-labelledby={title ? 'modal-title' : undefined}
      >
        {/* Backdrop with glassmorphism */}
        <div className="absolute inset-0 bg-black/50 dark:bg-black/70 backdrop-blur-sm" />

        {/* Modal Container */}
        <motion.div
          ref={modalRef}
          className={`
            relative
            w-full
            ${sizes[size] || sizes.md}
            max-h-[90vh]
            bg-white/95 dark:bg-gray-900/95
            backdrop-blur-xl
            rounded-2xl
            shadow-2xl
            border border-white/20 dark:border-gray-700/30
            overflow-hidden
            flex flex-col
            ${className}
          `}
          variants={modalVariants}
          initial="hidden"
          animate="visible"
          exit="exit"
          tabIndex={-1}
          role="dialog"
        >
          {/* Header */}
          {(title || showCloseButton) && (
            <div
              className={`
                flex items-center justify-between
                px-6 py-4
                border-b border-gray-200/50 dark:border-gray-700/50
                ${headerClassName}
              `}
            >
              {title && (
                <h2
                  id="modal-title"
                  className="
                    text-xl font-semibold
                    text-gray-900 dark:text-white
                    truncate
                  "
                >
                  {title}
                </h2>
              )}
              {showCloseButton && (
                <button
                  onClick={onClose}
                  className="
                    p-2
                    rounded-lg
                    text-gray-500 dark:text-gray-400
                    hover:text-gray-700 dark:hover:text-white
                    hover:bg-gray-100/50 dark:hover:bg-gray-800/50
                    transition-colors duration-200
                    focus:outline-none focus:ring-2 focus:ring-blue-500
                  "
                  aria-label="Close modal"
                >
                  <FaTimes size={20} />
                </button>
              )}
            </div>
          )}

          {/* Body */}
          <div
            className={`
              flex-1
              overflow-y-auto
              px-6 py-4
              custom-scrollbar
              ${bodyClassName}
            `}
          >
            {children}
          </div>

          {/* Footer */}
          {footer && (
            <div
              className={`
                px-6 py-4
                border-t border-gray-200/50 dark:border-gray-700/50
                flex items-center justify-end gap-3
                ${footerClassName}
              `}
            >
              {footer}
            </div>
          )}
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );

  // Use createPortal to render modal at root level
  return createPortal(modalContent, document.body);
};

Modal.displayName = 'Modal';

export default Modal;