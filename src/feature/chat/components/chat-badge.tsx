import { cn } from '@/lib/utils';

interface ChatBadgeProps extends React.HTMLAttributes<HTMLSpanElement> {
  badgeLabel: string | null;
}

export const ChatBadge: React.FC<ChatBadgeProps> = ({
  badgeLabel,
  className,
  ...props
}) => {
  return (
    <span
      className={cn('font-bold relative flex shrink-0 -mx-[22px] mr-1 rounded-full h-9 w-9 bg-[#419EFF] dark:text-gray-300 items-center justify-center', className)}
      {...props}>
      {badgeLabel}
    </span>
  );
};
