import { cn } from '@/lib/utils';
import { LucideIcon, MailX } from 'lucide-react';
import React from 'react';

interface EmptyChatRoomProps extends React.HTMLAttributes<HTMLDivElement> {
  title?: string;
  description?: string;
  icon?: LucideIcon;
}

export const EmptyChatRoom: React.FC<EmptyChatRoomProps> = ({
  title = '채팅방이 없습니다',
  description = '새로운 채팅을 시작해보세요',
  icon: Icon = MailX,
  className,
  ...props
}) => {
  return (
    <div
      className={cn(
        'flex flex-grow flex-col items-center justify-center py-8 space-y-6 text-gray-500',
        className
      )}
      {...props}>
      <Icon className='w-10 h-10' />
      <div className='flex flex-col items-center justify-center'>
        <p className='text-sm'>{title}</p>
        <p className='text-xs mt-1'>{description}</p>
      </div>
    </div>
  );
};
