// Server 환자 정보 업데이트

import { authFetch } from '@/api/authService';
import { PATIENT_API_URL } from '@/routes/constant';
import { PatientOutputFieldSchema } from '../schema/patient-input-field-schema';
import { PatientVOSchema, patientVOSchema } from '../schema/patientVO-schema';
import { PatientMutateResult } from '../types/patient-mutate-type';
/**
 * @description
 * 서버측에 환자 정보 업데이트
 * @param endPoint url
 * @param data input values
 * @returns
 */
export const updatePatientField = async <
  T extends keyof PatientOutputFieldSchema
>(
  endPoint: T | string,
  data?: PatientOutputFieldSchema[T]
) => {
  try {
    const res = await authFetch(`${PATIENT_API_URL}/${endPoint}`, {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify(data)
    });

    return res;
  } catch (error) {
    throw error;
  }
};

export const getUpdatePatient = async (
  id: string
): Promise<PatientVOSchema> => {
  try {
    const res = await authFetch(`${PATIENT_API_URL}/${id}`, {
      method: 'GET'
    });

    const validatedPatient = patientVOSchema.parse(res);
    return validatedPatient;
  } catch (err) {
    console.error(`Failed to get patient data for id: ${id}`, err);
    throw err;
  }
};

export const deletePatient = async (
  id: string
): Promise<PatientMutateResult> => {
  try {
    const res: PatientMutateResult = await authFetch(
      `${PATIENT_API_URL}/${id}`,
      {
        method: 'DELETE'
      }
    );

    return res;
  } catch (err) {
    throw err;
  }
};

export const activePatient = async (
  id: string,
  active: boolean
): Promise<PatientMutateResult> => {
  try {
    const res: PatientMutateResult = await authFetch(
      `${PATIENT_API_URL}/active`,
      {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({ id, active })
      }
    );

    return res;
  } catch (err) {
    throw err;
  }
};
