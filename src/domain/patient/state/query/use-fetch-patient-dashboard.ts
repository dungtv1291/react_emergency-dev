import { useQuery } from '@tanstack/react-query';
import { patientDashboardQueryOption } from './options/fetch-patient-dashboard-query-option';
import { PatientDashboardchema } from '../../schema/patient-dashboard-schema';
export const useFetchPatientDashboardQuery = () => {
  return useQuery<PatientDashboardchema, Error>({
    ...patientDashboardQueryOption,
    staleTime: Infinity,
    gcTime: Infinity
  });
};
