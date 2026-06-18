import React, { useState, useEffect } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useForm } from 'react-hook-form';
import { FaLock, FaArrowLeft, FaCheckCircle, FaExclamationCircle } from 'react-icons/fa';
import { toast } from 'react-toastify';
import { useAuth } from '../../hooks/useAuth';
import Input from '../../components/common/Input';
import Button from '../../components/common/Button';
import Loader from '../../components/common/Loader';

const ResetPassword = () => {
  const navigate = useNavigate();
  const { token } = useParams();
  const { confirmPasswordReset, isLoading } = useAuth();
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isTokenValid, setIsTokenValid] = useState(true);
  const [isVerifying, setIsVerifying] = useState(true);

  const {
    register,
    handleSubmit,
    watch,
    formState: { errors },
  } = useForm({
    defaultValues: {
      password: '',
      confirmPassword: '',
    },
  });

  const password = watch('password');

  // Verify token on mount
  useEffect(() => {
    const verifyToken = async () => {
      try {
        // In a real app, you would verify the token with an API call
        // For now, we'll simulate verification
        if (!token || token.length < 10) {
          setIsTokenValid(false);
        } else {
          // Simulate API call
          await new Promise(resolve => setTimeout(resolve, 1000));
          setIsTokenValid(true);
        }
      } catch (error) {
        setIsTokenValid(false);
      } finally {
        setIsVerifying(false);
      }
    };

    verifyToken();
  }, [token]);

  // Handle form submission
  const onSubmit = async (data) => {
    if (!token) {
      toast.error('Invalid reset token');
      return;
    }

    const result = await confirmPasswordReset(token, data.password);
    
    if (result.success) {
      setIsSubmitted(true);
      toast.success('Password reset successfully!');
      
      // Redirect to login after 3 seconds
      setTimeout(() => {
        navigate('/login');
      }, 3000);
    }
  };

  // Animation variants
  const containerVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.5,
        staggerChildren: 0.1,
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
      y: [0, -10, 0],
      transition: {
        duration: 3,
        repeat: Infinity,
        ease: 'easeInOut',
      },
    },
  };

  const successVariants = {
    hidden: { opacity: 0, scale: 0.8 },
    visible: {
      opacity: 1,
      scale: 1,
      transition: {
        type: 'spring',
        damping: 20,
        stiffness: 300,
      },
    },
  };

  // Loading state
  if (isVerifying) {
    return (
      <div className="min-h-screen flex items-center justify-center p-4 bg-gradient-to-br from-blue-50 via-white to-purple-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900">
        <div className="bg-white/95 dark:bg-gray-900/95 backdrop-blur-xl rounded-2xl shadow-2xl border border-gray-200/50 dark:border-gray-700/50 p-8">
          <Loader type="ripple" size="lg" label="Verifying reset link..." />
        </div>
      </div>
    );
  }

  // Invalid token state
  if (!isTokenValid) {
    return (
      <div className="min-h-screen flex items-center justify-center p-4 bg-gradient-to-br from-blue-50 via-white to-purple-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="relative w-full max-w-md"
        >
          <div className="bg-white/95 dark:bg-gray-900/95 backdrop-blur-xl rounded-2xl shadow-2xl border border-gray-200/50 dark:border-gray-700/50 p-8 text-center">
            <div className="inline-flex items-center justify-center w-20 h-20 rounded-2xl bg-red-100 dark:bg-red-900/20 shadow-lg shadow-red-500/20">
              <FaExclamationCircle className="text-red-500 dark:text-red-400 text-4xl" />
            </div>
            <h1 className="mt-4 text-2xl font-bold text-gray-900 dark:text-white">
              Invalid Reset Link
            </h1>
            <p className="mt-2 text-sm text-gray-500 dark:text-gray-400">
              This password reset link is invalid or has expired.
              Please request a new password reset link.
            </p>
            <div className="mt-6">
              <Link to="/forgot-password">
                <Button variant="primary" size="md" fullWidth>
                  Request New Link
                </Button>
              </Link>
            </div>
            <div className="mt-4">
              <Link
                to="/login"
                className="text-sm text-blue-600 dark:text-blue-400 hover:text-blue-700 dark:hover:text-blue-300 transition-colors"
              >
                Back to Sign In
              </Link>
            </div>
          </div>
        </motion.div>
      </div>
    );
  }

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
      </div>

      {/* Reset Password Container */}
      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="relative w-full max-w-md"
      >
        <div className="
          bg-white/95 dark:bg-gray-900/95
          backdrop-blur-xl
          rounded-2xl
          shadow-2xl
          border border-gray-200/50 dark:border-gray-700/50
          p-8
        ">
          {/* Back to Login */}
          <motion.div variants={itemVariants} className="mb-6">
            <Link
              to="/login"
              className="inline-flex items-center gap-2 text-sm text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-300 transition-colors"
            >
              <FaArrowLeft size={14} />
              Back to Sign In
            </Link>
          </motion.div>

          {/* Header */}
          <motion.div variants={itemVariants} className="text-center mb-8">
            <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-gradient-to-r from-blue-500 to-purple-500 shadow-lg shadow-blue-500/30">
              <FaLock className="text-white text-2xl" />
            </div>
            <h1 className="mt-4 text-2xl font-bold text-gray-900 dark:text-white">
              Create New Password
            </h1>
            <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
              Please enter your new password below
            </p>
          </motion.div>

          {/* Success Message */}
          {isSubmitted ? (
            <motion.div
              variants={successVariants}
              initial="hidden"
              animate="visible"
              className="text-center py-4"
            >
              <div className="flex flex-col items-center gap-4">
                <div className="w-20 h-20 rounded-full bg-green-100 dark:bg-green-900/20 flex items-center justify-center">
                  <FaCheckCircle className="text-green-500 dark:text-green-400 text-4xl" />
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
                    Password Reset Successfully!
                  </h3>
                  <p className="mt-2 text-sm text-gray-500 dark:text-gray-400">
                    Your password has been reset. You will be redirected to the login page.
                  </p>
                </div>
                <Button
                  variant="primary"
                  size="md"
                  onClick={() => navigate('/login')}
                  className="mt-2"
                >
                  Go to Sign In
                </Button>
              </div>
            </motion.div>
          ) : (
            /* Form */
            <motion.form variants={itemVariants} onSubmit={handleSubmit(onSubmit)} className="space-y-5">
              {/* New Password */}
              <Input
                label="New Password"
                type="password"
                placeholder="Enter your new password"
                icon={<FaLock />}
                {...register('password', {
                  required: 'Password is required',
                  minLength: {
                    value: 8,
                    message: 'Password must be at least 8 characters',
                  },
                  maxLength: {
                    value: 16,
                    message: 'Password must not exceed 16 characters',
                  },
                  pattern: {
                    value: /^(?=.*[A-Z])(?=.*[!@#$%^&*()_+\-=[\]{};':"\\|,.<>/?]).{8,16}$/,
                    message: 'Password must contain at least one uppercase letter and one special character',
                  },
                })}
                error={errors.password?.message}
                touched={!!errors.password}
                disabled={isLoading}
                autoComplete="new-password"
              />

              {/* Confirm Password */}
              <Input
                label="Confirm Password"
                type="password"
                placeholder="Confirm your new password"
                icon={<FaLock />}
                {...register('confirmPassword', {
                  required: 'Please confirm your password',
                  validate: (value) => value === password || 'Passwords do not match',
                })}
                error={errors.confirmPassword?.message}
                touched={!!errors.confirmPassword}
                disabled={isLoading}
                autoComplete="new-password"
              />

              {/* Password Requirements */}
              <motion.div variants={itemVariants} className="p-4 bg-blue-50 dark:bg-blue-900/10 rounded-xl">
                <p className="text-sm font-medium text-blue-700 dark:text-blue-300 mb-2">
                  Password Requirements:
                </p>
                <ul className="text-xs text-blue-600 dark:text-blue-400 space-y-1">
                  <li className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-blue-500" />
                    8-16 characters in length
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-blue-500" />
                    At least one uppercase letter
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-blue-500" />
                    At least one special character
                  </li>
                </ul>
              </motion.div>

              {/* Submit Button */}
              <Button
                type="submit"
                variant="primary"
                size="lg"
                fullWidth
                isLoading={isLoading}
                disabled={isLoading}
                className="relative overflow-hidden group"
              >
                <span className="relative z-10">
                  {isLoading ? 'Resetting...' : 'Reset Password'}
                </span>
                {!isLoading && (
                  <span className="absolute inset-0 bg-gradient-to-r from-blue-600 to-purple-600 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                )}
              </Button>
            </motion.form>
          )}
        </div>

        {/* Loading Overlay */}
        {isLoading && !isSubmitted && (
          <div className="absolute inset-0 bg-white/50 dark:bg-gray-900/50 backdrop-blur-sm rounded-2xl flex items-center justify-center z-10">
            <Loader type="ripple" size="lg" />
          </div>
        )}
      </motion.div>
    </div>
  );
};

export default ResetPassword;