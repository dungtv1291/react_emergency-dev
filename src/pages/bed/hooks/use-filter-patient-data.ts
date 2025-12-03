import { BedPageNonNullIdPatientVOSchema } from '@/domain/bed/schema/bedList-schema';
import { useCheckPatientAccessPermissions } from './check-patient-access-permissions';

export const useFilterPatientData = () => {
  const { isAccessPermissions } = useCheckPatientAccessPermissions();

  const filterPatientData = (data: BedPageNonNullIdPatientVOSchema[]) => {
    return data.filter((patient) => {
      return isAccessPermissions(patient);
    });
  };

  return { filterPatientData };
}; 