import { useQuery } from '@tanstack/react-query';

import { UseQueryReturnPatientVOSchema } from '@/domain/patient/schema/patientVO-schema';
import { patientListQueryOption } from './options/fetch-patient-list-query-option';
export const useFetchPatientListQuery = () => {
  return useQuery<UseQueryReturnPatientVOSchema, Error>({
    ...patientListQueryOption,
    staleTime: Infinity,
    gcTime: Infinity,
    throwOnError: (err) => {
      console.log('이송환자 조회오류 err :', err);
      return true;
    }
  });
};
