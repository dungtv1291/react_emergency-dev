import { ResponseResourceDetailSchema } from '@/global-schema/resource/disease-detail-schema';
import { useQuery, UseQueryOptions } from '@tanstack/react-query';
import { resourceDetailDiseaseQueryOption } from './options/fetch-resource-detail-query-option';
interface FetchResourceDetailQueryProps {
  id?: string;
  props?: UseQueryOptions<ResponseResourceDetailSchema>;
}
export const useFetchResourceDetailQuery = ({
  id,
  props
}: FetchResourceDetailQueryProps) => {
  return useQuery({
    ...resourceDetailDiseaseQueryOption(id ?? ''),
    enabled: !!id,
    ...props
  });
};
