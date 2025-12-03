import { ChatRoom } from '../schema/chat-room-schema';

interface TransferToastProps {
  room: ChatRoom;
}
export const TransferToast = ({ room }: TransferToastProps) => {
  return (
    <div className='flex items-center gap-3'>
      <span className='text-2xl'>💬</span>
      <div className='flex flex-col mb-1'>
        <span className='text-base font-bold'> {`${room.roomName}에서`} </span>
        <span className='text-[#969696] font-bold text-base leading-3'>
          {' '}
          메시지가 도착했습니다{' '}
        </span>
      </div>
    </div>
  );
};
