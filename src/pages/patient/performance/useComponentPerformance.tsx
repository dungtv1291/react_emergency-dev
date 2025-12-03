import React from 'react';

interface ComponentPerformanceOptions {
  name: string;
  trackUpdates?: boolean;
  trackMounts?: boolean;
  trackUnmounts?: boolean;
  trackRenders?: boolean;
  trackEffects?: boolean;
}

/**
 * Custom hook for monitoring component lifecycle performance
 *
 * This hook tracks various component lifecycle events and measures their performance
 *
 * @param options Configuration options for the performance monitoring
 */
export function useComponentPerformance(options: ComponentPerformanceOptions) {
  const {
    name,
    trackUpdates = true,
    trackMounts = true,
    trackUnmounts = true,
    trackRenders = true,
    trackEffects = false
  } = options;

  const renderCount = React.useRef(0);
  const mountTime = React.useRef<number | null>(null);
  const updateStartTime = React.useRef<number | null>(null);
  const effectStartTime = React.useRef<number | null>(null);

  // Track component mount
  React.useEffect(() => {
    if (trackMounts) {
      mountTime.current = performance.now();
      console.log(`⏱️ Component "${name}" mounted`);
    }

    // Track component unmount
    return () => {
      if (trackUnmounts && mountTime.current !== null) {
        const unmountTime = performance.now();
        const lifetime = unmountTime - mountTime.current;
        console.log(
          `⏱️ Component "${name}" unmounted after ${lifetime.toFixed(2)}ms, rendered ${renderCount.current} times`
        );
      }
    };
  }, [name, trackMounts, trackUnmounts]);

  // Track effect execution time
  React.useEffect(() => {
    if (trackEffects) {
      const now = performance.now();
      if (effectStartTime.current !== null) {
        const effectTime = now - effectStartTime.current;
        console.log(
          `⏱️ Component "${name}" effect executed in ${effectTime.toFixed(2)}ms`
        );
      }
      effectStartTime.current = now;
    }
  });

  // Track renders with layout effect (runs synchronously after DOM mutations)
  React.useLayoutEffect(() => {
    if (trackRenders) {
      renderCount.current++;
      const renderTime = performance.now();

      if (updateStartTime.current !== null) {
        const updateTime = renderTime - updateStartTime.current;
        console.log(
          `⏱️ Component "${name}" render #${renderCount.current} completed in ${updateTime.toFixed(2)}ms`
        );
        updateStartTime.current = null;
      }
    }
  });

  // Method to call before a state update that will cause a re-render
  const trackUpdate = React.useCallback(() => {
    if (trackUpdates) {
      updateStartTime.current = performance.now();
      return () => {
        if (updateStartTime.current !== null) {
          const endTime = performance.now();
          const updateTime = endTime - updateStartTime.current;
          console.log(
            `⏱️ Component "${name}" update took ${updateTime.toFixed(2)}ms`
          );
          updateStartTime.current = null;
        }
      };
    }
    return () => {};
  }, [name, trackUpdates]);

  return {
    trackUpdate,
    getRenderCount: () => renderCount.current
  };
}
