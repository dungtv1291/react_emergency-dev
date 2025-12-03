import { Button } from '@/components/ui/button';
import { Form } from '@/components/ui/form';
import { useTransferChatMutation } from '@/domain/transfer/hooks/use-transfer-chat-mutation';
import { useTransferIncomingField } from '@/domain/transfer/hooks/use-transfer-incoming-field';
import { useTransferIncomingMutation } from '@/domain/transfer/hooks/use-transfer-incoming-mutation';
import { TransferPatientCommInputField } from '@/domain/transfer/incoming-form-field/transfer-patient-comm-input-field';
import { TransferPatientCmmTextareaField } from '@/domain/transfer/incoming-form-field/transfer-patient-comm-textarea-field';
import { TransferPatientInfoField } from '@/domain/transfer/incoming-form-field/transfer-patient-info-field';
import { TransferPatientReferrerDtField } from '@/domain/transfer/incoming-form-field/transfer-patient-referrerDt-field';
import { TransferPatientSelectStatusField } from '@/domain/transfer/incoming-form-field/transfer-patient-select-status-field';
import { TransferPatientIsIsolateNeededField } from '@/domain/transfer/incoming-form-field/transfer-patient-isIsolateNeeded-field';
import {
  TransferIncomingPatientFormSchema,
  transferIncomingPatientFormSchema,
  transformToInputTransferIncomingPatientDefaultValues
} from '@/domain/transfer/schema/transfer-incoming-patient-form-schema';
import { TransferIncomingSchema } from '@/domain/transfer/schema/transfer-patient-fetch-schema';
import { useMarkTransferNotificationAsRead } from '@/feature/transfer-notification/hooks/use-mark-transfer-notification-as-read';
import { ResponseGlobalCommListSchema } from '@/global-schema/global-comm-list/globalcomm-list-schema';
import { GlobalDialogProps } from '@/global-state/types/global-dialog';
import { formatDateTimeYMDHM } from '@/utils/date-format';
import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';
interface TransferIncomingFormProps extends GlobalDialogProps {
  defaultValues: TransferIncomingSchema;
  responseStatusOptions: ResponseGlobalCommListSchema;
}
export const TransferIncomingForm = ({
  defaultValues,
  id: dialogId,
  responseStatusOptions
}: TransferIncomingFormProps) => {
  // unread 표시 처리
  useMarkTransferNotificationAsRead({
    transferPatientId: defaultValues.patient.transferPatientId,
    transferRequestId: defaultValues.response.id, //transfer_request_id
    requestHospitalId: defaultValues.patient.requestHospitalId,
    linkedPatientId: defaultValues.response.linkedPatientId ?? ''
  });
  const form = useForm<TransferIncomingPatientFormSchema>({
    resolver: zodResolver(transferIncomingPatientFormSchema),
    defaultValues: defaultValues
      ? transformToInputTransferIncomingPatientDefaultValues(defaultValues)
      : undefined
  });
  const patientId = form.getValues('linkedPatientId'); // 이송환자의 patientId와 동일

  const { isDisabled, isEditableTransferRequestPatient } =
    useTransferIncomingField({
      patientId,
      requestStatusCodeId: defaultValues.patient.requestStatusCodeId,
      fieldName: 'TRANSFER_RESPONSE'
    });

  // transfer incoming mutation start
  const { onSubmitTransferIncomingMutate } = useTransferIncomingMutation();
  // transfer incoming mutation end

  // chat START
  const { onCreateTransferChatRoom, isPendingCreateTransferChat } =
    useTransferChatMutation({ dialogId });
  // chat END
  return (
    <Form {...form}>
      <form
        onSubmit={form.handleSubmit(onSubmitTransferIncomingMutate)}
        id='transfer-incoming-form'
        className='text-sm'>
        <div className='border-b border-[#777777] pb-2'>
          <h4 className='pb-2 font-bold dark:text-gray-300'>인적사항</h4>
          <TransferPatientReferrerDtField
            control={form.control}
            dateLabel='날짜'
            timeLabel='시간'
            className='p-0'
          />
          <div className='items-center grid grid-cols-2'>
            <TransferPatientCommInputField
              control={form.control}
              name='requestHospitalName'
              label='의뢰자'
            />
            <TransferPatientInfoField
              control={form.control}
              label='환자 정보'
              placeholder='환자 정보'
              className='pb-0 flex items-center gap-2 [&_input]:pl-0'
            />
          </div>
        </div>
        <div className='border-b border-[#777777] py-3'>
          <h4 className='pb-2 font-bold dark:text-gray-300'>의뢰정보</h4>
          <TransferPatientCommInputField
            control={form.control}
            name='symptoms'
            label='증상'
            className='[&_label]:w-16 [&_label]:mr-1.5'
          />
          <TransferPatientCommInputField
            control={form.control}
            name='diagnosis'
            label='진단'
            className='[&_label]:w-16 [&_label]:mr-1.5 pt-2'
          />
          <TransferPatientCmmTextareaField
            control={form.control}
            name='referralReason'
            label='의뢰사유'
            placeholder='의뢰사유'
            className='flex items-center [&_textarea]:min-h-14 [&_textarea]:pb-1'
          />
        </div>
        <div className='border-b border-[#777777] py-3'>
          <h4 className='pb-2 font-bold dark:text-gray-300'>현재상태</h4>
          <TransferPatientCommInputField
            control={form.control}
            name='vitalSigns'
            label='활력징후'
          />
          <div className='flex'>
            <TransferPatientCommInputField
              control={form.control}
              name='consciousnessCodeName'
              label='의식상태'
              className='[&_label]:w-28'
            />
            <TransferPatientCommInputField
              control={form.control}
              name='severityCodeName'
              label='중증도'
              className='[&_input]:w-16 [&_label]:w-fit'
            />
            <TransferPatientCommInputField
              control={form.control}
              name='departmentName'
              label='진료과'
            />
          </div>
          <TransferPatientIsIsolateNeededField
            control={form.control}
            label='격리여부'
            className='[&>label]:w-[96px] mt-2'
          />
        </div>
      </form>
      <div className='flex gap-4 w-full justify-between items-center mt-5'>
        {/* 전원요청 취소 또는 확정 환자이면(isEditableTransferRequestPatient) 응답상태 변경 불가능 */}
        <div className='flex items-center justify-center gap-2'>
          <Button
            className='dark:text-gray-300 border border-white px-2 py-2 hover:bg-red-800'
            variant={'ghost'}
            onClick={() => {
              const hospitalId = defaultValues.patient.requestHospitalId;
              const transferPatientId = defaultValues.patient.id;
              if (!hospitalId) return;
              const formattedTimeZone = formatDateTimeYMDHM(
                defaultValues.patient.referrerDt
              );
              const transferPatientName = defaultValues.patient.patientName;
              // 전원의뢰 채팅방 roomName 생성
              const roomName = `${formattedTimeZone}-${transferPatientName}`;

              onCreateTransferChatRoom({
                roomName,
                hospitalId,
                transferPatientId
              });
            }}
            disabled={
              isPendingCreateTransferChat || isEditableTransferRequestPatient
            }>
            채팅연결
          </Button>

          <TransferPatientSelectStatusField
            control={form.control}
            name='responseStatusCodeId'
            options={responseStatusOptions}
            isEditableTransferRequestPatient={isEditableTransferRequestPatient}
            className='w-32 space-y-0'
          />
        </div>
        <Button
          disabled={isDisabled}
          className='h-8'
          variant={'destructive'}
          type='submit'
          form='transfer-incoming-form'>
          저장
        </Button>
      </div>
    </Form>
  );
};
