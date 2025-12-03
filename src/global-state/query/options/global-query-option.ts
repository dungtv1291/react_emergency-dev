import { authFetch } from '@/api/authService';
import { DEFAULT_SERVER_URL } from '@/routes/constant';
import { createQueryKey } from '@/tanstack-query-key/queryKey-factory';
import {
  QueryFunctionContext,
  queryOptions,
  QueryOptions
} from '@tanstack/react-query';

import {
  responseGlobalDeparmentListSchema,
  ResponseGlobalDepartmentListSchema
} from '@/global-schema/global-comm-list/global-department-scheam';
import { ZodType } from 'zod';
import { createQueryOptions } from '../create-query-option/create-query-option';

interface GlobalCommProps<T> extends QueryFunctionContext {
  schema: ZodType<T>;
}

interface GlobalQueryOptions<T> extends QueryOptions<T> {
  schema: ZodType<T>;
  queryKey: string[];
}

const getGlobalComm = async <T>({ queryKey, schema }: GlobalCommProps<T>) => {
  const [_key, endPoint] = queryKey;

  try {
    const res = await authFetch(`${DEFAULT_SERVER_URL}/${endPoint}`);
    const validatedData = schema.parse(res);
    return validatedData;
  } catch (err) {
    throw err;
  }
};
export const createGlobalQueryOptions = <T>({
  schema,
  queryKey
}: GlobalQueryOptions<T>) => {
  return queryOptions<T>({
    queryKey: queryKey,
    queryFn: (props) => getGlobalComm<T>({ schema, ...props }),
    staleTime: Infinity,
    gcTime: Infinity,
    refetchInterval: false,
    refetchOnMount: false,
    refetchOnReconnect: false,
    refetchOnWindowFocus: false,
    refetchIntervalInBackground: false,
    retry: false,
    retryOnMount: false
  });
};

const getGlobalDepartmentByHospitalId = async <T>({
  queryKey,
  schema
}: GlobalCommProps<T>) => {
  const [_key, endPoint, hospitalId] = queryKey;
  try {
    const [hospital, department] = (endPoint as string).split('/');
    const res = await fetch(
      `${DEFAULT_SERVER_URL}/${hospital}/${hospitalId}/${department}`
    );
    const result = await res.json();
    const validatedData = schema.parse(result);

    return validatedData;
  } catch (err) {
    console.log('🚀 특정병원 진료과 조회', err);
    throw err;
  }
};

export const createGlobalDepartmentByHospitalIdQueryOption = (
  hospitalId: string | null
) =>
  createQueryOptions<ResponseGlobalDepartmentListSchema>({
    queryKey: hospitalId
      ? createQueryKey.commCode.departmentByHospitalId(hospitalId)
      : [],
    schema: responseGlobalDeparmentListSchema,
    fn: getGlobalDepartmentByHospitalId
  });
