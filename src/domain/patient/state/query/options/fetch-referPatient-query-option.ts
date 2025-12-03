import { authFetch } from '@/api/authService';
import {
  responsePatientVOSchema,
  UseQueryReturnPatientVOSchema
} from '@/domain/patient/schema/patientVO-schema';

import { BED_API_URL } from '@/routes/constant';
import { createQueryKey } from '@/tanstack-query-key/queryKey-factory';
import { QueryFunctionContext } from '@tanstack/react-query';

const getBedPageReferPatient = async (
  schema: typeof responsePatientVOSchema,
  queryKey: Readonly<ReturnType<typeof createQueryKey.patient.refer>>
): Promise<UseQueryReturnPatientVOSchema> => {
  const [_key, endPoint] = queryKey;
  try {
    const result = await authFetch(`${BED_API_URL}/${endPoint}`, {
      method: 'GET'
    });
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

export const bedPageReferPatientQueryOption = {
  queryKey: createQueryKey.patient.refer(),
  queryFn: (context: QueryFunctionContext) =>
    getBedPageReferPatient(
      responsePatientVOSchema,
      context.queryKey as ReturnType<typeof createQueryKey.patient.refer>
    )
};
