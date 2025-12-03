
import { useGlobalAuthStore } from '@/global-state/store/use-global-auth-store';
import { useGlobalGetDepartmentListByHospitalIdQuery } from '@/global-state/query/use-global-get-comm-list-query';
import { PatientVOSchema } from '@/domain/patient/schema/patientVO-schema';

export const useCheckPatientAccessPermissions = () => {
  const { userInfo } = useGlobalAuthStore();
  const { data: departmentList } = useGlobalGetDepartmentListByHospitalIdQuery({
    hospitalId: userInfo?.hospitalId ?? ''
  });

  const isAccessPermissions = (patient: PatientVOSchema | null) => {
    // If no patient is provided, return true
    if (!patient) return true;
    const departmentIdPatient = patient.departmentId;
    const departmentIdsUser = [...(Array.isArray(userInfo?.subDepartments) ? userInfo?.subDepartments : []), userInfo?.departmentId];
    if(departmentIdsUser.includes(departmentIdPatient)) {
      return true;
    }
    const emergencyMedicineDepartmentId = departmentList?.find(
      (department) => department.departmentName === '응급의학과'
    )?.departmentId || null;

    if (departmentIdsUser.includes(emergencyMedicineDepartmentId)) {
      return true;
    }
    return false;
  };
  return {
    isAccessPermissions
  };
};
