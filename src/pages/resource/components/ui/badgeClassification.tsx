import { Badge } from '@/components/ui/badge';
import { cn } from '@/lib/utils';
import { cva } from 'class-variance-authority';
import { HTMLAttributes, PropsWithChildren } from 'react';
import { RESOURCE_CLASSIFICATION } from '@/domain/const/constant';
interface BadgeClassificationProps extends PropsWithChildren {
  variant: keyof typeof RESOURCE_CLASSIFICATION;
  children: React.ReactNode;
}
const badgeClassificationVariants = cva(
  'bg-transparent whitespace-nowrap h-[24px] justify-center rounded-sm w-[150px] border hover:bg-transparent',
  {
    variants: {
      variant: {
        ACCEPTABLE:
          'text-[#419EFF] border-[#419EFF] ',
        EMERGENCY_TREATMENT_ONLY: 'text-[#FEC84D] border-[#FEC84D] ',
        BYPASS_REQUIRED: 'text-[#FF889B] border-[#FF889B]',
      }
    }
  }
);

export const BadgeClassification = ({
  children,
  variant,
  className,
  ...props
}: BadgeClassificationProps & HTMLAttributes<HTMLDivElement>) => {
  return (
    <Badge className={cn(badgeClassificationVariants({ variant }), className)} {...props}>
      {children}
    </Badge>
  );
};
