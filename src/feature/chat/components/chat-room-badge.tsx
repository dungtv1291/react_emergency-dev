import { cn } from '@/lib/utils';
import React from 'react';

interface ChatRoomBadgeProps extends React.HTMLAttributes<HTMLDivElement> {
  count: number;
}

export const ChatRoomBadge: React.FC<ChatRoomBadgeProps> = ({
  count,
  className,
  ...props
}) => {
  return (
    <div
      className={cn(
        'flex items-center justify-center px-2 py-1 text-xs font-medium rounded-full bg-gray-100 text-gray-600',
        className
      )}
      {...props}>
      {count}명
    </div>
  );
};
