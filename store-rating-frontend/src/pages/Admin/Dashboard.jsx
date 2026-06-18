import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import {
  FaUsers,
  FaStore,
  FaStar,
  FaUserCheck,
  FaPlus,
  FaSearch,
  FaChartLine,
  FaArrowUp,
  FaArrowDown,
  FaEllipsisV
} from 'react-icons/fa';
import adminService from "../../services/adminService";
import {
  LineChart,
  Line,
  
  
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
import { useNavigate } from "react-router-dom";
import Card from '../../components/common/Card';
//import Loader from '../../components/common/Loader';
import Button from '../../components/common/Button';
//import EmptyState from '../../components/common/EmptyState';

// Mock data
const userGrowthData = [
  { month: 'Jan', users: 120, stores: 45 },
  { month: 'Feb', users: 150, stores: 52 },
  { month: 'Mar', users: 180, stores: 58 },
  { month: 'Apr', users: 220, stores: 65 },
  { month: 'May', users: 280, stores: 72 },
  { month: 'Jun', users: 350, stores: 85 },
  { month: 'Jul', users: 420, stores: 95 },
  { month: 'Aug', users: 500, stores: 108 },
  { month: 'Sep', users: 580, stores: 120 },
  { month: 'Oct', users: 650, stores: 135 },
  { month: 'Nov', users: 720, stores: 150 },
  { month: 'Dec', users: 800, stores: 165 },
];

const ratingDistributionData = [
  { rating: '5 Stars', count: 450 },
  { rating: '4 Stars', count: 320 },
  { rating: '3 Stars', count: 180 },
  { rating: '2 Stars', count: 90 },
  { rating: '1 Star', count: 40 },
];

const COLORS = ['#22c55e', '#3b82f6', '#eab308', '#f97316', '#ef4444'];



const recentActivities = [
  { id: 1, user: 'John Doe', action: 'rated', store: 'Tech Hub', time: '5 minutes ago', type: 'rating' },
  { id: 2, user: 'Sarah Smith', action: 'registered', store: null, time: '15 minutes ago', type: 'user' },
  { id: 3, user: 'Mike Johnson', action: 'created', store: 'Coffee Shop', time: '1 hour ago', type: 'store' },
  { id: 4, user: 'Emily Brown', action: 'rated', store: 'Book Store', time: '2 hours ago', type: 'rating' },
  { id: 5, user: 'David Wilson', action: 'updated', store: 'Gym Center', time: '3 hours ago', type: 'store' },
];

const Dashboard = () => {
  const navigate = useNavigate();
  
  const [isLoading, setIsLoading] = useState(true);
  const [stats, setStats] = useState({
    totalUsers: 0,
    totalStores: 0,
    totalRatings: 0,
    activeUsers: 0,
  });

 

  // Simulate loading data
 useEffect(() => {
  const loadData = async () => {
    try {
      setIsLoading(true);

      const dashboard =
        await adminService.getDashboardStats();

      setStats({
        totalUsers: dashboard.totalUsers || 0,
        totalStores: dashboard.totalStores || 0,
        totalRatings: dashboard.totalRatings || 0,
        activeUsers: dashboard.activeUsers || 0,
      });
    } catch (error) {
      console.error(
        "Error loading dashboard:",
        error
      );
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

  // Stat cards data
  const statCards = [
    {
      title: 'Total Users',
      value: stats.totalUsers,
      icon: FaUsers,
      color: 'text-blue-500',
      bgColor: 'bg-blue-100 dark:bg-blue-900/20',
      trend: '+12%',
      trendUp: true,
    },
    {
      title: 'Total Stores',
      value: stats.totalStores,
      icon: FaStore,
      color: 'text-green-500',
      bgColor: 'bg-green-100 dark:bg-green-900/20',
      trend: '+8%',
      trendUp: true,
    },
    {
      title: 'Total Ratings',
      value: stats.totalRatings,
      icon: FaStar,
      color: 'text-yellow-500',
      bgColor: 'bg-yellow-100 dark:bg-yellow-900/20',
      trend: '+15%',
      trendUp: true,
    },
    {
      title: 'Active Users',
      value: stats.activeUsers,
      icon: FaUserCheck,
      color: 'text-purple-500',
      bgColor: 'bg-purple-100 dark:bg-purple-900/20',
      trend: '+5%',
      trendUp: true,
    },
  ];

  // Quick actions
  const quickActions = [
    { label: 'Add User', icon: FaPlus, path: '/admin/users/add', color: 'blue' },
    { label: 'Add Store', icon: FaPlus, path: '/admin/stores/add', color: 'green' },
    { label: 'Search Users', icon: FaSearch, path: '/admin/users', color: 'purple' },
    { label: 'View Reports', icon: FaChartLine, path: '/admin/analytics', color: 'orange' },
  ];

  // Loading skeleton
  if (isLoading) {
    return (
      <div className="space-y-6">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {[...Array(4)].map((_, i) => (
            <div key={i} className="bg-white dark:bg-gray-800 rounded-xl p-6 animate-pulse">
              <div className="flex items-center justify-between">
                <div className="h-12 w-12 bg-gray-200 dark:bg-gray-700 rounded-xl" />
                <div className="h-8 w-16 bg-gray-200 dark:bg-gray-700 rounded" />
              </div>
              <div className="mt-4 h-6 w-24 bg-gray-200 dark:bg-gray-700 rounded" />
              <div className="mt-2 h-4 w-32 bg-gray-200 dark:bg-gray-700 rounded" />
            </div>
          ))}
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2 bg-white dark:bg-gray-800 rounded-xl p-6 animate-pulse">
            <div className="h-6 w-32 bg-gray-200 dark:bg-gray-700 rounded mb-4" />
            <div className="h-64 bg-gray-200 dark:bg-gray-700 rounded" />
          </div>
          <div className="bg-white dark:bg-gray-800 rounded-xl p-6 animate-pulse">
            <div className="h-6 w-32 bg-gray-200 dark:bg-gray-700 rounded mb-4" />
            <div className="h-64 bg-gray-200 dark:bg-gray-700 rounded" />
          </div>
        </div>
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
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Dashboard</h1>
          <p className="text-sm text-gray-500 dark:text-gray-400">
            Welcome back! Here's what's happening with your platform today.
          </p>
        </div>
        <div className="flex items-center gap-3">
          <Button variant="outline" size="sm" className="flex items-center gap-2">
            <FaChartLine />
            <span>Export Report</span>
          </Button>
          <Button variant="primary" size="sm" className="flex items-center gap-2">
            <FaPlus />
            <span>Quick Add</span>
          </Button>
        </div>
      </motion.div>

      {/* Stats Cards */}
      <motion.div
        variants={itemVariants}
        className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4"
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
                <div className="flex items-center gap-1 text-sm">
                  <span className={stat.trendUp ? 'text-green-500' : 'text-red-500'}>
                    {stat.trendUp ? <FaArrowUp size={12} /> : <FaArrowDown size={12} />}
                  </span>
                  <span className={stat.trendUp ? 'text-green-500' : 'text-red-500'}>
                    {stat.trend}
                  </span>
                </div>
              </div>
              <div className="mt-4">
                <h3 className="text-2xl font-bold text-gray-900 dark:text-white">
                  {stat.value.toLocaleString()}
                </h3>
                <p className="text-sm text-gray-500 dark:text-gray-400">{stat.title}</p>
              </div>
            </Card>
          );
        })}
      </motion.div>

      {/* Charts */}
      <motion.div
        variants={itemVariants}
        className="grid grid-cols-1 lg:grid-cols-3 gap-6"
      >
        {/* User & Store Growth Chart */}
        <Card
          variant="glass"
          padding="md"
          className="lg:col-span-2"
          header={
            <div className="flex items-center justify-between">
              <h3 className="font-semibold text-gray-900 dark:text-white">
                Growth Overview
              </h3>
              <div className="flex items-center gap-4 text-sm">
                <div className="flex items-center gap-2">
                  <span className="w-3 h-3 rounded-full bg-blue-500" />
                  <span className="text-gray-600 dark:text-gray-400">Users</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="w-3 h-3 rounded-full bg-green-500" />
                  <span className="text-gray-600 dark:text-gray-400">Stores</span>
                </div>
              </div>
            </div>
          }
        >
          <div className="h-80">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={userGrowthData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" className="dark:stroke-gray-700" />
                <XAxis dataKey="month" stroke="#9ca3af" />
                <YAxis stroke="#9ca3af" />
                <Tooltip
                contentStyle={{
  backgroundColor: '#1f2937',
  borderColor: '#374151',
  color: '#fff',
}}
                  itemStyle={{ color: '#1f2937' }}
                />
                <Legend />
                <Line
                  type="monotone"
                  dataKey="users"
                  stroke="#3b82f6"
                  strokeWidth={3}
                  dot={{ fill: '#3b82f6', r: 4 }}
                  activeDot={{ r: 6 }}
                />
                <Line
                  type="monotone"
                  dataKey="stores"
                  stroke="#22c55e"
                  strokeWidth={3}
                  dot={{ fill: '#22c55e', r: 4 }}
                  activeDot={{ r: 6 }}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </Card>

        {/* Ratings Distribution */}
        <Card
          variant="glass"
          padding="md"
          header={
            <h3 className="font-semibold text-gray-900 dark:text-white">
              Ratings Distribution
            </h3>
          }
        >
          <div className="h-80">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={ratingDistributionData}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={80}
                  paddingAngle={5}
                  dataKey="count"
                >
                  {ratingDistributionData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip
                 contentStyle={{
  backgroundColor: '#1f2937',
  borderColor: '#374151',
  color: '#fff',
}}
                />
                <Legend />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </Card>
      </motion.div>

      {/* Recent Activity & Quick Actions */}
      <motion.div
        variants={itemVariants}
        className="grid grid-cols-1 lg:grid-cols-3 gap-6"
      >
        {/* Recent Activity */}
        <Card
          variant="glass"
          padding="md"
          className="lg:col-span-2"
          header={
            <div className="flex items-center justify-between">
              <h3 className="font-semibold text-gray-900 dark:text-white">
                Recent Activity
              </h3>
              <Button variant="ghost" size="sm">
                View All
              </Button>
            </div>
          }
        >
          <div className="space-y-4">
            {recentActivities.map((activity) => {
              const getActivityColor = () => {
                switch (activity.type) {
                  case 'rating': return 'text-yellow-500 bg-yellow-100 dark:bg-yellow-900/20';
                  case 'user': return 'text-blue-500 bg-blue-100 dark:bg-blue-900/20';
                  case 'store': return 'text-green-500 bg-green-100 dark:bg-green-900/20';
                  default: return 'text-gray-500 bg-gray-100 dark:bg-gray-700/20';
                }
              };

              return (
                <div
                  key={activity.id}
                  className="flex items-center gap-4 p-3 rounded-xl hover:bg-gray-50 dark:hover:bg-gray-800/50 transition-colors duration-200"
                >
                  <div className={`p-2 rounded-lg ${getActivityColor()}`}>
                    {activity.type === 'rating' && <FaStar />}
                    {activity.type === 'user' && <FaUsers />}
                    {activity.type === 'store' && <FaStore />}
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm text-gray-900 dark:text-white">
                      <span className="font-medium">{activity.user}</span>
                      {' '}
                      <span className="text-gray-500 dark:text-gray-400">{activity.action}</span>
                      {activity.store && (
                        <span className="text-gray-500 dark:text-gray-400">
                          {' '}
                          <span className="font-medium text-blue-600 dark:text-blue-400">
                            {activity.store}
                          </span>
                        </span>
                      )}
                    </p>
                    <p className="text-xs text-gray-400 dark:text-gray-500">{activity.time}</p>
                  </div>
                  <button className="p-1 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors">
                    <FaEllipsisV size={12} className="text-gray-400" />
                  </button>
                </div>
              );
            })}
          </div>
        </Card>

        {/* Quick Actions */}
        <Card
          variant="glass"
          padding="md"
          header={
            <h3 className="font-semibold text-gray-900 dark:text-white">
              Quick Actions
            </h3>
          }
        >
          <div className="grid grid-cols-2 gap-3">
            {quickActions.map((action, index) => {
              const Icon = action.icon;
              const colorClasses = {
                blue: 'bg-blue-100 dark:bg-blue-900/20 text-blue-600 dark:text-blue-400 hover:bg-blue-200 dark:hover:bg-blue-900/30',
                green: 'bg-green-100 dark:bg-green-900/20 text-green-600 dark:text-green-400 hover:bg-green-200 dark:hover:bg-green-900/30',
                purple: 'bg-purple-100 dark:bg-purple-900/20 text-purple-600 dark:text-purple-400 hover:bg-purple-200 dark:hover:bg-purple-900/30',
                orange: 'bg-orange-100 dark:bg-orange-900/20 text-orange-600 dark:text-orange-400 hover:bg-orange-200 dark:hover:bg-orange-900/30',
              };
              return (
                <button
                  key={index}
                  className={`
                    p-4 rounded-xl
                    flex flex-col items-center gap-2
                    transition-all duration-200
                    hover:scale-105
                    ${colorClasses[action.color]}
                  `}
                  onClick={() => navigate(action.path)}
                >
                  <Icon size={20} />
                  <span className="text-xs font-medium">{action.label}</span>
                </button>
              );
            })}
          </div>
        </Card>
      </motion.div>
    </motion.div>
  );
};

export default Dashboard;