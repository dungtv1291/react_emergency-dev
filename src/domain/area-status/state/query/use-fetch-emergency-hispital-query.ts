import { useQuery } from '@tanstack/react-query';
import { fetchEmergencyHospitalQueryOption } from './options/fetch-emergency-hispital-query-option';

export const useFetchEmergencyHospitalQuery = () => {
  return useQuery({
    ...fetchEmergencyHospitalQueryOption(),
    throwOnError: (error) => {
      console.log('error', error);
      return false;
    },
    staleTime: 0,
    gcTime: 0
  });
}; 