import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { 
  FaUser, 
  FaEnvelope, 
  FaMapMarkerAlt, 
  FaPhone,
  FaCamera,
  FaSave,
  FaTimes,
  FaLock,
  FaKey,
  FaHistory,
  FaStar,
  FaStore,
  FaHeart,
  FaComment,
  FaCalendarAlt,
  FaEdit,
  FaCheckCircle,
  FaExclamationCircle,
  FaArrowRight,
  FaUserCog,
  FaBell,
  FaShieldAlt,
  FaGlobe
} from 'react-icons/fa';
import { toast } from 'react-toastify';
import { useForm } from 'react-hook-form';
import { useAuth } from '../../hooks/useAuth';
import Card from '../../components/common/Card';
import Button from '../../components/common/Button';
import Input from '../../components/common/Input';
import Loader from '../../components/common/Loader';
import Modal from '../../components/common/Modal';
import ConfirmDialog from '../../components/common/ConfirmDialog';

const UserProfile = () => {
  const { user, updateUser, changePassword, isLoading } = useAuth();
  const [isEditing, setIsEditing] = useState(false);
  const [isChangingPassword, setIsChangingPassword] = useState(false);
  const [activeTab, setActiveTab] = useState('profile');
  const [avatarPreview, setAvatarPreview] = useState(null);
  const [avatarFile, setAvatarFile] = useState(null);
  const [isUploading, setIsUploading] = useState(false);

  // Form for profile editing
  const {
    register: registerProfile,
    handleSubmit: handleProfileSubmit,
    formState: { errors: profileErrors },
    reset: resetProfile,
    watch: watchProfile,
  } = useForm({
    defaultValues: {
      name: user?.name || '',
      email: user?.email || '',
      address: user?.address || '',
      phone: user?.phone || '',
    },
  });

  // Form for password change
  const {
    register: registerPassword,
    handleSubmit: handlePasswordSubmit,
    formState: { errors: passwordErrors },
    watch: watchPassword,
    reset: resetPassword,
  } = useForm({
    defaultValues: {
      currentPassword: '',
      newPassword: '',
      confirmPassword: '',
    },
  });

  // Update form when user changes
  useEffect(() => {
    if (user) {
      resetProfile({
        name: user.name || '',
        email: user.email || '',
        address: user.address || '',
        phone: user.phone || '',
      });
    }
  }, [user, resetProfile]);

  // Mock activity data
  const activities = [
    { id: 1, type: 'rating', description: 'Rated Tech Hub 5 stars', date: '2024-12-15T10:30:00' },
    { id: 2, type: 'favorite', description: 'Added Coffee Shop to favorites', date: '2024-12-14T15:45:00' },
    { id: 3, type: 'review', description: 'Reviewed Book Store', date: '2024-12-13T09:20:00' },
    { id: 4, type: 'store', description: 'Visited Gym Center', date: '2024-12-12T14:10:00' },
    { id: 5, type: 'rating', description: 'Rated Restaurant Deluxe 4 stars', date: '2024-12-11T11:00:00' },
  ];

  // Handle profile update
  const onProfileSubmit = async (data) => {
    try {
      const result = await updateUser(data);
      if (result.success) {
        setIsEditing(false);
        toast.success('Profile updated successfully');
      }
    } catch (error) {
      toast.error('Failed to update profile');
    }
  };

  // Handle password change
  const onPasswordSubmit = async (data) => {
    try {
      const result = await changePassword(data.currentPassword, data.newPassword);
      if (result.success) {
        setIsChangingPassword(false);
        resetPassword();
        toast.success('Password changed successfully');
      }
    } catch (error) {
      toast.error('Failed to change password');
    }
  };

  // Handle avatar upload
  const handleAvatarUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      if (file.size > 5 * 1024 * 1024) {
        toast.error('Image size should be less than 5MB');
        return;
      }
      if (!file.type.startsWith('image/')) {
        toast.error('Please upload an image file');
        return;
      }
      setAvatarFile(file);
      const reader = new FileReader();
      reader.onloadend = () => {
        setAvatarPreview(reader.result);
      };
      reader.readAsDataURL(file);
    }
  };

  const saveAvatar = async () => {
    if (!avatarFile) return;
    setIsUploading(true);
    try {
      // Simulate upload
      await new Promise(resolve => setTimeout(resolve, 1000));
      toast.success('Avatar updated successfully');
      setAvatarFile(null);
    } catch (error) {
      toast.error('Failed to upload avatar');
    } finally {
      setIsUploading(false);
    }
  };

  const cancelAvatar = () => {
    setAvatarPreview(null);
    setAvatarFile(null);
  };

  // Animation variants
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.3,
      },
    },
  };

  // Stats
  const stats = [
    { label: 'Total Ratings', value: 24, icon: FaStar, color: 'text-yellow-500' },
    { label: 'Stores Visited', value: 18, icon: FaStore, color: 'text-blue-500' },
    { label: 'Favorites', value: 7, icon: FaHeart, color: 'text-red-500' },
    { label: 'Reviews', value: 15, icon: FaComment, color: 'text-green-500' },
  ];

  // Tabs
  const tabs = [
    { id: 'profile', label: 'Profile', icon: FaUserCog },
    { id: 'settings', label: 'Settings', icon: FaGlobe },
    { id: 'activity', label: 'Activity', icon: FaHistory },
  ];

  return (
    <motion.div
      variants={containerVariants}
      initial="hidden"
      animate="visible"
      className="space-y-6"
    >
      {/* Page Header */}
      <motion.div variants={itemVariants}>
        <h1 className="text-2xl font-bold text-gray-900 dark:text-white">My Profile</h1>
        <p className="text-sm text-gray-500 dark:text-gray-400">
          Manage your account settings and preferences
        </p>
      </motion.div>

      {/* Profile Header */}
      <motion.div variants={itemVariants}>
        <Card variant="glass" padding="lg">
          <div className="flex flex-col sm:flex-row items-center gap-6">
            {/* Avatar */}
            <div className="relative">
              <div className="w-24 h-24 rounded-full bg-gradient-to-r from-blue-400 to-purple-400 flex items-center justify-center text-white text-3xl font-bold">
                {avatarPreview ? (
                  <img
                    src={avatarPreview}
                    alt="Avatar preview"
                    className="w-full h-full rounded-full object-cover"
                  />
                ) : (
                  user?.name?.charAt(0) || 'U'
                )}
              </div>
              <label
                htmlFor="avatar-upload"
                className="absolute bottom-0 right-0 p-2 bg-blue-600 rounded-full cursor-pointer hover:bg-blue-700 transition-colors shadow-lg"
              >
                <FaCamera className="text-white text-sm" />
                <input
                  id="avatar-upload"
                  type="file"
                  accept="image/*"
                  className="hidden"
                  onChange={handleAvatarUpload}
                />
              </label>
            </div>

            {/* User Info */}
            <div className="flex-1 text-center sm:text-left">
              <h2 className="text-2xl font-bold text-gray-900 dark:text-white">
                {user?.name || 'User'}
              </h2>
              <p className="text-gray-500 dark:text-gray-400">{user?.email}</p>
              <div className="flex items-center justify-center sm:justify-start gap-2 mt-2">
                <span className="px-3 py-1 text-xs font-medium bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-300 rounded-full capitalize">
                  {user?.role || 'User'}
                </span>
                <span className="px-3 py-1 text-xs font-medium bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-300 rounded-full">
                  Active
                </span>
              </div>
            </div>

            {/* Actions */}
            <div className="flex flex-col gap-2 w-full sm:w-auto">
              {avatarPreview && (
                <div className="flex gap-2">
                  <Button
                    variant="primary"
                    size="sm"
                    onClick={saveAvatar}
                    isLoading={isUploading}
                    className="flex-1"
                  >
                    <FaSave className="mr-2" size={14} />
                    Save
                  </Button>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={cancelAvatar}
                    className="flex-1"
                  >
                    <FaTimes className="mr-2" size={14} />
                    Cancel
                  </Button>
                </div>
              )}
              <Button
                variant={isEditing ? 'success' : 'primary'}
                size="sm"
                onClick={() => setIsEditing(!isEditing)}
                className="w-full"
              >
                {isEditing ? (
                  <>
                    <FaCheckCircle className="mr-2" size={14} />
                    View Profile
                  </>
                ) : (
                  <>
                    <FaEdit className="mr-2" size={14} />
                    Edit Profile
                  </>
                )}
              </Button>
            </div>
          </div>
        </Card>
      </motion.div>

      {/* Stats */}
      <motion.div
        variants={itemVariants}
        className="grid grid-cols-2 sm:grid-cols-4 gap-4"
      >
        {stats.map((stat, index) => {
          const Icon = stat.icon;
          return (
            <Card key={index} variant="glass" padding="md" className="text-center">
              <Icon className={`text-2xl ${stat.color} mx-auto`} />
              <p className="text-2xl font-bold text-gray-900 dark:text-white mt-2">
                {stat.value}
              </p>
              <p className="text-sm text-gray-500 dark:text-gray-400">{stat.label}</p>
            </Card>
          );
        })}
      </motion.div>

      {/* Tabs */}
      <motion.div variants={itemVariants}>
        <div className="flex gap-2 border-b border-gray-200 dark:border-gray-700">
          {tabs.map((tab) => {
            const Icon = tab.icon;
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`
                  flex items-center gap-2 px-4 py-2.5
                  text-sm font-medium
                  border-b-2 transition-colors duration-200
                  ${isActive
                    ? 'border-blue-500 text-blue-600 dark:text-blue-400'
                    : 'border-transparent text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-300'
                  }
                `}
              >
                <Icon size={16} />
                {tab.label}
              </button>
            );
          })}
        </div>
      </motion.div>

      {/* Tab Content */}
      <motion.div variants={itemVariants}>
        {activeTab === 'profile' && (
          <Card variant="glass" padding="lg">
            <div className="space-y-6">
              <div className="flex items-center justify-between">
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
                  Profile Information
                </h3>
                {!isEditing && (
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => setIsEditing(true)}
                    leftIcon={<FaEdit />}
                  >
                    Edit
                  </Button>
                )}
              </div>

              {isEditing ? (
                <form onSubmit={handleProfileSubmit(onProfileSubmit)} className="space-y-4">
                  <Input
                    label="Full Name"
                    placeholder="Enter your full name"
                    {...registerProfile('name', {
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
                    error={profileErrors.name?.message}
                    touched={!!profileErrors.name}
                    disabled={isLoading}
                    icon={<FaUser />}
                  />

                  <Input
                    label="Email Address"
                    type="email"
                    placeholder="Enter your email"
                    {...registerProfile('email', {
                      required: 'Email is required',
                      pattern: {
                        value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
                        message: 'Invalid email address',
                      },
                    })}
                    error={profileErrors.email?.message}
                    touched={!!profileErrors.email}
                    disabled={isLoading}
                    icon={<FaEnvelope />}
                  />

                  <Input
                    label="Address"
                    type="textarea"
                    placeholder="Enter your address"
                    {...registerProfile('address', {
                      maxLength: {
                        value: 400,
                        message: 'Address must not exceed 400 characters',
                      },
                    })}
                    error={profileErrors.address?.message}
                    touched={!!profileErrors.address}
                    disabled={isLoading}
                    icon={<FaMapMarkerAlt />}
                    rows={3}
                  />

                  <Input
                    label="Phone Number"
                    placeholder="Enter your phone number"
                    {...registerProfile('phone')}
                    disabled={isLoading}
                    icon={<FaPhone />}
                  />

                  <div className="flex gap-3 pt-2">
                    <Button
                      type="submit"
                      variant="primary"
                      isLoading={isLoading}
                      disabled={isLoading}
                    >
                      Save Changes
                    </Button>
                    <Button
                      type="button"
                      variant="ghost"
                      onClick={() => {
                        setIsEditing(false);
                        resetProfile();
                      }}
                    >
                      Cancel
                    </Button>
                  </div>
                </form>
              ) : (
                <div className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="p-4 bg-gray-50 dark:bg-gray-800/30 rounded-xl">
                      <p className="text-sm text-gray-500 dark:text-gray-400">Full Name</p>
                      <p className="font-medium text-gray-900 dark:text-white">
                        {user?.name || 'Not set'}
                      </p>
                    </div>
                    <div className="p-4 bg-gray-50 dark:bg-gray-800/30 rounded-xl">
                      <p className="text-sm text-gray-500 dark:text-gray-400">Email</p>
                      <p className="font-medium text-gray-900 dark:text-white">
                        {user?.email || 'Not set'}
                      </p>
                    </div>
                    <div className="p-4 bg-gray-50 dark:bg-gray-800/30 rounded-xl sm:col-span-2">
                      <p className="text-sm text-gray-500 dark:text-gray-400">Address</p>
                      <p className="font-medium text-gray-900 dark:text-white">
                        {user?.address || 'Not set'}
                      </p>
                    </div>
                    <div className="p-4 bg-gray-50 dark:bg-gray-800/30 rounded-xl">
                      <p className="text-sm text-gray-500 dark:text-gray-400">Phone</p>
                      <p className="font-medium text-gray-900 dark:text-white">
                        {user?.phone || 'Not set'}
                      </p>
                    </div>
                    <div className="p-4 bg-gray-50 dark:bg-gray-800/30 rounded-xl">
                      <p className="text-sm text-gray-500 dark:text-gray-400">Role</p>
                      <p className="font-medium text-gray-900 dark:text-white capitalize">
                        {user?.role || 'User'}
                      </p>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </Card>
        )}

        {activeTab === 'settings' && (
          <div className="space-y-6">
            {/* Change Password */}
            <Card variant="glass" padding="lg">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
                    Change Password
                  </h3>
                  <p className="text-sm text-gray-500 dark:text-gray-400">
                    Update your password to keep your account secure
                  </p>
                </div>
                {!isChangingPassword && (
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => setIsChangingPassword(true)}
                    leftIcon={<FaKey />}
                  >
                    Change Password
                  </Button>
                )}
              </div>

              {isChangingPassword && (
                <form onSubmit={handlePasswordSubmit(onPasswordSubmit)} className="mt-4 space-y-4">
                  <Input
                    label="Current Password"
                    type="password"
                    placeholder="Enter current password"
                    {...registerPassword('currentPassword', {
                      required: 'Current password is required',
                    })}
                    error={passwordErrors.currentPassword?.message}
                    touched={!!passwordErrors.currentPassword}
                    disabled={isLoading}
                    icon={<FaLock />}
                  />

                  <Input
                    label="New Password"
                    type="password"
                    placeholder="Enter new password"
                    {...registerPassword('newPassword', {
                      required: 'New password is required',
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
                        message: 'Password must contain uppercase and special character',
                      },
                    })}
                    error={passwordErrors.newPassword?.message}
                    touched={!!passwordErrors.newPassword}
                    disabled={isLoading}
                    icon={<FaKey />}
                  />

                  <Input
                    label="Confirm Password"
                    type="password"
                    placeholder="Confirm new password"
                    {...registerPassword('confirmPassword', {
                      required: 'Please confirm your password',
                      validate: (value) => value === watchPassword('newPassword') || 'Passwords do not match',
                    })}
                    error={passwordErrors.confirmPassword?.message}
                    touched={!!passwordErrors.confirmPassword}
                    disabled={isLoading}
                    icon={<FaKey />}
                  />

                  <div className="flex gap-3 pt-2">
                    <Button
                      type="submit"
                      variant="primary"
                      isLoading={isLoading}
                      disabled={isLoading}
                    >
                      Update Password
                    </Button>
                    <Button
                      type="button"
                      variant="ghost"
                      onClick={() => {
                        setIsChangingPassword(false);
                        resetPassword();
                      }}
                    >
                      Cancel
                    </Button>
                  </div>
                </form>
              )}
            </Card>

            {/* Account Settings */}
            <Card variant="glass" padding="lg">
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
                Account Settings
              </h3>
              <div className="space-y-3">
                <div className="flex items-center justify-between p-3 bg-gray-50 dark:bg-gray-800/30 rounded-xl">
                  <div className="flex items-center gap-3">
                    <FaBell className="text-gray-400" />
                    <div>
                      <p className="font-medium text-gray-900 dark:text-white text-sm">
                        Email Notifications
                      </p>
                      <p className="text-xs text-gray-500 dark:text-gray-400">
                        Receive email updates about your ratings and favorites
                      </p>
                    </div>
                  </div>
                  <div className="relative inline-block w-10 h-5">
                    <input type="checkbox" className="sr-only" />
                    <div className="w-10 h-5 bg-gray-300 dark:bg-gray-600 rounded-full cursor-pointer transition-colors duration-200 peer-checked:bg-blue-600" />
                  </div>
                </div>

                <div className="flex items-center justify-between p-3 bg-gray-50 dark:bg-gray-800/30 rounded-xl">
                  <div className="flex items-center gap-3">
                    <FaShieldAlt className="text-gray-400" />
                    <div>
                      <p className="font-medium text-gray-900 dark:text-white text-sm">
                        Two-Factor Authentication
                      </p>
                      <p className="text-xs text-gray-500 dark:text-gray-400">
                        Add an extra layer of security to your account
                      </p>
                    </div>
                  </div>
                  <Button variant="outline" size="sm">
                    Enable
                  </Button>
                </div>
              </div>
            </Card>
          </div>
        )}

        {activeTab === 'activity' && (
          <Card variant="glass" padding="lg">
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
              Recent Activity
            </h3>
            {activities.length > 0 ? (
              <div className="space-y-3">
                {activities.map((activity, index) => {
                  const getIcon = () => {
                    switch (activity.type) {
                      case 'rating':
                        return <FaStar className="text-yellow-500" />;
                      case 'favorite':
                        return <FaHeart className="text-red-500" />;
                      case 'review':
                        return <FaComment className="text-blue-500" />;
                      case 'store':
                        return <FaStore className="text-green-500" />;
                      default:
                        return <FaHistory className="text-gray-400" />;
                    }
                  };

                  const getColor = () => {
                    switch (activity.type) {
                      case 'rating':
                        return 'bg-yellow-100 dark:bg-yellow-900/20 text-yellow-600 dark:text-yellow-400';
                      case 'favorite':
                        return 'bg-red-100 dark:bg-red-900/20 text-red-600 dark:text-red-400';
                      case 'review':
                        return 'bg-blue-100 dark:bg-blue-900/20 text-blue-600 dark:text-blue-400';
                      case 'store':
                        return 'bg-green-100 dark:bg-green-900/20 text-green-600 dark:text-green-400';
                      default:
                        return 'bg-gray-100 dark:bg-gray-700/20 text-gray-600 dark:text-gray-400';
                    }
                  };

                  return (
                    <div
                      key={activity.id}
                      className="flex items-center gap-4 p-3 rounded-xl hover:bg-gray-50 dark:hover:bg-gray-800/50 transition-colors duration-200"
                    >
                      <div className={`p-2 rounded-lg ${getColor()}`}>
                        {getIcon()}
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="text-sm text-gray-900 dark:text-white">
                          {activity.description}
                        </p>
                        <div className="flex items-center gap-2 mt-1">
                          <FaCalendarAlt size={12} className="text-gray-400" />
                          <span className="text-xs text-gray-500 dark:text-gray-400">
                            {new Date(activity.date).toLocaleString()}
                          </span>
                        </div>
                      </div>
                      <FaArrowRight size={14} className="text-gray-400" />
                    </div>
                  );
                })}
              </div>
            ) : (
              <div className="text-center py-8">
                <FaHistory className="text-gray-300 dark:text-gray-600 text-4xl mx-auto mb-3" />
                <p className="text-gray-500 dark:text-gray-400">No activity yet</p>
                <p className="text-sm text-gray-400 dark:text-gray-500">
                  Start rating stores to see your activity here
                </p>
              </div>
            )}
          </Card>
        )}
      </motion.div>
    </motion.div>
  );
};

export default UserProfile;