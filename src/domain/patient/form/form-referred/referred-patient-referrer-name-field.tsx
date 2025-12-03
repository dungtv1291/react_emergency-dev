import {
  clearShareUpdatedPatient,
  useShareUpdatedPatient
} from '@/domain/patient/state/store/use-share-updated-patient';
import React, { HTMLAttributes } from 'react';
import { FieldValues, useFormContext } from 'react-hook-form';
import { FormInputFieldProps } from '../../types/form-types';
import { FormInputField } from '../re-use/form-global-input';

export const ReferredPatientReferrerNameField = <T extends FieldValues>({
  control,
  name,
  label,
  disabled,
  ...props
}: FormInputFieldProps<T> & HTMLAttributes<HTMLDivElement>) => {
  const { getValues, setValue } = useFormContext();
  const patientId = getValues('id');
  const updatedPatient = useShareUpdatedPatient((state) =>
    state.updates.get('REFERRER')?.get(patientId)
  );
  React.useEffect(() => {
    if (!patientId || !updatedPatient) return;
    const { referrerName, referrerEtcName } = updatedPatient as FieldValues;

    const displayText =
      referrerName && referrerName.length > 0
        ? referrerName
        : referrerEtcName && referrerEtcName.length > 0
          ? referrerEtcName
          : '';
    setValue(name, displayText);
    clearShareUpdatedPatient('REFERRER', patientId);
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
