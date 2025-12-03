import { Form } from '@/components/ui/form';
import { GlobalCommList } from '@/global-schema/global-comm-list/globalcomm-list-schema';
import { GlobalDialogProps } from '@/global-state/types/global-dialog';
import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';
import { PatientMemoField } from '../patient-field/patient-memo-field';
import { FormGlobalTimeStampField } from '../re-use/form-global-timestamp-field';

import {
  PatientInputFieldSchema,
  patientInputFieldSchemas
} from '@/domain/patient/schema/patient-input-field-schema';
import { createMemoFormDefaultValues } from '@/domain/patient/utils/patient-form-util';
import React from 'react';
import { EditableMemoDefaultValues } from '../../types/form-types';
import { PatientDisplayZoneBedNameField } from '../patient-field/display-field/patient-display-zoneBedName-field';
import { PatientPatientInfoField } from '../patient-field/patient-patientInfo-field';

interface EditableMemoFormProps extends GlobalDialogProps {
  options: GlobalCommList[];
  defaultValues: EditableMemoDefaultValues;
  disabled?: boolean;
}
export const EditableMemoForm = ({
  defaultValues,
  options
}: EditableMemoFormProps) => {
  const form = useForm<PatientInputFieldSchema['editableMemo']>({
    resolver: zodResolver(patientInputFieldSchemas.editableMemo),
    defaultValues: createMemoFormDefaultValues(defaultValues)
  });

  // unmount
  React.useEffect(() => {
    return () => {
      form.reset();
    };
  }, []);
  return (
    <Form {...form}>
      <form>
        <h2 className='dark:text-[#666666] font-bold'>환자정보</h2>
        <div className='[&_input]:ml-3 relative'>
          <FormGlobalTimeStampField control={form.control} />
        </div>
        <div className='grid grid-cols-2 whitespace-nowrap border-b border-[#e5e7eb] pb-2'>
          <PatientPatientInfoField
            control={form.control}
            name='patientInfo'
            disabled
            label='환자정보'
            className='pb-0 border-none gap-3 [&_input]:!opacity-100 '
          />

          <PatientDisplayZoneBedNameField
            name='zoneBedName'
            control={form.control}
            inputFieldName='BED_ID'
            disabled
            label='병상번호'
            className='flex items-center gap-5 ml-[24px] [&_input]:!opacity-100 [&_input]:!bg-transparent [&_input]:!shadow-none'
          />
        </div>

        <h2 className='dark:text-[#666666] font-bold py-4'>메모</h2>
        <div className='flex items-center [&>div>textarea]:h-10 [&_button]:w-full [&_.edit-bg]:w-[420px] [&_.edit-bg]:left-[54px] [&_.edit-bg]:-bottom-2 [&_.edit-bg]:h-[124px] [&_.edit-btn]:-top-[90px] &_.edit-btn]:-z-50'>
          {/* <h2 className='bg-red-400 whitespace-nowrap'>분류</h2> */}
          <PatientMemoField
            textAreaLabel='메모'
            selectLable='분류'
            control={form.control}
            className='w-full flex gap-3'
            options={options}
            badgeClassName='-top-3 left-[-72px]'
          />
        </div>
      </form>
      {/* 닫기 임시 숨김 */}
      {/* <GlobalDialogCloseButton /> */}
    </Form>
  );
};
