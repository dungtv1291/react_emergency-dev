import { closeGlobalDialog } from '@/global-state/store/use-global-dialog-store';
import { cn } from '@/lib/utils';
import React from 'react';
import { Button, ButtonProps } from '../ui/button';
interface GlobalDialogCloseProps extends ButtonProps {
  children?: React.ReactNode;
  buttonText?: string;
}
export const GlobalDialogCloseButton = ({
  children,
  className,
  buttonText = '닫기',
  variant,
  id,
  ...props
}: GlobalDialogCloseProps) => {
  return (
    <div
      className={cn(
        'flex items-center',
        '[&_button]:w-12 [&_button]:h-8',
        className
      )}>
      <Button
        type='button'
        {...props}
        variant={variant ? variant : 'secondary'}
        onClick={() => closeGlobalDialog(id)}>
        {buttonText}
      </Button>
      {children}
    </div>
  );
};
