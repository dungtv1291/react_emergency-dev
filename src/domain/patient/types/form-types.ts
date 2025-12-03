import { ResponseGlobalDepartmentListSchema } from '@/global-schema/global-comm-list/global-department-scheam';
import { ResponseGlobalHospitalListSchema } from '@/global-schema/global-comm-list/global-hospital-schema';
import { ResponseGlobalCommListSchema } from '@/global-schema/global-comm-list/globalcomm-list-schema';
import { GlobalStateConfigType } from '@/global-state/types/global-comm';
import { Control, FieldPath, FieldValues } from 'react-hook-form';
export interface FormFieldProps<T extends FieldValues> {
  control: Control<T>;
  disabled?: boolean;
  name?: FieldPath<T>;
  placeholder?: string;
  Icon?: React.ReactNode;
}

export interface FormFieldWithGlobalState<T extends FieldValues>
  extends FormFieldProps<T> {
  globalState: GlobalStateConfigType;
  setEnabledButtonAddRoom?: (enabled: boolean) => void;
}

export interface FormInputFieldProps<T extends FieldValues> {
  control: Control<T>;
  name: FieldPath<T>;
  label?: string | React.ReactNode;
  disabled?: boolean;
  placeholder?: string;
  Icon?: React.ReactNode;
}

export interface FormGlobalCommonSelectFieldProps<T extends FieldValues>
  extends FormInputFieldProps<T> {
  options: ResponseGlobalCommListSchema;
  name: FieldPath<T>;
}

export interface FormGlobalDepartmentSelectFieldProps<T extends FieldValues>
  extends FormInputFieldProps<T> {
  options: ResponseGlobalDepartmentListSchema;
}

export interface FormGlobalSwitchFieldProps<T extends FieldValues>
  extends FormInputFieldProps<T> {}
export interface FormGlobalHospitalSelectFieldProps<T extends FieldValues>
  extends FormInputFieldProps<T> {
  options: ResponseGlobalHospitalListSchema['emergencyHospitalList'];
}

export interface FormInputWithGlobalState<T extends FieldValues>
  extends FormInputFieldProps<T> {
  globalState: GlobalStateConfigType;
}

export interface FormTimeStampFieldProps<T extends FieldValues> {
  control: Control<T>;
  disabled?: boolean;
}

export interface FormGlobalBedFieldProps<T extends FieldValues> {
  control: Control<T>;
  label?: string;
  disabled?: boolean;
  placeholder?: string;
}

export interface FormGlobalMemoFieldProps<T extends FieldValues> {
  control: Control<T>;
  options: ResponseGlobalCommListSchema;
}

export interface FormPatientDepartmentFieldProps<T extends FieldValues> {
  control: Control<T>;
  label?: string;
  name?: FieldPath<T>;
  disabled?: boolean;
  placeholder?: string;
  options: ResponseGlobalDepartmentListSchema;
}

export interface FormPatientReferrerFieldProps<T extends FieldValues> {
  control: Control<T>;
  label?: string;
  name?: FieldPath<T>;
  disabled?: boolean;
  placeholder?: string;
  globalState: GlobalStateConfigType;
  setEnabledButtonAddRoom?: (enabled: boolean) => void;
}

/**
 * @ Modal Type
 * * * * * * * * * * * * * * * * * *
 */

interface EidtableBaseForm {
  referrerDt: string | null;
  name: string | null;
  age: string | null;
  genderCodeNm: string | null;
  id: string | null;
  hospitalId: string | null;
  zoneBedName: string | null;
}
export interface EditableMemoDefaultValues extends EidtableBaseForm {
  memoCodeId: number | null;
  memo: string | null;
  bedName: string | null;
}
export interface EditableRevivalDefaultValues extends EidtableBaseForm {
  revivalCpr: boolean | null;
  revivalEcmo: boolean | null;
  cprStartPnttm: string | null;
  cprEndPnttm: string | null;
  revivalEtc: boolean | null;
}
