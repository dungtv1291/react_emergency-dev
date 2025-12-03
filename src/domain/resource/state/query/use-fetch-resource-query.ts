import { ResponseResourceCoreDiseaseSchema } from '@/global-schema/resource/disease-core-schema';
import {
  keepPreviousData,
  useQuery,
  UseQueryOptions
} from '@tanstack/react-query';
import { resourceDiseaseQueryOption } from './options/fetch-resource-query-option';
export const useFetchResourceDiseaseQuery = (
  props?: UseQueryOptions<ResponseResourceCoreDiseaseSchema>
) => {
  return useQuery<ResponseResourceCoreDiseaseSchema>({
    ...resourceDiseaseQueryOption,
    staleTime: Infinity,
    gcTime: Infinity,
    placeholderData: keepPreviousData,
    ...props
  });
};
