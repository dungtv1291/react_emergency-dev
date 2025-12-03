import { QueryClient } from '@tanstack/react-query';
import { removePatientFromCache } from '../utils/patient-cache-updater';
import { createQueryKey } from '@/tanstack-query-key/queryKey-factory';

interface UseFetchAndDeletePatientProps {
  queryClient: QueryClient;
}
export const useFetchAndDeletePatient = ({
  queryClient
}: UseFetchAndDeletePatientProps) => {
  const deletePatient = async (patientId: string) => {
    try {
      await removePatientFromCache(queryClient, patientId);
      queryClient.invalidateQueries({
        queryKey: createQueryKey.patient.dahsboard()
      });
    } catch (error) {
      console.error('Error useFetchAndDeletePatient:', error);
    }
  };

  return { deletePatient };
};
