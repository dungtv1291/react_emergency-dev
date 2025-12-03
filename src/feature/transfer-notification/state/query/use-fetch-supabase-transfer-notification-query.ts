import { useQuery } from '@tanstack/react-query';
import { fetchSupabaseTransferNotificationQueryOption } from './option/fetch-supabase-transfer-notification-query-option';
interface UseFetchSupabaseTransferNotificationQueryProps {
  hospitalId: string | null;
}
export const useFetchSupabaseTransferNotificationQuery = ({
  hospitalId
}: UseFetchSupabaseTransferNotificationQueryProps) => {
  return useQuery({
    ...fetchSupabaseTransferNotificationQueryOption(hospitalId),
    enabled: !!hospitalId,
    throwOnError: (error) => {
      console.error(
        'useFetchSupabaseTransferNotificationQuery error : ',
        error
      );
      return false;
    },
    staleTime: 0,
    gcTime: 0,
    refetchOnWindowFocus: false,
    refetchOnMount: false,
    refetchOnReconnect: false,
    refetchInterval: false,
    refetchIntervalInBackground: false
  });
};
