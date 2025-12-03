import { createQueryKey } from '@/tanstack-query-key/queryKey-factory';
import { QueryClient } from '@tanstack/react-query';
import { patientVOSchema } from '../schema/patientVO-schema';
import { getUpdatePatient } from '../service/patient-server-service';
import { addPatientToCache } from '../utils/patient-cache-updater';

interface UseFetchAndAddPatientProps {
  queryClient: QueryClient;
}
const patientByIdQueryKey = createQueryKey.patient.byId;
export const useFetchAndAddPatient = ({
  queryClient
}: UseFetchAndAddPatientProps) => {
  const fetchNewPatient = async (patientId: string) => {
    try {
      const newPatient = await queryClient.fetchQuery({
        queryKey: patientByIdQueryKey(patientId),
        queryFn: () => getUpdatePatient(patientId),
        staleTime: 0,
        gcTime: 0
      });

      const { success, data } = patientVOSchema.safeParse(newPatient);

      if (!success) {
        throw new Error('신규 환자 데이터 유효성 검사 실패');
      }

      await addPatientToCache(queryClient, data);

      // fetchQuery로 생성된 캐시 제거
      queryClient.removeQueries({
        queryKey: patientByIdQueryKey(patientId)
      });
      queryClient.invalidateQueries({
        queryKey: createQueryKey.patient.dahsboard()
      });
    } catch (error) {
      throw error;
    }
  };

  return fetchNewPatient;
};
