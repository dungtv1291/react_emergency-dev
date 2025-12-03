import {
  clearShareUpdatedPatient,
  useShareUpdatedPatient
} from '@/domain/patient/state/store/use-share-updated-patient';
import { PatientInputFieldId } from '@/global-state/types/global-realtime-store-type';
import React, { HTMLAttributes } from 'react';
import { FieldValues, useFormContext } from 'react-hook-form';
import { FormInputFieldProps } from '../../../types/form-types';
import { FormInputField } from '../../re-use/form-global-input';

interface PatientDisplayZoneBedNameFieldProps {
  transform?: (val: string | null) => string | undefined;
  inputFieldName: PatientInputFieldId;
}
export const PatientDisplayZoneBedNameField = <T extends FieldValues>({
  control,
  name,
  label,
  disabled,
  inputFieldName,

  transform,
  ...props
}: FormInputFieldProps<T> &
  HTMLAttributes<HTMLDivElement> &
  PatientDisplayZoneBedNameFieldProps) => {
  const { getValues, setValue } = useFormContext();
  const patientId = getValues('id');
  const updatedPatient = useShareUpdatedPatient((state) =>
    state.updates.get(inputFieldName)?.get(patientId)
  );
  React.useEffect(() => {
    if (!patientId || !updatedPatient) return;
    const { zoneBedName } = updatedPatient as FieldValues;
    const displayText = transform ? transform(zoneBedName) : zoneBedName;

    setValue(name, displayText);
    clearShareUpdatedPatient(inputFieldName, patientId);
  }, [updatedPatient, patientId]);
  return (
    <FormInputField
      control={control}
      name={name}
      label={label}
      disabled={disabled}
      {...props}
    />
  );
};
