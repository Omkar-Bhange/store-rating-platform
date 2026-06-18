import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { 
  FaSearch, 
  FaStar, 
  FaHeart, 
  FaRegHeart,
  FaMapMarkerAlt, 
  FaStore,
  FaUser,
  FaCalendarAlt,
  FaFilter,
  FaSort,
  FaSortUp,
  FaSortDown,
  FaArrowRight,
  FaEye,
  FaPhone,
  FaEnvelope,
  FaGlobe,
  FaClock,
  FaThumbsUp,
  FaThumbsDown,
  FaComment
} from 'react-icons/fa';
import { toast } from 'react-toastify';
import Card from '../../components/common/Card';
import Button from '../../components/common/Button';
import SearchBar from '../../components/common/SearchBar';
import Modal from '../../components/common/Modal';
import Loader from '../../components/common/Loader';
import EmptyState from '../../components/common/EmptyState';
import Pagination from '../../components/common/Pagination';
import RatingStars from '../../components/common/RatingStars';
import Input from '../../components/common/Input';

// Mock data
const mockStores = [
  {
    id: 1,
    name: 'Tech Hub',
    address: '123 Main St, San Francisco, CA 94105',
    category: 'Technology',
    rating: 4.5,
    totalRatings: 45,
    isFavorite: false,
    image: '💻',
    phone: '+1 (555) 123-4567',
    email: 'techhub@example.com',
    website: 'www.techhub.com',
    description: 'Leading technology store offering the latest gadgets and electronics.',
    hours: 'Mon-Sat: 9am - 9pm, Sun: 10am - 6pm',
    owner: 'Sarah Smith',
    createdAt: '2024-01-15',
    reviews: [
      { id: 1, user: 'John Doe', rating: 5, comment: 'Excellent store!', date: '2024-12-15' },
      { id: 2, user: 'Jane Smith', rating: 4, comment: 'Great service!', date: '2024-12-14' },
    ]
  },
  {
    id: 2,
    name: 'Coffee Shop',
    address: '456 Oak Ave, Portland, OR 97201',
    category: 'Food & Beverage',
    rating: 4.8,
    totalRatings: 32,
    isFavorite: true,
    image: '☕',
    phone: '+1 (555) 234-5678',
    email: 'coffee@example.com',
    website: 'www.coffeeshop.com',
    description: 'Cozy coffee shop serving artisanal brews and pastries.',
    hours: 'Mon-Fri: 7am - 8pm, Sat-Sun: 8am - 6pm',
    owner: 'Mike Johnson',
    createdAt: '2024-02-20',
    reviews: [
      { id: 3, user: 'Sarah Wilson', rating: 5, comment: 'Best coffee in town!', date: '2024-12-13' },
    ]
  },
  {
    id: 3,
    name: 'Book Store',
    address: '789 Elm St, Austin, TX 78701',
    category: 'Retail',
    rating: 4.2,
    totalRatings: 28,
    isFavorite: false,
    image: '📚',
    phone: '+1 (555) 345-6789',
    email: 'books@example.com',
    website: 'www.bookstore.com',
    description: 'Independent bookstore with a wide selection of new and used books.',
    hours: 'Mon-Sat: 10am - 8pm, Sun: 12pm - 6pm',
    owner: 'David Wilson',
    createdAt: '2024-03-10',
    reviews: [
      { id: 4, user: 'Emily Brown', rating: 4, comment: 'Great selection!', date: '2024-12-12' },
    ]
  },
  {
    id: 4,
    name: 'Gym Center',
    address: '321 Pine St, Denver, CO 80202',
    category: 'Fitness',
    rating: 4.0,
    totalRatings: 19,
    isFavorite: false,
    image: '🏋️',
    phone: '+1 (555) 456-7890',
    email: 'gym@example.com',
    website: 'www.gymcenter.com',
    description: 'Modern fitness center with state-of-the-art equipment and classes.',
    hours: 'Mon-Fri: 5am - 11pm, Sat-Sun: 6am - 10pm',
    owner: 'Emily Brown',
    createdAt: '2024-04-05',
    reviews: [
      { id: 5, user: 'Tom Harris', rating: 5, comment: 'Amazing gym!', date: '2024-12-11' },
    ]
  },
  {
    id: 5,
    name: 'Restaurant Deluxe',
    address: '654 Maple Dr, Miami, FL 33101',
    category: 'Food & Beverage',
    rating: 3.8,
    totalRatings: 15,
    isFavorite: false,
    image: '🍽️',
    phone: '+1 (555) 567-8901',
    email: 'deluxe@example.com',
    website: 'www.deluxe.com',
    description: 'Fine dining restaurant specializing in international cuisine.',
    hours: 'Tue-Sun: 5pm - 11pm, Mon: Closed',
    owner: 'Sarah Smith',
    createdAt: '2024-05-12',
    reviews: [
      { id: 6, user: 'Rachel Martinez', rating: 4, comment: 'Delicious food!', date: '2024-12-10' },
    ]
  },
  {
    id: 6,
    name: 'Tech Solutions',
    address: '987 Broadway, New York, NY 10001',
    category: 'Technology',
    rating: 4.7,
    totalRatings: 38,
    isFavorite: true,
    image: '💻',
    phone: '+1 (555) 678-9012',
    email: 'techsolutions@example.com',
    website: 'www.techsolutions.com',
    description: 'IT solutions and computer repair services.',
    hours: 'Mon-Fri: 8am - 8pm, Sat: 9am - 6pm, Sun: Closed',
    owner: 'Lisa Anderson',
    createdAt: '2024-06-18',
    reviews: [
      { id: 7, user: 'John Doe', rating: 5, comment: 'Fixed my laptop fast!', date: '2024-12-09' },
    ]
  },
];

const UserStores = () => {
  const [stores, setStores] = useState([]);
  const [filteredStores, setFilteredStores] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('');
  const [sortBy, setSortBy] = useState('rating');
  const [sortDirection, setSortDirection] = useState('desc');
  const [currentPage, setCurrentPage] = useState(1);
  const [pageSize, setPageSize] = useState(6);
  const [selectedStore, setSelectedStore] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [userRating, setUserRating] = useState(0);
  const [userReview, setUserReview] = useState('');
  const [isRatingLoading, setIsRatingLoading] = useState(false);

  // Load stores
  useEffect(() => {
    const loadStores = async () => {
      setIsLoading(true);
      try {
        await new Promise(resolve => setTimeout(resolve, 1000));
        setStores(mockStores);
        setFilteredStores(mockStores);
      } catch (error) {
        toast.error('Failed to load stores');
      } finally {
        setIsLoading(false);
      }
    };
    loadStores();
  }, []);

  // Filter and sort stores
  useEffect(() => {
    let result = [...stores];

    if (searchQuery) {
      const query = searchQuery.toLowerCase();
      result = result.filter(store =>
        store.name.toLowerCase().includes(query) ||
        store.address.toLowerCase().includes(query) ||
        store.category.toLowerCase().includes(query)
      );
    }

    if (selectedCategory) {
      result = result.filter(store => store.category === selectedCategory);
    }

    result.sort((a, b) => {
      let aVal = a[sortBy];
      let bVal = b[sortBy];
      
      if (typeof aVal === 'string') {
        aVal = aVal.toLowerCase();
        bVal = bVal.toLowerCase();
      }
      
      if (aVal < bVal) return sortDirection === 'asc' ? -1 : 1;
      if (aVal > bVal) return sortDirection === 'asc' ? 1 : -1;
      return 0;
    });

    setFilteredStores(result);
    setCurrentPage(1);
  }, [stores, searchQuery, selectedCategory, sortBy, sortDirection]);

  // Get unique categories
  const categories = [...new Set(stores.map(store => store.category))];

  // Pagination
  const totalPages = Math.ceil(filteredStores.length / pageSize);
  const startIndex = (currentPage - 1) * pageSize;
  const endIndex = startIndex + pageSize;
  const currentStores = filteredStores.slice(startIndex, endIndex);

  // Handle sort
  const handleSort = (field) => {
    if (sortBy === field) {
      setSortDirection(sortDirection === 'asc' ? 'desc' : 'asc');
    } else {
      setSortBy(field);
      setSortDirection('asc');
    }
  };

  // Handle favorite toggle
  const handleToggleFavorite = (storeId) => {
    setStores(stores.map(store =>
      store.id === storeId
        ? { ...store, isFavorite: !store.isFavorite }
        : store
    ));
    const store = stores.find(s => s.id === storeId);
    toast.success(store?.isFavorite ? 'Removed from favorites' : 'Added to favorites');
  };

  // Handle view store
  const handleViewStore = (store) => {
    setSelectedStore(store);
    setUserRating(0);
    setUserReview('');
    setIsModalOpen(true);
  };

  // Handle submit rating
  const handleSubmitRating = async () => {
    if (userRating === 0) {
      toast.warning('Please select a rating');
      return;
    }

    setIsRatingLoading(true);
    try {
      await new Promise(resolve => setTimeout(resolve, 1000));
      toast.success('Rating submitted successfully!');
      setIsModalOpen(false);
    } catch (error) {
      toast.error('Failed to submit rating');
    } finally {
      setIsRatingLoading(false);
    }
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

  const cardVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.3,
      },
    },
  };

  return (
    <motion.div
      variants={containerVariants}
      initial="hidden"
      animate="visible"
      className="space-y-6"
    >
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Discover Stores</h1>
          <p className="text-sm text-gray-500 dark:text-gray-400">
            Find and rate your favorite stores
          </p>
        </div>
        <div className="flex items-center gap-3">
          <Button
            variant="outline"
            size="sm"
            leftIcon={<FaFilter />}
          >
            Filters
          </Button>
        </div>
      </div>

      {/* Search and Filters */}
      <Card variant="glass" padding="md">
        <div className="flex flex-col sm:flex-row gap-4">
          <div className="flex-1">
            <SearchBar
              placeholder="Search by name, address, or category..."
              value={searchQuery}
              onChange={setSearchQuery}
              size="md"
            />
          </div>
          <div className="flex flex-wrap gap-3">
            <select
              value={selectedCategory}
              onChange={(e) => setSelectedCategory(e.target.value)}
              className="
                px-4 py-2.5
                rounded-lg
                border border-gray-300 dark:border-gray-600
                bg-white dark:bg-gray-800
                text-gray-700 dark:text-gray-300
                text-sm
                focus:outline-none focus:ring-2 focus:ring-blue-500/50
              "
            >
              <option value="">All Categories</option>
              {categories.map(category => (
                <option key={category} value={category}>{category}</option>
              ))}
            </select>
            <select
              value={`${sortBy}-${sortDirection}`}
              onChange={(e) => {
                const [field, direction] = e.target.value.split('-');
                setSortBy(field);
                setSortDirection(direction);
              }}
              className="
                px-4 py-2.5
                rounded-lg
                border border-gray-300 dark:border-gray-600
                bg-white dark:bg-gray-800
                text-gray-700 dark:text-gray-300
                text-sm
                focus:outline-none focus:ring-2 focus:ring-blue-500/50
              "
            >
              <option value="rating-desc">Highest Rated</option>
              <option value="rating-asc">Lowest Rated</option>
              <option value="name-asc">Name (A-Z)</option>
              <option value="name-desc">Name (Z-A)</option>
              <option value="totalRatings-desc">Most Popular</option>
              <option value="totalRatings-asc">Least Popular</option>
            </select>
            {(searchQuery || selectedCategory) && (
              <Button
                variant="ghost"
                size="sm"
                onClick={() => {
                  setSearchQuery('');
                  setSelectedCategory('');
                }}
              >
                Clear Filters
              </Button>
            )}
          </div>
        </div>
      </Card>

      {/* Store Grid */}
      {isLoading ? (
        <div className="flex items-center justify-center min-h-[400px]">
          <Loader type="dots" size="lg" label="Loading stores..." />
        </div>
      ) : currentStores.length === 0 ? (
        <EmptyState
          icon="store"
          title="No stores found"
          description={searchQuery || selectedCategory
            ? "No stores match your search criteria. Try adjusting your filters."
            : "No stores are available at the moment. Check back later!"
          }
          actionLabel={searchQuery || selectedCategory ? "Clear Filters" : "Browse All"}
          onAction={() => {
            if (searchQuery || selectedCategory) {
              setSearchQuery('');
              setSelectedCategory('');
            }
          }}
        />
      ) : (
        <>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {currentStores.map((store, index) => (
              <motion.div
                key={store.id}
                variants={cardVariants}
                custom={index}
                initial="hidden"
                animate="visible"
                transition={{ delay: index * 0.05 }}
              >
                <Card
                  variant="glass"
                  padding="md"
                  className="h-full hover:shadow-xl transition-shadow duration-300"
                >
                  {/* Store Image/Icon */}
                  <div className="relative">
                    <div className="w-full h-32 bg-gradient-to-r from-blue-500/20 to-purple-500/20 rounded-xl flex items-center justify-center text-6xl">
                      {store.image}
                    </div>
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        handleToggleFavorite(store.id);
                      }}
                      className="absolute top-3 right-3 p-2 rounded-full bg-white/90 dark:bg-gray-900/90 backdrop-blur-sm shadow-lg hover:scale-110 transition-transform duration-200"
                    >
                      {store.isFavorite ? (
                        <FaHeart className="text-red-500" size={18} />
                      ) : (
                        <FaRegHeart className="text-gray-400" size={18} />
                      )}
                    </button>
                  </div>

                  {/* Store Info */}
                  <div className="mt-4">
                    <div className="flex items-start justify-between">
                      <div>
                        <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
                          {store.name}
                        </h3>
                        <div className="flex items-center gap-2 mt-1">
                          <span className="text-xs px-2 py-0.5 bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-300 rounded-full">
                            {store.category}
                          </span>
                        </div>
                      </div>
                      <div className="flex flex-col items-end">
                        <RatingStars rating={store.rating} size="sm" readOnly />
                        <span className="text-xs text-gray-500 dark:text-gray-400 mt-1">
                          {store.totalRatings} reviews
                        </span>
                      </div>
                    </div>

                    <div className="flex items-center gap-2 mt-3 text-sm text-gray-500 dark:text-gray-400">
                      <FaMapMarkerAlt size={14} className="flex-shrink-0" />
                      <span className="truncate">{store.address}</span>
                    </div>

                    <div className="mt-4 flex items-center gap-2">
                      <Button
                        variant="primary"
                        size="sm"
                        className="flex-1"
                        onClick={() => handleViewStore(store)}
                      >
                        <FaEye className="mr-2" size={14} />
                        View Details
                      </Button>
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => handleViewStore(store)}
                      >
                        <FaStar size={14} />
                      </Button>
                    </div>
                  </div>
                </Card>
              </motion.div>
            ))}
          </div>

          {/* Pagination */}
          {filteredStores.length > pageSize && (
            <Pagination
              currentPage={currentPage}
              totalPages={totalPages}
              totalItems={filteredStores.length}
              pageSize={pageSize}
              onPageChange={setCurrentPage}
              onPageSizeChange={setPageSize}
              pageSizeOptions={[6, 12, 24, 48]}
            />
          )}
        </>
      )}

      {/* Store Details Modal */}
      {selectedStore && (
        <Modal
          isOpen={isModalOpen}
          onClose={() => setIsModalOpen(false)}
          title={selectedStore.name}
          size="lg"
          footer={
            <div className="flex items-center gap-3 w-full">
              <Button
                variant="primary"
                size="md"
                onClick={handleSubmitRating}
                isLoading={isRatingLoading}
                disabled={isRatingLoading || userRating === 0}
                className="flex-1"
              >
                {userRating > 0 ? `Submit ${userRating} Star Rating` : 'Select a Rating'}
              </Button>
              <Button
                variant="ghost"
                size="md"
                onClick={() => setIsModalOpen(false)}
              >
                Close
              </Button>
            </div>
          }
        >
          <div className="space-y-6">
            {/* Store Header */}
            <div className="flex items-start gap-4">
              <div className="text-5xl">{selectedStore.image}</div>
              <div className="flex-1">
                <div className="flex items-start justify-between">
                  <div>
                    <h2 className="text-xl font-bold text-gray-900 dark:text-white">
                      {selectedStore.name}
                    </h2>
                    <div className="flex items-center gap-3 mt-1">
                      <span className="text-sm text-gray-500 dark:text-gray-400">
                        {selectedStore.category}
                      </span>
                      <span className="w-1 h-1 rounded-full bg-gray-300 dark:bg-gray-600" />
                      <span className="text-sm text-gray-500 dark:text-gray-400">
                        {selectedStore.owner}
                      </span>
                    </div>
                  </div>
                  <div className="text-right">
                    <RatingStars rating={selectedStore.rating} size="md" readOnly />
                    <span className="text-sm text-gray-500 dark:text-gray-400">
                      {selectedStore.totalRatings} reviews
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* Rating Section */}
            <div className="p-4 bg-gray-50 dark:bg-gray-800/30 rounded-xl">
              <h4 className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-3">
                Rate this store
              </h4>
              <div className="flex items-center gap-4">
                <RatingStars
                  rating={userRating}
                  size="lg"
                  onRatingChange={setUserRating}
                  interactive
                  readOnly={isRatingLoading}
                />
                {userRating > 0 && (
                  <span className="text-sm font-medium text-gray-900 dark:text-white">
                    {userRating} / 5
                  </span>
                )}
              </div>
              <Input
                type="textarea"
                placeholder="Write a review (optional)"
                value={userReview}
                onChange={(e) => setUserReview(e.target.value)}
                rows={2}
                className="mt-3"
                disabled={isRatingLoading}
              />
            </div>

            {/* Store Details */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-3">
                <div className="flex items-center gap-3 text-sm">
                  <FaMapMarkerAlt className="text-gray-400 flex-shrink-0" />
                  <span className="text-gray-600 dark:text-gray-400">{selectedStore.address}</span>
                </div>
                <div className="flex items-center gap-3 text-sm">
                  <FaPhone className="text-gray-400 flex-shrink-0" />
                  <span className="text-gray-600 dark:text-gray-400">{selectedStore.phone}</span>
                </div>
                <div className="flex items-center gap-3 text-sm">
                  <FaEnvelope className="text-gray-400 flex-shrink-0" />
                  <span className="text-gray-600 dark:text-gray-400">{selectedStore.email}</span>
                </div>
              </div>
              <div className="space-y-3">
                <div className="flex items-center gap-3 text-sm">
                  <FaGlobe className="text-gray-400 flex-shrink-0" />
                  <span className="text-gray-600 dark:text-gray-400">{selectedStore.website}</span>
                </div>
                <div className="flex items-center gap-3 text-sm">
                  <FaClock className="text-gray-400 flex-shrink-0" />
                  <span className="text-gray-600 dark:text-gray-400">{selectedStore.hours}</span>
                </div>
                <div className="flex items-center gap-3 text-sm">
                  <FaCalendarAlt className="text-gray-400 flex-shrink-0" />
                  <span className="text-gray-600 dark:text-gray-400">
                    Joined {new Date(selectedStore.createdAt).toLocaleDateString()}
                  </span>
                </div>
              </div>
            </div>

            {/* Description */}
            {selectedStore.description && (
              <div>
                <h4 className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  About
                </h4>
                <p className="text-sm text-gray-600 dark:text-gray-400">
                  {selectedStore.description}
                </p>
              </div>
            )}

            {/* Reviews */}
            {selectedStore.reviews && selectedStore.reviews.length > 0 && (
              <div>
                <h4 className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-3">
                  Recent Reviews
                </h4>
                <div className="space-y-3">
                  {selectedStore.reviews.slice(0, 3).map((review) => (
                    <div key={review.id} className="p-3 bg-gray-50 dark:bg-gray-800/30 rounded-xl">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2">
                          <div className="w-8 h-8 rounded-full bg-gradient-to-r from-blue-400 to-purple-400 flex items-center justify-center text-white text-xs font-semibold">
                            {review.user.charAt(0)}
                          </div>
                          <span className="font-medium text-gray-900 dark:text-white text-sm">
                            {review.user}
                          </span>
                        </div>
                        <div className="flex items-center gap-2">
                          <RatingStars rating={review.rating} size="sm" readOnly />
                          <span className="text-xs text-gray-500 dark:text-gray-400">
                            {new Date(review.date).toLocaleDateString()}
                          </span>
                        </div>
                      </div>
                      {review.comment && (
                        <p className="mt-2 text-sm text-gray-600 dark:text-gray-400">
                          "{review.comment}"
                        </p>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </Modal>
      )}
    </motion.div>
  );
};

export default UserStores;