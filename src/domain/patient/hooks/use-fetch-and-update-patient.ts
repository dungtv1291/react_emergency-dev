import { PatientInputFieldId } from '@/global-state/types/global-realtime-store-type';
import { createQueryKey } from '@/tanstack-query-key/queryKey-factory';
import { QueryClient } from '@tanstack/react-query';
import { patientVOSchema } from '../schema/patientVO-schema';
import { getUpdatePatient } from '../service/patient-server-service';
import { setShareUpdatedPatient } from '../state/store/use-share-updated-patient';
import { updatePatientInCache } from '../utils/patient-cache-updater';

/**
 * @description 환자 정보 업데이트 훅
 * @param queryClient
 * @returns
 */
interface UseFetchAndUpdatePatientProps {
  queryClient: QueryClient;
}

export const useFetchAndUpdatePatient = ({
  queryClient
}: UseFetchAndUpdatePatientProps) => {
  const fetchAndUpdate = async (
    patientId: string,
    inputFieldId: PatientInputFieldId
  ) => {
    try {
      const updatedPatient = await queryClient.fetchQuery({
        queryKey: createQueryKey.patient.byId(patientId),
        queryFn: () => getUpdatePatient(patientId),
        staleTime: 0,
        gcTime: 0
      });

      const { data, error } = patientVOSchema.safeParse(updatedPatient);

      if (error) throw error;
      // 전역으로 모달 폼 업데이트
      setShareUpdatedPatient({
        patientId,
        fieldId: inputFieldId,
        updatedPatient: data
      });

      await updatePatientInCache(queryClient, data);

      // 캐시 제거
      queryClient.removeQueries({
        queryKey: createQueryKey.patient.byId(patientId)
      });

      if (
        inputFieldId === 'LOCATION_CODE_ID' ||
        inputFieldId === 'REFER_CODE_ID' ||
        inputFieldId === 'MEMO'
      )
        queryClient.invalidateQueries({
          queryKey: createQueryKey.patient.dahsboard()
        });
    } catch (error) {
      console.error('Failed to fetch and update patient:', error);
      throw error;
    }
  };

  return fetchAndUpdate;
};
