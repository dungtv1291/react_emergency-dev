import {
  responseGlobalDeparmentListSchema,
  ResponseGlobalDepartmentListSchema
} from '@/global-schema/global-comm-list/global-department-scheam';
import {
  responseGlobalHospitalListSchema,
  ResponseGlobalHospitalListSchema
} from '@/global-schema/global-comm-list/global-hospital-schema';
import {
  responseGlobalCommListSchema,
  ResponseGlobalCommListSchema
} from '@/global-schema/global-comm-list/globalcomm-list-schema';
import { createQueryKey } from '@/tanstack-query-key/queryKey-factory';
import { createGlobalQueryOptions } from './global-query-option';
/**
 *
 * @Description
 * queryOptions 활용도
 *
 * const queryClient  = useQueryClient();
 * queryClient.prefetchQuery(globalHospitalQueryOption());
 * queryClient.setQueryData(globalHospitalQueryOption().queryKey, data);
 */

export const globalHospitalQueryOption =
  createGlobalQueryOptions<ResponseGlobalHospitalListSchema>({
    queryKey: createQueryKey.commCode.hospital(),
    schema: responseGlobalHospitalListSchema
  });

export const globalDepartmentQueryOption =
  createGlobalQueryOptions<ResponseGlobalDepartmentListSchema>({
    queryKey: createQueryKey.commCode.department(),
    schema: responseGlobalDeparmentListSchema
  });

export const globalReferQueryOption =
  createGlobalQueryOptions<ResponseGlobalCommListSchema>({
    queryKey: createQueryKey.commCode.refer(),
    schema: responseGlobalCommListSchema
  });

export const globalMemoQueryOption =
  createGlobalQueryOptions<ResponseGlobalCommListSchema>({
    queryKey: createQueryKey.commCode.memo(),
    schema: responseGlobalCommListSchema
  });

export const globalReferrerQueryOption =
  createGlobalQueryOptions<ResponseGlobalCommListSchema>({
    queryKey: createQueryKey.commCode.referrer(),
    schema: responseGlobalCommListSchema
  });

export const globalGenderQueryOption =
  createGlobalQueryOptions<ResponseGlobalCommListSchema>({
    queryKey: createQueryKey.commCode.gender(),
    schema: responseGlobalCommListSchema
  });

export const globalConsciousnessQueryOption =
  createGlobalQueryOptions<ResponseGlobalCommListSchema>({
    queryKey: createQueryKey.commCode.consciousness(),
    schema: responseGlobalCommListSchema
  });

export const globalLocationQueryOption =
  createGlobalQueryOptions<ResponseGlobalCommListSchema>({
    queryKey: createQueryKey.commCode.location(),
    schema: responseGlobalCommListSchema
  });

export const globalSeverityQueryOption =
  createGlobalQueryOptions<ResponseGlobalCommListSchema>({
    queryKey: createQueryKey.commCode.severity(),
    schema: responseGlobalCommListSchema
  });

export const globalVisitQueryOption =
  createGlobalQueryOptions<ResponseGlobalCommListSchema>({
    queryKey: createQueryKey.commCode.visit(),
    schema: responseGlobalCommListSchema
  });

export const globalResponseTransferStatusQueryOption =
  createGlobalQueryOptions<ResponseGlobalCommListSchema>({
    queryKey: createQueryKey.commCode.responseTransferStatus(),
    schema: responseGlobalCommListSchema
  });

export const globalRequestTransferStatusQueryOption =
  createGlobalQueryOptions<ResponseGlobalCommListSchema>({
    queryKey: createQueryKey.commCode.requestTransferStatus(),
    schema: responseGlobalCommListSchema
  });

export const globalJobHospitalQueryOption =
  createGlobalQueryOptions<ResponseGlobalCommListSchema>({
    queryKey: createQueryKey.commCode.jobHospital(),
    schema: responseGlobalCommListSchema
  });

export const globalJobPrmdQueryOption =
  createGlobalQueryOptions<ResponseGlobalCommListSchema>({
    queryKey: createQueryKey.commCode.jobPrmd(),
    schema: responseGlobalCommListSchema
  });

export const globalAttachmentQueryOption =
  createGlobalQueryOptions<ResponseGlobalCommListSchema>({
    queryKey: createQueryKey.commCode.attachment(),
    schema: responseGlobalCommListSchema
  });

