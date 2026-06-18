import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FaHome, FaSignInAlt, FaSearch, FaExclamationTriangle } from 'react-icons/fa';
import Button from '../components/common/Button';

const NotFound = () => {
  const navigate = useNavigate();

  // Animation variants
  const containerVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.5,
        staggerChildren: 0.1,
        delayChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 10 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.3 },
    },
  };

  const floatingVariants = {
    initial: { y: 0 },
    animate: {
      y: [0, -15, 0],
      transition: {
        duration: 3,
        repeat: Infinity,
        ease: 'easeInOut',
      },
    },
  };

  const numberVariants = {
    hidden: { scale: 0, rotate: -180 },
    visible: {
      scale: 1,
      rotate: 0,
      transition: {
        type: 'spring',
        damping: 12,
        stiffness: 100,
        delay: 0.3,
      },
    },
  };

  const pulseVariants = {
    animate: {
      scale: [1, 1.05, 1],
      opacity: [0.5, 0.8, 0.5],
      transition: {
        duration: 2,
        repeat: Infinity,
        ease: 'easeInOut',
      },
    },
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-4 bg-gradient-to-br from-blue-50 via-white to-purple-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900">
      {/* Background decorative elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <motion.div
          variants={floatingVariants}
          initial="initial"
          animate="animate"
          className="absolute -top-40 -right-40 w-80 h-80 bg-blue-400/20 dark:bg-blue-500/10 rounded-full blur-3xl"
        />
        <motion.div
          variants={floatingVariants}
          initial="initial"
          animate="animate"
          transition={{ delay: 1 }}
          className="absolute -bottom-40 -left-40 w-80 h-80 bg-purple-400/20 dark:bg-purple-500/10 rounded-full blur-3xl"
        />
        <motion.div
          variants={floatingVariants}
          initial="initial"
          animate="animate"
          transition={{ delay: 0.5 }}
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-yellow-400/5 dark:bg-yellow-500/5 rounded-full blur-3xl"
        />
      </div>

      {/* 404 Container */}
      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="relative w-full max-w-2xl"
      >
        <div className="
          bg-white/95 dark:bg-gray-900/95
          backdrop-blur-xl
          rounded-2xl
          shadow-2xl
          border border-gray-200/50 dark:border-gray-700/50
          p-8 md:p-12
          text-center
        ">
          {/* 404 Number */}
          <motion.div
            variants={numberVariants}
            className="relative inline-flex items-center justify-center mb-6"
          >
            <motion.div
              variants={pulseVariants}
              animate="animate"
              className="absolute inset-0 rounded-full bg-gradient-to-r from-blue-400/20 to-purple-400/20 blur-2xl"
            />
            <span className="relative text-8xl md:text-9xl font-black text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-purple-600 dark:from-blue-400 dark:to-purple-400">
              404
            </span>
          </motion.div>

          {/* Icon */}
          <motion.div variants={itemVariants} className="mb-6">
            <div className="inline-flex items-center justify-center w-20 h-20 rounded-2xl bg-yellow-100 dark:bg-yellow-900/20 shadow-lg shadow-yellow-500/20">
              <FaExclamationTriangle className="text-yellow-500 dark:text-yellow-400 text-3xl" />
            </div>
          </motion.div>

          {/* Title */}
          <motion.h1 variants={itemVariants} className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-4">
            Page Not Found
          </motion.h1>

          {/* Description */}
          <motion.p variants={itemVariants} className="text-gray-500 dark:text-gray-400 text-lg mb-8 max-w-md mx-auto">
            Oops! The page you're looking for doesn't exist or has been moved.
            Let's get you back on track.
          </motion.p>

          {/* Search Help */}
          <motion.div variants={itemVariants} className="mb-8">
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-gray-100 dark:bg-gray-800 rounded-full text-sm text-gray-600 dark:text-gray-400">
              <FaSearch className="text-gray-400" />
              <span>Try searching or go back to the homepage</span>
            </div>
          </motion.div>

          {/* Action Buttons */}
          <motion.div
            variants={itemVariants}
            className="flex flex-col sm:flex-row items-center justify-center gap-4"
          >
            <Link to="/">
              <Button
                variant="primary"
                size="lg"
                leftIcon={<FaHome />}
                className="min-w-[180px]"
              >
                Go Home
              </Button>
            </Link>
            <Link to="/login">
              <Button
                variant="outline"
                size="lg"
                leftIcon={<FaSignInAlt />}
                className="min-w-[180px]"
              >
                Sign In
              </Button>
            </Link>
          </motion.div>

          {/* Additional Help */}
          <motion.div variants={itemVariants} className="mt-8 pt-8 border-t border-gray-200/50 dark:border-gray-700/50">
            <p className="text-sm text-gray-500 dark:text-gray-400">
              If you think this is a mistake, please{' '}
              <Link
                to="/contact"
                className="text-blue-600 dark:text-blue-400 hover:text-blue-700 dark:hover:text-blue-300 transition-colors"
              >
                contact support
              </Link>
            </p>
          </motion.div>
        </div>
      </motion.div>
    </div>
  );
};

export default NotFound;