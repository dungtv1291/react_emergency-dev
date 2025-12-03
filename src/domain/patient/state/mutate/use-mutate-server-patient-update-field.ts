import {
  PatientInputFieldSchema,
  PatientOutputFieldSchema,
  patientOutputFieldSchemas
} from '@/domain/patient/schema/patient-input-field-schema';
import { UpdateSupabasePatientFieldStatusSchema } from '@/domain/patient/schema/supabase-patient-field-schema';
import { updatePatientField } from '@/domain/patient/service/patient-server-service';
import { useMutation } from '@tanstack/react-query';
import { removeDonePatientStatusField } from '../store/use-patient-input-field-store';
/**
 *  서버측에 환자 정보 업데이트
 * @param endPoint
 * @param options
 * @returns
 */

interface UseMutateServerPatientField<T extends keyof PatientInputFieldSchema> {
  data: PatientInputFieldSchema[T] | { [x: string]: string; id: string };
  field?: UpdateSupabasePatientFieldStatusSchema;
  endPoint: T | `exit/${string}`;
}
export const useMutateServerPatientField = <
  T extends keyof PatientInputFieldSchema
>() => {
  return useMutation({
    mutationFn: ({ data, endPoint }: UseMutateServerPatientField<T>) => {
      // todo 조건문 수정하기
      if (endPoint.startsWith('exit/')) {
        return updatePatientField(endPoint);
      }
      const validatedData =
        patientOutputFieldSchemas[
          endPoint as keyof PatientOutputFieldSchema
        ].parse(data);

      return updatePatientField(endPoint, validatedData);
    },
    onSettled: async (_data, _error, variables) => {
      /**
       * 성공 시 supabase 상태 업데이트 */
      if (variables.field) {
        if (variables.field.patientId)
          // done 상태 제거
          removeDonePatientStatusField(
            variables.field.patientId,
            variables.field.inputFieldId
          );
      }
    },

    onError(_, __, ___) {
      console.log(_);
    }
  });
};
