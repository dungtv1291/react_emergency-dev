import { authFetch } from '@/api/authService';
import {
  responseBedListPatientSchema,
  UseQueryReturnBedListPatientSchema
} from '@/domain/bed/schema/bedList-schema';

import { BED_API_URL } from '@/routes/constant';
import { createQueryKey } from '@/tanstack-query-key/queryKey-factory';
import { QueryFunctionContext } from '@tanstack/react-query';

const getBedList = async (
  schema: typeof responseBedListPatientSchema
): Promise<UseQueryReturnBedListPatientSchema> => {
  try {
    const res = await authFetch(`${BED_API_URL}`, {
      method: 'GET'
    });

    const validatedData = schema.parse(res);

    return new Map(
      validatedData
        .filter((bed) => bed.bedId !== null)
        .map((bed) => [bed.bedId as string, bed])
    );
  } catch (err) {
    console.log('🚀 ~ err:', err);
    throw err;
  }
};
export const patientBedListQueryOption = {
  queryKey: createQueryKey.patient.bedList(),
  queryFn: (_: QueryFunctionContext) => getBedList(responseBedListPatientSchema)
};
