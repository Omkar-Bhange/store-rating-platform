import { useState, useMemo, useCallback, useEffect } from "react";
import {
  DEFAULT_PAGE,
  DEFAULT_PAGE_SIZE,
} from "../constants/pagination";

const usePagination = ({
  data = [],
  initialPage = DEFAULT_PAGE,
  initialPageSize = DEFAULT_PAGE_SIZE,
  resetDependencies = [],
} = {}) => {
  const [currentPage, setCurrentPage] = useState(initialPage);
  const [pageSize, setPageSize] = useState(initialPageSize);

  useEffect(() => {
    setCurrentPage(1);
  }, [...resetDependencies]);

  const totalItems = data.length;

  const totalPages = useMemo(() => {
    return Math.max(
      1,
      Math.ceil(totalItems / pageSize)
    );
  }, [totalItems, pageSize]);

  const paginatedData = useMemo(() => {
    const startIndex = (currentPage - 1) * pageSize;
    const endIndex = startIndex + pageSize;

    return data.slice(startIndex, endIndex);
  }, [data, currentPage, pageSize]);

  const goToPage = useCallback(
    (page) => {
      const validPage = Math.min(
        Math.max(1, page),
        totalPages
      );

      setCurrentPage(validPage);
    },
    [totalPages]
  );

  const nextPage = useCallback(() => {
    setCurrentPage((prev) =>
      Math.min(prev + 1, totalPages)
    );
  }, [totalPages]);

  const previousPage = useCallback(() => {
    setCurrentPage((prev) =>
      Math.max(prev - 1, 1)
    );
  }, []);

  const firstPage = useCallback(() => {
    setCurrentPage(1);
  }, []);

  const lastPage = useCallback(() => {
    setCurrentPage(totalPages);
  }, [totalPages]);

  const changePageSize = useCallback(
    (size) => {
      setPageSize(Number(size));
      setCurrentPage(1);
    },
    []
  );

  const resetPagination = useCallback(() => {
    setCurrentPage(initialPage);
    setPageSize(initialPageSize);
  }, [initialPage, initialPageSize]);

  const hasNextPage = currentPage < totalPages;
  const hasPreviousPage = currentPage > 1;

  const startItem =
    totalItems === 0
      ? 0
      : (currentPage - 1) * pageSize + 1;

  const endItem = Math.min(
    currentPage * pageSize,
    totalItems
  );

  return {
    data: paginatedData,

    currentPage,
    pageSize,
    totalPages,
    totalItems,

    startItem,
    endItem,

    hasNextPage,
    hasPreviousPage,

    goToPage,
    nextPage,
    previousPage,
    firstPage,
    lastPage,

    setCurrentPage,
    setPageSize: changePageSize,

    resetPagination,
  };
};

export default usePagination;