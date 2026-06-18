import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useForm } from 'react-hook-form';
import {
  FaUser,
  FaEnvelope,
  FaLock,
  FaAddressBook,
  FaStore,
  FaUserFriends,
  FaStoreAlt
} from 'react-icons/fa';
import { toast } from 'react-toastify';
import { useAuth } from '../../hooks/useAuth';
import Input from '../../components/common/Input';
import Button from '../../components/common/Button';
import Loader from '../../components/common/Loader';

const Signup = () => {
  const navigate = useNavigate();
  const { signup, isLoading } = useAuth();
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [selectedRole, setSelectedRole] = useState('USER');
  const [agreeTerms, setAgreeTerms] = useState(false);
  // const [isSocialLoading, setIsSocialLoading] = useState(false);

  const {
    register,
    handleSubmit,
    watch,
    formState: { errors },
    setValue,
  } = useForm({
    defaultValues: {
      name: '',
      email: '',
      address: '',
      password: '',
      confirmPassword: '',
      role: 'USER ',
    },
  });

  const password = watch('password');

  // Handle form submission
  const onSubmit = async (data) => {
    if (!agreeTerms) {
      toast.error('Please agree to the Terms and Conditions');
      return;
    }

    const { confirmPassword, ...userData } = data;
    const result = await signup(userData);

    if (result.success) {
      // Navigate to login after successful signup
      navigate('/login');
    }
  };

  // Handle social signup
  const handleSocialSignup = async (provider) => {
    setIsSocialLoading(true);
    try {
      // Implement social signup logic here
      toast.info(`${provider} signup coming soon!`);
    } catch (error) {
      toast.error(`${provider} signup failed. Please try again.`);
    } finally {
      setIsSocialLoading(false);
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
        staggerChildren: 0.08,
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

  // Role selection cards
  const roles = [
    {
      id: 'USER',
      icon: FaUserFriends,
      label: 'Normal User',
      description: 'Discover and rate stores',
    },
    {
      id: 'OWNER',
      icon: FaStore,
      label: 'Store Owner',
      description: 'Manage your store and ratings',
    },
  ];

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

      {/* Signup Container */}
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
          p-8
        ">
          {/* Logo/Brand */}
          <motion.div variants={itemVariants} className="text-center mb-8">
            <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-gradient-to-r from-blue-500 to-purple-500 shadow-lg shadow-blue-500/30">
              <FaStoreAlt className="text-white text-2xl" />
            </div>
            <h1 className="mt-4 text-2xl font-bold text-gray-900 dark:text-white">
              Create Account
            </h1>
            <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
              Join our community and start rating stores
            </p>
          </motion.div>

          {/* Form */}
          <motion.form variants={itemVariants} onSubmit={handleSubmit(onSubmit)} className="space-y-5">
            {/* Name */}
            <Input
              label="Full Name"
              type="text"
              placeholder="Enter your full name"
              icon={<FaUser />}
              {...register('name', {
                required: 'Name is required',
                minLength: {
                  value: 20,
                  message: 'Name must be at least 20 characters',
                },
                maxLength: {
                  value: 60,
                  message: 'Name must not exceed 60 characters',
                },
              })}
              error={errors.name?.message}
              touched={!!errors.name}
              disabled={isLoading}
              autoComplete="name"
            />

            {/* Email */}
            <Input
              label="Email Address"
              type="email"
              placeholder="Enter your email"
              icon={<FaEnvelope />}
              {...register('email', {
                required: 'Email is required',
                pattern: {
                  value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
                  message: 'Invalid email address',
                },
              })}
              error={errors.email?.message}
              touched={!!errors.email}
              disabled={isLoading}
              autoComplete="email"
            />

            {/* Address */}
            <Input
              label="Address"
              type="textarea"
              placeholder="Enter your address "
              icon={<FaAddressBook />}
              rows={3}
              maxLength={400}
              showCharCount
              {...register('address', {
                required: 'Address is required',
                maxLength: {
                  value: 400,
                  message: 'Address must not exceed 400 characters',
                },
              })}
              error={errors.address?.message}
              touched={!!errors.address}
              disabled={isLoading}
            />

            {/* Password */}
            <Input
              label="Password"
              type="password"
              placeholder="Create a strong password"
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
              placeholder="Confirm your password"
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

            {/* Role Selection */}
            <motion.div variants={itemVariants} className="space-y-2">
              <label className="text-sm font-medium text-gray-700 dark:text-gray-300">
                I want to join as
              </label>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {roles.map((role) => {
                  const Icon = role.icon;
                  const isSelected = selectedRole === role.id;
                  return (
                    <motion.button
                      key={role.id}
                      type="button"
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                      onClick={() => {
                        setSelectedRole(role.id);
                        setValue('role', role.id);
                      }}
                      className={`
                        p-4
                        rounded-xl
                        border-2
                        text-left
                        transition-all duration-200
                        ${isSelected
                          ? 'border-blue-500 bg-blue-50 dark:bg-blue-900/20 shadow-lg shadow-blue-500/20'
                          : 'border-gray-200 dark:border-gray-700 hover:border-gray-300 dark:hover:border-gray-600'
                        }
                      `}
                    >
                      <div className="flex items-start gap-3">
                        <div className={`
                          p-2 rounded-lg
                          ${isSelected
                            ? 'bg-blue-500 text-white'
                            : 'bg-gray-100 dark:bg-gray-800 text-gray-500 dark:text-gray-400'
                          }
                        `}>
                          <Icon size={18} />
                        </div>
                        <div>
                          <p className={`
                            font-medium
                            ${isSelected
                              ? 'text-blue-700 dark:text-blue-300'
                              : 'text-gray-700 dark:text-gray-300'
                            }
                          `}>
                            {role.label}
                          </p>
                          <p className="text-xs text-gray-500 dark:text-gray-400">
                            {role.description}
                          </p>
                        </div>
                      </div>
                    </motion.button>
                  );
                })}
              </div>
            </motion.div>

            {/* Terms and Conditions */}
            <motion.div variants={itemVariants} className="flex items-start gap-2">
              <input
                type="checkbox"
                checked={agreeTerms}
                onChange={(e) => setAgreeTerms(e.target.checked)}
                className="
                  mt-1 w-4 h-4
                  rounded
                  border-gray-300 dark:border-gray-600
                  text-blue-600
                  focus:ring-2 focus:ring-blue-500
                  cursor-pointer
                "
              />
              <label className="text-sm text-gray-600 dark:text-gray-400">
                I agree to the{' '}
                <Link to="/terms" className="text-blue-600 dark:text-blue-400 hover:underline">
                  Terms of Service
                </Link>
                {' '}and{' '}
                <Link to="/privacy" className="text-blue-600 dark:text-blue-400 hover:underline">
                  Privacy Policy
                </Link>
              </label>
            </motion.div>

            {/* Submit Button */}
            <motion.div variants={itemVariants}>
              <Button
                type="submit"
                variant="primary"
                size="lg"
                fullWidth
                isLoading={isLoading}
                disabled={isLoading || !agreeTerms}
                className="relative overflow-hidden group"
              >
                <span className="relative z-10">
                  {isLoading ? 'Creating account...' : 'Create Account'}
                </span>
                {!isLoading && (
                  <span className="absolute inset-0 bg-gradient-to-r from-blue-600 to-purple-600 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                )}
              </Button>
            </motion.div>
          </motion.form>

          {/* Divider */}
          <motion.div variants={itemVariants} className="relative my-6">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t border-gray-200 dark:border-gray-700" />
            </div>
            <div className="relative flex justify-center text-sm">
              <span className="px-4 bg-white/95 dark:bg-gray-900/95 text-gray-500 dark:text-gray-400">
                Or continue with
              </span>
            </div>
          </motion.div>

          {/* Social Signup */}


          {/* Login Link */}
          <motion.div variants={itemVariants} className="mt-6 text-center">
            <p className="text-sm text-gray-600 dark:text-gray-400">
              Already have an account?{' '}
              <Link
                to="/login"
                className="font-medium text-blue-600 dark:text-blue-400 hover:text-blue-700 dark:hover:text-blue-300 transition-colors"
              >
                Sign in
              </Link>
            </p>
          </motion.div>
        </div>

        {/* Loading Overlay */}
        {isLoading && (
          <div className="absolute inset-0 bg-white/50 dark:bg-gray-900/50 backdrop-blur-sm rounded-2xl flex items-center justify-center z-10">
            <Loader type="ripple" size="lg" />
          </div>
        )}
      </motion.div>
    </div>
  );
};

export default Signup;