import { Button } from '@/components/ui/button';
import { Form } from '@/components/ui/form';
import { Skeleton } from '@/components/ui/skeleton';
import { BedListPatientSchema } from '@/domain/bed/schema/bedList-schema';
import { PatientVOSchema } from '@/domain/patient/schema/patientVO-schema';
import { STATUS } from '@/domain/patient/schema/supabase-patient-field-schema';
import { useMutateServerPatientField } from '@/domain/patient/state/mutate/use-mutate-server-patient-update-field';
import { useMutateSupabasePatientField } from '@/domain/patient/state/mutate/use-mutate-supabase-update-field';
import { usePatientInputFieldStore } from '@/domain/patient/state/store/use-patient-input-field-store';
import { clearShareUpdatedPatient } from '@/domain/patient/state/store/use-share-updated-patient';

import { GlobalDialogCloseButton } from '@/components/@global/global-dialog-close';
import { useGlobalGetListQuery } from '@/global-state/query/use-global-get-list-query';
import {
  closeGlobalDialog,
  openGlobalDialog
} from '@/global-state/store/use-global-dialog-store';
import { GlobalDialogProps } from '@/global-state/types/global-dialog';
import { TransferRequestForm } from '@/pages/transfer/form/emergency-power/request-form/transfer-request-form';
import { zodResolver } from '@hookform/resolvers/zod';
import React from 'react';
import { useForm } from 'react-hook-form';
import { PatientCommSelectField } from '../patient-field/patient-comm-select-field';
import { PatientDepartmentField } from '../patient-field/patient-department-field';
import { PatientInputField } from '../patient-field/patient-input-field';
import { PatientTextareaField } from '../patient-field/patient-text-field';
import { PatientCommSelectMultiField } from '../patient-field/patient-comm-select-multi-field';

import {
  _ResolveSpecialNotesPatientSchema,
  createSpecialNotesPatientSchema,
  SpecialNotesPatientSchema
} from '../../schema/form-specialNotes-patient-schema';
import { EditablePatientForm } from './editable-patient-form';
import { useFetchMemberQuery } from '@/pages/auth/state/query/use-fetch-member-query';
interface EditableSpecialNotesFormProps extends GlobalDialogProps {
  defaultValues: BedListPatientSchema;
}

/**
 * @todo 퇴실 API은 백엔드에서 추가하면 그 때 연결 하기 / 전원요청 api연결 하기
 * @param
 * @returns
 */
export const EditableSpecialNotesForm = ({
  defaultValues,
  id: dialogId
}: EditableSpecialNotesFormProps) => {
  const { data: memberInfo } = useFetchMemberQuery();
  const { globalState, isLoadingGlobalState } = useGlobalGetListQuery();
  const { hospitalId, currentUser, updaterName } = usePatientInputFieldStore();
  const updateSupabasePatientFieldStatus = useMutateSupabasePatientField();

  const updateServerPatientFieldStatus = useMutateServerPatientField();
  const handleOpenTransferRequestForm = () =>
    openGlobalDialog(TransferRequestForm, {
      bedPageValues: defaultValues.patient as PatientVOSchema,
      dialogContentProps: {
        className:
          'sm:h-[calc(100dvh-4rem)] flex flex-col max-h-[780px] overflow-auto max-w-5xl custom-scrollbar p-4 [&>button]:bg-[#CCCCCC] [&>button]:opacity-40 [&>button]:rounded-full [&>button]:w-6 [&>button]:h-6 [&>button]:text-black gap-0'
      }
    });
  const handleOpenEditableForm = () =>
    openGlobalDialog(EditablePatientForm, {
      defaultValues: defaultValues.patient as PatientVOSchema,
      dialogContentProps: {
        className:
          'max-h-[90dvh] flex flex-col gap-2 overflow-auto max-w-4xl custom-scrollbar p-4 [&>button]:bg-[#CCCCCC] [&>button]:opacity-40 [&>button]:rounded-full [&>button]:w-6 [&>button]:h-6 [&>button]:text-black pb-1'
      }
    });
  const form = useForm<SpecialNotesPatientSchema>({
    resolver: zodResolver(_ResolveSpecialNotesPatientSchema),
    defaultValues: createSpecialNotesPatientSchema(defaultValues)
  });

  // mount시 상태 업데이트
  React.useEffect(() => {
    if (!defaultValues.patient || !hospitalId) return;

    updateSupabasePatientFieldStatus.mutate({
      hospitalId,
      patientId: defaultValues.patient?.id,
      updater_id: currentUser,
      inputFieldId: 'BED_ID',
      status: STATUS.EDIT,
      updater_name: updaterName
    });

    return () => {
      if (!defaultValues.patient || !hospitalId) return;
      updateSupabasePatientFieldStatus.mutate(
        {
          hospitalId,
          patientId: defaultValues.patient?.id,
          updater_id: currentUser,
          inputFieldId: 'BED_ID',
          status: STATUS.DONE,
          updater_name: updaterName
        },
        {
          onSettled: (_, __, variables) => {
            if (!variables || !variables.patientId) return;
            clearShareUpdatedPatient('BED_ID', variables.patientId);
          }
        }
      );
    };
  }, []);
  if (isLoadingGlobalState) return <Skeleton className='w-full h-full' />;

  return (
    <Form {...form}>
      <form className='flex flex-col h-full gap-4 text-sm custom-scrollbar'>
        <div className='flex items-center gap-5 text-sm'>
          <span className='dark:text-gray-300'>침상코드</span>
          <span className='dark:text-gray-300'>{`${form.getValues('bedId.zoneName')}${form.getValues('bedId.bedName')}`}</span>
        </div>

        <div className='flex items-center gap-5'>
          <h4 className='whitespace-nowrap dark:text-gray-300'>환자정보</h4>
          <PatientInputField
            control={form.control}
            name='name'
            inputFieldName='NAME'
            endPoint='name'
            placeholder='이름'
            className='w-28 h-8 [&_label]:w-16'
          />

          <PatientInputField
            control={form.control}
            name='age'
            inputFieldName='AGE'
            endPoint='age'
            placeholder='나이'
            className='w-16 h-8 [&_label]:w-16'
          />
          <PatientCommSelectField
            control={form.control}
            placeholder='성별'
            endPoint='genderCode'
            inputFieldName='GENDER_CODE_ID'
            options={globalState.get('gender')?.data ?? []}
            name={'genderCodeId'}
            className='[&_label]:hidden [&_button]:w-20 [&_label]:w-16 [data-editing-by-other]:!left-10'
            badgeClassName='left-0 -top-6'
          />
        </div>

        <div className='flex flex-col gap-2 [&_textarea]:max-h-8 [&_textarea]:min-h-8 [&_div]:h-fit [&_div]:mt-0'>
          <div className='flex flex-col gap-2'>
            <PatientTextareaField
              control={form.control}
              name={'diagnosis'}
              label='진단명'
              inputFieldName='DIAGNOSIS'
              endPoint='diagnosis'
              className='[&_label]:w-14 [&_label]:mr-1 mb-[2px] [&_textarea]:min-h-6 [&_.badge-text]:-top-3'
            />
            <PatientTextareaField
              control={form.control}
              name={'symptoms'}
              label='증상'
              inputFieldName='SYMPTOMS'
              endPoint='symptoms'
              className='pb-1 [&_label]:w-14 [&_label]:mr-1 [&_.badge-text]:-top-3'
            />
          </div>
          {memberInfo?.jobCode == '493' && (
            <PatientTextareaField
              control={form.control}
              name='transferNote'
              label='인계사항'
              endPoint='transferNote'
              inputFieldName='TRANSFER_NOTE'
              className='[&_textarea]:min-h-[74px] border-t border-[#706f6f] pt-3 [&_label]:w-14 [&_label]:mr-1 [&_.badge-text]:top-5'
            />
          )}
          <PatientCommSelectMultiField
            control={form.control}
            name='attachment'
            label='부착물'
            endPoint='attachment'
            inputFieldName='ATTACHMENT'
            options={globalState.get('attachment')?.data ?? []}
            className='[&_label]:w-14'
          />
          <PatientDepartmentField
            control={form.control}
            name='departmentId'
            label='진료과'
            options={globalState.get('department')?.data ?? []}
            className='gap-8'
          />
          <PatientTextareaField
            control={form.control}
            name={'specialNotes'}
            label='특이사항'
            inputFieldName='SPECIAL_NOTES'
            endPoint='specialNotes'
            className='[&_label]:w-14 [&_label]:mr-1 [&_textarea]:min-h-[50px] [&_.badge-text]:-top-1'
          />
        </div>
      </form>
      <div className='inline-flex justify-between items-end border-t border-[#706f6f] pt-3 h-15 '>
        <div className='flex gap-2.5'>
          {/* todo 퇴실 api연결 하기 */}
          <Button
            className='h-9 w-18 border border-[#666666] dark:text-[#AAAAAA] bg-transparent hover:bg-red-700 hover:dark:text-white'
            onClick={() => {
              if (!defaultValues.patient) return;
              updateServerPatientFieldStatus.mutate(
                {
                  endPoint: `exit/${defaultValues.patient.id}`,
                  data: defaultValues.patient.id,
                  field: {
                    hospitalId: hospitalId as string,
                    patientId: defaultValues.patient.id,
                    inputFieldId: 'BED_ID',
                    status: STATUS.EDIT,
                    updater_id: currentUser,
                    updater_name: updaterName
                  }
                },
                {
                  onSettled: (_, __, ___) => {
                    if (!defaultValues.patient) return;
                    clearShareUpdatedPatient(
                      'BED_ID',
                      defaultValues.patient.id
                    );
                  }
                }
              );

              closeGlobalDialog(dialogId);
            }}>
            퇴실
          </Button>

          <Button
            className='h-9 w-18 border border-[#666666] dark:text-[#AAAAAA] bg-transparent hover:bg-red-700 hover:dark:text-gray-300'
            onClick={handleOpenEditableForm}>
            상세조회
          </Button>
        </div>
        {/* todo 전원요청 api연결 하기 */}
        <div className='flex gap-4'>
          <GlobalDialogCloseButton
            id={dialogId}
            buttonText='저장'
            className=' border border-[#666666] h-9 w-14 [&_button]:bg-transparent dark:text-gray-300 [&_button]:hover:bg-transparent hover:bg-red-700 flex items-center justify-center rounded-md'
          />
          <Button
            className='h-9 w-[72px]  border border-[#c3c3c3] dark:text-gray-300 bg-transparent hover:bg-red-700'
            onClick={handleOpenTransferRequestForm}>
            전원요청
          </Button>
        </div>
      </div>
    </Form>
  );
};
