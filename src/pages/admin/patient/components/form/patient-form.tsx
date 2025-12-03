import { Form } from '@/components/ui/form';
import { useGlobalGetListQuery } from '@/global-state/query/use-global-get-list-query';
import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';
import {
  generateDynamicallySchema,
  mapToTransferPatientForm,
  TransferPatientFormSchema,
  TransferPatientSchema
} from '../../schema/transfer-patient';
import { PatientAdditionalInfoForm } from './patient-additional-info-form';
import { PatientPersonalForm } from './patient-personal-form';
import { PatientReferrerForm } from './patient-referrer-form';
import { PatientStatusForm } from './patient-status-form';

import { isEmptyObject } from '@/utils/validate-utils';
import { useQuery, useQueryClient } from '@tanstack/react-query';
import { useEffect } from 'react';
import { GlobalDialogCloseButton } from '@/components/@global/global-dialog-close';
import { Button } from '@/components/ui/button';
import { closeGlobalDialog } from '@/global-state/store/use-global-dialog-store';

type PatientHistoryLog = Partial<TransferPatientSchema>;

interface PatientFormProps {
  rowData: TransferPatientSchema;
  display?: boolean;
}

export const PatientForm = ({ rowData, display }: PatientFormProps) => {
  const queryClient = useQueryClient();
  const { data: historyLog } = useQuery({
    queryKey: ['patient-history', { patientId: rowData.id }],
    queryFn: ({ queryKey }) =>
      queryClient.getQueryData<PatientHistoryLog>(queryKey) || null
  });

  const { globalState: globalStatus } = useGlobalGetListQuery();
  const form = useForm<TransferPatientFormSchema>({
    resolver: zodResolver(generateDynamicallySchema(globalStatus, historyLog)),
    defaultValues: mapToTransferPatientForm(rowData),
    disabled: display,
    mode: 'onChange'
  });

  const onSubmit = (data: TransferPatientFormSchema) => {
    // console.log('폼 제출 데이터:', data);
    // 여기서 API 호출 등 실제 제출 로직 추가
    data;
  };
  useEffect(() => {
    if (historyLog) {
      const isEmpty = isEmptyObject(historyLog);
      if (isEmpty) return;

      form.handleSubmit(onSubmit)();
      queryClient.removeQueries({
        queryKey: ['patient-history', { patientId: rowData.id }]
      });
    }
  }, [historyLog]);

  useEffect(() => {
    return () => {
      queryClient.removeQueries({
        queryKey: ['patient-history', { patientId: rowData.id }]
      });
      form.reset(rowData);
      form.clearErrors();
    };
  }, []);

  const submit = form.handleSubmit(async () => {
    // const validatedData = createPatientSchema.parse(data);
    // mutate(validatedData);
    closeGlobalDialog();
  });

  return (
    <>
      <Form {...form}>
        <form onSubmit={submit}>
          <PatientPersonalForm
            control={form.control}
            globalStatus={globalStatus}
            display={display}
          />

          <PatientReferrerForm control={form.control} display={display} />
          <div className='flex'>
            <PatientStatusForm
              control={form.control}
              globalStatus={globalStatus}
              display={display}
            />

            <PatientAdditionalInfoForm
              control={form.control}
              globalStatus={globalStatus}
              display={display}
            />
          </div>
        </form>
        <div className='border-b border-gray-700' />
        <GlobalDialogCloseButton
          className='mt-[2px] dark:[&_button:nth-child(2)]:bg-[#8C1E22] dark:[&_button:nth-child(2)]:text-white 
      [&_button:nth-child(2)]:w-12 [&_button:nth-child(2)]:h-0 ml-auto [&_button:nth-child(1)]:hidden [&_button:nth-child(2)]:py-4'>
          <Button type='submit' form='create-patient'>
            저장
          </Button>
        </GlobalDialogCloseButton>
      </Form>
    </>
  );
};
