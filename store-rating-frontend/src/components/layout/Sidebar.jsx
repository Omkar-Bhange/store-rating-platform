import React, { useState, useEffect } from 'react';
import { NavLink, useLocation, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  FaHome,
  FaStore,
  FaUsers,
  FaStar,
  FaUser,
  FaSignOutAlt,
  FaChevronDown,
  FaChevronLeft,
  FaChevronRight,
  FaMoon,
  FaSun,
  FaTachometerAlt,
} from "react-icons/fa";
import { useAuth } from '../../hooks/useAuth';
import { useTheme } from '../../hooks/useTheme';

const Sidebar = ({ isOpen, onToggle, isMobile = false }) => {
  const location = useLocation();
  const navigate = useNavigate();
  const { user, logout } = useAuth();
  const { theme, toggleTheme } = useTheme();
  const [collapsed, setCollapsed] = useState(false);
  const [expandedSections, setExpandedSections] = useState({});
  const [hoveredItem, setHoveredItem] = useState(null);

  // Close sidebar on route change for mobile (idempotent to avoid render loops)
  useEffect(() => {
    if (!isMobile) return;
    if (!isOpen) return; // only close if currently open

    // Ensure we don't trigger another state update loop
    // (e.g., strict mode double-invoke still shouldn't toggle state repeatedly)
    onToggle?.(false);
  },  [location.pathname, isMobile, isOpen]);

  // Navigation items based on user role
  const getNavigationItems = () => {
   const role = user?.role?.toLowerCase() || "user";

    const baseItems = {
      admin: [
        {
          title: 'Dashboard',
          icon: FaTachometerAlt,
          path: '/admin/dashboard',
          exact: true,
        },
        {
          title: 'Users',
          icon: FaUsers,
          path: '/admin/users',
          badge: 12,
        },
        {
          title: 'Stores',
          icon: FaStore,
          path: '/admin/stores',
          badge: 5,
        },
        {
          title: 'Ratings',
          icon: FaStar,
          path: '/admin/ratings',
        },
        {
          title: "Profile",
          icon: FaUser,
          path: "/admin/profile",
        },

      ],
      owner: [
        {
          title: "Dashboard",
          icon: FaTachometerAlt,
          path: "/owner/dashboard",
        },
        {
          title: "Store",
          icon: FaStore,
          path: "/owner/store",
        },
        {
          title: "Profile",
          icon: FaUser,
          path: "/owner/profile",
        },
      ],

      user: [
        {
          title: "Dashboard",
          icon: FaHome,
          path: "/user/dashboard",
        },
        {
          title: "Stores",
          icon: FaStore,
          path: "/user/stores",
        },
        {
          title: "Profile",
          icon: FaUser,
          path: "/user/profile",
        },
      ],
    };

    return baseItems[role] || baseItems.USER;
  };

  const navigationItems = getNavigationItems();

  // Toggle section expansion
  const toggleSection = (title) => {
    setExpandedSections(prev => ({
      ...prev,
      [title]: !prev[title]
    }));
  };

  // Check if a path is active
  const isActivePath = (path, exact = false) => {
    if (exact) {
      return location.pathname === path;
    }
    return location.pathname.startsWith(path);
  };

  // Check if any sub-item is active
  const hasActiveSubItem = (subItems) => {
    return subItems?.some(sub => location.pathname.startsWith(sub.path));
  };

  // Handle logout
  const handleLogout = async () => {
    await logout();
  };

  // Sidebar variants for animation
  // const sidebarVariants = {
  //   open: {
  //     x: 0,
  //     transition: {
  //       type: 'spring',
  //       damping: 25,
  //       stiffness: 200,
  //       staggerChildren: 0.05,
  //     },
  //   },
  //   closed: {
  //     x: -280,
  //     transition: {
  //       type: 'spring',
  //       damping: 25,
  //       stiffness: 200,
  //     },
  //   },
  // };

  const itemVariants = {
    open: { opacity: 1, x: 0 },
    closed: { opacity: 0, x: -20 },
  };

  // Render navigation item
  const renderNavItem = (item, index) => {
    const hasSubItems = item.subItems && item.subItems.length > 0;
    const isExpanded = expandedSections[item.title] || false;
    const isActive = isActivePath(item.path, item.exact) || (hasSubItems && hasActiveSubItem(item.subItems));
    const Icon = item.icon;

    return (
      <motion.div
        key={index}
        variants={itemVariants}
        className="mb-1"
      >
        {!collapsed ? (
          // Expanded mode
          <>
            <div
              className={`
                flex items-center justify-between
                px-4 py-2.5
                rounded-xl
                cursor-pointer
                transition-all duration-200
                ${isActive
                  ? 'bg-blue-500/20 dark:bg-blue-400/20 text-blue-600 dark:text-blue-400'
                  : 'text-gray-600 dark:text-gray-300 hover:bg-gray-100/50 dark:hover:bg-gray-700/50'
                }
                ${hasSubItems ? 'group' : ''}
              `}
              onClick={() => hasSubItems ? toggleSection(item.title) : navigate(item.path)}
              onMouseEnter={() => setHoveredItem(item.title)}
              onMouseLeave={() => setHoveredItem(null)}
            >
              <div className="flex items-center gap-3">
                <Icon className={`text-lg ${isActive ? 'text-blue-500 dark:text-blue-400' : ''}`} />
                <span className="font-medium text-sm">{item.title}</span>
                {item.badge && (
                  <span className="ml-auto px-2 py-0.5 text-xs font-medium bg-red-500 text-white rounded-full">
                    {item.badge}
                  </span>
                )}
              </div>
              {hasSubItems && (
                <motion.div
                  animate={{ rotate: isExpanded ? 180 : 0 }}
                  transition={{ duration: 0.2 }}
                >
                  <FaChevronDown size={12} className="text-gray-400" />
                </motion.div>
              )}
            </div>

            {/* Sub-items */}
            <AnimatePresence>
              {hasSubItems && isExpanded && (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: 'auto' }}
                  exit={{ opacity: 0, height: 0 }}
                  transition={{ duration: 0.2 }}
                  className="ml-9 mt-1 space-y-1 overflow-hidden"
                >
                  {item.subItems.map((subItem, idx) => {
                    const isSubActive = location.pathname.startsWith(subItem.path);
                    return (
                      <NavLink
                        key={idx}
                        to={subItem.path}
                        className={({ isActive: navIsActive }) => `
                          block px-4 py-2
                          text-sm
                          rounded-lg
                          transition-all duration-200
                          ${isSubActive || navIsActive
                            ? 'bg-blue-500/10 dark:bg-blue-400/10 text-blue-600 dark:text-blue-400'
                            : 'text-gray-500 dark:text-gray-400 hover:bg-gray-100/50 dark:hover:bg-gray-700/50'
                          }
                        `}
                      >
                        {subItem.title}
                      </NavLink>
                    );
                  })}
                </motion.div>
              )}
            </AnimatePresence>
          </>
        ) : (
          // Collapsed mode - show tooltips
          <div
            className={`
              relative flex items-center justify-center
              px-2 py-3
              rounded-xl
              cursor-pointer
              transition-all duration-200
              ${isActive
                ? 'bg-blue-500/20 dark:bg-blue-400/20 text-blue-600 dark:text-blue-400'
                : 'text-gray-600 dark:text-gray-300 hover:bg-gray-100/50 dark:hover:bg-gray-700/50'
              }
            `}
            onClick={() => hasSubItems ? toggleSection(item.title) : navigate(item.path)}
            onMouseEnter={() => setHoveredItem(item.title)}
            onMouseLeave={() => setHoveredItem(null)}
          >
            <div className="relative">
              <Icon className={`text-xl ${isActive ? 'text-blue-500 dark:text-blue-400' : ''}`} />
              {item.badge && (
                <span className="absolute -top-1 -right-1 w-4 h-4 text-[10px] flex items-center justify-center bg-red-500 text-white rounded-full">
                  {item.badge}
                </span>
              )}
            </div>

            {/* Tooltip */}
            {hoveredItem === item.title && (
              <motion.div
                initial={{ opacity: 0, x: 10 }}
                animate={{ opacity: 1, x: 0 }}
                className="absolute left-full ml-2 px-2 py-1 bg-gray-900 dark:bg-gray-700 text-white text-xs rounded whitespace-nowrap z-50"
              >
                {item.title}
              </motion.div>
            )}
          </div>
        )}
      </motion.div>
    );
  };

  return (
    <>
      {/* Mobile overlay */}
      {isMobile && isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 bg-black/50 backdrop-blur-sm z-40"
          onClick={onToggle}
        />
      )}

      {/* Sidebar */}
      <motion.aside
        initial={isMobile ? false : { x: -280 }}
        animate={isMobile
          ? { x: isOpen ? 0 : -280 }
          : { x: collapsed ? -80 : 0 }
        }
        transition={{ type: 'spring', damping: 25, stiffness: 200 }}
        className={`
          fixed left-0 top-0 h-screen z-50
          bg-white/95 dark:bg-gray-900/95
          backdrop-blur-xl
          border-r border-gray-200/50 dark:border-gray-700/50
          shadow-2xl
          flex flex-col
          ${isMobile ? 'w-[280px]' : collapsed ? 'w-[80px]' : 'w-[280px]'}
          transition-width duration-300
        `}
      >
        {/* Header */}
        <div className={`
          flex items-center justify-between
          px-4 py-4
          border-b border-gray-200/50 dark:border-gray-700/50
          ${collapsed ? 'flex-col gap-3' : ''}
        `}>
          {!collapsed ? (
            <>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-gradient-to-r from-blue-500 to-purple-500 flex items-center justify-center text-white font-bold text-lg">
                  SR
                </div>
                <div>
                  <h1 className="text-lg font-bold text-gray-900 dark:text-white">StoreRatings</h1>
                  <p className="text-xs text-gray-500 dark:text-gray-400">Rating Platform</p>
                </div>
              </div>
              <button
                onClick={() => setCollapsed(!collapsed)}
                className="p-1.5 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors"
                aria-label="Toggle sidebar"
              >
                <FaChevronLeft size={16} className="text-gray-500 dark:text-gray-400" />
              </button>
            </>
          ) : (
            <>
              <div className="w-10 h-10 rounded-xl bg-gradient-to-r from-blue-500 to-purple-500 flex items-center justify-center text-white font-bold text-lg">
                SR
              </div>
              <button
                onClick={() => setCollapsed(!collapsed)}
                className="p-1.5 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors"
                aria-label="Expand sidebar"
              >
                <FaChevronRight size={16} className="text-gray-500 dark:text-gray-400" />
              </button>
            </>
          )}
        </div>

        {/* Navigation */}
        <nav className="flex-1 overflow-y-auto custom-scrollbar px-3 py-4">
          <div className={collapsed ? 'flex flex-col items-center gap-1' : ''}>
            {navigationItems.map((item, index) => renderNavItem(item, index))}
          </div>
        </nav>

        {/* Footer */}
        <div className={`
          border-t border-gray-200/50 dark:border-gray-700/50
          p-4
          ${collapsed ? 'flex flex-col items-center gap-3' : ''}
        `}>
          {/* Theme toggle */}
          <button
            onClick={toggleTheme}
            className={`
              flex items-center gap-3
              w-full px-3 py-2
              rounded-lg
              text-gray-600 dark:text-gray-300
              hover:bg-gray-100/50 dark:hover:bg-gray-700/50
              transition-all duration-200
              ${collapsed ? 'justify-center' : ''}
            `}
            aria-label="Toggle theme"
          >
            {theme === 'dark' ? <FaSun size={18} /> : <FaMoon size={18} />}
            {!collapsed && <span className="text-sm">{theme === 'dark' ? 'Light Mode' : 'Dark Mode'}</span>}
          </button>

          {/* User info */}
          {!collapsed ? (
            <div className="mt-3 pt-3 border-t border-gray-200/50 dark:border-gray-700/50">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-gradient-to-r from-blue-400 to-purple-400 flex items-center justify-center text-white font-semibold">
                  {user?.name?.charAt(0) || 'U'}
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium text-gray-900 dark:text-white truncate">
                    {user?.name || 'User'}
                  </p>
                  <p className="text-xs text-gray-500 dark:text-gray-400 truncate">
                    {user?.role || 'User'}
                  </p>
                </div>
              </div>
              <button
                onClick={handleLogout}
                className="mt-2 w-full flex items-center gap-2 px-3 py-2 rounded-lg text-red-600 dark:text-red-400 hover:bg-red-50/50 dark:hover:bg-red-900/20 transition-all duration-200"
              >
                <FaSignOutAlt size={14} />
                <span className="text-sm">Logout</span>
              </button>
            </div>
          ) : (
            <button
              onClick={handleLogout}
              className="p-2 rounded-lg text-red-600 dark:text-red-400 hover:bg-red-50/50 dark:hover:bg-red-900/20 transition-all duration-200"
              aria-label="Logout"
            >
              <FaSignOutAlt size={18} />
            </button>
          )}
        </div>
      </motion.aside>
    </>
  );
};

Sidebar.displayName = 'Sidebar';

export default Sidebar;