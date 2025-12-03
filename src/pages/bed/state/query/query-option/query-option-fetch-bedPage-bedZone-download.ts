import { authFetch } from '@/api/authService';
import {
  BedListDownloadResponse,
  bedListDownloadResponseSchema
} from '@/domain/bed/schema/bedListDownload-schema';
import { createQueryOptions } from '@/global-state/query/create-query-option/create-query-option';
import { openGlobalAlertDialog } from '@/global-state/store/use-glabal-alert-dialog';
import { CreateQueryOptions } from '@/global-state/types/global-create-query-options';
import { BED_API_URL } from '@/routes/constant';
import { createQueryKey } from '@/tanstack-query-key/queryKey-factory';
import { AlertNoDownloadPermission } from '@/domain/bed/alert/alert-no-download-permission';

const getBedListDownload = async <T>({
  schema,
  queryKey
}: CreateQueryOptions<T>) => {
  const [_key, __endPoint, zoneFilter] = queryKey
  try {
    const res = await authFetch(
      `${BED_API_URL}/${__endPoint}${zoneFilter ? `?${zoneFilter}` : ''}`,
      {
        method: 'GET'
      }
    );

    const validatedData = schema.parse(res);

    return validatedData;
  } catch (error) {
    openGlobalAlertDialog(AlertNoDownloadPermission, {
      alertContentProps: {
        className:
          'max-w-fit max-h-[90dvh] dark:bg-[#262626] custom-scrollbar border border-[#636262]'
      }
    });
    throw error;
  }
};

export const bedListDownloadQueryOption = (zoneFilter: string) =>{
  return createQueryOptions<BedListDownloadResponse>({
    schema: bedListDownloadResponseSchema,
    queryKey: createQueryKey.bed.bedZoneDownload(zoneFilter),
    fn: getBedListDownload
  });
}
