import {
  GlobalRealtimeUpdateEventPatientStore,
  PatientInputFieldId,
  SetGlobalRealtimeUpdateEventPatientStore
} from '@/global-state/types/global-realtime-store-type';
import { UserInfoSchema } from '@/pages/auth/schema/signin-schema';
import { nanoid } from 'nanoid';
import { create } from 'zustand';
import { STATUS } from '../../schema/supabase-patient-field-schema';

const initialValue = {
  fields: new Map(),
  currentUser: nanoid(), //@todo 환자 업데이터 유저 설정 기본적으로 설정 할지 팀장님께 물어보기!
  hospitalId: null,
  updaterName: null
};

export const usePatientInputFieldStore =
  create<GlobalRealtimeUpdateEventPatientStore>(() => ({ ...initialValue }));

export const setPatientInputFieldStoreFields = (
  values: SetGlobalRealtimeUpdateEventPatientStore
) =>
  usePatientInputFieldStore.setState((pre) => ({
    ...pre,
    fields: new Map(pre.fields).set(
      values.patientId,
      new Map(pre.fields.get(values.patientId) || []).set(
        values.input_field_id,
        {
          status: values.status,
          updater_id: values.updater_id, // updater_id 저장
          updater_name: values.updater_name
        }
      )
    )
  }));

export const setPatientUpdaterUser = (props: Partial<UserInfoSchema>) =>
  usePatientInputFieldStore.setState((pre) => ({
    ...pre,
    currentUser: props.uniqId ?? pre.currentUser,
    updaterName: props.name ?? pre.updaterName
  }));

export const setPatientHospitalId = (hospitalId: string) =>
  usePatientInputFieldStore.setState((pre) => ({ ...pre, hospitalId }));

export const removeDonePatientStatusField = (
  patientId: string,
  inputFieldId: PatientInputFieldId
) =>
  usePatientInputFieldStore.setState((pre) => {
    const patientFields = pre.fields.get(patientId);
    if (patientFields) {
      const fieldStatus = patientFields.get(inputFieldId)?.status;
      if (fieldStatus === STATUS.DONE) {
        patientFields.delete(inputFieldId);
        if (patientFields.size === 0) {
          const newFields = new Map(pre.fields);
          newFields.delete(patientId);
          return {
            ...pre, // currentUser 포함 모든 기존 상태 유지
            fields: newFields
          };
        }
        return {
          ...pre, // currentUser 포함 모든 기존 상태 유지
          fields: new Map(pre.fields).set(patientId, patientFields)
        };
      }
    }
    return pre; // 변경 없을 경우 기존 상태 반환
  });
