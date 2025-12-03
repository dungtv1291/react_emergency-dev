import { authFetch } from '@/api/authService';
import {
  CreatePatientSchema,
  responseCreatePatientSchema
} from '@/domain/patient/schema/form-register-patient-schema';
import { STATUS } from '@/domain/patient/schema/supabase-patient-field-schema';
import { useMutateSupabasePatientField } from '@/domain/patient/state/mutate/use-mutate-supabase-update-field';
import { PATIENT_API_URL } from '@/routes/constant';
import { createQueryKey } from '@/tanstack-query-key/queryKey-factory';

import { usePatientInputFieldStore } from '@/domain/patient/state/store/use-patient-input-field-store';
import { useMutation, useQueryClient } from '@tanstack/react-query';

const createPatient = async (values: CreatePatientSchema) => {
  const res = await authFetch(`${PATIENT_API_URL}`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json' // JSON 형식으로 전송
    },
    body: JSON.stringify(values)
  });
  const data = responseCreatePatientSchema.parse(res);
  return data;
};

const usePostMutatePatientQuery = () => {
  const { mutate: mutateSupabasePatientField } =
    useMutateSupabasePatientField();
  const { hospitalId, currentUser, updaterName } = usePatientInputFieldStore();
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: createPatient,
    onMutate: async (_: CreatePatientSchema) => {
      // 기존 쿼리 전체취소
      await queryClient.cancelQueries({
        queryKey: createQueryKey.patient.all()
      });
    },
    onSuccess: (data) => {
      if (!hospitalId) throw new Error('병원 아이디가 없습니다.');
      mutateSupabasePatientField({
        patientId: data.result.id,
        inputFieldId: 'CREATED',
        status: STATUS.DONE,
        updater_id: currentUser,
        hospitalId: hospitalId,
        updater_name: updaterName
      });
    },
    onError: (error, __, ___) => {
      console.log('Error usePostMutatePatientQuery:', error);
    }
  });
};

export default usePostMutatePatientQuery;
