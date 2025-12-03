import { Button } from '@/components/ui/button';
import { Form } from '@/components/ui/form';
import { PatientVOSchema } from '@/domain/patient/schema/patientVO-schema';
import { TransferPatientCancelStatusSwitchField } from '@/domain/transfer/request-form-field/transfer-patient-cancelStatus-switch-field';
import { TransferPatientCommSelectField } from '@/domain/transfer/request-form-field/transfer-patient-comm-select-field';
import { TransferPatientCommTextareaField } from '@/domain/transfer/request-form-field/transfer-patient-comm-textarea-field';
import { TransferPatientConfirmedHospitalDisplayField } from '@/domain/transfer/request-form-field/transfer-patient-confirmed-hospital-display-field';
import { TransferPatientDepartmentSelectField } from '@/domain/transfer/request-form-field/transfer-patient-department-select-field';
import { TransferPatientInfoField } from '@/domain/transfer/request-form-field/transfer-patient-info-field';
import { TransferPatientVitalSignsField } from '@/domain/transfer/request-form-field/transfer-patient-vitalsigns-field';
import { TransferReferrerDtField } from '@/domain/transfer/request-form-field/transfer-referrerDt-field';
import { TransferRequestSchema } from '@/domain/transfer/schema/transfer-patient-fetch-schema';
import { transferRequestMutateSchemas } from '@/domain/transfer/schema/transfer-patient-request-mutate-schema';
import {
  _InputTransferRequestPatientSchema,
  _ResolveTransferRequestPatientSchema,
  createTransferRequestMutatePatientDefaultValues,
  createTransferRequestPatientDefaultValues,
  formatTransferRequestPatientDefaultValues
} from '@/domain/transfer/schema/transfer-request-patient-form-schema';
import { useMutatePostSupbaseRequest } from '@/domain/transfer/state/mutate/use-mutate-post-supbase-request';
import { useMutatePostTransferRequestPatient } from '@/domain/transfer/state/mutate/use-mutate-post-transfer-request-patient';
import {
  resetTransferRequestPatientFormDisabled,
  useTransferRequestPatientFormDisabled
} from '@/domain/transfer/state/store/use-transfer-form-store';
import { useGlobalGetListQuery } from '@/global-state/query/use-global-get-list-query';
import { openGlobalAlertDialog } from '@/global-state/store/use-glabal-alert-dialog';
import {
  closeGlobalDialog,
  openGlobalDialog
} from '@/global-state/store/use-global-dialog-store';
import { GlobalDialogProps } from '@/global-state/types/global-dialog';
import { cn } from '@/lib/utils';
import { zodResolver } from '@hookform/resolvers/zod';
import React from 'react';
import { useForm } from 'react-hook-form';
import { TransferCautionConfirmedAlert } from '../../../components/alerts/transfer-caution-confirmed-alert';
import { TransferSaveCompleteAlert } from '../../../components/alerts/transfer-save-complete-alert';
import { FormRequestHospitalTabs } from './form-tabs/form-request-hospital-tabs';
import { TransferPatientIsIsolateNeededField } from '@/domain/transfer/request-form-field/transfer-patient-isIsolateNeeded-field';
import { GlobalHospitalListSchema } from '@/global-schema/global-comm-list/global-hospital-schema';
interface TransferRequestFormProps extends GlobalDialogProps {
  values?: TransferRequestSchema;
  bedPageValues?: PatientVOSchema;
  transferType?: 'EMERGENCY' | 'GENERAL';
}
export const TransferRequestForm = ({
  id,
  values,
  bedPageValues,
  transferType = 'EMERGENCY'
}: TransferRequestFormProps) => {
  const { globalState, isLoadingGlobalState } = useGlobalGetListQuery();
  const [isOpen, setIsOpen] = React.useState(false);
  const isFormDisabled = useTransferRequestPatientFormDisabled(
    (state) => state.isFormDisabled
  );

  const { mutate: mutatePostTransferRequestPatient } =
    useMutatePostTransferRequestPatient();
  const { mutate: mutatePostSupabaseTransferRequest } =
    useMutatePostSupbaseRequest();
  React.useEffect(() => {
    if (transferType === 'GENERAL' && !values) {
      const hospitalList =
        globalState.get('hospital')?.data?.emergencyHospitalList || [];
      form.setValue(
        'hospitalList',
        hospitalList.map((item: GlobalHospitalListSchema) => ({
          hospitalId: item.hospitalId,
          hospitalName: item.hospitalName,
          hospitalTypeCodeId: item.hospitalTypeCodeId
        }))
      );
    }
    return () => {
      resetTransferRequestPatientFormDisabled();
    };
  }, []);
  /**
   * @description
   * 수정 모달일 때와 등록 모달 폼일 때의 보여주는 조건이 다름
   *TransferPatientCancelStatusSwitchField 컴포넌트가 반환 되면(전원취소 : true) 모든 폼의 input 요소가 disabled 됨
   * HospitalSelectedCell 컴포넌트는 수용가능일 경우 확정가능 || 확정됨의 라디오 토글로 확정병원 선택 가능 확정됨  -> 확정됨 이라는 UI가 보여지면 TransferPatientCancelStatusSwitchField 컴포넌트가 보여지고 토글만 할 수 있는 폼임
   *
   *
   * 등록 폼 모달일 경우 required는 병원 선택 , 의뢰사유 , 이름
   */
  const form = useForm<_InputTransferRequestPatientSchema>({
    resolver: zodResolver(
      _ResolveTransferRequestPatientSchema({ editable: !!values })
        ._OutputTransferRequestPatientSchema
    ),
    defaultValues: bedPageValues
      ? formatTransferRequestPatientDefaultValues(bedPageValues, transferType)
      : createTransferRequestPatientDefaultValues(globalState, transferType),

    values: values
      ? createTransferRequestMutatePatientDefaultValues(values, transferType)
      : undefined
  });

  const { formState } = form;
  const isDirty =
    Boolean(formState.dirtyFields.cancelStatus) ||
    Boolean(
      formState.defaultValues?.confirmHospitalId?.hospitalId !==
        form.getValues('confirmHospitalId')?.hospitalId
    );
  // bedPage이면 환자검색 불가
  const isBedPage = !!bedPageValues;
  const handleSubmit = (data: _InputTransferRequestPatientSchema) => {
    if (data.transferPatientId) {
      const validatedData = transferRequestMutateSchemas.request
        .strip()
        .safeParse(data);
      if (!validatedData.success) {
        return closeGlobalDialog(id);
      }

      openGlobalAlertDialog(TransferCautionConfirmedAlert, {
        alertContentProps: {
          className:
            'border-4 border-[#ff889b] p-4 max-w-xs h-[280px] dark:bg-[#2F2F31] [&>button]:opacity-0 '
        },

        values: validatedData.data
      });
    }

    // 등록 모달인 경우

    if (!data.transferPatientId) {
      const validatedData = transferRequestMutateSchemas.transferPatient
        .strip()
        .parse(data);

      mutatePostTransferRequestPatient(validatedData, {
        onSuccess(data) {
          const responseData = data as TransferRequestSchema;
          const supabaseTransferRequest = responseData.responses.map(
            (response) => ({
              transfer_request_id: response.id,
              transfer_patient_id: responseData.patient.transferPatientId,
              request_hospital_id: responseData.patient
                .requestHospitalId as string,
              response_hospital_id: response.responseHospitalId,
              linked_patient_id: response.linkedPatientId as string,
              updated_at: new Date().toISOString(),
              is_read: false,
              transfer_type: responseData.patient.transferType as string
            })
          );
          mutatePostSupabaseTransferRequest(supabaseTransferRequest, {
            onSuccess: () => {
              openGlobalDialog(TransferSaveCompleteAlert, {
                dialogContentProps: {
                  className:
                    'border-4 border-[#409eff] p-4 max-w-72 h-52 [&>button]:hidden'
                },
                modal: false
              });
              if (id) {
                closeGlobalDialog(id);
              }
            }
          });
        }
      });
    }
  };

  const isDisabled = !!values;
  const typeForm = !!values ? 'edit' : 'create';
  return (
    <Form {...form}>
      <div className='grid grid-cols-2 border-b border-[#706f6f]'>
        <FormRequestHospitalTabs
          globalState={globalState}
          isLoadingGlobalState={isLoadingGlobalState}
          setIsOpen={setIsOpen}
          isOpen={isOpen}
          transferType={transferType}
          typeForm={typeForm}
        />
        <div className='flex flex-col'>
          <form
            className={cn(
              'pl-6',
              'h-full'
              // 전원확정 alert에서 취소  || 이미 전원요청 환자 alert에서 취소 버튼 시 폼 disabled
            )}
            id='transfer-request-form'
            onSubmit={form.handleSubmit(handleSubmit)}>
            <div className='flex flex-col gap-2'>
              <h4 className='dark:text-gray-300 text-sm'>전원 요청 내용</h4>
              {/* 날짜/시간 */}
              <TransferReferrerDtField control={form.control} />

              {/* 환자 정보 : 이름 , 환자검색 버튼 , 나이 , 성별 select */}
              {/* 환자검색버튼! */}
              <TransferPatientInfoField
                disabled={isDisabled}
                control={form.control}
                globalState={globalState}
                setIsOpen={setIsOpen}
                isBedPage={isBedPage}
                transferType={transferType}
                typeForm={typeForm}
              />

              {/* 진단명 */}
              <TransferPatientCommTextareaField
                control={form.control}
                name='patientInfo.diagnosis'
                label='진단명'
                placeholder='진단명을 입력해주세요'
                className='flex items-center'
                disabled={isDisabled}
              />
            </div>

            <div className='flex flex-col gap-2 py-1'>
              {/* 증상 */}
              <TransferPatientCommTextareaField
                control={form.control}
                name='patientInfo.symptoms'
                label='증상'
                placeholder='증상을 입력해주세요'
                className='flex items-center mt-1'
                disabled={isDisabled}
              />
              <TransferPatientCommTextareaField
                control={form.control}
                name='patientInfo.referralReason'
                label='의뢰사유'
                placeholder='의뢰사유를 입력해주세요'
                disabled={isDisabled}
                className='flex items-center [&_textarea]:min-h-28'
              />
            </div>

            <div className='flex flex-col gap-4'>
              {/* 활력징후 */}
              <TransferPatientVitalSignsField
                control={form.control}
                disabled={isDisabled}
              />
              <div className='flex justify-between gap-3 items-center'>
                <TransferPatientCommSelectField
                  control={form.control}
                  name='patientInfo.consciousnessCodeId'
                  options={globalState.get('consciousness')?.data ?? []}
                  label='의식상태'
                  placeholder='의식상태'
                  className='[&_label]:block flex items-center gap-4 w-1/2 space-y-0'
                  disabled={isDisabled}
                />
                <TransferPatientDepartmentSelectField
                  control={form.control}
                  options={globalState.get('department')?.data ?? []}
                  label='진료과'
                  className='[&_label]:w-16 flex items-center w-1/2 space-y-0'
                  disabled={isDisabled}
                />
              </div>
              <TransferPatientCommSelectField
                disabled={isDisabled}
                control={form.control}
                name='patientInfo.severityCodeId'
                options={globalState.get('severity')?.data ?? []}
                label='중증도'
                placeholder='중증도'
                className='[&_label]:block [&_label]:w-fit gap-8 flex items-center [&_button]:w-[168px] space-y-0'
              />
              <TransferPatientIsIsolateNeededField
                control={form.control}
                label='격리여부'
                disabled={isDisabled}
                className='gap-2'
              />
            </div>
          </form>
          <div className='mb-1 ml-6'>
            {/* 수정인경우 확정병원 표시 */}
            <TransferPatientConfirmedHospitalDisplayField />
          </div>
        </div>
      </div>

      <div className='flex justify-end mt-3.5 gap-3 items-center'>
        <TransferPatientCancelStatusSwitchField control={form.control} />
        {values ? (
          values.patient.requestStatusCodeName !== '취소' &&
          isDirty && (
            <Button
              className='h-8 bg-[#8C1E22] hover:bg-[#6f1e21] text-white'
              type='submit'
              form='transfer-request-form'
              disabled={isFormDisabled}>
              저장
            </Button>
          )
        ) : (
          <Button
            className='h-8 bg-[#8C1E22] text-white hover:bg-[#6f1e21]'
            type='submit'
            form='transfer-request-form'
            disabled={isFormDisabled}>
            전원요청
          </Button>
        )}

        <Button
          variant={'outline'}
          className='h-8  text-white'
          type='button'
          onClick={() => {
            closeGlobalDialog(id);
          }}>
          닫기
        </Button>
      </div>
    </Form>
  );
};
