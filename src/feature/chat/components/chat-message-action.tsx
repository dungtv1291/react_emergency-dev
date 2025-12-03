import { Button } from '@/components/ui/button';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger
} from '@/components/ui/dropdown-menu';
import { cn } from '@/lib/utils';
import { Ellipsis, LogOut } from 'lucide-react';
import { useMutateLeaveRoom } from '../hooks/use-mutate-leave-room';
import { ChatRoom } from '../schema/chat-room-schema';
import { openGlobalAlertDialog } from '@/global-state/store/use-glabal-alert-dialog';
import { AlertChatRoomExitConfirm } from './alert/alert-chat-room-exit-confirm';

interface ChatMessageActionProps extends React.HTMLAttributes<HTMLDivElement> {
  chatRoom: ChatRoom;
}
export const ChatMessageAction = ({
  chatRoom,
  className,
  ...props
}: ChatMessageActionProps) => {

  const { handleLeaveRoom } = useMutateLeaveRoom();

  const handleShowConfirm = () => {
    openGlobalAlertDialog(AlertChatRoomExitConfirm, {
      onConfirm: () => {
        handleLeaveRoom(chatRoom)
      },
      alertContentProps: {
        className: 'max-w-[300px] dark:bg-[#262626] border '
      }
    });
  };

  return (
    <div
      className={cn(
        'absolute right-4 inset-y-0 my-auto flex items-center transition-opacity duration-200',
        'opacity-0 group-hover/chat-message:opacity-100',
        'pointer-events-none group-hover/chat-message:pointer-events-auto',
        'bg-gradient-to-l from-50% from-muted',
        className
      )}
      {...props}>
      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <Button
            variant='ghost'
            size='icon'
            className='pointer-events-auto rounded-full bg-[#151515] hover:bg-[#353535]'>
            <Ellipsis />
          </Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent>
          <DropdownMenuItem onClick={handleShowConfirm}>
            <LogOut />
            나가기
          </DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>
    </div>
  );
};
