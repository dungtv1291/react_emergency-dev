import { Badge } from '@/components/ui/badge';
import { cn } from '@/lib/utils';
import { cva } from 'class-variance-authority';
import { HTMLAttributes, PropsWithChildren } from 'react';
interface AvailableTimeBadgeProps extends PropsWithChildren {
  variant: 'allTime' | 'regularTime' | 'irregularTime';
  children: React.ReactNode;
}
const badgeVariants = cva(
  'focus:ring-0 transition-none focus:ring-offset-0  whitespace-nowrap focus:ring-primary-foreground h-6 justify-center dark:bg-[#3B3B3D] rounded-sm min-w-[85px]',
  {
    variants: {
      variant: {
        allTime:
          'bg-primary text-primary-foreground hover:bg-primary dark:text-[#FF889B] w-24 h-[24px] text-[14px]',
        regularTime: 'hover:bg-amber-400 bg-amber-400 dark:text-[#419EFF] w-24 h-[24px] text-[14px]',
        irregularTime:
          'bg-destructive text-destructive-foreground hover:bg-destructive dark:text-[#FFC84D] w-24 h-[24px] text-[14px]'
      }
    }
  }
);

export const AvailableTimeBadge = ({
  children,
  variant,
  className,
  ...props
}: AvailableTimeBadgeProps & HTMLAttributes<HTMLDivElement>) => {
  return (
    <Badge className={cn(badgeVariants({ variant }), className)} {...props}>
      {children}
    </Badge>
  );
};
