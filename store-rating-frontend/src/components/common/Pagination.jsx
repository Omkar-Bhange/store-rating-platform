import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  FaChevronLeft,
  FaChevronRight,
  FaAngleDoubleLeft,
  FaAngleDoubleRight
} from 'react-icons/fa';

const Pagination = ({
  currentPage = 1,
  totalPages = 1,
  totalItems = 0,
  pageSize = 10,
  pageSizeOptions = [5, 10, 20, 50, 100],
  onPageChange = null,
  onPageSizeChange = null,
  showPageSizeSelector = true,
  showTotalItems = true,
  showFirstLast = true,
  maxVisiblePages = 5,
  className = '',
  compact = false,
  ...props
}) => {
  const [visiblePages, setVisiblePages] = useState([]);

  // Calculate visible page numbers
  useEffect(() => {
    const getVisiblePages = () => {
      const total = totalPages;
      const current = currentPage;
      const max = maxVisiblePages;

      if (total <= max) {
        return Array.from({ length: total }, (_, i) => i + 1);
      }

      const half = Math.floor(max / 2);
      let start = Math.max(current - half, 1);
      let end = Math.min(start + max - 1, total);

      if (end - start + 1 < max) {
        start = Math.max(end - max + 1, 1);
      }

      const pages = [];
      if (start > 1) {
        pages.push(1);
        if (start > 2) pages.push('ellipsis');
      }
      for (let i = start; i <= end; i++) {
        pages.push(i);
      }
      if (end < total) {
        if (end < total - 1) pages.push('ellipsis');
        pages.push(total);
      }
      return pages;
    };

    setVisiblePages(getVisiblePages());
  }, [currentPage, totalPages, maxVisiblePages]);

  // Handle page change
  const handlePageChange = (page) => {
    if (page !== currentPage && page >= 1 && page <= totalPages && onPageChange) {
      onPageChange(page);
    }
  };

  // Handle page size change
  const handlePageSizeChange = (e) => {
    const newSize = parseInt(e.target.value);
    if (onPageSizeChange) {
      onPageSizeChange(newSize);
    }
  };

  // Calculate start and end items
  const startItem = Math.min((currentPage - 1) * pageSize + 1, totalItems);
  const endItem = Math.min(currentPage * pageSize, totalItems);

  // Button animation variants
  const buttonVariants = {
    hover: { scale: 1.05 },
    tap: { scale: 0.95 },
  };

  // Page button animation variants
  const pageVariants = {
    initial: { opacity: 0, scale: 0.8 },
    animate: { opacity: 1, scale: 1 },
    exit: { opacity: 0, scale: 0.8 },
  };

  // Render page button
  const renderPageButton = (page, index) => {
    if (page === 'ellipsis') {
      return (
        <span
          key={`ellipsis-${index}`}
          className="px-2 py-1 text-gray-500 dark:text-gray-400"
        >
          …
        </span>
      );
    }

    const isActive = page === currentPage;

    return (
      <motion.button
        key={page}
        variants={pageVariants}
        initial="initial"
        animate="animate"
        exit="exit"
        transition={{ delay: index * 0.05 }}
        onClick={() => handlePageChange(page)}
        className={`
          min-w-[36px] h-[36px]
          px-2.5 py-1
          rounded-lg
          text-sm font-medium
          transition-all duration-200
          focus:outline-none focus:ring-2 focus:ring-blue-500/50
          ${compact ? 'min-w-[32px] h-[32px] text-xs' : ''}
          ${isActive 
            ? 'bg-blue-600 text-white hover:bg-blue-700 shadow-lg shadow-blue-500/30' 
            : 'text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700'
          }
        `}
        aria-label={`Go to page ${page}`}
        aria-current={isActive ? 'page' : undefined}
      >
        {page}
      </motion.button>
    );
  };

  // Navigation button component
  const NavButton = ({ onClick, disabled, label, icon: Icon, direction }) => (
    <motion.button
      variants={buttonVariants}
      whileHover="hover"
      whileTap="tap"
      onClick={onClick}
      disabled={disabled}
      className={`
        px-3 py-1.5
        rounded-lg
        border border-gray-300 dark:border-gray-600
        bg-white dark:bg-gray-800
        text-gray-700 dark:text-gray-300
        hover:bg-gray-50 dark:hover:bg-gray-700
        disabled:opacity-40 disabled:cursor-not-allowed
        transition-all duration-200
        focus:outline-none focus:ring-2 focus:ring-blue-500/50
        ${compact ? 'px-2 py-1 text-xs' : ''}
      `}
      aria-label={label}
    >
      <Icon size={compact ? 12 : 14} />
    </motion.button>
  );

  return (
    <div className={`flex flex-col sm:flex-row items-center justify-between gap-4 ${className}`}>
      {/* Total items and page size selector */}
      <div className="flex items-center gap-4 flex-wrap">
        {showTotalItems && totalItems > 0 && (
          <span className="text-sm text-gray-600 dark:text-gray-400">
            Showing {startItem}-{endItem} of {totalItems} items
          </span>
        )}
        
        {showPageSizeSelector && (
          <div className="flex items-center gap-2">
            <label htmlFor="pageSize" className="text-sm text-gray-600 dark:text-gray-400">
              Show
            </label>
            <select
              id="pageSize"
              value={pageSize}
              onChange={handlePageSizeChange}
              className="
                px-2 py-1.5
                rounded-lg
                border border-gray-300 dark:border-gray-600
                bg-white dark:bg-gray-800
                text-gray-700 dark:text-gray-300
                text-sm
                focus:outline-none focus:ring-2 focus:ring-blue-500/50
                cursor-pointer
              "
            >
              {pageSizeOptions.map((size) => (
                <option key={size} value={size}>
                  {size}
                </option>
              ))}
            </select>
          </div>
        )}
      </div>

      {/* Pagination controls */}
      {totalPages > 1 && (
        <div className="flex items-center gap-1">
          {/* First page */}
          {showFirstLast && (
            <NavButton
              onClick={() => handlePageChange(1)}
              disabled={currentPage === 1}
              label="First page"
              icon={FaAngleDoubleLeft}
            />
          )}

          {/* Previous page */}
          <NavButton
            onClick={() => handlePageChange(currentPage - 1)}
            disabled={currentPage === 1}
            label="Previous page"
            icon={FaChevronLeft}
          />

          {/* Page numbers */}
          <div className="flex items-center gap-1">
            {visiblePages.map((page, index) => renderPageButton(page, index))}
          </div>

          {/* Next page */}
          <NavButton
            onClick={() => handlePageChange(currentPage + 1)}
            disabled={currentPage === totalPages}
            label="Next page"
            icon={FaChevronRight}
          />

          {/* Last page */}
          {showFirstLast && (
            <NavButton
              onClick={() => handlePageChange(totalPages)}
              disabled={currentPage === totalPages}
              label="Last page"
              icon={FaAngleDoubleRight}
            />
          )}
        </div>
      )}
    </div>
  );
};

Pagination.displayName = 'Pagination';

export default Pagination;