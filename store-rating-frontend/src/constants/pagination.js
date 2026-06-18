/**
 * Global Pagination Configuration
 */

export const DEFAULT_PAGE = 1;

export const DEFAULT_PAGE_SIZE = 10;

export const PAGE_SIZE_OPTIONS = [5, 10, 20, 50, 100];

export const MAX_PAGE_SIZE = 100;

/**
 * Calculate total pages
 */
export const calculateTotalPages = (
  totalItems = 0,
  pageSize = DEFAULT_PAGE_SIZE
) => {
  return Math.max(1, Math.ceil(totalItems / pageSize));
};

/**
 * Validate page number
 */
export const validatePage = (
  page = DEFAULT_PAGE,
  totalPages = 1
) => {
  if (page < 1) return 1;
  if (page > totalPages) return totalPages;
  return page;
};

/**
 * Generate pagination metadata
 */
export const generatePaginationMeta = ({
  totalItems = 0,
  currentPage = DEFAULT_PAGE,
  pageSize = DEFAULT_PAGE_SIZE,
}) => {
  const totalPages = calculateTotalPages(
    totalItems,
    pageSize
  );

  return {
    totalItems,
    currentPage: validatePage(
      currentPage,
      totalPages
    ),
    pageSize,
    totalPages,
    hasNextPage: currentPage < totalPages,
    hasPreviousPage: currentPage > 1,
    startItem:
      totalItems === 0
        ? 0
        : (currentPage - 1) * pageSize + 1,
    endItem: Math.min(
      currentPage * pageSize,
      totalItems
    ),
  };
};

/**
 * Generate page numbers for pagination component
 */
export const getPageNumbers = (
  currentPage,
  totalPages,
  siblingCount = 1
) => {
  const pages = [];

  const startPage = Math.max(
    1,
    currentPage - siblingCount
  );

  const endPage = Math.min(
    totalPages,
    currentPage + siblingCount
  );

  for (let i = startPage; i <= endPage; i++) {
    pages.push(i);
  }

  return pages;
};

const paginationConfig = {
  DEFAULT_PAGE,
  DEFAULT_PAGE_SIZE,
  PAGE_SIZE_OPTIONS,
  MAX_PAGE_SIZE,
};

export default paginationConfig;