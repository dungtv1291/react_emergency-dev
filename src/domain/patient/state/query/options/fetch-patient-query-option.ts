import { authFetch } from '@/api/authService';
import {
  patientVOSchema,
  PatientVOSchema
} from '@/domain/patient/schema/patientVO-schema';
import { createQueryOptions } from '@/global-state/query/create-query-option/create-query-option';
import { CreateQueryOptions } from '@/global-state/types/global-create-query-options';
import { PATIENT_API_URL } from '@/routes/constant';
import { createQueryKey } from '@/tanstack-query-key/queryKey-factory';

const getPatient = async <T>({ schema, queryKey }: CreateQueryOptions<T>) => {
  const [_key, patientId] = queryKey;

  try {
    const result = await authFetch(`${PATIENT_API_URL}/${patientId}`);

    const validatedData = schema.parse(result);

    return validatedData;
  } catch (err) {
    throw err;
  }
};

export const patientQueryOption = (patientId: string) =>
  createQueryOptions<PatientVOSchema>({
    schema: patientVOSchema,
    queryKey: createQueryKey.patient.byId(patientId),
    fn: getPatient
  });
