import { Form } from '@/components/ui/form';
import { transformToInputText } from '@/domain/patient/utils/format-patient-schema-util';

import { PatientVOSchema } from '@/domain/patient/schema/patientVO-schema';
import { GlobalDialogProps } from '@/global-state/types/global-dialog';
import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';
import {
  referredPatientFormSchema,
  ReferredPatientFormSchema,
  transformToFitInputVitalSignsInReferrerPatientField,
  transformToInputReferredPatientDefaultValues
} from '../../schema/form-referred-patient-schema';
import { PatientPatientInfoField } from '../patient-field/patient-patientInfo-field';
import { FormGlobalTimeStampField } from '../re-use/form-global-timestamp-field';
import { ReferredPatientCheckboxField } from './referred-patient-checkbox-field';

import { PatientDisplayInputField } from '../patient-field/display-field/patient-display-input-field';
import { ReferredPatientReferrerNameField } from './referred-patient-referrer-name-field';
import { ReferredPatientTextareaField } from './referred-patient-textarea-field';

interface ReferredFormProps extends GlobalDialogProps {
  defaultValues: PatientVOSchema;
}

export const ReferredForm = ({ defaultValues }: ReferredFormProps) => {
  const form = useForm<ReferredPatientFormSchema>({
    resolver: zodResolver(referredPatientFormSchema),
    defaultValues: transformToInputReferredPatientDefaultValues(defaultValues)
  });

  return (
    <Form {...form}>
      <form
        className='[&_input]:p-0 [&_input]:h-9 [&_div]:gap-0 [&_input]:font-bold [&_div]:ml-0 [&_h2]:text-sm'
        id='referred-form '>
        <div className='[&_label]:w-[120px] pb-3 [&_input]:pl-0'>
          <div className='text-[14px] text-[#969696]'>
            병상 예약 환자 상세 정보
          </div>
          <div className='text-[14px] text-[#666666] font-bold mt-3'>
            인적사항
          </div>
          <FormGlobalTimeStampField control={form.control} dateLabel='날짜' />
          <div className='grid grid-cols-2 justify-between [&_label]:w-[120px]'>
            <ReferredPatientReferrerNameField
              control={form.control}
              name='referrerName'
              label='의뢰자'
              disabled
              className='flex items-center [&>input]:!bg-transparent [&>input]:!shadow-none [&>input]:!opacity-100'
            />

            <PatientPatientInfoField
              control={form.control}
              name='patientInfo'
              label='환자정보'
              disabled
              className='whitespace-nowrap pb-0 border-none [&_input]:!opacity-100'
            />
          </div>
        </div>
        <hr className='border-[#3B3B3D] my-3' />
        <div className='[&_div]:flex [&_label]:pt-1 [&_textarea]:border-none [&_textarea]:resize-none [&_textarea]:py-1'>
          <div className='text-[14px] text-[#666666] font-bold mb-2'>
            의뢰정보
          </div>
          <ReferredPatientTextareaField
            control={form.control}
            name='symptoms'
            disabled
            inputFieldName='SYMPTOMS'
            label='증상'
            transform={transformToInputText}
            className='[&_label]:w-24 [&_textarea]:!opacity-100'
          />
          <ReferredPatientTextareaField
            control={form.control}
            name='diagnosis'
            disabled
            inputFieldName='DIAGNOSIS'
            label='진단명'
            transform={transformToInputText}
            className='[&_label]:w-24 [&_textarea]:!opacity-100 '
          />
          <ReferredPatientTextareaField
            control={form.control}
            name='referralReason'
            disabled
            inputFieldName='REFERRAL_REASON'
            label='의뢰사유'
            transform={transformToInputText}
            className='[&_label]:w-24 [&_textarea]:!opacity-100'
          />
        </div>
        <hr className='border-[#3B3B3D] my-3' />
        <div className=' [&_input]:!shadow-none [&_input]:!bg-transparent [&_div]:flex [&_div]:items-center [&_label]:w-20'>
          <div className='text-[14px] text-[#666666] font-bold mb-2'>
          현재상태
          </div>
          <PatientDisplayInputField
            control={form.control}
            name='vitalSigns'
            disabled
            inputFieldName='VITAL_SIGNS'
            label='활력징후'
            transform={transformToFitInputVitalSignsInReferrerPatientField}
            className='[&_label]:w-24 [&_input]:pl-3 [&_input]:!opacity-100'
          />
          <div>
            <PatientDisplayInputField
              control={form.control}
              name='consciousnessCodeNm'
              disabled
              inputFieldName='CONSCIOUSNESS_CODE_ID'
              label='의식상태'
              transform={transformToInputText}
              className='[&_label]:w-32 [&_label]:mr-1.5 w-full'
            />
            <PatientDisplayInputField
              control={form.control}
              name='severityCodeNm'
              disabled
              inputFieldName='SEVERITY_CODE_ID'
              label='중증도'
              transform={transformToInputText}
              className='[&_label]:w-[90px]'
            />
            <PatientDisplayInputField
              control={form.control}
              name='departmentName'
              disabled
              inputFieldName='DEPARTMENT_ID'
              label='진료과'
              transform={transformToInputText}
              className='flex-grow w-full'
            />
          </div>
          <ReferredPatientCheckboxField
            control={form.control}
            label='격리여부'
            disabled
            name='isolationNeeded'
            inputFieldName='ISOLATION_NEEDED'
            className='space-y-0 h-9 ![&_input[aria-hidden="true"]]:opacity-0'
          />
        </div>
      </form>
    </Form>
  );
};
