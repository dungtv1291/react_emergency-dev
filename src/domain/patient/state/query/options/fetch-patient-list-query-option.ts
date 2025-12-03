import { authFetch } from '@/api/authService';
import {
  responsePatientVOSchema,
  UseQueryReturnPatientVOSchema
} from '@/domain/patient/schema/patientVO-schema';
import { PATIENT_API_URL } from '@/routes/constant';
import { createQueryKey } from '@/tanstack-query-key/queryKey-factory';

const DEFUALT_FIRST_INDEX = 0;
const DEFUALT_RECORD_SIZE = 500;

const getPatient = async (
  schema: typeof responsePatientVOSchema
): Promise<UseQueryReturnPatientVOSchema> => {
  const q = new URLSearchParams({
    firstIndex: DEFUALT_FIRST_INDEX.toString(),
    recordSize: DEFUALT_RECORD_SIZE.toString()
  });
  try {
    const result = await authFetch(`${PATIENT_API_URL}/recent?${q.toString()}`);
    const validatedData = schema.parse(result);

    return new Map(
      validatedData
        .filter((patient) => patient.id !== null)
        .map((patient) => [patient.id as string, patient])
    );
  } catch (err) {
    throw err;
  }
};

export const patientListQueryOption = {
  queryKey: createQueryKey.patient.patient(),
  queryFn: () => getPatient(responsePatientVOSchema)
};
