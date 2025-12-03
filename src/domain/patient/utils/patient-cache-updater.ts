import {
  BedListPatientSchema,
  UseQueryReturnBedListPatientSchema
} from '@/domain/bed/schema/bedList-schema';
import { isReferPatientCodeId } from '@/domain/utils/utils';
import { createQueryKey } from '@/tanstack-query-key/queryKey-factory';
import { QueryClient } from '@tanstack/react-query';
import { useGlobalAuthStore } from '@/global-state/store/use-global-auth-store';
import { SignInResponseSchema } from '@/pages/auth/schema/signin-schema';
import {
  PatientVOSchema,
  UseQueryReturnPatientVOSchema
} from '../schema/patientVO-schema';

const referQueryKey = createQueryKey.patient.refer();
const patientQueryKey = createQueryKey.patient.patient();
const bedListQueryKey = createQueryKey.patient.bedList();
const patientByIdQueryKey = createQueryKey.patient.byId;

/**
 * Deletes a patient from all relevant query caches (which are Maps).
 */
export const removePatientFromCache = async (
  queryClient: QueryClient,
  patientId: string
) => {
  console.time(`[Cache Update] Remove Patient: ${patientId}`);
  try {
    // 1. Update general patient list (Map)
    await queryClient.setQueryData(
      patientQueryKey,
      (old: UseQueryReturnPatientVOSchema | undefined) => {
        if (!old) return old;
        const newMap = new Map(old);
        newMap.delete(patientId);
        return newMap;
      }
    );

    // 2. Update refer patient list (Map)
    await queryClient.setQueryData(
      referQueryKey,
      (old: UseQueryReturnPatientVOSchema | undefined) => {
        if (!old) return old;
        const newMap = new Map(old);
        newMap.delete(patientId);
        return newMap;
      }
    );

    // 3. Update bed list (Map) - find bed with the patient and set patient to null
    await queryClient.setQueryData(
      bedListQueryKey,
      (old: UseQueryReturnBedListPatientSchema | undefined) => {
        if (!old) return old;
        const newMap = new Map(old);
        let bedIdToUpdate: string | null = null;
        for (const [bedId, bed] of newMap.entries()) {
          if (bed.patient && bed.patient.id === patientId) {
            bedIdToUpdate = bedId;
            break;
          }
        }
        if (bedIdToUpdate) {
          const bedToUpdate = newMap.get(bedIdToUpdate);
          if (bedToUpdate) {
            newMap.set(bedIdToUpdate, { ...bedToUpdate, patient: null });
          }
        }
        return newMap;
      }
    );

    // 4. Remove individual patient cache
    queryClient.removeQueries({
      queryKey: patientByIdQueryKey(patientId)
    });
  } catch (error) {
    console.error('Error removing patient from cache:', error);
  } finally {
    console.timeEnd(`[Cache Update] Remove Patient: ${patientId}`);
  }
};

const checkDepartmentAccess = (
  patientDepartmentId: string | null | undefined,
  userInfo: SignInResponseSchema['userInfo'] | null
): boolean => {
  if (!userInfo) {
    return false;
  }
  if (userInfo.departmentId === 'DEPART050') return true;

  // patientDepartmentId가 없으면 액세스를 허용합니다.
  if (!patientDepartmentId) {
    return true;
  }

  // patientDepartmentId가 userInfo.departmentId와 같은지 확인합니다.
  if (userInfo.departmentId === patientDepartmentId) {
    return true;
  }

  // patientDepartmentId가 userInfo.subDepartments 배열에 있는지 확인합니다.
  if (userInfo.subDepartments && Array.isArray(userInfo.subDepartments)) {
    return userInfo.subDepartments.includes(patientDepartmentId);
  }

  return false;
};

/**
 * Adds a new patient to all relevant query caches (which are Maps).
 */
export const addPatientToCache = async (
  queryClient: QueryClient,
  newPatient: PatientVOSchema
) => {
  console.time(`[Cache Update] Add Patient: ${newPatient.id}`);
  if (!newPatient.id) {
    console.error('Cannot add patient to cache without an ID.');
    return;
  }
  const userInfo = useGlobalAuthStore.getState().userInfo;

  try {
    // 1. Add to general patient list (Map) - check department access

    const hasAccess = checkDepartmentAccess(newPatient.departmentId, userInfo);

    if (hasAccess) {
      await queryClient.setQueryData(
        patientQueryKey,
        (old: UseQueryReturnPatientVOSchema | undefined) => {
          const newMap = new Map(old);
          newMap.set(newPatient.id as string, newPatient);
          return newMap;
        }
      );
    }

    // 2. Conditionally add to refer patient list (Map)
    if (
      isReferPatientCodeId(newPatient.locationCodeId, newPatient.referCodeId)
    ) {
      await queryClient.setQueryData(
        referQueryKey,
        (old: UseQueryReturnPatientVOSchema | undefined) => {
          const newMap = new Map(old);
          newMap.set(newPatient.id as string, newPatient);
          return newMap;
        }
      );
    }

    // 3. Conditionally update bed in bed list (Map)
    if (newPatient.bedId) {
      await queryClient.setQueryData(
        bedListQueryKey,
        (old: UseQueryReturnBedListPatientSchema | undefined) => {
          if (!old) return old;
          const newMap = new Map(old);
          const bedToUpdate = newMap.get(newPatient.bedId as string);
          if (bedToUpdate) {
            newMap.set(newPatient.bedId as string, {
              ...bedToUpdate,
              patient: newPatient as BedListPatientSchema['patient']
            });
          }
          return newMap;
        }
      );
    }
  } catch (error) {
    console.error('Error adding patient to cache:', error);
  } finally {
    console.timeEnd(`[Cache Update] Add Patient: ${newPatient.id}`);
  }
};

/**
 * Updates an existing patient in all relevant query caches (which are Maps).
 */
export const updatePatientInCache = async (
  queryClient: QueryClient,
  updatedPatient: PatientVOSchema
) => {
  console.time(`[Cache Update] Update Patient: ${updatedPatient.id}`);
  if (!updatedPatient.id) {
    console.error('Cannot update patient in cache without an ID.');
    return;
  }

  const patientId = updatedPatient.id;
  const userInfo = useGlobalAuthStore.getState().userInfo;

  try {
    // 1. Update in general patient list (Map) - check department access
    const hasAccess = checkDepartmentAccess(
      updatedPatient.departmentId,
      userInfo
    );
    await queryClient.setQueryData(
      patientQueryKey,
      (old: UseQueryReturnPatientVOSchema | undefined) => {
        if (!old) return old;
        const newMap = new Map(old);

        if (hasAccess) {
          newMap.set(patientId, {
            ...newMap.get(patientId),
            ...updatedPatient
          });
        } else {
          newMap.delete(patientId);
        }

        return newMap;
      }
    );

    // 2. Update in bed list (Map)
    await queryClient.setQueryData(
      bedListQueryKey,
      (old: UseQueryReturnBedListPatientSchema | undefined) => {
        if (!old) return old;
        const newMap = new Map(old);
        let previousBedId: string | null = null;

        // Find the patient's previous bed
        for (const [bedId, bed] of newMap.entries()) {
          if (bed.patient && bed.patient.id === patientId) {
            previousBedId = bedId;
            break;
          }
        }

        // If bed assignment has changed, clear the old bed
        if (previousBedId && previousBedId !== updatedPatient.bedId) {
          const previousBed = newMap.get(previousBedId);
          if (previousBed) {
            newMap.set(previousBedId, { ...previousBed, patient: null });
          }
        }

        // Assign patient to the new bed
        if (updatedPatient.bedId) {
          const newBed = newMap.get(updatedPatient.bedId);
          if (newBed) {
            newMap.set(updatedPatient.bedId, {
              ...newBed,
              patient: updatedPatient as BedListPatientSchema['patient']
            });
          }
        }

        return newMap;
      }
    );

    // 3. Update in refer patient list (Map)
    const isNowRefer = isReferPatientCodeId(
      updatedPatient.locationCodeId,
      updatedPatient.referCodeId
    );
    await queryClient.setQueryData(
      referQueryKey,
      (old: UseQueryReturnPatientVOSchema | undefined) => {
        if (!old) return old;
        const newMap = new Map(old);
        const wasPreviouslyRefer = newMap.has(patientId);

        if (isNowRefer) {
          newMap.set(patientId, {
            ...newMap.get(patientId),
            ...updatedPatient
          });
        } else if (wasPreviouslyRefer) {
          newMap.delete(patientId);
        }
        return newMap;
      }
    );
  } catch (error) {
    console.error('Error updating patient in cache:', error);
  } finally {
    console.timeEnd(`[Cache Update] Update Patient: ${updatedPatient.id}`);
  }
};
