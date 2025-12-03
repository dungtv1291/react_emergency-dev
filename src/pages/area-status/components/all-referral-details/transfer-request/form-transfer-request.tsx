import { Form, FormLabel } from '@/components/ui/form';
import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';
import { useGlobalGetListQuery } from '@/global-state/query/use-global-get-list-query';
import { useMutatePostTransferRequestPatient } from '@/domain/transfer/state/mutate/use-mutate-post-transfer-request-patient';
import { transferRequestMutateSchemas } from '@/domain/transfer/schema/transfer-patient-request-mutate-schema';
import { TransferReferrerDtField } from '@/domain/transfer/request-form-field/transfer-referrerDt-field';
import { TransferPatientInfoField } from '@/domain/transfer/request-form-field/transfer-patient-info-field';
import { TransferPatientCommTextareaField } from '@/domain/transfer/request-form-field/transfer-patient-comm-textarea-field';
import { TransferPatientVitalSignsField } from '@/domain/transfer/request-form-field/transfer-patient-vitalsigns-field';
import { TransferPatientCommSelectField } from '@/domain/transfer/request-form-field/transfer-patient-comm-select-field';
import { TransferPatientDepartmentSelectField } from '@/domain/transfer/request-form-field/transfer-patient-department-select-field';
import { TransferPatientIsIsolateNeededField } from '@/domain/transfer/request-form-field/transfer-patient-isIsolateNeeded-field';
import {
  openGlobalDialog,
  closeGlobalDialog
} from '@/global-state/store/use-global-dialog-store';
import { TransferSaveCompleteAlert } from '@/pages/transfer/components/alerts/transfer-save-complete-alert';
import {
  _InputTransferRequestPatientSchema,
  _ResolveTransferRequestPatientSchema,
  createTransferRequestPatientDefaultValues
} from '@/domain/transfer/schema/transfer-request-patient-form-schema';
import { FormField, FormItem, FormMessage } from '@/components/ui/form';

interface FormTransferRequestProps {
  hospitalId: string;
  hospitalNm: string;
}

export const FormTransferRequest = ({
  hospitalId,
  hospitalNm
}: FormTransferRequestProps) => {
  const { globalState, isLoadingGlobalState } = useGlobalGetListQuery();

  const { mutate: mutatePostTransferRequestPatient } =
    useMutatePostTransferRequestPatient();

  const form = useForm<_InputTransferRequestPatientSchema>({
    resolver: zodResolver(
      _ResolveTransferRequestPatientSchema({ editable: false })
        ._OutputTransferRequestPatientSchema
    ),
    defaultValues: {
      ...createTransferRequestPatientDefaultValues(globalState),
      hospitalList: [{ hospitalId, hospitalName: hospitalNm, hospitalTypeCodeId: 1 }],
    }
  });

  const handleSubmit = (data: _InputTransferRequestPatientSchema) => {

    // Validate data theo schema
    const validatedData = transferRequestMutateSchemas.transferPatient
      .strip()
      .parse(data);

    // Gọi API để tạo transfer request
    mutatePostTransferRequestPatient(validatedData, {
      onSuccess(responseData) {
        console.log('Transfer request created successfully:', responseData);

          openGlobalDialog(TransferSaveCompleteAlert, {
            dialogContentProps: {
              className:
                'border-4 border-[#409eff] p-4 max-w-72 h-52 [&>button]:hidden'
            },
            modal: false
          });
          closeGlobalDialog();
      },
      onError(error) {
        console.error('Failed to create transfer request:', error);
        // Có thể hiển thị thông báo lỗi ở đây
      }
    });
  };

  // Hiển thị loading nếu globalState chưa sẵn sàng
  if (isLoadingGlobalState || !globalState) {
    return (
      <div className="p-4">
        <div className="text-center">Loading...</div>
      </div>
    );
  }

  return (
    <Form {...form}>
      <div className='p-4 pl-0'>
        <form
          className='h-full'
          id='transfer-request-form'
          onSubmit={form.handleSubmit(handleSubmit)}>
          <div className='flex flex-col gap-2'>
            <h4 className='dark:text-gray-300 text-sm'>전원 요청 내용</h4>

            {/* 날짜/시간 */}
            <TransferReferrerDtField control={form.control} />

            {/* 병원 선택 */}
            <FormField
              control={form.control}
              name='hospitalList'
              render={() => (
                <FormItem className='flex items-center gap-2 h-9'>
                  <FormLabel className='w-16 dark:text-gray-300'>병원명</FormLabel>
                  <span className='text-[14px] font-semibold !mt-0'>{hospitalNm}</span>
                  <FormMessage />
                </FormItem>
              )}
            />

            {/* 환자 정보 : 이름, 환자검색 버튼, 나이, 성별 select */}
            <TransferPatientInfoField
              disabled={false}
              control={form.control}
              globalState={globalState}
              setIsOpen={() => {}}
              isBedPage={true}
              typeForm='create'
            />

            {/* 진단명 */}
            <TransferPatientCommTextareaField
              control={form.control}
              name='patientInfo.diagnosis'
              label='진단명'
              placeholder='진단명을 입력해주세요'
              className='flex items-center'
              disabled={false}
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
              disabled={false}
            />

            {/* 의뢰사유 */}
            <TransferPatientCommTextareaField
              control={form.control}
              name='patientInfo.referralReason'
              label='의뢰사유'
              placeholder='의뢰사유를 입력해주세요'
              disabled={false}
              className='flex items-center [&_textarea]:min-h-28'
            />
          </div>

          <div className='flex flex-col gap-4'>
            {/* 활력징후 */}
            <TransferPatientVitalSignsField
              control={form.control}
              disabled={false}
            />

            <div className='flex justify-between gap-3 items-center'>
              {/* 의식상태 */}
              <TransferPatientCommSelectField
                control={form.control}
                name='patientInfo.consciousnessCodeId'
                options={globalState.get('consciousness')?.data ?? []}
                label='의식상태'
                placeholder='의식상태'
                className='[&_label]:block flex items-center gap-4 w-1/2 space-y-0'
                disabled={false}
              />

              {/* 진료과 */}
              <TransferPatientDepartmentSelectField
                control={form.control}
                options={globalState.get('department')?.data ?? []}
                label='진료과'
                className='flex items-center w-1/2 space-y-0'
                disabled={false}
              />
            </div>

            {/* 중증도 */}
            <TransferPatientCommSelectField
              disabled={false}
              control={form.control}
              name='patientInfo.severityCodeId'
              options={globalState.get('severity')?.data ?? []}
              label='중증도'
              placeholder='중증도'
              className='[&_label]:block [&_label]:w-fit gap-8 flex items-center [&_button]:w-[168px] space-y-0'
            />

            {/* 격리여부 */}
            <TransferPatientIsIsolateNeededField
              control={form.control}
              label='격리여부'
              disabled={false}
              className='gap-2'
            />
          </div>
        </form>
      </div>
    </Form>
  );
};

export default FormTransferRequest;
