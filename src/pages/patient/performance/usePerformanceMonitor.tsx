import React from 'react';
import { PerformanceMonitor } from './PerformanceMonitor';

type UsePerformanceMonitorReturn = {
  monitor: PerformanceMonitor;
  startInitialRender: (rowCount: number, dataSize: number) => void;
  startFilterMeasure: (action: string, rowCount: number) => void;
  markFilterEnd: (filteredRowCount: number) => void;
  markRenderEnd: () => void;
  markInitialRenderComplete: () => void;
  handleFilterStart: (action: string, dataLength: number) => void;
};

/**
 * Custom hook for performance monitoring in React components
 *
 * This hook provides access to the PerformanceMonitor singleton and
 * wraps its methods for convenient use in React components
 */
export function usePerformanceMonitor(): UsePerformanceMonitorReturn {
  // Store reference to the PerformanceMonitor instance
  const monitorRef = React.useRef<PerformanceMonitor>(
    PerformanceMonitor.getInstance()
  );

  // Memoize the handler functions to prevent unnecessary rerenders
  const startInitialRender = React.useCallback(
    (rowCount: number, dataSize: number) => {
      monitorRef.current.startInitialRender(rowCount, dataSize);
    },
    []
  );

  const startFilterMeasure = React.useCallback(
    (action: string, rowCount: number) => {
      monitorRef.current.startFilterMeasure(action, rowCount);
    },
    []
  );

  const markFilterEnd = React.useCallback((filteredRowCount: number) => {
    monitorRef.current.markFilterEnd(filteredRowCount);
  }, []);

  const markRenderEnd = React.useCallback(() => {
    monitorRef.current.markRenderEnd();
  }, []);

  const markInitialRenderComplete = React.useCallback(() => {
    monitorRef.current.markInitialRenderComplete();
  }, []);

  // Convenience function for handling filter start (common pattern in components)
  const handleFilterStart = React.useCallback(
    (action: string, dataLength: number) => {
      monitorRef.current.startFilterMeasure(action, dataLength);
    },
    []
  );

  return {
    monitor: monitorRef.current,
    startInitialRender,
    startFilterMeasure,
    markFilterEnd,
    markRenderEnd,
    markInitialRenderComplete,
    handleFilterStart
  };
}
