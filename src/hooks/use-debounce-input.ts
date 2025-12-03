import React from 'react';

interface UseDebounceInputProps {
  value: string;
  delay: number;
}
export const useDebounceInput = ({ value, delay }: UseDebounceInputProps) => {
  const [debouncedValue, setDebouncedValue] = React.useState(value || '');
  React.useEffect(() => {
    const handler = setTimeout(() => {
      setDebouncedValue(value);
    }, delay);
    return () => {
      clearTimeout(handler);
    };
  }, [value, delay]);
  return debouncedValue;
};
