import { ResponsePatientVOSchema } from '@/domain/patient/schema/patientVO-schema';
import { useCheckPatientAccessPermissions } from './check-patient-access-permissions';

export const useFilterPatientManagementData = () => {
  const { isAccessPermissions } = useCheckPatientAccessPermissions();

  const filterPatientManagementData = (data: ResponsePatientVOSchema) => {
    return data.filter((patient) => {
      return isAccessPermissions(patient);
    });
  };

  return { filterPatientManagementData };
}; 