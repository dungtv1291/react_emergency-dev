import { useQuery, UseQueryOptions } from '@tanstack/react-query';
import { ResponseHospitalOperationHoursSchema } from '../../schema/hospital-operation-hours';
import { hospitalOperationHoursQueryOption } from './option/fetch-hospital-operation-hours-query-option';

export const useFetchHospitalOperationHoursQuery = (
  props?: UseQueryOptions<ResponseHospitalOperationHoursSchema>
) => {
  return useQuery<ResponseHospitalOperationHoursSchema>({
    ...hospitalOperationHoursQueryOption,
    staleTime: Infinity,
    gcTime: Infinity,
    ...props
  });
};
