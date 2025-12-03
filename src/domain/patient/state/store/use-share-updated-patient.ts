import { PatientInputFieldId } from '@/global-state/types/global-realtime-store-type';
import { create } from 'zustand';
import { PatientVOSchema } from '../../schema/patientVO-schema';

interface ShareUpdatedPatient {
  updates: Map<PatientInputFieldId, Map<string, PatientVOSchema>>;
}

const initialValue = {
  updates: new Map()
};
export const useShareUpdatedPatient = create<ShareUpdatedPatient>()(() => ({
  ...initialValue
}));

export const setShareUpdatedPatient = ({
  patientId,
  fieldId,
  updatedPatient
}: {
  patientId: string;
  fieldId: PatientInputFieldId;
  updatedPatient: PatientVOSchema;
}) =>
  useShareUpdatedPatient.setState((prev) => {
    const newUpdates = new Map(prev.updates);
    const patientMap = newUpdates.get(fieldId) ?? new Map();
    patientMap.set(patientId, updatedPatient);
    newUpdates.set(fieldId, patientMap);
    return { updates: newUpdates };
  });

export const clearShareUpdatedPatient = (
  fieldId: PatientInputFieldId,
  patientId: string
) =>
  useShareUpdatedPatient.setState((prev) => {
    const newUpdates = new Map(prev.updates);
    const patientMap = newUpdates.get(fieldId);
    if (patientMap) {
      patientMap.delete(patientId);
      if (patientMap.size === 0) {
        newUpdates.delete(fieldId);
      } else {
        newUpdates.set(fieldId, patientMap);
      }
    }
    return { updates: newUpdates };
  });

export const clearAllShareUpdatedPatient = () =>
  useShareUpdatedPatient.setState(() => ({ ...initialValue }));
