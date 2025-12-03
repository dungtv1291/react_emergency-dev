import { setUpDefaultConfigureQueryClient } from '@/utils/configure-utils';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { ReactQueryDevtools } from '@tanstack/react-query-devtools';

interface ProviderProps {
  children: React.ReactNode;
}

const queryClient = new QueryClient();

export default function ReactQueryProvider({ children }: ProviderProps) {
  const setUpQueryClient = setUpDefaultConfigureQueryClient(queryClient);

  return (
    <QueryClientProvider client={setUpQueryClient}>
      {process.env.NODE_ENV === 'development' && (
        <ReactQueryDevtools initialIsOpen={false} />
      )}
      {children}
    </QueryClientProvider>
  );
}
