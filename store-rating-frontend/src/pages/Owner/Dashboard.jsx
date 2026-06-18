import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { 
  FaStar, 
  FaUsers, 
  FaComment, 
  FaStore,
  FaChartLine,
  FaCalendarAlt,
  FaUser,
  FaEnvelope,
  FaStarHalfAlt,
  FaRegStar,
  FaArrowUp,
  FaArrowDown,
  FaPlus,
  FaSearch,
  FaEllipsisV,
  FaThumbsUp,
  FaThumbsDown,
  FaClock
} from 'react-icons/fa';
import {
  LineChart,
  Line,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
} from 'recharts';
import Card from '../../components/common/Card';
import Button from '../../components/common/Button';
import Loader from '../../components/common/Loader';
import EmptyState from '../../components/common/EmptyState';
import RatingStars from '../../components/common/RatingStars';
import Table from '../../components/common/Table';
import { useAuth } from '../../hooks/useAuth';

// Mock data
const mockRatingsData = [
  { id: 1, user: 'John Doe', email: 'john@example.com', rating: 5, date: '2024-12-15T10:30:00', review: 'Excellent service! Highly recommend.', helpful: 12, unhelpful: 1 },
  { id: 2, user: 'Sarah Smith', email: 'sarah@example.com', rating: 4, date: '2024-12-14T15:45:00', review: 'Great experience overall.', helpful: 8, unhelpful: 0 },
  { id: 3, user: 'Mike Johnson', email: 'mike@example.com', rating: 3, date: '2024-12-13T09:20:00', review: 'Good but could be better.', helpful: 5, unhelpful: 2 },
  { id: 4, user: 'Emily Brown', email: 'emily@example.com', rating: 5, date: '2024-12-12T14:10:00', review: 'Absolutely amazing! Will come again.', helpful: 15, unhelpful: 0 },
  { id: 5, user: 'David Wilson', email: 'david@example.com', rating: 4, date: '2024-12-11T11:00:00', review: 'Very satisfied with the service.', helpful: 7, unhelpful: 1 },
  { id: 6, user: 'Lisa Anderson', email: 'lisa@example.com', rating: 5, date: '2024-12-10T08:30:00', review: 'Best store in town!', helpful: 20, unhelpful: 0 },
  { id: 7, user: 'Tom Harris', email: 'tom@example.com', rating: 3, date: '2024-12-09T16:20:00', review: 'Average experience.', helpful: 3, unhelpful: 2 },
  { id: 8, user: 'Rachel Martinez', email: 'rachel@example.com', rating: 4, date: '2024-12-08T13:45:00', review: 'Good quality and friendly staff.', helpful: 9, unhelpful: 0 },
];

const ratingTrendData = [
  { month: 'Jan', ratings: 12 },
  { month: 'Feb', ratings: 18 },
  { month: 'Mar', ratings: 15 },
  { month: 'Apr', ratings: 25 },
  { month: 'May', ratings: 30 },
  { month: 'Jun', ratings: 28 },
  { month: 'Jul', ratings: 35 },
  { month: 'Aug', ratings: 42 },
  { month: 'Sep', ratings: 38 },
  { month: 'Oct', ratings: 45 },
  { month: 'Nov', ratings: 52 },
  { month: 'Dec', ratings: 48 },
];

const ratingDistribution = [
  { rating: '5 Stars', count: 35 },
  { rating: '4 Stars', count: 28 },
  { rating: '3 Stars', count: 15 },
  { rating: '2 Stars', count: 8 },
  { rating: '1 Star', count: 4 },
];

const COLORS = ['#22c55e', '#3b82f6', '#eab308', '#f97316', '#ef4444'];

const OwnerDashboard = () => {
  const { user } = useAuth();
  const [isLoading, setIsLoading] = useState(true);
  const [ratings, setRatings] = useState([]);
  const [stats, setStats] = useState({
    averageRating: 0,
    totalReviews: 0,
    totalUsers: 0,
    ratingTrend: 0,
  });

  // Load data
  useEffect(() => {
    const loadData = async () => {
      setIsLoading(true);
      try {
        await new Promise(resolve => setTimeout(resolve, 1000));
        setRatings(mockRatingsData);
        
        // Calculate stats
        const total = mockRatingsData.length;
        const avg = mockRatingsData.reduce((sum, r) => sum + r.rating, 0) / total;
        const uniqueUsers = new Set(mockRatingsData.map(r => r.user)).size;
        
        setStats({
          averageRating: avg,
          totalReviews: total,
          totalUsers: uniqueUsers,
          ratingTrend: 12.5, // percentage increase
        });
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

  // Stat cards
  const statCards = [
    {
      title: 'Average Rating',
      value: stats.averageRating.toFixed(1),
      icon: FaStar,
      color: 'text-yellow-500',
      bgColor: 'bg-yellow-100 dark:bg-yellow-900/20',
      subtitle: `${stats.totalReviews} reviews`,
    },
    {
      title: 'Total Reviews',
      value: stats.totalReviews,
      icon: FaComment,
      color: 'text-blue-500',
      bgColor: 'bg-blue-100 dark:bg-blue-900/20',
      subtitle: `+${Math.round(stats.totalReviews * 0.15)} this month`,
    },
    {
      title: 'Total Users Rated',
      value: stats.totalUsers,
      icon: FaUsers,
      color: 'text-green-500',
      bgColor: 'bg-green-100 dark:bg-green-900/20',
      subtitle: 'Unique reviewers',
    },
    {
      title: 'Rating Trend',
      value: `${stats.ratingTrend > 0 ? '+' : ''}${stats.ratingTrend.toFixed(1)}%`,
      icon: FaChartLine,
      color: 'text-purple-500',
      bgColor: 'bg-purple-100 dark:bg-purple-900/20',
      subtitle: 'vs last month',
      trendUp: stats.ratingTrend > 0,
    },
  ];

  // Table columns for ratings
  const columns = [
    {
      header: 'User',
      accessor: 'user',
      render: (value, item) => (
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-full bg-gradient-to-r from-blue-400 to-purple-400 flex items-center justify-center text-white text-xs font-semibold">
            {value.charAt(0)}
          </div>
          <div>
            <p className="font-medium text-gray-900 dark:text-white text-sm">{value}</p>
            <p className="text-xs text-gray-500 dark:text-gray-400">{item.email}</p>
          </div>
        </div>
      ),
    },
    {
      header: 'Rating',
      accessor: 'rating',
      render: (value) => (
        <RatingStars rating={value} size="sm" readOnly />
      ),
    },
    {
      header: 'Review',
      accessor: 'review',
      render: (value) => (
        <p className="text-sm text-gray-600 dark:text-gray-400 truncate max-w-[200px]">
          {value || 'No review provided'}
        </p>
      ),
    },
    {
      header: 'Date',
      accessor: 'date',
      render: (value) => (
        <div className="flex items-center gap-2">
          <FaCalendarAlt size={12} className="text-gray-400" />
          <span className="text-sm text-gray-600 dark:text-gray-400">
            {new Date(value).toLocaleDateString()}
          </span>
        </div>
      ),
    },
    {
      header: 'Helpful',
      accessor: 'helpful',
      render: (value, item) => (
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-1 text-green-600 dark:text-green-400">
            <FaThumbsUp size={12} />
            <span className="text-sm">{value}</span>
          </div>
          <div className="flex items-center gap-1 text-red-600 dark:text-red-400">
            <FaThumbsDown size={12} />
            <span className="text-sm">{item.unhelpful}</span>
          </div>
        </div>
      ),
    },
  ];

  // Quick actions
  const quickActions = [
    { label: 'View All Ratings', icon: FaStar, path: '/owner/ratings', color: 'yellow' },
    { label: 'Manage Store', icon: FaStore, path: '/owner/store', color: 'blue' },
    { label: 'Reply to Reviews', icon: FaComment, path: '/owner/reviews', color: 'green' },
    { label: 'View Analytics', icon: FaChartLine, path: '/owner/store/analytics', color: 'purple' },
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
                  Store Dashboard 👋
                </h1>
                <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">
                  Welcome back, {user?.name || 'Store Owner'}! Here's your store performance overview.
                </p>
              </div>
              <div className="flex items-center gap-3">
                <Button
                  variant="primary"
                  size="sm"
                  leftIcon={<FaPlus />}
                  as="a"
                  href="/owner/store"
                >
                  Manage Store
                </Button>
                <Button
                  variant="outline"
                  size="sm"
                  leftIcon={<FaSearch />}
                  as="a"
                  href="/owner/ratings"
                >
                  View Ratings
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
                {stat.trendUp !== undefined && (
                  <div className={`flex items-center gap-1 text-sm ${stat.trendUp ? 'text-green-500' : 'text-red-500'}`}>
                    {stat.trendUp ? <FaArrowUp size={12} /> : <FaArrowDown size={12} />}
                    <span>{stat.value}</span>
                  </div>
                )}
              </div>
              <div className="mt-3">
                <h3 className="text-2xl font-bold text-gray-900 dark:text-white">
                  {stat.value}
                </h3>
                <p className="text-sm text-gray-500 dark:text-gray-400">{stat.title}</p>
                {stat.subtitle && (
                  <p className="text-xs text-gray-400 dark:text-gray-500 mt-1">{stat.subtitle}</p>
                )}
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
              yellow: 'bg-yellow-100 dark:bg-yellow-900/20 text-yellow-600 dark:text-yellow-400 hover:bg-yellow-200 dark:hover:bg-yellow-900/30',
              blue: 'bg-blue-100 dark:bg-blue-900/20 text-blue-600 dark:text-blue-400 hover:bg-blue-200 dark:hover:bg-blue-900/30',
              green: 'bg-green-100 dark:bg-green-900/20 text-green-600 dark:text-green-400 hover:bg-green-200 dark:hover:bg-green-900/30',
              purple: 'bg-purple-100 dark:bg-purple-900/20 text-purple-600 dark:text-purple-400 hover:bg-purple-200 dark:hover:bg-purple-900/30',
            };
            return (
              <a key={index} href={action.path}>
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
              </a>
            );
          })}
        </div>
      </motion.div>

      {/* Charts Section */}
      <motion.div
        variants={itemVariants}
        className="grid grid-cols-1 lg:grid-cols-3 gap-6"
      >
        {/* Rating Trend Chart */}
        <Card
          variant="glass"
          padding="md"
          className="lg:col-span-2"
          header={
            <div className="flex items-center justify-between">
              <h3 className="font-semibold text-gray-900 dark:text-white">
                Rating Trends
              </h3>
              <div className="flex items-center gap-2 text-sm text-gray-500 dark:text-gray-400">
                <FaClock size={12} />
                <span>Last 12 months</span>
              </div>
            </div>
          }
        >
          <div className="h-72">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={ratingTrendData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" className="dark:stroke-gray-700" />
                <XAxis dataKey="month" stroke="#9ca3af" />
                <YAxis stroke="#9ca3af" />
                <Tooltip
                  contentStyle={{
                    backgroundColor: 'rgba(255,255,255,0.9)',
                    borderColor: '#e5e7eb',
                    borderRadius: '8px',
                    backdropFilter: 'blur(8px)',
                  }}
                />
                <Legend />
                <Line
                  type="monotone"
                  dataKey="ratings"
                  stroke="#3b82f6"
                  strokeWidth={3}
                  dot={{ fill: '#3b82f6', r: 4 }}
                  activeDot={{ r: 6 }}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </Card>

        {/* Rating Distribution */}
        <Card
          variant="glass"
          padding="md"
          header={
            <h3 className="font-semibold text-gray-900 dark:text-white">
              Rating Distribution
            </h3>
          }
        >
          <div className="h-72">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={ratingDistribution}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={80}
                  paddingAngle={5}
                  dataKey="count"
                >
                  {ratingDistribution.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip
                  contentStyle={{
                    backgroundColor: 'rgba(255,255,255,0.9)',
                    borderColor: '#e5e7eb',
                    borderRadius: '8px',
                    backdropFilter: 'blur(8px)',
                  }}
                />
                <Legend />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </Card>
      </motion.div>

      {/* Recent Ratings Table */}
      <motion.div variants={itemVariants}>
        <Card
          variant="glass"
          padding="md"
          header={
            <div className="flex items-center justify-between">
              <h3 className="font-semibold text-gray-900 dark:text-white">
                Recent Ratings
              </h3>
              <Button
                variant="ghost"
                size="sm"
                as="a"
                href="/owner/ratings"
              >
                View All
              </Button>
            </div>
          }
        >
          {ratings.length > 0 ? (
            <Table
              columns={columns}
              data={ratings.slice(0, 5)}
              keyField="id"
              striped
              hoverable
            />
          ) : (
            <EmptyState
              icon="star"
              title="No ratings yet"
              description="Start promoting your store to get ratings from customers."
              actionLabel="Share Store"
            />
          )}
        </Card>
      </motion.div>
    </motion.div>
  );
};

export default OwnerDashboard;