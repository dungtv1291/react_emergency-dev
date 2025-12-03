import { Button } from '@/components/ui/button';
import { Form } from '@/components/ui/form';
import { Separator } from '@/components/ui/separator';
import { GlobalHospitalListSchema } from '@/global-schema/global-comm-list/global-hospital-schema';
import { zodResolver } from '@hookform/resolvers/zod';
import { Lock } from 'lucide-react';
import { useForm } from 'react-hook-form';
import { useCaseDetailForm } from '../../hooks/use-case-detail-form';
import {
  caseDetailFormSchema,
  CaseDetailFormSchema,
  createCaseDetailFormSchema
} from '../../schema/case-detail-form-schema';
import { CaseDetailSchema } from '../../schema/case-detail-schema';
import { CaseDetailCaseContentField } from '../case-detail-field/case-detail-case-content-field';
import { CaseDetailCaseOpinionField } from '../case-detail-field/case-detail-case-opinion-field';
import { CaseDetailCaseSubjectField } from '../case-detail-field/case-detail-case-subject-field';
import { CaseDetailDeletableField } from '../case-detail-field/case-detail-deletable-field';
import { CaseDetailEditableField } from '../case-detail-field/case-detail-editable-field';
import { CaseDetailPasswordField } from '../case-detail-field/case-detail-password-fields';
import { CaseDetailPatientUniqueNumberField } from '../case-detail-field/case-detail-patient-unique-numbe-field';
import { CaseDetailTransferDateField } from '../case-detail-field/case-detail-transfer-date';
import { CaseDetailTransferReceiveField } from '../case-detail-field/case-detail-transfer-receive-field';
import { CaseDetailWriterField } from '../case-detail-field/case-detail-writer-field';
interface CasePrmdDetailFormProps {
  caseDetail: CaseDetailSchema;
  hospitalList: GlobalHospitalListSchema[];
  alertDialogId?: string;
  onEnabledChange: (value: boolean) => void;
}

export const CasePrmdDetailForm = ({
  caseDetail,
  hospitalList,
  alertDialogId,
  onEnabledChange
}: CasePrmdDetailFormProps) => {
  const form = useForm<CaseDetailFormSchema>({
    resolver: zodResolver(caseDetailFormSchema),
    defaultValues: createCaseDetailFormSchema(caseDetail)
  });
  const options = hospitalList?.map((option) => ({
    id: option.hospitalId,
    name: option.hospitalName
  }));
  const {
    isEditing,

    handleChangeEditable,
    handleChangeDeletable,
    globalDisabled,
    onSubmit
  } = useCaseDetailForm({
    caseDetail,
    form,
    alertDialogId,
    onEnabledChange
  });
  // locked == true && readable == false 이면 비밀글
  const isPrivateCase = caseDetail.locked && !caseDetail.readable;
  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)}>
        <div className='flex items-center gap-2 w-full justify-end'>
          <CaseDetailEditableField
            control={form.control}
            handleChangeEditable={handleChangeEditable}
          />
          <CaseDetailDeletableField
            control={form.control}
            handleChangeDeletable={handleChangeDeletable}
          />
        </div>
        <div className='flex items-center gap-10 mt-6'>
          <CaseDetailTransferReceiveField
            control={form.control}
            options={options}
            disabled={globalDisabled}
          />
          <CaseDetailCaseSubjectField
            control={form.control}
            label='제목'
            disabled={globalDisabled}
          />
        </div>
        <Separator className='w-full my-3 bg-[#545454]' />
        <div className='space-y-2'>
          <CaseDetailPatientUniqueNumberField
            control={form.control}
            label='환자 구급번호'
            disabled={globalDisabled}
          />
          {isPrivateCase && (
            <div className='flex items-center gap-2'>
              <Lock className='w-4 h-4' />
              <p className='text-sm text-muted-foreground'>
                이 글은 비밀글입니다.
              </p>
            </div>
          )}
          <CaseDetailCaseContentField
            control={form.control}
            label='사례내용'
            disabled={globalDisabled}
          />
          <CaseDetailCaseOpinionField
            control={form.control}
            label='사례 의견'
            disabled={globalDisabled}
          />
        </div>
        <Separator className='w-full my-3 mb-0 bg-[#545454]' />
        <div className='py-2'>
          {isEditing && (
            <div className='flex items-center gap-2 justify-between'>
              <CaseDetailPasswordField
                control={form.control}
                watchName='isPrivate'
              />
              <Button
                className='h-8 px-3.5 rounded-lg'
                type='submit'
                variant={'destructive'}
                disabled={globalDisabled}>
                수정
              </Button>
            </div>
          )}
          {!isEditing && (
            <div className='flex items-center gap-4 [&_input]:bg-transparent [&_input]:shadow-none [&_input]:border-none'>
              <CaseDetailWriterField
                control={form.control}
                label='작성자'
                disabled={true}
              />
              <CaseDetailTransferDateField
                control={form.control}
                label='작성일'
                disabled={true}
              />
            </div>
          )}
        </div>
        <Separator className='bg-[#494949]' />
      </form>
    </Form>
  );
};
