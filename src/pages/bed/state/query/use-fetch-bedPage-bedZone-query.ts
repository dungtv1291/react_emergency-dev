import {
  BedPageBedZoneSchema,
  ResponseBedPageBedZoneSchema,
  ReturnResponseBedZoneShema
} from '@/domain/bed/schema/bedZone-schema';
import { useQuery, UseQueryOptions } from '@tanstack/react-query';
import { bedPageBedZoneQueryOption } from './query-option/query-option-fetch-bedPage-bedZone';

export const useFetchBedPageBedZoneQuery = (
  props?: UseQueryOptions<
    ResponseBedPageBedZoneSchema,
    Error,
    BedPageBedZoneSchema[]
  >
) => {
  return useQuery<
    ResponseBedPageBedZoneSchema,
    Error,
    ReturnResponseBedZoneShema
  >({
    ...bedPageBedZoneQueryOption,
    select: (data) => data[0].bedZoneList,
    staleTime: Infinity,
    gcTime: Infinity,
    ...props
  });
};
