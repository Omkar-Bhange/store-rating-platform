import { useState, useMemo, useCallback } from "react";

const useTableSort = (
  data = [],
  defaultKey = null,
  defaultDirection = "asc"
) => {
  const [sortConfig, setSortConfig] = useState({
    key: defaultKey,
    direction: defaultDirection,
  });

  const sortedData = useMemo(() => {
    if (!Array.isArray(data)) return [];

    if (!sortConfig.key) return [...data];

    return [...data].sort((a, b) => {
      const aValue = a?.[sortConfig.key];
      const bValue = b?.[sortConfig.key];

      if (aValue == null && bValue == null) return 0;
      if (aValue == null) return 1;
      if (bValue == null) return -1;

      if (
        !Number.isNaN(Date.parse(aValue)) &&
        !Number.isNaN(Date.parse(bValue))
      ) {
        const aDate = new Date(aValue).getTime();
        const bDate = new Date(bValue).getTime();

        return sortConfig.direction === "asc"
          ? aDate - bDate
          : bDate - aDate;
      }

      if (
        typeof aValue === "number" &&
        typeof bValue === "number"
      ) {
        return sortConfig.direction === "asc"
          ? aValue - bValue
          : bValue - aValue;
      }

      const comparison = String(aValue).localeCompare(
        String(bValue),
        undefined,
        {
          numeric: true,
          sensitivity: "base",
        }
      );

      return sortConfig.direction === "asc"
        ? comparison
        : -comparison;
    });
  }, [data, sortConfig]);

  const requestSort = useCallback((key) => {
    setSortConfig((prev) => ({
      key,
      direction:
        prev.key === key && prev.direction === "asc"
          ? "desc"
          : "asc",
    }));
  }, []);

  const clearSort = useCallback(() => {
    setSortConfig({
      key: null,
      direction: "asc",
    });
  }, []);

  const setSort = useCallback(
    (key, direction = "asc") => {
      setSortConfig({
        key,
        direction,
      });
    },
    []
  );

  const getSortDirection = useCallback(
    (key) => {
      if (sortConfig.key !== key) return null;
      return sortConfig.direction;
    },
    [sortConfig]
  );

  return {
    sortedData,

    sortKey: sortConfig.key,
    sortDirection: sortConfig.direction,

    requestSort,
    clearSort,
    setSort,
    getSortDirection,
  };
};

export default useTableSort;