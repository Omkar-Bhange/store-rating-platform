import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { 
  FaStar, 
  FaStore, 
  FaHeart, 
  FaComment, 
  FaSearch,
  FaPlus,
  FaClock,
  FaArrowRight,
  FaFire,
  FaMapMarkerAlt,
  FaUserFriends,
  FaChartBar,
  FaThumbsUp
} from 'react-icons/fa';
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  LineChart,
  Line,
  PieChart,
  Pie,
  Cell
} from 'recharts';
import Card from '../../components/common/Card';
import Button from '../../components/common/Button';
import Loader from '../../components/common/Loader';
import EmptyState from '../../components/common/EmptyState';
import RatingStars from '../../components/common/RatingStars';
import { useAuth } from '../../hooks/useAuth';

// Mock data
const userStats = {
  totalRatings: 24,
  storesVisited: 18,
  favorites: 7,
  totalReviews: 15,
};

const recentRatings = [
  {
    id: 1,
    store: 'Tech Hub',
    rating: 5,
    review: 'Excellent store! Great products and amazing customer service.',
    date: '2024-12-15T10:30:00',
    address: '123 Main St, San Francisco, CA',
  },
  {
    id: 2,
    store: 'Coffee Shop',
    rating: 4,
    review: 'Great coffee and cozy atmosphere. Perfect for working.',
    date: '2024-12-14T15:45:00',
    address: '456 Oak Ave, Portland, OR',
  },
  {
    id: 3,
    store: 'Book Store',
    rating: 3,
    review: 'Good selection of books, but prices are a bit high.',
    date: '2024-12-13T09:20:00',
    address: '789 Elm St, Austin, TX',
  },
];

const recommendedStores = [
  {
    id: 1,
    name: 'Gym Center',
    category: 'Fitness',
    rating: 4.5,
    totalRatings: 45,
    address: '321 Pine St, Denver, CO',
    image: '🏋️',
  },
  {
    id: 2,
    name: 'Restaurant Deluxe',
    category: 'Food & Beverage',
    rating: 4.8,
    totalRatings: 32,
    address: '654 Maple Dr, Miami, FL',
    image: '🍽️',
  },
  {
    id: 3,
    name: 'Tech Hub',
    category: 'Technology',
    rating: 4.2,
    totalRatings: 28,
    address: '123 Main St, San Francisco, CA',
    image: '💻',
  },
];

const ratingDistribution = [
  { rating: '5 Stars', count: 10 },
  { rating: '4 Stars', count: 8 },
  { rating: '3 Stars', count: 4 },
  { rating: '2 Stars', count: 1 },
  { rating: '1 Star', count: 1 },
];

const COLORS = ['#22c55e', '#3b82f6', '#eab308', '#f97316', '#ef4444'];

const UserDashboard = () => {
  const { user } = useAuth();
  const [isLoading, setIsLoading] = useState(true);

  // Simulate loading
  useEffect(() => {
    const loadData = async () => {
      setIsLoading(true);
      try {
        await new Promise(resolve => setTimeout(resolve, 1000));
      } catch (error) {
        console.error('Error loading dashboard data:', error);
      } finally {
        setIsLoading(false);
      }
    };
    loadData();
  }, []);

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

  // Quick actions
  const quickActions = [
    { 
      label: 'Find Stores', 
      icon: FaSearch, 
      path: '/user/stores',
      color: 'blue' 
    },
    { 
      label: 'Rate Store', 
      icon: FaStar, 
      path: '/user/stores',
      color: 'yellow' 
    },
    { 
      label: 'Favorites', 
      icon: FaHeart, 
      path: '/user/favorites',
      color: 'red' 
    },
    { 
      label: 'My Reviews', 
      icon: FaComment, 
      path: '/user/reviews',
      color: 'green' 
    },
  ];

  // Stat cards
  const statCards = [
    {
      title: 'Total Ratings',
      value: userStats.totalRatings,
      icon: FaStar,
      color: 'text-yellow-500',
      bgColor: 'bg-yellow-100 dark:bg-yellow-900/20',
    },
    {
      title: 'Stores Visited',
      value: userStats.storesVisited,
      icon: FaStore,
      color: 'text-blue-500',
      bgColor: 'bg-blue-100 dark:bg-blue-900/20',
    },
    {
      title: 'Favorites',
      value: userStats.favorites,
      icon: FaHeart,
      color: 'text-red-500',
      bgColor: 'bg-red-100 dark:bg-red-900/20',
    },
    {
      title: 'Reviews',
      value: userStats.totalReviews,
      icon: FaComment,
      color: 'text-green-500',
      bgColor: 'bg-green-100 dark:bg-green-900/20',
    },
  ];

  if (isLoading) {
    return (
      <div className="flex items-center justify-center min-h-[400px]">
        <Loader type="dots" size="lg" label="Loading dashboard..." />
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
      {/* Welcome Section */}
      <motion.div variants={itemVariants}>
        <Card variant="glass" padding="lg" className="relative overflow-hidden">
          <div className="absolute top-0 right-0 w-64 h-64 bg-gradient-to-br from-blue-500/10 to-purple-500/10 rounded-full blur-3xl" />
          <div className="relative">
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
              <div>
                <h1 className="text-2xl font-bold text-gray-900 dark:text-white">
                  Welcome back, {user?.name || 'User'}! 👋
                </h1>
                <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">
                  Here's what's happening with your ratings and reviews today.
                </p>
              </div>
              <div className="flex items-center gap-3">
                <Button
                  variant="primary"
                  size="sm"
                  leftIcon={<FaPlus />}
                  as="a"
                  href="/user/stores"
                >
                  Rate a Store
                </Button>
                <Button
                  variant="outline"
                  size="sm"
                  leftIcon={<FaSearch />}
                  as="a"
                  href="/user/stores"
                >
                  Explore
                </Button>
              </div>
            </div>
          </div>
        </Card>
      </motion.div>

      {/* Stats Cards */}
      <motion.div
        variants={itemVariants}
        className="grid grid-cols-2 lg:grid-cols-4 gap-4"
      >
        {statCards.map((stat, index) => {
          const Icon = stat.icon;
          return (
            <Card
              key={index}
              variant="glass"
              padding="md"
              className="hover:shadow-lg transition-shadow duration-300"
            >
              <div className="flex items-start justify-between">
                <div className={`p-3 rounded-xl ${stat.bgColor}`}>
                  <Icon className={`text-xl ${stat.color}`} />
                </div>
              </div>
              <div className="mt-3">
                <h3 className="text-2xl font-bold text-gray-900 dark:text-white">
                  {stat.value}
                </h3>
                <p className="text-sm text-gray-500 dark:text-gray-400">{stat.title}</p>
              </div>
            </Card>
          );
        })}
      </motion.div>

      {/* Quick Actions */}
      <motion.div variants={itemVariants}>
        <h2 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
          Quick Actions
        </h2>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
          {quickActions.map((action, index) => {
            const Icon = action.icon;
            const colorClasses = {
              blue: 'bg-blue-100 dark:bg-blue-900/20 text-blue-600 dark:text-blue-400 hover:bg-blue-200 dark:hover:bg-blue-900/30',
              yellow: 'bg-yellow-100 dark:bg-yellow-900/20 text-yellow-600 dark:text-yellow-400 hover:bg-yellow-200 dark:hover:bg-yellow-900/30',
              red: 'bg-red-100 dark:bg-red-900/20 text-red-600 dark:text-red-400 hover:bg-red-200 dark:hover:bg-red-900/30',
              green: 'bg-green-100 dark:bg-green-900/20 text-green-600 dark:text-green-400 hover:bg-green-200 dark:hover:bg-green-900/30',
            };
            return (
              <Link key={index} to={action.path}>
                <div className={`
                  p-4 rounded-xl
                  flex flex-col items-center gap-2
                  transition-all duration-200
                  hover:scale-105
                  ${colorClasses[action.color]}
                `}>
                  <Icon size={24} />
                  <span className="text-sm font-medium">{action.label}</span>
                </div>
              </Link>
            );
          })}
        </div>
      </motion.div>

      {/* Charts Section */}
      <motion.div
        variants={itemVariants}
        className="grid grid-cols-1 lg:grid-cols-2 gap-6"
      >
        {/* Rating Distribution */}
        <Card
          variant="glass"
          padding="md"
          header={
            <div className="flex items-center justify-between">
              <h3 className="font-semibold text-gray-900 dark:text-white">
                Rating Distribution
              </h3>
              <FaChartBar className="text-gray-400" />
            </div>
          }
        >
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={ratingDistribution}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" className="dark:stroke-gray-700" />
                <XAxis dataKey="rating" stroke="#9ca3af" />
                <YAxis stroke="#9ca3af" />
                <Tooltip
                  contentStyle={{
                    backgroundColor: 'rgba(255,255,255,0.9)',
                    borderColor: '#e5e7eb',
                    borderRadius: '8px',
                    backdropFilter: 'blur(8px)',
                  }}
                />
                <Bar dataKey="count" fill="#3b82f6" radius={[4, 4, 0, 0]}>
                  {ratingDistribution.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </Card>

        {/* Recommended Stores */}
        <Card
          variant="glass"
          padding="md"
          header={
            <div className="flex items-center justify-between">
              <h3 className="font-semibold text-gray-900 dark:text-white">
                Recommended for You
              </h3>
              <Link to="/user/stores" className="text-sm text-blue-600 dark:text-blue-400 hover:underline">
                View All
              </Link>
            </div>
          }
        >
          <div className="space-y-3">
            {recommendedStores.map((store, index) => (
              <Link
                key={index}
                to={`/user/stores/${store.id}`}
                className="
                  block p-3
                  rounded-xl
                  hover:bg-gray-50 dark:hover:bg-gray-800/50
                  transition-colors duration-200
                "
              >
                <div className="flex items-center gap-4">
                  <div className="text-3xl">{store.image}</div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between">
                      <p className="font-medium text-gray-900 dark:text-white truncate">
                        {store.name}
                      </p>
                      <div className="flex items-center gap-1">
                        <RatingStars rating={store.rating} size="sm" readOnly />
                        <span className="text-xs text-gray-500 dark:text-gray-400 ml-1">
                          ({store.totalRatings})
                        </span>
                      </div>
                    </div>
                    <div className="flex items-center gap-3 mt-1">
                      <span className="text-xs text-gray-500 dark:text-gray-400">
                        {store.category}
                      </span>
                      <span className="w-1 h-1 rounded-full bg-gray-300 dark:bg-gray-600" />
                      <div className="flex items-center gap-1 text-xs text-gray-500 dark:text-gray-400">
                        <FaMapMarkerAlt size={10} />
                        <span className="truncate">{store.address}</span>
                      </div>
                    </div>
                  </div>
                  <FaArrowRight size={14} className="text-gray-400" />
                </div>
              </Link>
            ))}
          </div>
        </Card>
      </motion.div>

      {/* Recent Ratings */}
      <motion.div variants={itemVariants}>
        <Card
          variant="glass"
          padding="md"
          header={
            <div className="flex items-center justify-between">
              <h3 className="font-semibold text-gray-900 dark:text-white">
                Recent Ratings
              </h3>
              <Link to="/user/ratings" className="text-sm text-blue-600 dark:text-blue-400 hover:underline">
                View All
              </Link>
            </div>
          }
        >
          {recentRatings.length > 0 ? (
            <div className="space-y-4">
              {recentRatings.map((rating, index) => (
                <div
                  key={index}
                  className="flex items-start gap-4 p-3 rounded-xl hover:bg-gray-50 dark:hover:bg-gray-800/50 transition-colors duration-200"
                >
                  <div className="p-2 rounded-lg bg-yellow-100 dark:bg-yellow-900/20 text-yellow-600 dark:text-yellow-400">
                    <FaStar size={16} />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between flex-wrap gap-2">
                      <div>
                        <p className="font-medium text-gray-900 dark:text-white">
                          {rating.store}
                        </p>
                        <div className="flex items-center gap-2 mt-1">
                          <RatingStars rating={rating.rating} size="sm" readOnly />
                          <span className="text-xs text-gray-500 dark:text-gray-400">
                            {new Date(rating.date).toLocaleDateString()}
                          </span>
                        </div>
                      </div>
                      <div className="flex items-center gap-2 text-xs text-gray-500 dark:text-gray-400">
                        <FaMapMarkerAlt size={12} />
                        <span className="truncate max-w-[150px]">{rating.address}</span>
                      </div>
                    </div>
                    {rating.review && (
                      <p className="mt-2 text-sm text-gray-600 dark:text-gray-400 line-clamp-2">
                        "{rating.review}"
                      </p>
                    )}
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <EmptyState
              icon="star"
              title="No ratings yet"
              description="Start rating stores to see your ratings here."
              actionLabel="Explore Stores"
              onAction={() => window.location.href = '/user/stores'}
            />
          )}
        </Card>
      </motion.div>

      {/* Activity Summary */}
      <motion.div variants={itemVariants}>
        <Card
          variant="glass"
          padding="md"
          header={
            <div className="flex items-center justify-between">
              <h3 className="font-semibold text-gray-900 dark:text-white">
                Activity Summary
              </h3>
              <div className="flex items-center gap-2 text-sm text-gray-500 dark:text-gray-400">
                <FaClock size={12} />
                <span>Last 30 days</span>
              </div>
            </div>
          }
        >
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            <div className="p-4 bg-blue-50 dark:bg-blue-900/10 rounded-xl text-center">
              <div className="flex items-center justify-center gap-2 text-blue-600 dark:text-blue-400">
                <FaStar />
                <span className="text-2xl font-bold">12</span>
              </div>
              <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">Ratings Given</p>
            </div>
            <div className="p-4 bg-green-50 dark:bg-green-900/10 rounded-xl text-center">
              <div className="flex items-center justify-center gap-2 text-green-600 dark:text-green-400">
                <FaStore />
                <span className="text-2xl font-bold">8</span>
              </div>
              <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">Stores Visited</p>
            </div>
            <div className="p-4 bg-purple-50 dark:bg-purple-900/10 rounded-xl text-center">
              <div className="flex items-center justify-center gap-2 text-purple-600 dark:text-purple-400">
                <FaUserFriends />
                <span className="text-2xl font-bold">5</span>
              </div>
              <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">New Followers</p>
            </div>
            <div className="p-4 bg-orange-50 dark:bg-orange-900/10 rounded-xl text-center">
              <div className="flex items-center justify-center gap-2 text-orange-600 dark:text-orange-400">
                <FaThumbsUp />
                <span className="text-2xl font-bold">24</span>
              </div>
              <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">Helpful Votes</p>
            </div>
          </div>
        </Card>
      </motion.div>
    </motion.div>
  );
};

export default UserDashboard;