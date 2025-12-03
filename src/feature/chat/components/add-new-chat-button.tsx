import { cn } from '@/lib/utils';
import FormAddNewChat from '../dialog/add-room-chat';
import { openGlobalDialog } from '@/global-state/store/use-global-dialog-store';

interface AddNewChatButtonProps {
  isExpanded: boolean;
}

export const AddNewChatButton: React.FC<AddNewChatButtonProps> = ({
  isExpanded
}) => {
  return (
    <div
      className={cn(
        'flex items-center ml-[2px] gap-2 py-2 cursor-pointer rounded-sm relative hover:bg-black hover:bg-opacity-20',
        isExpanded ? 'pl-10 pr-7' : 'h-14 pl-[23px]'
      )}
      onClick={() => {
        openGlobalDialog(FormAddNewChat, {
          dialogContentProps: {
            className:
              'max-h-[92dvh] flex flex-col gap-2 overflow-auto max-w-[400px] p-4'
          }
        });
      }}>
      <span
        className={cn(
          'font-bold relative flex shrink-0 -mx-[22px] mr-1 rounded-full h-9 w-9 bg-[#4C4D4F] text-[#777777] items-center justify-center'
        )}>
        +
      </span>
      <span className='text-[#969696]'>새로운 채팅 추가하기</span>
    </div>
  );
};
