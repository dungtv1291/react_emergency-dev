import { UseQueryReturnPatientVOSchema } from '@/domain/patient/schema/patientVO-schema';
import { useQuery } from '@tanstack/react-query';
import { bedPageReferPatientQueryOption } from './options/fetch-referPatient-query-option';

export const useFetchBedPageReferPatientQuery = () => {
  return useQuery<UseQueryReturnPatientVOSchema, Error>({
    ...bedPageReferPatientQueryOption,
    staleTime: Infinity,
    gcTime: Infinity
  });
};
