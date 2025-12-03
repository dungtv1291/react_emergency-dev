import { useQuery } from '@tanstack/react-query';

import { UseQueryReturnBedListPatientSchema } from '@/domain/bed/schema/bedList-schema';
import { patientBedListQueryOption } from './options/fetch-patient-bed-list-query-option';

export const useFetchPatientBedListQuery = () => {
  return useQuery<UseQueryReturnBedListPatientSchema, Error>({
    ...patientBedListQueryOption,
    staleTime: Infinity,
    gcTime: Infinity
  });
};
