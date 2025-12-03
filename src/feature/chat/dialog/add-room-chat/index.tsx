import { useEffect, useMemo, useRef, useState } from 'react';
import { Search } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import AffiliationThisHospital from './affiliation-this-hospital';
import OtherHospitals from './other-hospitals';
import ListSelectedUsers from './list-selected-users';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import {
  MemberSchema,
  DepartmentSchema,
  chatMemberInvitationResponseSchema,
  ChatMemberInvitationResponseSchema,
  ChatMemberInvitationSchema
} from '@/feature/chat/schema/chat-member-invitation-schema';
import { ROOM_SCOPE } from '../../const/const-chat-room';
import {
  Form,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
  FormControl
} from '@/components/ui/form';
import { useFetchChatEnableInvitationMemberByRoomType } from '../../state/query/use-fetch-chat-enable-invitation-member-byRoomType';
import { AUTH_TOKEN_SESSION_STORAGE } from '@/utils/auth-storage-utils';
import { isExpandedDepartment } from '../../utils/add-room-chat';
import { useMutatePostAddRoomChat } from '../../state/mutate/use-mutate-post-add-room-chat';
import { z } from 'zod';
import { useMutatePostServerInviteMembers } from '../../state/mutate/use-mutate-post-server-invite-members';
import { ResponseChatRoom } from '../../schema/chat-room-schema';
import { closeGlobalDialog } from '@/global-state/store/use-global-dialog-store';
import { chatRoomStoreMethods } from '../../state/store/use-chat-room-store';
import { useChatSidebarStore } from '../../state/store/use-chat-sidebar-store';
import { setGlobalChatSheetOpen } from '../../state/store/use-chat-sheet-store';
import { chatRoomQueryOption } from '../../state/query/options/fetch-chat-room-option';
import { useQueryClient } from '@tanstack/react-query';
import { Skeleton } from '@/components/ui/skeleton';
import { useMutateInsertSupabaseChatMember } from '../../state/mutate/use-mutate-insert-supabase-chat-member';
import { CHAT_MEMBER_STATUS } from '../../const/const-chat-member';
import { SupabaseChatMemberList } from '@/feature/chat/schema/supabase-chat-member-schema';
import { CHAT_MESSAGE_TYPE } from '../../const/const-chat-message';
import { useMutatePostServerSendChatMessage } from '../../state/mutate/use-mutate-post-server-send-chat-message';
import { useMutateInsertSupabaseSendChatMessage } from '../../state/mutate/use-mutate-insert-supabase-send-chat-message';
import { supabaseChatMessageSchema } from '@/feature/chat/schema/supabase-chat-message-schema';
import { ChatMemberList } from '@/feature/chat/schema/chat-member-schema';

type SelectedMemberType = MemberSchema & {
  hospitalName: string;
  departmentName: string;
};

type TabType = 'CURRENT_PARTNERS' | 'INVITE_PARTNERS';
type ChildrenType = keyof typeof ROOM_SCOPE;

export default function FormAddNewChat() {
  const queryClient = useQueryClient();
  const { close: closeSidebar } = useChatSidebarStore();
  const { mutate: addRoomChat, isPending: isPendingAddRoomChat } =
    useMutatePostAddRoomChat();
  const { mutate: inviteMembers, isPending: isPendingInviteMembers } =
    useMutatePostServerInviteMembers();
  const {
    data,
    isLoading: isLoadingGetInvitationMember,
    isError
  } = useFetchChatEnableInvitationMemberByRoomType('NORMAL');
  const { mutate: insertSupabaseChatMember } =
    useMutateInsertSupabaseChatMember();
  const { mutate: sendMessage } = useMutatePostServerSendChatMessage();
  const { mutate: insertMessage } = useMutateInsertSupabaseSendChatMessage();
  const [activeTab, setActiveTab] = useState<{
    tab: TabType;
    children: ChildrenType;
  }>({
    tab: 'INVITE_PARTNERS',
    children: 'INTERNAL'
  });

  const hospitalsOriginal = useRef<ChatMemberInvitationResponseSchema>([]);
  const [hospitals, setHospitals] =
    useState<ChatMemberInvitationResponseSchema>([]);

  const [expandedDepartment, setExpandedDepartment] = useState<
    {
      hospitalId: string;
      departmentId: string;
    }[]
  >([]);

  const [searchQuery, setSearchQuery] = useState<string>('');

  useEffect(() => {
    if (data && !isError) {
      try {
        hospitalsOriginal.current =
          chatMemberInvitationResponseSchema.parse(data);
        setHospitals(hospitalsOriginal.current);
      } catch (e) {
        setHospitals([]);
      }
    } else if (isError) {
      setHospitals([]);
    }
    setExpandedDepartment([]);
  }, [data, isError]);

  const form = useForm<{ roomName: string }>({
    resolver: zodResolver(
      z.object({
        roomName: z.string().min(1, '방 이름을 입력해주세요.')
      })
    ),
    defaultValues: {
      roomName: ''
    }
  });

  useEffect(() => {
    resetSearchQuery();
  }, [activeTab]);

  // Search state
  // Selected users state
  const [selectedUsers, setSelectedUsers] = useState<SelectedMemberType[]>([]);
  // Hospitals state

  // Memoize main and other hospitals for performance
  const hospitalMain = useMemo<ChatMemberInvitationSchema | null>(
    () =>
      hospitals.find(
        (hospital) =>
          hospital.hospitalId ===
          AUTH_TOKEN_SESSION_STORAGE.getUserInfo()?.hospitalId
      ) || null,
    [hospitals]
  );
  const otherHospital = useMemo<ChatMemberInvitationSchema[]>(
    () =>
      hospitals.filter(
        (hospital) =>
          hospital.hospitalId !==
          AUTH_TOKEN_SESSION_STORAGE.getUserInfo()?.hospitalId
      ),
    [hospitals]
  );

  // Toggle department expand/collapse
  const toggleDepartment = (hospitalId: string, departmentId: string) => {
    setExpandedDepartment((prev) => {
      const isExpanded = isExpandedDepartment(hospitalId, departmentId, prev);
      return isExpanded
        ? prev.filter(
            (item) =>
              item.hospitalId !== hospitalId ||
              item.departmentId !== departmentId
          )
        : [...prev, { hospitalId, departmentId }];
    });
  };
  const resetSearchQuery = () => {
    setSearchQuery('');
  };

  // Add user to selection (prevent duplicates)
  const addUser = (memberSelected: SelectedMemberType) => {
    setSelectedUsers((prev) =>
      prev.some((member) => member.mberId === memberSelected.mberId)
        ? prev
        : [...prev, memberSelected]
    );
  };

  // Remove user from selection
  const removeUser = (mberId: string) => {
    setSelectedUsers((prev) =>
      prev.filter((member) => member.mberId !== mberId)
    );
  };

  // Filter hospitals/departments/users by search query
  useEffect(() => {
    if (!searchQuery) {
      setHospitals(hospitalsOriginal.current);
      return;
    }

    const lowerQuery = searchQuery.toLowerCase();
    const filteredHospitals = hospitalsOriginal.current.map((hospital) => {
      const filteredDepartments = hospital.departments
        .map((department) => {
          const isMatchDepartment = department.departmentName.toLowerCase().includes(lowerQuery);
          const filteredUsers = department.members.filter(
            (member) =>
              member.mberNm && member.mberNm.toLowerCase().includes(lowerQuery)
          );
          return filteredUsers.length > 0 || isMatchDepartment
            ? { ...department, isExpanded: true, members: isMatchDepartment ? department.members : filteredUsers }
            : null;
        })
        .filter(Boolean) as DepartmentSchema[];
      return { ...hospital, departments: filteredDepartments };
    });
    setHospitals(filteredHospitals);
  }, [searchQuery]);

  const onSubmit = (data: { roomName: string }) => {
    addRoomChat(
      {
        roomName: data.roomName,
        roomType: 'NORMAL',
        chatScope: activeTab.children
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
          if (selectedUsers.length > 0) {
            inviteMembers(
              {
                roomId: responseData.result.chatRoom.roomId,
                mberIdList: selectedUsers.map((user) => user.mberId)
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
    closeSidebar();
    closeGlobalDialog();
  };

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)}>
        <div className='text-[16px] font-bold mb-3'>채팅방 정보</div>
        <FormField
          name={'roomName'}
          control={form.control}
          render={({ field }) => (
            <FormItem className=''>
              <FormLabel className='whitespace-nowrap w-20 dark:text-gray-300'>
                방 제목
              </FormLabel>
              <FormControl>
                <Input
                  {...field}
                  className='bg-[#252526] shadow-[inset_0px_2px_3px_#00000029,0px_0px_2px_#FFFFFF14] w-full'
                  placeholder='화상회의 응급실'
                />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <div className='flex mt-4'>
          <button
            onClick={(e) => {
              e.preventDefault();
              setActiveTab({ tab: 'CURRENT_PARTNERS', children: 'INTERNAL' });
            }}
            className={`flex-1 py-2 px-4 text-[14px] border-t-2 border-b-2 ${
              activeTab.tab === 'CURRENT_PARTNERS'
                ? 'border-[#444444] text-white'
                : 'border-[#39393D] text-[#777777]'
            }`}>
            현재 대화인원
          </button>
          <button
            onClick={(e) => {
              e.preventDefault();
              setActiveTab({ tab: 'INVITE_PARTNERS', children: 'INTERNAL' });
            }}
            className={`flex-1 py-2 px-4 text-[14px] border-t-2 border-b-2 ${
              activeTab.tab === 'INVITE_PARTNERS'
                ? 'border-[#444444] text-white'
                : 'border-[#39393D] text-[#777777]'
            }`}>
            대화상대 초대
          </button>
        </div>

        <div className='mt-4 flex items-center justify-between'>
          <div className='flex text-nowrap'>
            <button
              onClick={(e) => {
                e.preventDefault();
                setActiveTab({ tab: activeTab.tab, children: 'INTERNAL' });
              }}
              className={`flex-1 px-4 text-[14px] ${
                activeTab.children === 'INTERNAL'
                  ? ' text-white'
                  : ' text-[#777777]'
              }`}>
              본원소속
            </button>
            <div className='w-[1px] h-4 bg-[#777777] mt-1' />
            <button
              onClick={(e) => {
                e.preventDefault();
                setActiveTab({ tab: activeTab.tab, children: 'EXTERNAL' });
              }}
              className={`flex-1 px-4 text-[14px] ${
                activeTab.children === 'EXTERNAL'
                  ? ' text-white'
                  : ' text-[#777777]'
              }`}>
              타병원
            </button>
          </div>
          <div className='relative w-[150px]'>
            <div className='absolute left-2 top-1.5 transform-translate-y-1/2'>
              <Search size={18} className='dark:text-[#969696]' />
            </div>
            <Input
              className=' h-8 pl-8 bg-search-toolbar shadow-search-shadow'
              placeholder='Search...'
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>
        </div>

        {/* Content */}
        <div className='h-[250px] max-h-[250px] bg-[#282A2C] rounded-md p-3 overflow-y-auto mt-4 custom-scrollbar custom-scrollbar-thin'>
          {isLoadingGetInvitationMember ? (
            <div className='flex flex-col gap-2'>
              <Skeleton className='h-8 w-40' />
              <Skeleton className='h-8 w-80' />
              <Skeleton className='h-8 w-full' />
              <Skeleton className='h-8 w-60' />
            </div>
          ) : activeTab.children === 'INTERNAL' ? (
            <AffiliationThisHospital
              data={activeTab.tab === 'CURRENT_PARTNERS' ? null : hospitalMain}
              toggleDepartment={toggleDepartment}
              expandedDepartment={
                activeTab.tab === 'CURRENT_PARTNERS' ? [] : expandedDepartment
              }
              addUser={addUser}
            />
          ) : (
            <OtherHospitals
              data={activeTab.tab === 'CURRENT_PARTNERS' ? [] : otherHospital}
              expandedDepartment={
                activeTab.tab === 'CURRENT_PARTNERS' ? [] : expandedDepartment
              }
              addUser={addUser}
              toggleDepartment={toggleDepartment}
              searchQuery={searchQuery}
              resetSearchQuery={resetSearchQuery}
            />
          )}
        </div>

        {/* Selected Users Section */}
        <h3 className='text-sm font-medium mb-3 mt-4'>선택됨</h3>
        <ListSelectedUsers data={selectedUsers} removeUser={removeUser} />
        <Button
          variant='destructive'
          size='sm'
          className='float-right mt-4'
          disabled={isPendingAddRoomChat || isPendingInviteMembers}
          onClick={form.handleSubmit(onSubmit)}>
          선택 완료
        </Button>
      </form>
    </Form>
  );
}
