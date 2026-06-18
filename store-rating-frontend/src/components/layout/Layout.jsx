import React, { useState, useEffect,useCallback } from 'react';
import { Outlet, useLocation, Navigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import Sidebar from './Sidebar';
import Navbar from './Navbar';
import { useAuth } from '../../hooks/useAuth';
import Loader from '../common/Loader';
import { Link } from "react-router-dom";

const Layout = ({ children }) => {
  const { user, isLoading, isAuthenticated } = useAuth();
  const location = useLocation();
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [isMobile, setIsMobile] = useState(false);
  const [pageLoading, setPageLoading] = useState(false);

  // Check if mobile
  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 1024);
      if (window.innerWidth >= 1024) {
        setIsSidebarOpen(true);
      } else {
        setIsSidebarOpen(false);
      }
    };

    checkMobile();
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  // Handle page loading
  useEffect(() => {
    setPageLoading(true);
    const timer = setTimeout(() => {
      setPageLoading(false);
    }, 300);
    return () => clearTimeout(timer);
  }, [location.pathname]);

  // Toggle sidebar (explicit)
const toggleSidebar = useCallback((nextValue) => {
  if (typeof nextValue === "boolean") {
    setIsSidebarOpen(nextValue);
  } else {
    setIsSidebarOpen(prev => !prev);
  }
}, []);

  // Redirect to login if not authenticated
  if (!isAuthenticated && !isLoading) {
    return <Navigate to="/login" replace />;
  }

  // Show loading state
  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50 dark:bg-gray-900">
        <Loader type="ripple" size="lg" label="Loading..." />
      </div>
    );
  }

  // Page transition variants
  const pageVariants = {
    initial: {
      opacity: 0,
      y: 20,
    },
    animate: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.3,
        ease: 'easeOut',
      },
    },
    exit: {
      opacity: 0,
      y: -20,
      transition: {
        duration: 0.2,
        ease: 'easeIn',
      },
    },
  };

  // Get user role for layout
  const userRole = user?.role || 'user';

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      {/* Sidebar */}
      <Sidebar
        isOpen={isSidebarOpen}
        // onToggle={(shouldOpen) => toggleSidebar(shouldOpen)}
        isMobile={isMobile}
        role={userRole}
      />

      {/* Main content */}
      <div 
        className={`
          transition-all duration-300
          ${isMobile ? 'ml-0' : isSidebarOpen ? 'ml-[280px]' : 'ml-[80px]'}
        `}
      >
        {/* Navbar */}
        <Navbar 
          onMenuToggle={toggleSidebar}
          isMobileMenuOpen={isSidebarOpen}
        />

        {/* Page content */}
        <main className="p-4 sm:p-6 lg:p-8 min-h-[calc(100vh-4rem)]">
          <AnimatePresence mode="wait">
            {pageLoading ? (
              <div className="flex items-center justify-center min-h-[400px]">
                <Loader type="dots" size="md" />
              </div>
            ) : (
              <motion.div
                key={location.pathname}
                variants={pageVariants}
                initial="initial"
                animate="animate"
                exit="exit"
                className="max-w-7xl mx-auto"
              >
                {children || <Outlet />}
              </motion.div>
            )}
          </AnimatePresence>
        </main>

        {/* Footer */}
        <footer className="
          border-t border-gray-200/50 dark:border-gray-700/50
          bg-white/50 dark:bg-gray-900/50
          backdrop-blur-sm
          px-6 py-4
        ">
          <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-2 text-sm text-gray-500 dark:text-gray-400">
            <p>
              © {new Date().getFullYear()} StoreRating Platform. All rights reserved.
            </p>
            <div className="flex items-center gap-4">
              <Link to="/privacy" className="hover:text-gray-700 dark:hover:text-gray-300 transition-colors">
                Privacy Policy
              </Link>
              <Link to="/terms" className="hover:text-gray-700 dark:hover:text-gray-300 transition-colors">
                Terms of Service
              </Link>
              <span className="flex items-center gap-1">
                <span className="inline-block w-2 h-2 rounded-full bg-green-500" />
                <span>All systems operational</span>
              </span>
            </div>
          </div>
        </footer>
      </div>
    </div>
  );
};

Layout.displayName = 'Layout';

export default Layout;