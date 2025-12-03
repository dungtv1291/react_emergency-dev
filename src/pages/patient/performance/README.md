# Performance Monitoring Utilities

This folder contains utilities for monitoring and measuring performance in React components, with a focus on table rendering and filtering operations.

## Components

1. `PerformanceMonitor.ts` - Core singleton class that handles performance measurements
2. `usePerformanceMonitor.tsx` - Basic React hook that provides access to the PerformanceMonitor
3. `useTablePerformanceMonitor.tsx` - Specialized hook for table performance monitoring
4. `useComponentPerformance.tsx` - Hook for tracking individual component performance metrics
5. `withPerformanceTracking.tsx` - Higher-Order Component for adding performance tracking

## Usage Examples

### Basic Performance Monitoring

```tsx
import { usePerformanceMonitor } from '../performance/usePerformanceMonitor';

function MyComponent() {
  const { startInitialRender, markRenderEnd, markInitialRenderComplete } =
    usePerformanceMonitor();

  React.useEffect(() => {
    // Start measuring initial render
    startInitialRender(100, 5000); // rowCount, dataSize in bytes

    // Mark render as complete after component mounts
    const timer = setTimeout(() => {
      markInitialRenderComplete();
    }, 100);

    return () => clearTimeout(timer);
  }, []);

  return <div>My Component</div>;
}
```

### Table Performance Monitoring

```tsx
import { useTablePerformanceMonitor } from '../performance/useTablePerformanceMonitor';

function DataTable({ data }) {
  const [filteredData, setFilteredData] = React.useState(data);

  // Use the specialized table monitoring hook
  const { handleFilterStart } = useTablePerformanceMonitor(
    data, // Original data array
    filteredData.length, // Current filtered row count
    true // Is initial mount
  );

  const handleFilter = (filterValue) => {
    // Start measuring the filter operation
    handleFilterStart('Apply Text Filter', data.length);

    // Apply filter
    setFilteredData(data.filter((item) => item.name.includes(filterValue)));
  };

  return (
    <div>
      <input onChange={(e) => handleFilter(e.target.value)} />
      <table>
        <tbody>
          {filteredData.map((item) => (
            <tr key={item.id}>
              <td>{item.name}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
```

### Using with TanStack Table

```tsx
import { useTablePerformanceMonitor } from '../performance/useTablePerformanceMonitor';
import { useReactTable, getCoreRowModel } from '@tanstack/react-table';

function TanStackTable({ data, columns }) {
  const [globalFilter, setGlobalFilter] = React.useState('');

  const table = useReactTable({
    data,
    columns,
    state: { globalFilter },
    onGlobalFilterChange: setGlobalFilter,
    getCoreRowModel: getCoreRowModel(),
    getFilteredRowModel: getFilteredRowModel()
  });

  // Use the performance monitoring hook
  const { handleFilterStart } = useTablePerformanceMonitor(
    data,
    table.getFilteredRowModel().rows.length,
    true
  );

  // Handler for filter operations
  const handleFilterChange = React.useCallback(
    (value) => {
      const prevValue = globalFilter;
      const action =
        !prevValue && value
          ? '글로벌 필터 적용'
          : prevValue && !value
            ? '글로벌 필터 초기화'
            : '필터 변경';

      if (prevValue !== value) {
        handleFilterStart(action, data.length);
      }
      setGlobalFilter(value);
    },
    [globalFilter, data.length, handleFilterStart]
  );

  return (
    <div>
      <input
        value={globalFilter ?? ''}
        onChange={(e) => handleFilterChange(e.target.value)}
        placeholder='Search...'
      />
      {/* Table rendering */}
    </div>
  );
}
```

### Component Performance Tracking

#### Using the Hook Directly

```tsx
import { useComponentPerformance } from '../performance/useComponentPerformance';

function ComplexComponent({ data }) {
  // Initialize performance tracking with component name
  const { trackUpdate } = useComponentPerformance({
    name: 'ComplexComponent',
    trackEffects: true
  });

  const [state, setState] = React.useState(initialState);

  // Track expensive operations
  const handleExpensiveOperation = () => {
    // Start tracking the update
    const endTracking = trackUpdate();

    // Perform expensive operation
    const result = processData(data);
    setState(result);

    // End tracking when complete
    endTracking();
  };

  return (
    <div>
      <button onClick={handleExpensiveOperation}>Process Data</button>
      {/* Component content */}
    </div>
  );
}
```

#### Using the HOC

```tsx
import { withPerformanceTracking } from '../performance/withPerformanceTracking';

// Regular component
function UserProfile({ user }) {
  return (
    <div>
      <h1>{user.name}</h1>
      <p>{user.bio}</p>
      {/* Other user details */}
    </div>
  );
}

// Enhanced with performance tracking
const TrackedUserProfile = withPerformanceTracking(UserProfile, {
  name: 'UserProfile',
  trackMounts: true,
  trackUnmounts: true,
  trackRenders: true
});

// Usage
<TrackedUserProfile user={userData} />;
```

## Output Format

The performance metrics are logged to the console in the following format:

1. When an operation starts:

   ```
   ⏱️ [action] 시작
   ```

2. When filtering completes:

   ```
   ⏱️ [action] - 필터링 완료
     필터링시간: XXms
     필터이전행수: XXX
     필터이후행수: XXX
   ```

3. When rendering completes:

   ```
   ⏱️ [action] - 렌더링 완료
     렌더링시간: XXms
   ```

4. When the entire operation completes:

   ```
   ⏱️ [action] - 완료
     필터링시간: XXms
     렌더링시간: XXms
     페인팅시간: XXms
     총소요시간: XXms
     초기데이터행수: XXX
     필터링후행수: XXX
   ```

5. For initial page load:

   ```
   ⏱️ 초기 페이지 로딩 완료
     데이터크기: XXX bytes
     총소요시간: XXms
     데이터행수: XXX
   ```

6. For component lifecycle events:
   ```
   ⏱️ Component "ComponentName" mounted
   ⏱️ Component "ComponentName" render #N completed in XXms
   ⏱️ Component "ComponentName" effect executed in XXms
   ⏱️ Component "ComponentName" update took XXms
   ⏱️ Component "ComponentName" unmounted after XXms, rendered N times
   ```
