import { Button } from '@/components/ui/button';
import { Form } from '@/components/ui/form';
import { Separator } from '@/components/ui/separator';
import { Skeleton } from '@/components/ui/skeleton';
import { GlobalDialogProps } from '@/global-state/types/global-dialog';
import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';

import { CASE_MAIN_CASE_TYPE } from '../../const/const-case-main';
import { useMutateSubmitRegisterCase } from '../../hooks/use-mutate-submit-register-case';
import {
  caseRegisterSchema,
  CaseRegisterSchema
} from '../../schema/case-register-schema';
import { useFetchHospitalListQuery } from '../../state/query/use-fetch-hospital-list-query';
import { useFetchPrmdListQuery } from '../../state/query/use-fetch-prmd-list-query';
import { CaseRegisterCaseContentField } from './case-register-case-content-field';
import { CaseRegisterCaseOpinionField } from './case-register-case-opinion-field';
import { CaseRegisterCaseSubjectField } from './case-register-case-subject-field';
import { CaseRegisterPatientUniqueField } from './case-register-patient-unique-field';
import { CaseRegisterPrivatePasswordFields } from './case-register-private-password-fields';
import { CaseRegisterTransferDateField } from './case-register-transfer-date-field';
import { CaseRegisterTransferReceiveField } from './case-register-transfer-receive-field';
interface CaseRegisterFormProps extends GlobalDialogProps {
  caseType: CASE_MAIN_CASE_TYPE.HOSPITAL | CASE_MAIN_CASE_TYPE.PRMD;
  writerName: string;
  onEnabledChange: (value: boolean) => void;
}

export const CaseRegisterForm = ({
  caseType,
  writerName,
  id: dialogId,
  onEnabledChange
}: CaseRegisterFormProps) => {
  const form = useForm<CaseRegisterSchema>({
    resolver: zodResolver(caseRegisterSchema),
    defaultValues: {
      caseType: caseType,
      isPrivate: true,
      password: ''
    }
  });
  const { onSubmit, isPending } = useMutateSubmitRegisterCase({
    dialogId: dialogId,
    onEnabledChange
  });
  const { data: prmdList, isLoading: isPrmdLoading } = useFetchPrmdListQuery({
    enabled: caseType === CASE_MAIN_CASE_TYPE.HOSPITAL
  });
  const { data: hospitalList, isLoading: isHospitalLoading } =
    useFetchHospitalListQuery({
      enabled: caseType === CASE_MAIN_CASE_TYPE.PRMD
    });

  if (isPrmdLoading || isHospitalLoading) {
    return <Skeleton className='h-full w-full' />;
  }

  return (
    <Form {...form}>
      <form id='case-register-form' onSubmit={form.handleSubmit(onSubmit)}>
        <div className='flex items-center gap-10 mt-8'>
          <CaseRegisterTransferReceiveField
            caseType={caseType}
            prmdList={prmdList}
            hospitalList={hospitalList}
            control={form.control}
          />
          <CaseRegisterCaseSubjectField control={form.control} />
        </div>
        {/* <Separator className='w-full my-4 bg-[#545454]' /> */}
        <div className='flex items-center gap-10 mt-4'>
          <CaseRegisterPatientUniqueField
            control={form.control}
            caseType={caseType}
          />
          <CaseRegisterTransferDateField
            control={form.control}
            caseType={caseType}
          />
        </div>
        <Separator className='w-full my-4 bg-[#545454]' />
        <div className='flex flex-col gap-4'>
          <CaseRegisterCaseContentField control={form.control} />
          <CaseRegisterCaseOpinionField control={form.control} />
        </div>
        <Separator className='w-full my-4 bg-[#545454]' />
        <div className='flex justify-between items-center'>
          <CaseRegisterPrivatePasswordFields
            control={form.control}
            watchName='isPrivate'
          />
          <div className='flex justify-end items-center gap-3'>
            {writerName && (
              <p className='text-sm text-muted-foreground'>
                작성자 : {writerName}{' '}
              </p>
            )}
            <Button
              className='w-14 h-8'
              disabled={isPending}
              variant={'destructive'}
              type='submit'
              form='case-register-form'>
              등록
            </Button>
          </div>
        </div>
      </form>
    </Form>
  );
};
