import { useQuery } from '@tanstack/react-query';
import { fetchEmergencyHospitalNedisQueryOption } from './options/fetch-emergency-hispital-nedis-query-option';

export const useFetchEmergencyHospitalNedisQuery = () => {
  return useQuery({
    ...fetchEmergencyHospitalNedisQueryOption(),
    throwOnError: (error) => {
      console.log('error', error);
      return false;
    },
    staleTime: 0,
    gcTime: 0
  });
};
