import { GlobalDialogCloseButton } from '@/components/@global/global-dialog-close';
import { Form } from '@/components/ui/form';
import { Skeleton } from '@/components/ui/skeleton';

import { GlobalDialogProps } from '@/global-state/types/global-dialog';
import { cn } from '@/lib/utils';

import { patientOutputFieldSchemas } from '@/domain/patient/schema/patient-input-field-schema';
import { PatientVOSchema } from '@/domain/patient/schema/patientVO-schema';
import {
  PatientEditableFieldSchema,
  createEditablePatientFormDefaultValues
} from '@/domain/patient/utils/patient-form-util';
import { useGlobalGetListQuery } from '@/global-state/query/use-global-get-list-query';
import { zodResolver } from '@hookform/resolvers/zod';
import React from 'react';
import { useForm } from 'react-hook-form';
import { PatientAdditionalField } from '../patient-field/patient-additional-field';
import { PatientBaseField } from '../patient-field/patient-base-field';
import { PatientReferField } from '../patient-field/patient-refer-field';
import { PatientStatusField } from '../patient-field/patient-status-field';
import { PatientTransferStatusField } from '../patient-field/patient-transfer-request-status-field';
import { CircleAlert } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { formatDateTimeYMDHM } from '@/utils/date-format';
import { useMutatePostAddRoomChat } from '@/feature/chat/state/mutate/use-mutate-post-add-room-chat';
import { ResponseChatRoom } from '@/feature/chat/schema/chat-room-schema';
import { useQueryClient } from '@tanstack/react-query';
import { chatRoomQueryOption } from '@/feature/chat/state/query/options/fetch-chat-room-option';
import { chatRoomStoreMethods } from '@/feature/chat/state/store/use-chat-room-store';
import { setGlobalChatSheetOpen } from '@/feature/chat/state/store/use-chat-sheet-store';
import { closeGlobalDialog } from '@/global-state/store/use-global-dialog-store';
import { PreprocessedLog } from '@/pages/admin/patient/utils/history-modal';
import { SupabaseChatMemberList } from '@/feature/chat/schema/supabase-chat-member-schema';
import { CHAT_MEMBER_STATUS } from '@/feature/chat/const/const-chat-member';
import { useMutatePostServerInviteMembers } from '@/feature/chat/state/mutate/use-mutate-post-server-invite-members';
import { ChatMemberList } from '@/feature/chat/schema/chat-member-schema';
import { useMutateInsertSupabaseChatMember } from '@/feature/chat/state/mutate/use-mutate-insert-supabase-chat-member';
import { CHAT_MESSAGE_TYPE } from '@/feature/chat/const/const-chat-message';
import { supabaseChatMessageSchema } from '@/feature/chat/schema/supabase-chat-message-schema';
import { useMutateInsertSupabaseSendChatMessage } from '@/feature/chat/state/mutate/use-mutate-insert-supabase-send-chat-message';
import { useMutatePostServerSendChatMessage } from '@/feature/chat/state/mutate/use-mutate-post-server-send-chat-message';
interface EditablePatientFormProps extends GlobalDialogProps {
  disabled?: boolean;
  defaultValues: PatientVOSchema;
  difference?: PreprocessedLog['difference'] | null;
}
export const EditablePatientForm = ({
  defaultValues,
  disabled = false,
  id,
  difference
}: EditablePatientFormProps) => {
  const { globalState, isLoadingGlobalState } = useGlobalGetListQuery();
  const form = useForm<PatientEditableFieldSchema>({
    resolver: zodResolver(patientOutputFieldSchemas.patient),
    //defaultValues: createEditablePatientFormDefaultValues(defaultValues)
    values: createEditablePatientFormDefaultValues(defaultValues)
  });

  const { mutate: inviteMembers, isPending: isPendingInviteMembers } =
    useMutatePostServerInviteMembers();
  const { mutate: insertSupabaseChatMember } =
    useMutateInsertSupabaseChatMember();
  const { mutate: sendMessage } = useMutatePostServerSendChatMessage();
  const { mutate: insertMessage } = useMutateInsertSupabaseSendChatMessage();
  React.useEffect(() => {
    if (difference && Object.keys(difference).length > 0) {
      Object.entries(difference).forEach(([key, value]) => {
        setTimeout(() => {
          if (key === 'referrerEtcName') {
            form.setValue(
              'referrerName',
              value.newValue === null ? undefined : value.newValue
            );
            form.setError('referrerName', {
              type: 'historyChange'
            });
          } else {
            form.setValue(
              key as keyof PatientEditableFieldSchema,
              value.newValue === null ? undefined : value.newValue
            );
            form.setError(key as keyof PatientEditableFieldSchema, {
              type: 'historyChange'
            });
          }
        });
      });
    } else {
      form.clearErrors();
    }
  }, [difference, form]);

  const { mutate: addRoomChat } = useMutatePostAddRoomChat();
  const queryClient = useQueryClient();

  // unmount
  React.useEffect(() => {
    return () => {
      form.reset();
    };
  }, []);

  //@todo Loading UI작업 하기
  if (isLoadingGlobalState) return <Skeleton className='w-full h-full' />;

  // 전원환자 이면 전원현황 필드 보여주기
  const isTransferRequestPatient =
    !disabled && !!form.getValues('transferRequestId');
  // transferRequestStatusCodeId 18 확정 20 취소 이거나 transferPatientId 가 있으면 전원환자이므로 pointer-events-none 처리

  // transferPatientId가 null이거나  transferConfirmHospitalId와 patient.hospitalId가  같으면 pointer-events-auto
  const isEditableTransferRequestPatient =
    !form.getValues('transferRequestId') ||
    form.getValues('transferConfirmHospitalId') ===
      form.getValues('hospitalId');

  const isDisabledForm = disabled
    ? disabled
    : !isEditableTransferRequestPatient;

  const isShowButtonTransfer = defaultValues.referrerId?.startsWith('119_');

  const handleAddRoomChat = () => {
    const formattedTimeZone = formatDateTimeYMDHM(
      defaultValues.referrerDt || Date.now()
    );

    const transferPatientName = defaultValues?.name ?? '';
    // 전원의뢰 채팅방 roomName 생성
    const roomName = `${formattedTimeZone}-${transferPatientName}`;
    addRoomChat(
      {
        roomName: roomName,
        roomType: 'NORMAL',
        chatScope: 'EXTERNAL',
        transferPatientId: defaultValues.transferPatientId ?? ''
        //INTERNAL → 2. 내부
        //EXTERNAL → 3. 외부, default EXTERNAL
      },
      {
        onSuccess: (data) => {
          const responseData = data as ResponseChatRoom;
          const hasRoom = chatRoomStoreMethods.getRoomById(
            responseData.result.chatRoom.roomId
          );
          if (hasRoom) {
            handleOpenRoom(responseData.result.chatRoom.roomId);
            return;
          }
          const infoUserCreateRoom =
            responseData.result.chatRoom.members[0] || null;
          const supabaseChatMemberList: SupabaseChatMemberList = [];
          if (infoUserCreateRoom) {
            supabaseChatMemberList.push({
              room_id: responseData.result.chatRoom.roomId,
              mber_id: infoUserCreateRoom.mberId,
              status: CHAT_MEMBER_STATUS.ACTIVE,
              last_entry_time: null,
              first_entry_time: new Date().toISOString()
            });
          }
          const firstResgisterId = defaultValues?.firstResgisterId;
          if (firstResgisterId) {
            inviteMembers(
              {
                roomId: responseData.result.chatRoom.roomId,
                mberIdList: [firstResgisterId]
              },
              {
                onSuccess: (dataInvite: ChatMemberList) => {
                  dataInvite.forEach((member) => {
                    supabaseChatMemberList.push({
                      room_id: responseData.result.chatRoom.roomId,
                      mber_id: member.mberId,
                      status: CHAT_MEMBER_STATUS.ACTIVE,
                      last_entry_time: null,
                      first_entry_time: new Date().toISOString()
                    });
                  });
                  handleInsertSupabaseChatMember(
                    supabaseChatMemberList,
                    responseData.result.chatRoom.roomId,
                    dataInvite
                  );
                  handleOpenRoom(responseData.result.chatRoom.roomId);
                }
              }
            );
          } else {
            handleInsertSupabaseChatMember(
              supabaseChatMemberList,
              responseData.result.chatRoom.roomId,
              null
            );
            handleOpenRoom(responseData.result.chatRoom.roomId);
          }
        }
      }
    );
  };

  const handleInsertSupabaseChatMember = (
    supabaseChatMemberList: SupabaseChatMemberList,
    roomId: string,
    dataInvite: ChatMemberList | null
  ) => {
    insertSupabaseChatMember(supabaseChatMemberList, {
      onSuccess: () => {
        if (dataInvite && dataInvite.length > 0) {
          sendMessage(
            {
              roomId: roomId,
              message: `${dataInvite?.map((member) => member.mberNm).join(', ')}님이 초대되었습니다.`,
              messageType: CHAT_MESSAGE_TYPE.SYSTEM
            },
            {
              onSuccess: (data) => {
                const message = {
                  room_id: roomId,
                  msg_id: data.result.chatMessage.msgId,
                  sender_id: data.result.chatMessage.senderId,
                  msg_type: CHAT_MESSAGE_TYPE.SYSTEM,
                  created_at: data.result.chatMessage.createdAt
                };
                const validatedData = supabaseChatMessageSchema.parse(message);
                insertMessage(validatedData);
              }
            }
          );
        }
      }
    });
  };

  const handleOpenRoom = async (roomId: string) => {
    const targetRoom = await queryClient.fetchQuery({
      ...chatRoomQueryOption(roomId)
    });
    chatRoomStoreMethods.addRoom(targetRoom);
    chatRoomStoreMethods.setCurrentRoomId(targetRoom.roomId);
    setGlobalChatSheetOpen();
    closeGlobalDialog();
  };
  return (
    <Form {...form}>
      <form
        data-refer-code={defaultValues?.referCodeId?.toString() ?? ''}
        // data-refer-code={-1}
        className={cn(
          'grid grid-cols-2 gap-2',
          // @todo 참고코드 추가 후 주석 해제
          'data-[refer-code="-1"]:pointer-events-none',
          'data-[refer-code="-2"]:pointer-events-none'
        )}>
        <div className='col-span-2 pb-1'>
          <h4 className='dark:text-gray-300 text-sm font-bold '>인적사항</h4>
          <PatientBaseField
            globalState={globalState}
            control={form.control}
            disabled={isDisabledForm}
          />
        </div>
        {/* 의뢰정보 */}
        <div className='col-span-2 border-t border-t-[#706f6f]'>
          <h4 className='dark:text-gray-300 text-sm font-bold py-2'>
            의뢰정보
          </h4>
          <PatientReferField control={form.control} disabled={isDisabledForm} />
        </div>

        {/* 현재상태 / 추가정보 div로 감싸서 정렬 */}
        <div className='col-span-2 dark:text-gray-300 border-t dark:border-[#706f6f] border-b dark:border-b-[#706f6f]'>
          <div className='md:grid md:grid-cols-2 grid-cols-1 justify-center'>
            <div className='flex flex-col md:mr-8 mt-2'>
              <h4 className='dark:text-gray-300 text-sm font-bold py-1 mb-2'>
                현재상태
              </h4>
              <PatientStatusField
                control={form.control}
                disabled={isDisabledForm}
                globalState={globalState}
              />
            </div>
            <div className=' dark:text-gray-300  border-t dark:border-t-[#706f6f] md:border-none md:p-0 md:mt-0 mt-3 md:ml-[26px] flex flex-col'>
              <h4 className='dark:text-gray-300 text-sm font-bold py-1 mt-2 ml-[2px]'>
                추가정보
              </h4>
              <div>
                <PatientAdditionalField
                  control={form.control}
                  disabled={isDisabledForm}
                  globalState={globalState}
                />
              </div>
            </div>
          </div>
        </div>
      </form>

      <div className='flex justify-between'>
        <div>
          {isTransferRequestPatient && (
            <PatientTransferStatusField
              patient={defaultValues}
              options={globalState.get('responseTransferStatus')?.data ?? []}
              control={form.control}
              name='transferResponseStatusCodeId'
              dialogId={id}
              disabled={disabled}
            />
          )}
          {!disabled &&
            isShowButtonTransfer &&
            !isTransferRequestPatient &&
            !isPendingInviteMembers && (
              <Button
                className='mt-[2px] bg-red-900 text-white hover:bg-red-800 hover:text-white h-7'
                onClick={() => handleAddRoomChat()}>
                채팅연결
              </Button>
            )}
        </div>
        <div className='flex gap-2 items-center'>
          {isTransferRequestPatient && (
            <div className='flex items-center gap-1'>
              <CircleAlert className='w-6 h-6 max-w-6 text-white bg-red-900 border-2 border-red-900 rounded-full' />
              <span className='text-sm w-full'>
                확정 이후 수정이 가능합니다.
              </span>
            </div>
          )}
          {/* 우선 주석처리 하기로 함 배포 이후 다음에 주석 풀기 */}
          {/* <Button
            variant='destructive'
            className='bg-black w-12 h-8 hover:bg-[#282828]'
            size='sm'
            type='button'
            onClick={() => {
              if (!defaultValues.id) return;
              openGlobalAlertDialog(DeleteCaution, {
                alertContentProps: {
                  className:
                    'p-4 max-w-3xl h-[180px] dark:bg-white/80 [&>button]:opacity-0 '
                },
                patientId: defaultValues.id
              });
            }}>
            삭제 */}
          {!disabled && (
            <GlobalDialogCloseButton
              className='ml-auto [&_button]:bg-red-900 [&_button]:hover:bg-red-800'
              buttonText='저장'
            />
          )}
        </div>
      </div>
    </Form>
  );
};
