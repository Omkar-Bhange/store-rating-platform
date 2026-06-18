import React, { useState, useRef, useEffect } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  FaSearch,
  FaBell,
  FaUser,
  FaCog,
  FaSignOutAlt,
  FaMoon,
  FaSun,
  FaBars,
  FaTimes,
  FaUserCircle,
  FaStore,
  FaStar,
  FaClipboardList,
  FaUserCog,
  FaQuestionCircle,
  FaShieldAlt,
  FaChevronDown,
  FaCircle,
  FaCheckCircle,
  FaExclamationCircle,
  FaInfoCircle,
  FaReply,
  FaThumbsUp,
  FaComment,
} from 'react-icons/fa';
import { useAuth } from '../../hooks/useAuth';
import { useTheme } from '../../hooks/useTheme';
import SearchBar from '../common/SearchBar';

const Navbar = ({ onMenuToggle, isMobileMenuOpen }) => {
  const navigate = useNavigate();
  const location = useLocation();
  const { user, logout } = useAuth();
  const { theme, toggleTheme } = useTheme();
  const [isProfileOpen, setIsProfileOpen] = useState(false);
  const [isNotificationsOpen, setIsNotificationsOpen] = useState(false);
  const [notifications, setNotifications] = useState([]);
  const [unreadCount, setUnreadCount] = useState(5);
  const profileRef = useRef(null);
  const notificationRef = useRef(null);

  // Breadcrumb mapping
  const getBreadcrumbs = () => {
    const path = location.pathname.split('/').filter(Boolean);
    const breadcrumbs = [];
    
    if (path.length === 0) {
      breadcrumbs.push({ label: 'Dashboard', path: '/' });
    } else {
      let currentPath = '';
      path.forEach((segment, index) => {
        currentPath += `/${segment}`;
        const label = segment.charAt(0).toUpperCase() + segment.slice(1);
        breadcrumbs.push({ 
          label: index === path.length - 1 ? label : label,
          path: currentPath,
          isActive: index === path.length - 1
        });
      });
    }
    return breadcrumbs;
  };

  const breadcrumbs = getBreadcrumbs();

  // Mock notifications
  useEffect(() => {
    setNotifications([
      {
        id: 1,
        type: 'rating',
        title: 'New Rating',
        message: 'John Doe rated your store 4.5 stars',
        time: '2 minutes ago',
        read: false,
        icon: FaStar,
        color: 'text-yellow-500',
        bgColor: 'bg-yellow-100 dark:bg-yellow-900/20',
      },
      {
        id: 2,
        type: 'comment',
        title: 'New Comment',
        message: 'Sarah commented on your store: "Great service!"',
        time: '15 minutes ago',
        read: false,
        icon: FaComment,
        color: 'text-blue-500',
        bgColor: 'bg-blue-100 dark:bg-blue-900/20',
      },
      {
        id: 3,
        type: 'like',
        title: 'New Like',
        message: 'Michael liked your store review',
        time: '1 hour ago',
        read: false,
        icon: FaThumbsUp,
        color: 'text-green-500',
        bgColor: 'bg-green-100 dark:bg-green-900/20',
      },
      {
        id: 4,
        type: 'reply',
        title: 'Reply to Review',
        message: 'You received a reply to your review',
        time: '2 hours ago',
        read: true,
        icon: FaReply,
        color: 'text-purple-500',
        bgColor: 'bg-purple-100 dark:bg-purple-900/20',
      },
      {
        id: 5,
        type: 'info',
        title: 'System Update',
        message: 'New features available in the platform',
        time: '1 day ago',
        read: true,
        icon: FaInfoCircle,
        color: 'text-gray-500',
        bgColor: 'bg-gray-100 dark:bg-gray-700/20',
      },
    ]);
  }, []);

  // Close dropdowns on outside click
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (profileRef.current && !profileRef.current.contains(event.target)) {
        setIsProfileOpen(false);
      }
      if (notificationRef.current && !notificationRef.current.contains(event.target)) {
        setIsNotificationsOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  // Handle logout
  const handleLogout = async () => {
    await logout();
    navigate('/login');
  };

  // Handle notification click
  const handleNotificationClick = (id) => {
    setNotifications(prev => 
      prev.map(notif => 
        notif.id === id ? { ...notif, read: true } : notif
      )
    );
    setUnreadCount(prev => Math.max(0, prev - 1));
    setIsNotificationsOpen(false);
    // Navigate to relevant page based on notification type
  };

  // Handle mark all as read
  const handleMarkAllRead = () => {
    setNotifications(prev => 
      prev.map(notif => ({ ...notif, read: true }))
    );
    setUnreadCount(0);
  };

  // Profile dropdown items
  const profileItems = [
    { icon: FaUserCircle, label: 'My Profile', path: '/profile' },
    { icon: FaStore, label: 'My Stores', path: '/stores' },
    { icon: FaStar, label: 'My Ratings', path: '/ratings' },
    { icon: FaClipboardList, label: 'My Reviews', path: '/reviews' },
    { icon: FaUserCog, label: 'Account Settings', path: '/settings' },
    { icon: FaQuestionCircle, label: 'Help & Support', path: '/help' },
  ];

  // Dropdown animation variants
  const dropdownVariants = {
    hidden: { 
      opacity: 0, 
      y: -10, 
      scale: 0.95,
      transition: { duration: 0.15 }
    },
    visible: { 
      opacity: 1, 
      y: 0, 
      scale: 1,
      transition: { 
        type: 'spring',
        damping: 20,
        stiffness: 300,
      }
    },
    exit: { 
      opacity: 0, 
      y: -10, 
      scale: 0.95,
      transition: { duration: 0.15 }
    }
  };

  // Notification item variants
  const notificationItemVariants = {
    hidden: { opacity: 0, x: -20 },
    visible: (i) => ({
      opacity: 1,
      x: 0,
      transition: {
        delay: i * 0.05,
        duration: 0.2,
      },
    }),
  };

  return (
    <header className="
      sticky top-0 z-30
      bg-white/80 dark:bg-gray-900/80
      backdrop-blur-xl
      border-b border-gray-200/50 dark:border-gray-700/50
      shadow-sm
    ">
      <div className="px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Left section */}
          <div className="flex items-center gap-4 flex-1 min-w-0">
            {/* Mobile menu toggle */}
            <button
              onClick={onMenuToggle}
              className="lg:hidden p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors"
              aria-label="Toggle menu"
            >
              {isMobileMenuOpen ? <FaTimes size={20} /> : <FaBars size={20} />}
            </button>

            {/* Breadcrumbs */}
            <nav className="hidden sm:flex items-center gap-2 text-sm" aria-label="Breadcrumb">
              {breadcrumbs.map((crumb, index) => (
                <React.Fragment key={index}>
                  {index > 0 && (
                    <span className="text-gray-400 dark:text-gray-600">/</span>
                  )}
                  {crumb.isActive ? (
                    <span className="text-gray-900 dark:text-white font-medium truncate">
                      {crumb.label}
                    </span>
                  ) : (
                    <Link
                      to={crumb.path}
                      className="text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-300 transition-colors truncate"
                    >
                      {crumb.label}
                    </Link>
                  )}
                </React.Fragment>
              ))}
            </nav>
          </div>

          {/* Right section */}
          <div className="flex items-center gap-2 sm:gap-3">
            {/* Search - hidden on mobile */}
            <div className="hidden md:block">
              <SearchBar
                placeholder="Search..."
                size="sm"
                className="min-w-[200px] lg:min-w-[300px]"
                onSearch={(value) => console.log('Search:', value)}
              />
            </div>

            {/* Theme toggle */}
            <button
              onClick={toggleTheme}
              className="p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors"
              aria-label="Toggle theme"
            >
              {theme === 'dark' ? (
                <FaSun size={18} className="text-yellow-400" />
              ) : (
                <FaMoon size={18} className="text-gray-600" />
              )}
            </button>

            {/* Notifications */}
            <div ref={notificationRef} className="relative">
              <button
                onClick={() => setIsNotificationsOpen(!isNotificationsOpen)}
                className="relative p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors"
                aria-label="Notifications"
              >
                <FaBell size={18} className="text-gray-600 dark:text-gray-300" />
                {unreadCount > 0 && (
                  <motion.span
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    className="
                      absolute -top-0.5 -right-0.5
                      w-4 h-4
                      text-[10px] font-bold
                      bg-red-500 text-white
                      rounded-full
                      flex items-center justify-center
                      ring-2 ring-white dark:ring-gray-900
                    "
                  >
                    {unreadCount > 9 ? '9+' : unreadCount}
                  </motion.span>
                )}
              </button>

              {/* Notifications dropdown */}
              <AnimatePresence>
                {isNotificationsOpen && (
                  <motion.div
                    variants={dropdownVariants}
                    initial="hidden"
                    animate="visible"
                    exit="exit"
                    className="
                      absolute right-0 mt-2
                      w-[380px] max-h-[480px]
                      bg-white/95 dark:bg-gray-900/95
                      backdrop-blur-xl
                      rounded-xl
                      border border-gray-200/50 dark:border-gray-700/50
                      shadow-2xl
                      overflow-hidden
                      z-50
                    "
                  >
                    {/* Header */}
                    <div className="flex items-center justify-between px-4 py-3 border-b border-gray-200/50 dark:border-gray-700/50">
                      <h3 className="font-semibold text-gray-900 dark:text-white">
                        Notifications
                      </h3>
                      {unreadCount > 0 && (
                        <button
                          onClick={handleMarkAllRead}
                          className="text-sm text-blue-600 dark:text-blue-400 hover:text-blue-700 dark:hover:text-blue-300 transition-colors"
                        >
                          Mark all as read
                        </button>
                      )}
                    </div>

                    {/* Notification list */}
                    <div className="overflow-y-auto max-h-[360px] custom-scrollbar">
                      {notifications.length > 0 ? (
                        notifications.map((notification, index) => {
                          const Icon = notification.icon;
                          return (
                            <motion.button
                              key={notification.id}
                              custom={index}
                              variants={notificationItemVariants}
                              initial="hidden"
                              animate="visible"
                              onClick={() => handleNotificationClick(notification.id)}
                              className={`
                                w-full px-4 py-3
                                flex items-start gap-3
                                hover:bg-gray-50 dark:hover:bg-gray-800/50
                                transition-colors duration-200
                                ${!notification.read ? 'bg-blue-50/50 dark:bg-blue-900/10' : ''}
                              `}
                            >
                              <div className={`
                                p-2 rounded-lg flex-shrink-0
                                ${notification.bgColor}
                                ${notification.color}
                              `}>
                                <Icon size={14} />
                              </div>
                              <div className="flex-1 min-w-0 text-left">
                                <div className="flex items-center gap-2">
                                  <p className="text-sm font-medium text-gray-900 dark:text-white">
                                    {notification.title}
                                  </p>
                                  {!notification.read && (
                                    <FaCircle size={6} className="text-blue-500 flex-shrink-0" />
                                  )}
                                </div>
                                <p className="text-sm text-gray-500 dark:text-gray-400 truncate">
                                  {notification.message}
                                </p>
                                <p className="text-xs text-gray-400 dark:text-gray-500 mt-1">
                                  {notification.time}
                                </p>
                              </div>
                            </motion.button>
                          );
                        })
                      ) : (
                        <div className="flex flex-col items-center justify-center py-8 text-center">
                          <FaBell size={32} className="text-gray-300 dark:text-gray-600 mb-3" />
                          <p className="text-gray-500 dark:text-gray-400">No notifications</p>
                        </div>
                      )}
                    </div>

                    {/* Footer */}
                    <div className="px-4 py-2 border-t border-gray-200/50 dark:border-gray-700/50">
                      <Link
                        to="/notifications"
                        className="block text-center text-sm text-blue-600 dark:text-blue-400 hover:text-blue-700 dark:hover:text-blue-300 transition-colors"
                      >
                        View all notifications
                      </Link>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Profile */}
            <div ref={profileRef} className="relative">
              <button
                onClick={() => setIsProfileOpen(!isProfileOpen)}
                className="
                  flex items-center gap-2
                  px-2 py-1.5
                  rounded-lg
                  hover:bg-gray-100 dark:hover:bg-gray-700
                  transition-colors duration-200
                "
                aria-label="Profile"
              >
                <div className="w-8 h-8 rounded-full bg-gradient-to-r from-blue-400 to-purple-400 flex items-center justify-center text-white font-semibold text-sm">
                  {user?.name?.charAt(0) || 'U'}
                </div>
                <div className="hidden sm:block text-left">
                  <p className="text-sm font-medium text-gray-900 dark:text-white">
                    {user?.name || 'User'}
                  </p>
                  <p className="text-xs text-gray-500 dark:text-gray-400 capitalize">
                    {user?.role || 'User'}
                  </p>
                </div>
                <FaChevronDown 
                  size={12} 
                  className={`
                    text-gray-400 dark:text-gray-500
                    transition-transform duration-200
                    ${isProfileOpen ? 'rotate-180' : ''}
                  `}
                />
              </button>

              {/* Profile dropdown */}
              <AnimatePresence>
                {isProfileOpen && (
                  <motion.div
                    variants={dropdownVariants}
                    initial="hidden"
                    animate="visible"
                    exit="exit"
                    className="
                      absolute right-0 mt-2
                      w-[260px]
                      bg-white/95 dark:bg-gray-900/95
                      backdrop-blur-xl
                      rounded-xl
                      border border-gray-200/50 dark:border-gray-700/50
                      shadow-2xl
                      overflow-hidden
                      z-50
                    "
                  >
                    {/* User info */}
                    <div className="px-4 py-3 border-b border-gray-200/50 dark:border-gray-700/50">
                      <div className="flex items-center gap-3">
                        <div className="w-12 h-12 rounded-full bg-gradient-to-r from-blue-400 to-purple-400 flex items-center justify-center text-white font-semibold text-lg">
                          {user?.name?.charAt(0) || 'U'}
                        </div>
                        <div>
                          <p className="font-medium text-gray-900 dark:text-white">
                            {user?.name || 'User'}
                          </p>
                          <p className="text-xs text-gray-500 dark:text-gray-400">
                            {user?.email || 'user@example.com'}
                          </p>
                          <span className="inline-block mt-1 px-2 py-0.5 text-xs font-medium bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-300 rounded-full capitalize">
                            {user?.role || 'User'}
                          </span>
                        </div>
                      </div>
                    </div>

                    {/* Menu items */}
                    <div className="py-1">
                      {profileItems.map((item, index) => {
                        const Icon = item.icon;
                        const isLast = index === profileItems.length - 1;
                        return (
                          <Link
                            key={index}
                            to={item.path}
                            className={`
                              flex items-center gap-3 px-4 py-2.5
                              text-sm text-gray-700 dark:text-gray-300
                              hover:bg-gray-50 dark:hover:bg-gray-800/50
                              transition-colors duration-200
                              ${isLast ? 'border-t border-gray-200/50 dark:border-gray-700/50' : ''}
                            `}
                            onClick={() => setIsProfileOpen(false)}
                          >
                            <Icon size={16} className="text-gray-400 dark:text-gray-500" />
                            <span>{item.label}</span>
                          </Link>
                        );
                      })}
                    </div>

                    {/* Logout */}
                    <div className="border-t border-gray-200/50 dark:border-gray-700/50">
                      <button
                        onClick={handleLogout}
                        className="
                          w-full flex items-center gap-3 px-4 py-2.5
                          text-sm text-red-600 dark:text-red-400
                          hover:bg-red-50 dark:hover:bg-red-900/20
                          transition-colors duration-200
                        "
                      >
                        <FaSignOutAlt size={16} />
                        <span>Logout</span>
                      </button>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
};

Navbar.displayName = 'Navbar';

export default Navbar;