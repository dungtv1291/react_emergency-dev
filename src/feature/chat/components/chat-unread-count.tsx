import { cn } from '@/lib/utils';

interface ChatUnreadCountProps extends React.HTMLAttributes<HTMLDivElement> {
  count: number;
}

export const ChatUnreadCount: React.FC<ChatUnreadCountProps> = ({
  count,
  className,
  ...props
}) => {

  return (
    <div className='min-w-4 h-4 px-1 rounded-full bg-[#006BDB] flex items-center justify-center flex-shrink-0'>
      <span
        className={cn(
          'text-xs',
          className
        )}
        {...props}>
        {count}
      </span>
    </div>
  );
};
