import { UpdateSupabasePatientFieldStatusSchema } from '@/domain/patient/schema/supabase-patient-field-schema';
import { updateSupabasePatientFieldStatus } from '@/domain/patient/service/patient-supabase-service';
import { useMutation } from '@tanstack/react-query';

/**
 * supabase에 환자 정보 업데이트
 * @description
 * onFocus -> supabase에 환자 field 변경
 */
export const useMutateSupabasePatientField = <
  T extends UpdateSupabasePatientFieldStatusSchema
>() => {
  return useMutation({
    mutationFn: updateSupabasePatientFieldStatus<T>,
    onSuccess: async (_) => {},
    onError: (error) => {
      console.error('Error useMutateSupabasePatientField:', error);
    }
  });
};
