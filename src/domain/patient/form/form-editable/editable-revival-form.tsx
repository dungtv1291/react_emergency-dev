import { Form } from '@/components/ui/form';
import { useForm } from 'react-hook-form';

import {
  PatientInputFieldSchema,
  patientInputFieldSchemas
} from '@/domain/patient/schema/patient-input-field-schema';
import { createRevivalFormDefaultValues } from '@/domain/patient/utils/patient-form-util';
import { GlobalDialogProps } from '@/global-state/types/global-dialog';
import { zodResolver } from '@hookform/resolvers/zod';
import React from 'react';
import { EditableRevivalDefaultValues } from '../../types/form-types';
import { PatientDisplayZoneBedNameField } from '../patient-field/display-field/patient-display-zoneBedName-field';
import { PatientPatientInfoField } from '../patient-field/patient-patientInfo-field';
import { FormGlobalRevivalsField } from '../patient-field/patient-revivals-field';
import { FormGlobalTimeStampField } from '../re-use/form-global-timestamp-field';

interface EditableRevivalFormProps extends GlobalDialogProps {
  defaultValues: EditableRevivalDefaultValues;
  disabled?: boolean;
}
export const EditableRevivalForm = ({
  defaultValues
}: EditableRevivalFormProps) => {
  console.log(defaultValues, 'defaultValues');

  const form = useForm<PatientInputFieldSchema['editableRevival']>({
    resolver: zodResolver(patientInputFieldSchemas.editableRevival),
    defaultValues: createRevivalFormDefaultValues(defaultValues)
  });
  React.useEffect(() => {
    return () => {
      form.reset();
    };
  }, []);
  return (
    <Form {...form}>
      <form id='editable-revivalForm'>
        <h2 className='dark:text-[#666666] font-bold'>환자정보</h2>
        <div className='[&_input]:ml-3'>
          <FormGlobalTimeStampField control={form.control} />
        </div>
        <div className='grid grid-cols-2 whitespace-nowrap border-b border-[#e5e7eb] pb-2'>
          <PatientPatientInfoField
            control={form.control}
            name='patientInfo'
            disabled
            label='환자정보'
            className='pb-0 border-none gap-3 [&_input]:!opacity-100'
          />
          <PatientDisplayZoneBedNameField
            name='zoneBedName'
            control={form.control}
            inputFieldName='BED_ID'
            label='병상번호'
            disabled
            className='flex items-center gap-5 ml-[24px] [&_input]:!opacity-100 [&_input]:!bg-transparent [&_input]:!shadow-none'
          />
        </div>
        <div className='flex flex-col gap-6 py-5 [&_.edit-btn-2]:right-[114px] [&_.edit-btn-2]:top-[-50px] [&_.edit-btn-2>button]:w-[120px] [&_.edit-bg-2]:w-[476px] [&_.edit-bg-2]:h-[74px] [&_.edit-other]:w-[480px] [&_.edit-bg-2]:-right-2 [&_.edit-bg-2]:-top-5'>
          <h2 className='dark:text-[#666666] font-bold'>소생여부</h2>
          <FormGlobalRevivalsField
            control={form.control}
            className='[&_div.flex-switch]:justify-between'
            bgEditbyOtherClassName='-right-2'
          />
        </div>
      </form>
      {/* 닫기 버튼 임시숨김 */}
      {/*  <GlobalDialogCloseButton /> */}
    </Form>
  );
};
