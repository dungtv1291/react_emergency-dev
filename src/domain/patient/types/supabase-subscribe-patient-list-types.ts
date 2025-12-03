import { STATUS } from '@/domain/patient/schema/supabase-patient-field-schema';

export interface GlobalSupabasePatientRealtime {
  hospital_id: string;
  input_field_id:
    | 'CREATED'
    | 'DELETED'
    | 'REFERRER'
    | 'NAME'
    | 'AGE'
    | 'GENDER_CODE_ID'
    | 'REGISTRATION_NUMBER'
    | 'VISIT_CODE_ID'
    | 'ADMISSION_CONFIRMER'
    | 'SYMPTOMS'
    | 'REFERRAL_REASON'
    | 'DIAGNOSIS'
    | 'VITAL_SIGNS'
    | 'SEVERITY_CODE_ID'
    | 'CONSCIOUSNESS_CODE_ID'
    | 'REFERENCE_INFO'
    | 'FORWARDING_INFO'
    | 'BED_ID'
    | 'ISOLATION_NEEDED'
    | 'EXPECTED_ARRIVAL'
    | 'MEMO'
    | 'SPECIAL_NOTES'
    | 'CC'
    | 'DEPARTMENT_ABBR'
    | 'TRANSFER_NOTE'
    | 'DEPARTMENT_ID'
    | 'REVIVAL'
    | 'REFER_CODE_ID'
    | 'LOCATION_CODE_ID'
    | 'TRANSFER_RESPONSE'
    | 'TRANSFER_REQUEST';

  status: STATUS.DONE | STATUS.EDIT;
  patient_id: string;
  updated_at: string;
  updater_id: string;
  updater_name: string | null;
}
