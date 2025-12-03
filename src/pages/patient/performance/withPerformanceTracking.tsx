import React from 'react';
import { useComponentPerformance } from './useComponentPerformance';

/**
 * Higher Order Component (HOC) that adds performance tracking to a component
 *
 * @param Component The component to wrap with performance tracking
 * @param options Configuration options for the performance monitoring
 */
export function withPerformanceTracking<P extends object>(
  Component: React.ComponentType<P>,
  options: {
    name?: string;
    trackUpdates?: boolean;
    trackMounts?: boolean;
    trackUnmounts?: boolean;
    trackRenders?: boolean;
    trackEffects?: boolean;
  } = {}
) {
  const displayName =
    options.name || Component.displayName || Component.name || 'Component';

  // Define a functional component that tracks performance
  const PerformanceTrackedComponent = (props: P) => {
    // Use the component performance hook
    const { trackUpdate } = useComponentPerformance({
      name: displayName,
      ...options
    });

    // Track render performance
    React.useLayoutEffect(() => {
      trackUpdate();
    });

    // Return the original component with its props
    return <Component {...props} />;
  };

  // Set display name for better debugging
  PerformanceTrackedComponent.displayName = `WithPerformanceTracking(${displayName})`;

  return PerformanceTrackedComponent;
}

/**
 * Example usage:
 *
 * // Define component with optional performance props
 * interface MyComponentProps {
 *   title: string;
 * }
 *
 * const MyComponent = ({ title }: MyComponentProps) => <div>{title}</div>;
 *
 * // With performance tracking
 * const TrackedComponent = withPerformanceTracking(MyComponent, {
 *   name: 'MyComponent',
 *   trackEffects: true
 * });
 *
 * // Usage
 * <TrackedComponent title="Hello World" />
 */
