import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { 
  FaStore, 
  FaEdit, 
  FaSave, 
  FaTimes,
  FaMapMarkerAlt,
  FaPhone,
  FaEnvelope,
  FaGlobe,
  FaClock,
  FaCalendarAlt,
  FaUser,
  FaStar,
  FaComments,
  FaImage,
  FaCamera,
  FaTrash,
  FaCheckCircle,
  FaExclamationCircle,
  FaBuilding,
  FaTag,
  FaInfoCircle,
  FaArrowLeft,
  FaArrowRight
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
import RatingStars from '../../components/common/RatingStars';

const OwnerStore = () => {
  const { user } = useAuth();
  const [isLoading, setIsLoading] = useState(true);
  const [isEditing, setIsEditing] = useState(false);
  const [isSaving, setIsSaving] = useState(false);
  const [store, setStore] = useState(null);
  const [activeTab, setActiveTab] = useState('details');
  const [isImageModalOpen, setIsImageModalOpen] = useState(false);
  const [selectedImage, setSelectedImage] = useState(null);
  const [isConfirmOpen, setIsConfirmOpen] = useState(false);

  // Form for store editing
  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
    watch,
  } = useForm({
    defaultValues: {
      name: '',
      address: '',
      phone: '',
      email: '',
      website: '',
      category: '',
      description: '',
      hours: {
        monday: { open: '09:00', close: '18:00', closed: false },
        tuesday: { open: '09:00', close: '18:00', closed: false },
        wednesday: { open: '09:00', close: '18:00', closed: false },
        thursday: { open: '09:00', close: '18:00', closed: false },
        friday: { open: '09:00', close: '18:00', closed: false },
        saturday: { open: '10:00', close: '16:00', closed: false },
        sunday: { open: '10:00', close: '16:00', closed: true },
      },
    },
  });

  // Mock store data
  useEffect(() => {
    const loadStore = async () => {
      setIsLoading(true);
      try {
        await new Promise(resolve => setTimeout(resolve, 1000));
        const mockStore = {
          id: 1,
          name: 'Tech Hub',
          address: '123 Main St, San Francisco, CA 94105',
          phone: '+1 (555) 123-4567',
          email: 'techhub@example.com',
          website: 'www.techhub.com',
          category: 'Technology',
          description: 'Leading technology store offering the latest gadgets and electronics. We specialize in providing high-quality products and exceptional customer service.',
          logo: '💻',
          images: [
            'https://via.placeholder.com/400x300/4F46E5/FFFFFF?text=Store+Image+1',
            'https://via.placeholder.com/400x300/7C3AED/FFFFFF?text=Store+Image+2',
            'https://via.placeholder.com/400x300/EC4899/FFFFFF?text=Store+Image+3',
          ],
          hours: {
            monday: { open: '09:00', close: '18:00', closed: false },
            tuesday: { open: '09:00', close: '18:00', closed: false },
            wednesday: { open: '09:00', close: '18:00', closed: false },
            thursday: { open: '09:00', close: '18:00', closed: false },
            friday: { open: '09:00', close: '18:00', closed: false },
            saturday: { open: '10:00', close: '16:00', closed: false },
            sunday: { open: '10:00', close: '16:00', closed: true },
          },
          stats: {
            averageRating: 4.5,
            totalRatings: 45,
            totalReviews: 32,
            totalVisitors: 1280,
          },
          status: 'approved',
          isActive: true,
          createdAt: '2024-01-15T10:30:00',
        };
        setStore(mockStore);
        reset(mockStore);
      } catch (error) {
        toast.error('Failed to load store data');
      } finally {
        setIsLoading(false);
      }
    };
    loadStore();
  }, [reset]);

  // Handle store update
  const onStoreSubmit = async (data) => {
    setIsSaving(true);
    try {
      await new Promise(resolve => setTimeout(resolve, 1500));
      setStore({ ...store, ...data });
      toast.success('Store updated successfully');
      setIsEditing(false);
    } catch (error) {
      toast.error('Failed to update store');
    } finally {
      setIsSaving(false);
    }
  };

  // Handle image upload
  const handleImageUpload = (e) => {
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
      // Simulate upload
      toast.success('Image uploaded successfully');
      setIsImageModalOpen(false);
    }
  };

  // Handle image deletion
  const handleImageDelete = (imageIndex) => {
    const newImages = store.images.filter((_, i) => i !== imageIndex);
    setStore({ ...store, images: newImages });
    toast.success('Image removed');
  };

  // Handle store status toggle
  const handleToggleStatus = () => {
    setStore({ ...store, isActive: !store.isActive });
    toast.success(`Store ${store.isActive ? 'deactivated' : 'activated'} successfully`);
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

  const tabs = [
    { id: 'details', label: 'Store Details', icon: FaStore },
    { id: 'hours', label: 'Business Hours', icon: FaClock },
    { id: 'images', label: 'Images', icon: FaImage },
  ];

  if (isLoading) {
    return (
      <div className="flex items-center justify-center min-h-[400px]">
        <Loader type="dots" size="lg" label="Loading store data..." />
      </div>
    );
  }

  return (
    <motion.div
      variants={containerVariants}
      initial="hidden"
      animate="visible"
      className="space-y-6"
    >
      {/* Page Header */}
      <motion.div variants={itemVariants} className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Manage Store</h1>
          <p className="text-sm text-gray-500 dark:text-gray-400">
            Update your store information and settings
          </p>
        </div>
        <div className="flex items-center gap-3">
          <Button
            variant={store?.isActive ? 'success' : 'danger'}
            size="sm"
            onClick={handleToggleStatus}
          >
            {store?.isActive ? 'Active' : 'Inactive'}
          </Button>
          <Button
            variant={isEditing ? 'success' : 'primary'}
            size="sm"
            onClick={() => setIsEditing(!isEditing)}
            leftIcon={isEditing ? <FaSave /> : <FaEdit />}
          >
            {isEditing ? 'Save Changes' : 'Edit Store'}
          </Button>
        </div>
      </motion.div>

      {/* Store Overview Card */}
      <motion.div variants={itemVariants}>
        <Card variant="glass" padding="lg">
          <div className="flex flex-col md:flex-row items-start gap-6">
            {/* Store Logo */}
            <div className="flex-shrink-0">
              <div className="w-24 h-24 rounded-2xl bg-gradient-to-r from-blue-400 to-purple-400 flex items-center justify-center text-5xl">
                {store?.logo || '🏪'}
              </div>
            </div>

            {/* Store Info */}
            <div className="flex-1 min-w-0">
              <div className="flex flex-wrap items-start justify-between gap-2">
                <div>
                  <h2 className="text-2xl font-bold text-gray-900 dark:text-white">
                    {store?.name}
                  </h2>
                  <div className="flex items-center gap-3 mt-1 flex-wrap">
                    <span className="text-sm text-gray-500 dark:text-gray-400">
                      {store?.category}
                    </span>
                    <span className="w-1 h-1 rounded-full bg-gray-300 dark:bg-gray-600" />
                    <div className="flex items-center gap-2">
                      <RatingStars rating={store?.stats?.averageRating || 0} size="sm" readOnly />
                      <span className="text-sm text-gray-500 dark:text-gray-400">
                        ({store?.stats?.totalRatings} ratings)
                      </span>
                    </div>
                    <span className={`px-2 py-0.5 text-xs font-medium rounded-full ${
                      store?.status === 'approved' 
                        ? 'bg-green-100 dark:bg-green-900/20 text-green-700 dark:text-green-400'
                        : 'bg-yellow-100 dark:bg-yellow-900/20 text-yellow-700 dark:text-yellow-400'
                    }`}>
                      {store?.status || 'Pending'}
                    </span>
                  </div>
                </div>
                <div className="flex items-center gap-2 text-sm text-gray-500 dark:text-gray-400">
                  <FaCalendarAlt size={14} />
                  <span>Joined {new Date(store?.createdAt).toLocaleDateString()}</span>
                </div>
              </div>

              {/* Stats */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mt-4">
                <div className="p-3 bg-gray-50 dark:bg-gray-800/30 rounded-xl text-center">
                  <p className="text-xl font-bold text-gray-900 dark:text-white">
                    {store?.stats?.totalRatings || 0}
                  </p>
                  <p className="text-xs text-gray-500 dark:text-gray-400">Total Ratings</p>
                </div>
                <div className="p-3 bg-gray-50 dark:bg-gray-800/30 rounded-xl text-center">
                  <p className="text-xl font-bold text-gray-900 dark:text-white">
                    {store?.stats?.totalReviews || 0}
                  </p>
                  <p className="text-xs text-gray-500 dark:text-gray-400">Reviews</p>
                </div>
                <div className="p-3 bg-gray-50 dark:bg-gray-800/30 rounded-xl text-center">
                  <p className="text-xl font-bold text-gray-900 dark:text-white">
                    {store?.stats?.totalVisitors || 0}
                  </p>
                  <p className="text-xs text-gray-500 dark:text-gray-400">Visitors</p>
                </div>
                <div className="p-3 bg-gray-50 dark:bg-gray-800/30 rounded-xl text-center">
                  <p className="text-xl font-bold text-yellow-500">
                    {store?.stats?.averageRating?.toFixed(1) || '0.0'}
                  </p>
                  <p className="text-xs text-gray-500 dark:text-gray-400">Avg Rating</p>
                </div>
              </div>
            </div>
          </div>
        </Card>
      </motion.div>

      {/* Tabs */}
      <motion.div variants={itemVariants}>
        <div className="flex gap-2 border-b border-gray-200 dark:border-gray-700 overflow-x-auto">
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
                  whitespace-nowrap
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
        {activeTab === 'details' && (
          <Card variant="glass" padding="lg">
            {isEditing ? (
              <form onSubmit={handleSubmit(onStoreSubmit)} className="space-y-4">
                <Input
                  label="Store Name"
                  placeholder="Enter store name"
                  {...register('name', { required: 'Store name is required' })}
                  error={errors.name?.message}
                  touched={!!errors.name}
                  disabled={isSaving}
                  icon={<FaStore />}
                />

                <Input
                  label="Address"
                  placeholder="Enter store address"
                  {...register('address', { required: 'Address is required' })}
                  error={errors.address?.message}
                  touched={!!errors.address}
                  disabled={isSaving}
                  icon={<FaMapMarkerAlt />}
                />

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <Input
                    label="Phone"
                    placeholder="Enter phone number"
                    {...register('phone')}
                    disabled={isSaving}
                    icon={<FaPhone />}
                  />
                  <Input
                    label="Email"
                    type="email"
                    placeholder="Enter email"
                    {...register('email')}
                    disabled={isSaving}
                    icon={<FaEnvelope />}
                  />
                </div>

                <Input
                  label="Website"
                  placeholder="Enter website URL"
                  {...register('website')}
                  disabled={isSaving}
                  icon={<FaGlobe />}
                />

                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1.5">
                    Category
                  </label>
                  <select
                    {...register('category', { required: 'Category is required' })}
                    className="
                      w-full px-4 py-2.5
                      rounded-lg
                      border border-gray-300 dark:border-gray-600
                      bg-white dark:bg-gray-800
                      text-gray-900 dark:text-white
                      focus:outline-none focus:ring-2 focus:ring-blue-500/50
                    "
                    disabled={isSaving}
                  >
                    <option value="">Select Category</option>
                    <option value="Technology">Technology</option>
                    <option value="Food & Beverage">Food & Beverage</option>
                    <option value="Retail">Retail</option>
                    <option value="Fitness">Fitness</option>
                    <option value="Entertainment">Entertainment</option>
                  </select>
                  {errors.category && (
                    <p className="mt-1.5 text-sm text-red-500">{errors.category.message}</p>
                  )}
                </div>

                <Input
                  label="Description"
                  type="textarea"
                  placeholder="Describe your store"
                  {...register('description')}
                  rows={4}
                  disabled={isSaving}
                />

                <div className="flex gap-3 pt-2">
                  <Button
                    type="submit"
                    variant="primary"
                    isLoading={isSaving}
                    disabled={isSaving}
                    leftIcon={<FaSave />}
                  >
                    Save Changes
                  </Button>
                  <Button
                    type="button"
                    variant="ghost"
                    onClick={() => {
                      setIsEditing(false);
                      reset(store);
                    }}
                    disabled={isSaving}
                  >
                    Cancel
                  </Button>
                </div>
              </form>
            ) : (
              <div className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="p-4 bg-gray-50 dark:bg-gray-800/30 rounded-xl">
                    <p className="text-sm text-gray-500 dark:text-gray-400">Store Name</p>
                    <p className="font-medium text-gray-900 dark:text-white">{store?.name}</p>
                  </div>
                  <div className="p-4 bg-gray-50 dark:bg-gray-800/30 rounded-xl">
                    <p className="text-sm text-gray-500 dark:text-gray-400">Category</p>
                    <p className="font-medium text-gray-900 dark:text-white">{store?.category}</p>
                  </div>
                  <div className="p-4 bg-gray-50 dark:bg-gray-800/30 rounded-xl sm:col-span-2">
                    <p className="text-sm text-gray-500 dark:text-gray-400">Address</p>
                    <p className="font-medium text-gray-900 dark:text-white">{store?.address}</p>
                  </div>
                  <div className="p-4 bg-gray-50 dark:bg-gray-800/30 rounded-xl">
                    <p className="text-sm text-gray-500 dark:text-gray-400">Phone</p>
                    <p className="font-medium text-gray-900 dark:text-white">{store?.phone || 'Not set'}</p>
                  </div>
                  <div className="p-4 bg-gray-50 dark:bg-gray-800/30 rounded-xl">
                    <p className="text-sm text-gray-500 dark:text-gray-400">Email</p>
                    <p className="font-medium text-gray-900 dark:text-white">{store?.email || 'Not set'}</p>
                  </div>
                  <div className="p-4 bg-gray-50 dark:bg-gray-800/30 rounded-xl sm:col-span-2">
                    <p className="text-sm text-gray-500 dark:text-gray-400">Website</p>
                    <p className="font-medium text-gray-900 dark:text-white">{store?.website || 'Not set'}</p>
                  </div>
                  {store?.description && (
                    <div className="p-4 bg-gray-50 dark:bg-gray-800/30 rounded-xl sm:col-span-2">
                      <p className="text-sm text-gray-500 dark:text-gray-400">Description</p>
                      <p className="font-medium text-gray-900 dark:text-white">{store?.description}</p>
                    </div>
                  )}
                </div>
              </div>
            )}
          </Card>
        )}

        {activeTab === 'hours' && (
          <Card variant="glass" padding="lg">
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
              Business Hours
            </h3>
            <div className="space-y-3">
              {Object.entries(store?.hours || {}).map(([day, hours]) => {
                const dayNames = {
                  monday: 'Monday',
                  tuesday: 'Tuesday',
                  wednesday: 'Wednesday',
                  thursday: 'Thursday',
                  friday: 'Friday',
                  saturday: 'Saturday',
                  sunday: 'Sunday',
                };
                return (
                  <div
                    key={day}
                    className="flex items-center justify-between p-3 bg-gray-50 dark:bg-gray-800/30 rounded-xl"
                  >
                    <div className="flex items-center gap-3">
                      <span className="font-medium text-gray-900 dark:text-white">
                        {dayNames[day] || day}
                      </span>
                      {hours.closed && (
                        <span className="px-2 py-0.5 text-xs font-medium bg-gray-200 dark:bg-gray-700 text-gray-600 dark:text-gray-400 rounded-full">
                          Closed
                        </span>
                      )}
                    </div>
                    <div className="text-sm text-gray-600 dark:text-gray-400">
                      {hours.closed ? '—' : `${hours.open} - ${hours.close}`}
                    </div>
                  </div>
                );
              })}
            </div>
            <div className="mt-4 p-4 bg-blue-50 dark:bg-blue-900/10 rounded-xl border border-blue-200 dark:border-blue-800">
              <p className="text-sm text-blue-700 dark:text-blue-300">
                <FaInfoCircle className="inline mr-2" />
                To update business hours, please use the Edit Store option in the Details tab.
              </p>
            </div>
          </Card>
        )}

        {activeTab === 'images' && (
          <Card variant="glass" padding="lg">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
                Store Images
              </h3>
              <Button
                variant="primary"
                size="sm"
                onClick={() => setIsImageModalOpen(true)}
                leftIcon={<FaCamera />}
              >
                Add Image
              </Button>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
              {/* Store Logo */}
              <div className="relative aspect-video bg-gradient-to-r from-blue-400 to-purple-400 rounded-xl flex items-center justify-center text-6xl">
                {store?.logo}
                <div className="absolute bottom-2 right-2 px-2 py-1 bg-black/50 text-white text-xs rounded">
                  Logo
                </div>
              </div>

              {/* Store Images */}
              {store?.images?.map((image, index) => (
                <div key={index} className="relative group aspect-video">
                  <img
                    src={image}
                    alt={`Store ${index + 1}`}
                    className="w-full h-full object-cover rounded-xl"
                  />
                  <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity duration-200 rounded-xl flex items-center justify-center gap-2">
                    <button
                      onClick={() => setSelectedImage(image)}
                      className="p-2 bg-white/20 hover:bg-white/30 rounded-lg text-white transition-colors"
                    >
                      <FaImage size={16} />
                    </button>
                    <button
                      onClick={() => handleImageDelete(index)}
                      className="p-2 bg-red-500/80 hover:bg-red-600 rounded-lg text-white transition-colors"
                    >
                      <FaTrash size={16} />
                    </button>
                  </div>
                </div>
              ))}

              {/* Add Image Placeholder */}
              <button
                onClick={() => setIsImageModalOpen(true)}
                className="aspect-video border-2 border-dashed border-gray-300 dark:border-gray-600 rounded-xl flex flex-col items-center justify-center gap-2 hover:border-blue-500 dark:hover:border-blue-400 transition-colors"
              >
                <FaCamera className="text-gray-400 text-2xl" />
                <span className="text-sm text-gray-500 dark:text-gray-400">Add Image</span>
              </button>
            </div>
          </Card>
        )}
      </motion.div>

      {/* Image Upload Modal */}
      <Modal
        isOpen={isImageModalOpen}
        onClose={() => setIsImageModalOpen(false)}
        title="Upload Image"
        size="sm"
        footer={
          <div className="flex items-center gap-3">
            <Button variant="ghost" size="md" onClick={() => setIsImageModalOpen(false)}>
              Cancel
            </Button>
            <Button
              variant="primary"
              size="md"
              onClick={() => document.getElementById('image-upload-input').click()}
            >
              <FaCamera className="mr-2" size={14} />
              Choose Image
            </Button>
          </div>
        }
      >
        <div className="text-center py-8">
          <div className="w-20 h-20 mx-auto rounded-full bg-blue-100 dark:bg-blue-900/20 flex items-center justify-center text-blue-500 text-3xl">
            <FaImage />
          </div>
          <h4 className="mt-4 font-medium text-gray-900 dark:text-white">
            Upload Store Image
          </h4>
          <p className="mt-2 text-sm text-gray-500 dark:text-gray-400">
            PNG, JPG or WebP up to 5MB
          </p>
          <input
            id="image-upload-input"
            type="file"
            accept="image/*"
            className="hidden"
            onChange={handleImageUpload}
          />
        </div>
      </Modal>

      {/* Image Preview Modal */}
      {selectedImage && (
        <Modal
          isOpen={!!selectedImage}
          onClose={() => setSelectedImage(null)}
          title="Image Preview"
          size="lg"
          footer={
            <Button variant="ghost" size="md" onClick={() => setSelectedImage(null)}>
              Close
            </Button>
          }
        >
          <img
            src={selectedImage}
            alt="Store"
            className="w-full h-auto rounded-lg"
          />
        </Modal>
      )}

      {/* Confirm Dialog */}
      <ConfirmDialog
        isOpen={isConfirmOpen}
        onClose={() => setIsConfirmOpen(false)}
        onConfirm={() => {
          setIsConfirmOpen(false);
          // Handle confirmation action
        }}
        title="Confirm Action"
        message="Are you sure you want to perform this action?"
        variant="warning"
        confirmLabel="Confirm"
        cancelLabel="Cancel"
      />
    </motion.div>
  );
};

export default OwnerStore;