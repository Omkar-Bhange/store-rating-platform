import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FaSort, FaSortUp, FaSortDown, FaChevronLeft, FaChevronRight } from 'react-icons/fa';
import { MdCheckBox, MdCheckBoxOutlineBlank } from 'react-icons/md';

const Table = ({
  columns = [],
  data = [],
  keyField = 'id',
  isLoading = false,
  isSelectable = false,
  selectedKeys = [],
  onSelectChange = null,
  onRowClick = null,
  emptyMessage = 'No data available',
  emptyIcon = null,
  className = '',
  headerClassName = '',
  rowClassName = '',
  cellClassName = '',
  striped = true,
  hoverable = true,
  compact = false,
  pagination = null,
  onSort = null,
  defaultSortField = null,
  defaultSortDirection = 'asc',
  bulkActions = null,
  ...props
}) => {
  const [sortField, setSortField] = useState(defaultSortField);
  const [sortDirection, setSortDirection] = useState(defaultSortDirection);
  const [selectedAll, setSelectedAll] = useState(false);

  // Handle sorting
  const handleSort = (field) => {
    if (!onSort) {
      // Internal sorting
      setSortField(field);
      setSortDirection(sortDirection === 'asc' ? 'desc' : 'asc');
    } else {
      // External sorting
      onSort(field, sortField === field && sortDirection === 'asc' ? 'desc' : 'asc');
      setSortField(field);
      setSortDirection(sortField === field && sortDirection === 'asc' ? 'desc' : 'asc');
    }
  };

  // Get sorted data (internal sorting)
  const sortedData = useMemo(() => {
    if (onSort || !sortField) return data;

    return [...data].sort((a, b) => {
      const aVal = a[sortField];
      const bVal = b[sortField];
      
      if (typeof aVal === 'string' && typeof bVal === 'string') {
        return sortDirection === 'asc' 
          ? aVal.localeCompare(bVal)
          : bVal.localeCompare(aVal);
      }
      
      if (typeof aVal === 'number' && typeof bVal === 'number') {
        return sortDirection === 'asc' ? aVal - bVal : bVal - aVal;
      }
      
      if (aVal instanceof Date && bVal instanceof Date) {
        return sortDirection === 'asc' 
          ? aVal.getTime() - bVal.getTime()
          : bVal.getTime() - aVal.getTime();
      }
      
      return 0;
    });
  }, [data, sortField, sortDirection, onSort]);

  // Handle select all
  const handleSelectAll = () => {
    const newSelectedAll = !selectedAll;
    setSelectedAll(newSelectedAll);
    
    if (onSelectChange) {
      const allKeys = sortedData.map(item => item[keyField]);
      onSelectChange(newSelectedAll ? allKeys : []);
    }
  };

  // Handle select row
  const handleSelectRow = (key) => {
    if (!onSelectChange) return;
    
    const newSelected = selectedKeys.includes(key)
      ? selectedKeys.filter(k => k !== key)
      : [...selectedKeys, key];
    
    onSelectChange(newSelected);
    setSelectedAll(newSelected.length === sortedData.length);
  };

  // Handle row click
  const handleRowClick = (item) => {
    if (onRowClick) {
      onRowClick(item);
    }
  };

  // Check if all rows are selected
  const isAllSelected = sortedData.length > 0 && selectedKeys.length === sortedData.length;

  // Row animation variants
  const rowVariants = {
    hidden: { opacity: 0, x: -20 },
    visible: (index) => ({
      opacity: 1,
      x: 0,
      transition: {
        delay: index * 0.05,
        duration: 0.3,
      },
    }),
  };

  // Shimmer loading animation
  const ShimmerRow = () => (
    <tr className="animate-pulse">
      {isSelectable && (
        <td className="px-4 py-3">
          <div className="h-4 w-4 bg-gray-200 dark:bg-gray-700 rounded"></div>
        </td>
      )}
      {columns.map((col, index) => (
        <td key={index} className="px-4 py-3">
          <div className="h-4 bg-gray-200 dark:bg-gray-700 rounded" style={{ 
            width: Math.random() * 40 + 60 + '%',
            animationDelay: `${index * 0.1}s` 
          }}></div>
        </td>
      ))}
    </tr>
  );

  // Render sort icon
  const renderSortIcon = (field) => {
    if (sortField !== field) {
      return <FaSort className="text-gray-400 dark:text-gray-500" size={12} />;
    }
    return sortDirection === 'asc' 
      ? <FaSortUp className="text-blue-500 dark:text-blue-400" size={12} />
      : <FaSortDown className="text-blue-500 dark:text-blue-400" size={12} />;
  };

  // Render cell content
  const renderCell = (item, column) => {
    if (column.render) {
      return column.render(item[column.accessor], item);
    }
    if (column.accessor) {
      return item[column.accessor];
    }
    return null;
  };

  return (
    <div className={`w-full ${className}`}>
      {/* Bulk Actions */}
      {bulkActions && selectedKeys.length > 0 && (
        <div className="mb-4 p-3 bg-blue-50 dark:bg-blue-900/20 rounded-lg flex items-center justify-between">
          <span className="text-sm text-blue-700 dark:text-blue-300">
            {selectedKeys.length} item(s) selected
          </span>
          <div className="flex gap-2">
            {bulkActions.map((action, index) => (
              <button
                key={index}
                onClick={() => action.onClick(selectedKeys)}
                className="px-3 py-1.5 text-sm bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
              >
                {action.label}
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Table Container */}
      <div className="overflow-x-auto rounded-xl border border-gray-200 dark:border-gray-700">
        <table className="w-full text-sm text-left text-gray-700 dark:text-gray-300">
          {/* Header */}
          <thead className={`text-xs uppercase bg-gray-50 dark:bg-gray-800 ${headerClassName}`}>
            <tr>
              {isSelectable && (
                <th className="px-4 py-3 w-10">
                  <button
                    onClick={handleSelectAll}
                    className="flex items-center justify-center w-5 h-5 text-gray-600 dark:text-gray-400 hover:text-gray-800 dark:hover:text-gray-200"
                    aria-label="Select all"
                  >
                    {isAllSelected ? (
                      <MdCheckBox size={20} />
                    ) : (
                      <MdCheckBoxOutlineBlank size={20} />
                    )}
                  </button>
                </th>
              )}
              {columns.map((column) => (
                <th
                  key={column.accessor || column.header}
                  className={`px-4 py-3 font-semibold text-gray-600 dark:text-gray-400 ${
                    column.sortable !== false ? 'cursor-pointer hover:text-gray-800 dark:hover:text-gray-200' : ''
                  } ${column.className || ''}`}
                  onClick={() => column.sortable !== false && handleSort(column.accessor)}
                >
                  <div className="flex items-center gap-2">
                    <span>{column.header}</span>
                    {column.sortable !== false && renderSortIcon(column.accessor)}
                  </div>
                </th>
              ))}
            </tr>
          </thead>

          {/* Body */}
          <tbody>
            {isLoading ? (
              // Loading skeleton
              Array.from({ length: 5 }).map((_, index) => (
                <ShimmerRow key={index} />
              ))
            ) : sortedData.length === 0 ? (
              // Empty state
              <tr>
                <td
                  colSpan={columns.length + (isSelectable ? 1 : 0)}
                  className="px-4 py-12 text-center"
                >
                  <div className="flex flex-col items-center gap-3">
                    {emptyIcon && (
                      <span className="text-4xl text-gray-400 dark:text-gray-600">
                        {emptyIcon}
                      </span>
                    )}
                    <p className="text-gray-500 dark:text-gray-400">
                      {emptyMessage}
                    </p>
                  </div>
                </td>
              </tr>
            ) : (
              // Data rows
              <AnimatePresence>
                {sortedData.map((item, index) => {
                  const key = item[keyField];
                  const isSelected = selectedKeys.includes(key);
                  
                  return (
                    <motion.tr
                      key={key}
                      custom={index}
                      initial="hidden"
                      animate="visible"
                      variants={rowVariants}
                      className={`
                        ${striped && index % 2 === 0 ? 'bg-white dark:bg-gray-900/50' : 'bg-gray-50/50 dark:bg-gray-800/30'}
                        ${hoverable && 'hover:bg-gray-100 dark:hover:bg-gray-700/50 transition-colors duration-200'}
                        ${isSelected && 'bg-blue-50 dark:bg-blue-900/20'}
                        ${onRowClick && 'cursor-pointer'}
                        ${rowClassName}
                      `}
                      onClick={() => handleRowClick(item)}
                    >
                      {isSelectable && (
                        <td className="px-4 py-3 w-10" onClick={(e) => e.stopPropagation()}>
                          <button
                            onClick={() => handleSelectRow(key)}
                            className="flex items-center justify-center w-5 h-5 text-gray-600 dark:text-gray-400 hover:text-gray-800 dark:hover:text-gray-200"
                            aria-label={`Select row ${index + 1}`}
                          >
                            {isSelected ? (
                              <MdCheckBox size={20} className="text-blue-500" />
                            ) : (
                              <MdCheckBoxOutlineBlank size={20} />
                            )}
                          </button>
                        </td>
                      )}
                      {columns.map((column) => (
                        <td
                          key={column.accessor || column.header}
                          className={`
                            px-4 py-3
                            ${compact ? 'py-2' : ''}
                            ${cellClassName}
                            ${column.cellClassName || ''}
                          `}
                        >
                          {renderCell(item, column)}
                        </td>
                      ))}
                    </motion.tr>
                  );
                })}
              </AnimatePresence>
            )}
          </tbody>
        </table>
      </div>

      {/* Pagination */}
      {pagination && (
        <div className="mt-4 flex items-center justify-between gap-4 flex-wrap">
          <div className="text-sm text-gray-600 dark:text-gray-400">
            Showing {pagination.start || 1} to {pagination.end || data.length} of {pagination.total || data.length} results
          </div>
          <div className="flex items-center gap-2">
            <button
              onClick={() => pagination.onPageChange(pagination.currentPage - 1)}
              disabled={pagination.currentPage === 1}
              className="p-2 rounded-lg border border-gray-300 dark:border-gray-600 hover:bg-gray-100 dark:hover:bg-gray-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
              aria-label="Previous page"
            >
              <FaChevronLeft size={12} />
            </button>
            
            {/* Page numbers */}
            <div className="flex gap-1">
              {Array.from({ length: pagination.totalPages || 1 }, (_, i) => i + 1).map((page) => (
                <button
                  key={page}
                  onClick={() => pagination.onPageChange(page)}
                  className={`
                    px-3 py-1 rounded-lg text-sm transition-colors
                    ${pagination.currentPage === page 
                      ? 'bg-blue-600 text-white hover:bg-blue-700' 
                      : 'hover:bg-gray-100 dark:hover:bg-gray-700 text-gray-700 dark:text-gray-300'
                    }
                  `}
                >
                  {page}
                </button>
              ))}
            </div>

            <button
              onClick={() => pagination.onPageChange(pagination.currentPage + 1)}
              disabled={pagination.currentPage === pagination.totalPages}
              className="p-2 rounded-lg border border-gray-300 dark:border-gray-600 hover:bg-gray-100 dark:hover:bg-gray-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
              aria-label="Next page"
            >
              <FaChevronRight size={12} />
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

Table.displayName = 'Table';

export default Table;