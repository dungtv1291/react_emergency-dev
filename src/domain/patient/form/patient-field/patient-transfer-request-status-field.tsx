import { Badge } from '@/components/ui/badge';
import {
  FormControl,
  FormField,
  FormItem,
  FormLabel
} from '@/components/ui/form';
import { Label } from '@/components/ui/label';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue
} from '@/components/ui/select';
import { usePatientFieldDisabled } from '@/domain/patient/hooks/use-patient-field-disabled';
import {
  patientInputFieldSchemas,
  REPLACE_EMPTY
} from '@/domain/patient/schema/patient-input-field-schema';
import { PatientVOSchema } from '@/domain/patient/schema/patientVO-schema';
import { STATUS } from '@/domain/patient/schema/supabase-patient-field-schema';
import { useMutateSupabasePatientField } from '@/domain/patient/state/mutate/use-mutate-supabase-update-field';
import {
  clearShareUpdatedPatient,
  useShareUpdatedPatient
} from '@/domain/patient/state/store/use-share-updated-patient';
import { PatientEditableFieldSchema } from '@/domain/patient/utils/patient-form-util';
import { useTransferChatMutation } from '@/domain/transfer/hooks/use-transfer-chat-mutation';
import { SupabaseTransferSchema } from '@/domain/transfer/schema/supabase-transfer-patient-schema';
import { TransferIncomingSchema } from '@/domain/transfer/schema/transfer-patient-fetch-schema';
import { transferRequestMutateSchemas } from '@/domain/transfer/schema/transfer-patient-request-mutate-schema';
import { useMutatePostSupbaseResponse } from '@/domain/transfer/state/mutate/use-mutate-post-supbase-response';
import { useMutatePutTransferIncomingResponseStatus } from '@/domain/transfer/state/mutate/use-mutate-put-transfer-incoming-response-status';
import { cn } from '@/lib/utils';
import { formatDateTimeYMDHM } from '@/utils/date-format';
import React, { HTMLAttributes } from 'react';
import { FieldValue, FieldValues, Path, useFormContext } from 'react-hook-form';
import { ZodObject } from 'zod';
import { FormGlobalCommonSelectFieldProps } from '../../types/form-types';

interface PatientTransferStatusFieldProps
  extends FormGlobalCommonSelectFieldProps<PatientEditableFieldSchema> {
  patient: PatientVOSchema;
  name: Extract<
    Path<PatientEditableFieldSchema>,
    'transferResponseStatusCodeId'
  >;
  dialogId?: string;
}

/**
 *
 * 확정(18)이 아니고 && 취소(20)가 아닌경우는
 * 수용가능, 논의중, 보류, 거절 (transferPage의 incoming 모달) 보여주기
 *
 */
export const PatientTransferStatusField = ({
  patient,
  control,
  name,
  className,
  placeholder,
  options,
  dialogId,
  disabled,
  ...props
}: PatientTransferStatusFieldProps & HTMLAttributes<HTMLDivElement>) => {
  const { getValues, resetField } =
    useFormContext<PatientEditableFieldSchema>();

  const patientId = getValues('id') as string | undefined;
  const { onCreateTransferChatRoom } = useTransferChatMutation({
    dialogId
  });
  const updatedPatient = useShareUpdatedPatient((state) =>
    state.updates.get('TRANSFER_RESPONSE')?.get(patientId ?? '')
  ) as FieldValue<PatientEditableFieldSchema>;

  const fieldStatus = usePatientFieldDisabled({
    patientId,
    fieldName: 'TRANSFER_RESPONSE'
  });
  const updateSupabasePatientFieldStatus = useMutateSupabasePatientField();
  const { mutate: mutatePutTransferIncomingResponseStatus } =
    useMutatePutTransferIncomingResponseStatus();
  const { mutate: mutatePostSupbaseResponse } = useMutatePostSupbaseResponse();
  const [isFocus, setIsFocus] = React.useState(false);
  //transferRequestStatusCodeId: 18 확정 20 취소  @todo 실시간 전역상태관리 만들기
  const [isEditableTransferRequestPatient, _] = React.useState(() => {
    if (
      getValues('transferRequestStatusCodeId') === '20' ||
      getValues('transferRequestStatusCodeId') === '18'
    ) {
      return true;
    }
    return false;
  });
  //RT UPDATE
  React.useEffect(() => {
    if (!patientId || !updatedPatient) return;

    /**
     * @Important
     * updatedPatient[name] 값은 null | number인데 그대로 setValue안에 넣으면 무한 렌더링이 일어난다. 이유는 string으로 select value는 string | undefined만 받기 때문이기에 변환 해줘야 한다. 그래서 convertToInputFieldValue 함수를 사용해서 변환해준다. 아래의 코드를 보면 EMPTY.REPLACE_VALUE를 넣어주는데 이 값은 updatedPatient[name]값 이 null일 경우가 있기 때문에 변환해줘야 한다.
     */
    const schema = patientInputFieldSchemas['transferResponse'];
    if (schema instanceof ZodObject) {
      const validatedValue = schema
        .strip()
        .parse(updatedPatient) as FieldValues;
      //setValue(name, validatedValue['transferResponseStatusCodeId']);
      resetField(name, {
        defaultValue: validatedValue[name]
      });
      clearShareUpdatedPatient('TRANSFER_RESPONSE', patientId);
    }
  }, [updatedPatient]);
  // mount & update
  React.useEffect(() => {
    if (!patientId) return;
    if (
      fieldStatus.disabled &&
      fieldStatus.status === STATUS.EDIT &&
      !isFocus
    ) {
      setIsFocus(true);
    }
    if (
      !fieldStatus.disabled &&
      fieldStatus.status === STATUS.DONE &&
      isFocus
    ) {
      setIsFocus(false);
    }
  }, [fieldStatus.disabled, fieldStatus.status]);
  const isDisabled =
    patientId && isFocus && !disabled ? fieldStatus.disabled : disabled;
  {
    /* 내가 편집중 */
  }
  const editingByME =
    patientId && isFocus && !fieldStatus.disabled && !disabled;
  {
    /* 다른사람이 편집중 */
  }
  const editingByOther =
    patientId && isFocus && fieldStatus.disabled && !disabled;

  return (
    <div className='flex items-center space-y-0 gap-3'>
      <FormField
        control={control}
        name={name}
        render={({ field, formState }) => {
          // @todo  edit done 상태 Bug 수정 -> 선택할 때만 'DONE' 상태로 변경되는 버그임!!
          const handleValueChange = (isOpen: boolean) => {
            console.log('handleValueChange', isOpen);
            if (!patientId || !fieldStatus.hospitalId) return;

            if (isOpen) {
              updateSupabasePatientFieldStatus.mutate(
                {
                  hospitalId: fieldStatus.hospitalId,
                  patientId,
                  inputFieldId: 'TRANSFER_RESPONSE',
                  status: STATUS.EDIT,
                  updater_id: fieldStatus.currentUser,
                  updater_name: fieldStatus.updaterName ?? null
                },
                {
                  onSettled: () => {
                    setIsFocus(true);
                  }
                }
              );
            }

            const isDirtyField =
              formState.defaultValues?.[name] ??
              REPLACE_EMPTY.REPLACE_VALUE !== field.value;

            if (!isOpen) {
              if (isDirtyField) {
                const { success, data } =
                  transferRequestMutateSchemas.requestIncoming.safeParse({
                    transferManagerId: getValues('transferRequestId'),
                    acceptanceResponseCodeId: field.value
                  });
                if (success) {
                  console.log('updateSupabasePatientFieldStatus');
                  mutatePutTransferIncomingResponseStatus(data, {
                    onSuccess: (data) => {
                      const responseData = data as TransferIncomingSchema;
                      const supabaseTransferResponse: SupabaseTransferSchema = {
                        transfer_request_id: responseData.response.id,
                        transfer_patient_id:
                          responseData.patient.transferPatientId,
                        request_hospital_id: responseData.patient
                          .requestHospitalId as string,
                        response_hospital_id:
                          responseData.response.responseHospitalId,
                        linked_patient_id: responseData.response
                          .linkedPatientId as string,
                        updated_at: new Date().toISOString(),
                        transfer_type: responseData.patient
                          .transferType as string
                      };
                      mutatePostSupbaseResponse(supabaseTransferResponse, {
                        onSuccess: () => {},
                        onSettled: () => {
                          updateSupabasePatientFieldStatus.mutate(
                            {
                              hospitalId: fieldStatus.hospitalId as string,
                              patientId: patientId as string,
                              inputFieldId: 'TRANSFER_RESPONSE',
                              status: STATUS.DONE,
                              updater_id: fieldStatus.currentUser,
                              updater_name: fieldStatus.updaterName ?? null
                            },
                            {
                              onSettled: () => {
                                setIsFocus(false);
                                // closeGlobalDialog(dialogId);
                              }
                            }
                          );
                        },
                        onError: (error) => {
                          console.error('useMutatePostSupbaseResponse', error);
                        }
                      });
                    }
                  });
                }
              } else {
                updateSupabasePatientFieldStatus.mutate(
                  {
                    hospitalId: fieldStatus.hospitalId as string,
                    patientId: patientId as string,
                    inputFieldId: 'TRANSFER_RESPONSE',
                    status: STATUS.DONE,
                    updater_id: fieldStatus.currentUser,
                    updater_name: fieldStatus.updaterName ?? null
                  },
                  {
                    onSettled: () => {
                      setIsFocus(false);
                      // closeGlobalDialog(id);
                    }
                  }
                );
              }
            }
          };
          return (
            <FormItem
              className={`flex items-center space-y-0 gap-4 ${className}`}
              {...props}>
              <FormLabel className='bg-white text-black p-2 rounded-md font-bold  whitespace-nowrap'>
                전원현황
              </FormLabel>
              <div className='relative'>
                {editingByOther && (
                  <div className='text-xs absolute -top-10 left-4 z-50 w-fit truncate'>
                    <Badge className='bg-yellow-500 p-0 px-1 !text-black '>
                      {fieldStatus.updaterName ?? '익명 사용자'}
                    </Badge>
                  </div>
                )}
              </div>
              <Select
                disabled={isDisabled || isEditableTransferRequestPatient}
                onOpenChange={handleValueChange}
                onValueChange={field.onChange}
                value={field.value?.toString() ?? REPLACE_EMPTY.REPLACE_VALUE}>
                <FormControl>
                  <SelectTrigger
                    className={cn(
                      'dark:bg-[#252526] dark:shadow-[inset_0px_2px_3px_#00000029,0px_0px_3px_#FFFFFF14]',
                      'dark:data-[state=open]:border-stone-50',
                      'border border-white',
                      'select-trigger' /* 클랙스추가 */,
                      ' w-full h-8',
                      'dark:text-[#969696]',
                      'dark:data-[placeholder]:text-muted-foreground dark:text-gray-300',
                      'w-[100px]',
                      // 내가 편집중일때
                      editingByME &&
                        'dark:bg-black dark:border-2 dark:border-stone-50',
                      /* 다른사람이 편집중 일때 */
                      editingByOther &&
                        'dark:bg-[#3D3D40] dark:shadow-[inset_0px_2px_3px_#00000029,0px_0px_2px_#FFFFFF14] border border-[#dfdfe0] pointer-events-none dark:text-[#969696] disabled:opacity-100'
                    )}>
                    <SelectValue
                      placeholder={placeholder ? placeholder : '선택'}
                    />
                  </SelectTrigger>
                </FormControl>

                <SelectContent>
                  <SelectItem
                    key={REPLACE_EMPTY.REPLACE_VALUE}
                    value={REPLACE_EMPTY.REPLACE_VALUE}>
                    {REPLACE_EMPTY.REPLACE_LABEL}
                  </SelectItem>
                  {options.map((option) => (
                    <SelectItem key={option.id} value={option.id.toString()}>
                      {option.detailCodeName}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </FormItem>
          );
        }}
      />
      <Label className='rounded-md p-2 cursor-pointer bg-[#711515] dark:text-gray-200'>
        <button
          onClick={() => {
            const hospitalId = patient.referrerId; // requestHospitalId임
            const transferPatientId = patient.transferPatientId;
            if (!hospitalId || !transferPatientId) return;
            const formattedTimeZone = formatDateTimeYMDHM(
              patient.referrerDt || Date.now()
            );

            const transferPatientName = patient?.name ?? '';
            // 전원의뢰 채팅방 roomName 생성
            const roomName = `${formattedTimeZone}-${transferPatientName}`;

            onCreateTransferChatRoom({
              roomName,
              hospitalId,
              transferPatientId
            });
          }}>
          채팅연결
        </button>
      </Label>
    </div>
  );
};
