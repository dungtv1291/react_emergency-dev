import { ResponseDiseaseAvailableSchema } from '@/global-schema/resource/disease-available-schema';
import { useQuery, UseQueryOptions } from '@tanstack/react-query';
import { resourceDiseaseAvailableQueryOption } from './options/fetch-resource-disease-available-query-option';

// Define the hook to accept the full options object
export const useFetchResourceAvailableQuery = <
  TData = ResponseDiseaseAvailableSchema
>(
  options?: Omit<
    UseQueryOptions<ResponseDiseaseAvailableSchema, Error, TData>,
    'queryKey' | 'queryFn'
  >
) => {
  const { queryKey, queryFn } = resourceDiseaseAvailableQueryOption;

  return useQuery<ResponseDiseaseAvailableSchema, Error, TData>({
    queryKey,
    queryFn,
    throwOnError: (error) => {
      console.error(error);
      return true;
    },

    ...options
  });
};
