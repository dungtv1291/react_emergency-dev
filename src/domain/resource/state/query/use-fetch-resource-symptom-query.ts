import { ResponseResourceCoreSymptomSchema } from '@/global-schema/resource/symptom-core-schema';
import {
  keepPreviousData,
  useQuery,
  UseQueryOptions
} from '@tanstack/react-query';
import { resourceSymptomQueryOption } from './options/fetch-resource-symptom-query-option';
export const useFetchResourceSymptomQuery = (
  props?: UseQueryOptions<ResponseResourceCoreSymptomSchema>
) => {
  return useQuery<ResponseResourceCoreSymptomSchema>({
    ...resourceSymptomQueryOption,
    staleTime: Infinity,
    gcTime: Infinity,
    placeholderData: keepPreviousData,
    ...props
  });
};
