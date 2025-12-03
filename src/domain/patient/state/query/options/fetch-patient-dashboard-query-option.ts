import { authFetch } from '@/api/authService';
import {
  PatientDashboardchema,
  patientDashboardchema
} from '@/domain/patient/schema/patient-dashboard-schema';
import { PATIENT_API_URL } from '@/routes/constant';
import { createQueryKey } from '@/tanstack-query-key/queryKey-factory';

const getPatientDashboard = async (
  schema: typeof patientDashboardchema
): Promise<PatientDashboardchema> => {
  try {
    const result = await authFetch(`${PATIENT_API_URL}/dashboard`);
    const validatedData = schema.parse(result);

    return validatedData;
  } catch (err) {
    throw err;
  }
};

export const patientDashboardQueryOption = {
  queryKey: createQueryKey.patient.dahsboard(),
  queryFn: () => getPatientDashboard(patientDashboardchema)
};

export const DASHBOARD_OPTION = {
  reservedCount: '예약환자',
  acceptedCount: '수용',
  requestedCount: '의뢰',
  firstVisitCount: '초진',
  transferCount: '전원',
  erCount: 'ER'
};
