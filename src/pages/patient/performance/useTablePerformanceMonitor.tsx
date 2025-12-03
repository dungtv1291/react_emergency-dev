import React from 'react';
import { usePerformanceMonitor } from './usePerformanceMonitor';

/**
 * Specialized hook for monitoring table performance
 *
 * This hook provides table-specific performance monitoring functionality
 * with automated tracking of filter changes, render completions, etc.
 *
 * @param data The table data array
 * @param filteredRowsCount Current count of filtered rows
 * @param isInitialMount Whether this is the initial mount of the component
 */
export function useTablePerformanceMonitor<T>(
  data: T[],
  filteredRowsCount: number,
  isInitialMount: boolean = true
) {
  const {
    startInitialRender,
    markFilterEnd,
    markRenderEnd,
    markInitialRenderComplete,
    handleFilterStart
  } = usePerformanceMonitor();

  const isInitialRender = React.useRef(isInitialMount);
  const prevFilteredRowCount = React.useRef(data.length);

  // Initialize performance monitoring on mount
  React.useEffect(() => {
    if (isInitialRender.current) {
      const dataSize = new TextEncoder().encode(JSON.stringify(data)).length;
      startInitialRender(data.length, dataSize);

      // Wait for browser to complete rendering before marking as complete
      const timerId = setTimeout(() => {
        markInitialRenderComplete();
        isInitialRender.current = false;
      }, 100);

      return () => clearTimeout(timerId);
    }
  }, [data, startInitialRender, markInitialRenderComplete]);

  // Track filter changes
  React.useEffect(() => {
    const currentFilteredRowCount = filteredRowsCount;

    // Check if filtering was just applied
    if (prevFilteredRowCount.current !== currentFilteredRowCount) {
      // Mark filter completion
      markFilterEnd(currentFilteredRowCount);
      prevFilteredRowCount.current = currentFilteredRowCount;
    }
  }, [filteredRowsCount, markFilterEnd]);

  // Track render completion
  React.useEffect(() => {
    // Mark render completion after each data change
    markRenderEnd();
  }, [data, markRenderEnd]);

  return {
    handleFilterStart
  };
}
