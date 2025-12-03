import { authFetch } from '@/api/authService';
import { responseHospitalOperationHoursSchema } from '@/domain/hospital/schema/hospital-operation-hours';
import { createQueryOptions } from '@/global-state/query/create-query-option/create-query-option';
import { HOSPITAL_API_URL } from '@/routes/constant';
import { createQueryKey } from '@/tanstack-query-key/queryKey-factory';
import { QueryFunctionContext } from '@tanstack/react-query';
import { ZodType } from 'zod';

interface GetHospitalOperationHours<T> extends QueryFunctionContext {
  schema: ZodType<T>;
}

const GetHospitalOperationHours = async <T>({
  queryKey,
  schema
}: GetHospitalOperationHours<T>) => {
  const [_key, endPoint] = queryKey;
  try {
    const res = await authFetch(`${HOSPITAL_API_URL}/${endPoint}`, {
      method: 'GET'
    });
    const validatedData = schema.parse(res);
    return validatedData;
  } catch (err) {
    console.log('🚀 ~ err:', err);
    throw err;
  }
};

export const hospitalOperationHoursQueryOption = createQueryOptions({
  schema: responseHospitalOperationHoursSchema,
  queryKey: createQueryKey.hospital.operationHours(),
  fn: GetHospitalOperationHours
});
