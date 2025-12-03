import { createQueryKey } from '@/tanstack-query-key/queryKey-factory';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { activePatient } from '../../service/patient-server-service';
import { useMutateSupabasePatientField } from './use-mutate-supabase-update-field';
import { usePatientInputFieldStore } from '@/domain/patient/state/store/use-patient-input-field-store';
import { STATUS } from '../../schema/supabase-patient-field-schema';
import { PatientVOSchema } from '../../schema/patientVO-schema';

export const useMutateActivePatientQuery = () => {
  const { mutate: mutateSupabasePatientField } =
    useMutateSupabasePatientField();
  const { currentUser, updaterName } = usePatientInputFieldStore();
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({ row, active }: { row: PatientVOSchema; active: boolean }) =>
      activePatient(row.id as string, active),
    onMutate: ({ row }) => {
      if (!row.hospitalId) throw new Error('병원 아이디가 없습니다.');
      mutateSupabasePatientField({
        patientId: row.id,
        inputFieldId: 'DELETED',
        status: STATUS.DONE,
        updater_id: currentUser,
        hospitalId: row.hospitalId,
        updater_name: updaterName
      });
    },
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: createQueryKey.patient.all()
      });
    },
    onError: (error) => {
      console.error('Error useMutateActivePatientQuery:', error);
    }
  });
};
