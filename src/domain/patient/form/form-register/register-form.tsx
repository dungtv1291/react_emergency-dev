import { GlobalDialogCloseButton } from '@/components/@global/global-dialog-close';
import { Button } from '@/components/ui/button';
import { Form } from '@/components/ui/form';
import { Skeleton } from '@/components/ui/skeleton';

import { useGlobalGetListQuery } from '@/global-state/query/use-global-get-list-query';
import { closeGlobalDialog } from '@/global-state/store/use-global-dialog-store';
import { GlobalDialogProps } from '@/global-state/types/global-dialog';
import { zodResolver } from '@hookform/resolvers/zod';
import React from 'react';
import { useForm } from 'react-hook-form';
import {
  _ResolveRegisterPatientSchema,
  createPatientDefaultValues,
  createPatientSchema,
  ResolveCreatePatientShema
} from '../../schema/form-register-patient-schema';
import usePostMutatePatientQuery from '../../state/mutate/use-create-mutate-patient-query';
import { PatientAdditionalField } from '../patient-field/patient-additional-field';
import { PatientBaseField } from '../patient-field/patient-base-field';
import { PatientReferField } from '../patient-field/patient-refer-field';
import { PatientStatusField } from '../patient-field/patient-status-field';

interface RegisterFormProps extends GlobalDialogProps {
  disabled?: boolean;
  isBedRegister?: boolean;
  bed?: {
    bedId: null | string;
    zoneName: null | string;
    bedName: null | string;
  };
}

export const RegisterForm = ({
  disabled = false,
  bed,
  isBedRegister
}: RegisterFormProps) => {
  const { mutate } = usePostMutatePatientQuery();
  const { globalState, isLoadingGlobalState } = useGlobalGetListQuery();

  // @todo Loading UI작업 하기
  if (isLoadingGlobalState) return <Skeleton className='w-full h-full' />;

  const form = useForm<ResolveCreatePatientShema>({
    resolver: zodResolver(_ResolveRegisterPatientSchema),
    defaultValues: bed
      ? { ...createPatientDefaultValues(globalState), bedId: bed }
      : createPatientDefaultValues(globalState)
  });

  // unmount
  React.useEffect(() => {
    return () => {
      form.reset();
    };
  }, []);

  const submit = form.handleSubmit(async (data) => {
    const validatedData = createPatientSchema.parse(data);
    mutate(validatedData);
    closeGlobalDialog();
  });

  return (
    <Form {...form}>
      <form
        onSubmit={submit}
        id='create-patient'
        className={'grid grid-cols-2 gap-1'}>
        {/* 인적사항 */}
        <div className='col-span-2 pb-1'>
          <h4 className='dark:text-gray-300 text-sm font-bold'>인적사항</h4>
          <PatientBaseField
            globalState={globalState}
            control={form.control}
            disabled={disabled}
          />
        </div>
        {/* 의뢰정보 */}
        <div className='col-span-2 border-t dark:border-[#706f6f]'>
          <h4 className='dark:text-gray-300 text-sm font-bold py-2'>
            의뢰정보
          </h4>
          <PatientReferField control={form.control} disabled={disabled} />
        </div>

        {/* 현재상태 / 추가정보 div로 감싸서 정렬 */}
        <div className='col-span-2 dark:text-[#666666] border-y dark:border-[#706f6f]'>
          <div className='md:grid md:grid-cols-2 grid-cols-1 justify-center relative'>
            <div className='flex flex-col md:mr-8'>
              {/* 현재상태 */}
              <h4 className='dark:text-gray-300 text-sm font-bold py-2 w-full'>
                현재상태
              </h4>
              <PatientStatusField
                control={form.control}
                disabled={disabled}
                globalState={globalState}
                className='mt-2'
              />
            </div>
            {/* 추가정보 */}
            <div className=' dark:text-[#666666]  border-t dark:border-[#706f6f] md:border-none md:p-0 md:mt-0 md:ml-[26px] flex flex-col py-2'>
              <h4 className='dark:text-gray-300 text-sm font-bold py-2 mb-1'>
                추가정보
              </h4>
              <PatientAdditionalField
                isBedRegister={isBedRegister}
                control={form.control}
                disabled={disabled}
                globalState={globalState}
              />
            </div>
          </div>
        </div>
      </form>
      {/* FORM 저장 */}
      <GlobalDialogCloseButton
        className='mt-[2px] dark:[&_button:nth-child(2)]:bg-[#8C1E22] dark:[&_button:nth-child(2)]:text-white 
      [&_button:nth-child(2)]:w-12 [&_button:nth-child(2)]:h-0 ml-auto [&_button:nth-child(1)]:hidden [&_button:nth-child(2)]:py-4'>
        <Button type='submit' form='create-patient'>
          저장
        </Button>
      </GlobalDialogCloseButton>
    </Form>
  );
};
// const t = {
//   admissionConfirmer: undefined,
//   age: undefined,
//   bedId: { bedId: null, zoneName: null, bedName: null },
//   consciousnessCodeId: undefined,
//   departmentId: 'DEPART000',
//   diagnosis: undefined,
//   forwardingInfo: undefined,
//   genderCodeId: undefined,
//   isolationNeeded: false,
//   locationCodeId: undefined,
//   memo: undefined,
//   memoCodeId: undefined,
//   name: undefined,
//   referCodeId: undefined,
//   referralReason: 'asdfㅁㄴㄹㅇasasdfdfasdfasdf',
//   referrerCodeId: '52',
//   referrerDt: { date: '2025-05-07', time: '18:20:00' },
//   referrerId: '',
//   referrerName: 'asdf',
//   registrationNumber: undefined,
//   revivalCpr: false,
//   revivalEcmo: false,
//   revivalEtc: false,
//   severityCodeId: undefined,
//   symptoms: undefined,
//   visitCodeId: undefined,
//   vitalSigns: {
//     sys: '',
//     dia: '',
//     heartRate: '',
//     breathRate: '',
//     oxygen: '',
//     temperature: ''
//   }
// };
// console.log(_ResolveRegisterPatientSchema.parse(t), '<------');
