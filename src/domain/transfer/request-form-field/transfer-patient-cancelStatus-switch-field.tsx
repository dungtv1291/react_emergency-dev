import {
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage
} from '@/components/ui/form';
import { Switch } from '@/components/ui/switch';
import { cn } from '@/lib/utils';
import React from 'react';
import { Control, useFormContext } from 'react-hook-form';
import { _InputTransferRequestPatientSchema } from '../schema/transfer-request-patient-form-schema';

interface TransferPatientCancelStatusSwitchFieldProps {
  control: Control<_InputTransferRequestPatientSchema>;
}
export const TransferPatientCancelStatusSwitchField = ({
  control,
  ...props
}: TransferPatientCancelStatusSwitchFieldProps) => {
  const [isCancelStatus, setIsCancelStatus] = React.useState(false);

  const { getValues } = useFormContext<_InputTransferRequestPatientSchema>();
  const cancelStatus = getValues('cancelStatus');
  const transferPatientId = getValues('transferPatientId');
  React.useEffect(() => {
    setIsCancelStatus(cancelStatus);
  }, []);

  if (!transferPatientId) return null; // 등록모달일 경우 transferPatientId가 없음 수정일 경우 transferPatientId가 있음
  //전원취소 상태 -> cacnelStatus가 true일 경우 선택불가능
  return (
    <FormField
      control={control}
      name='cancelStatus'
      render={({ field }) => {
        return (
          <FormItem className={''} {...props}>
            <div className='flex items-center gap-4'>
              <FormControl>
                <Switch
                  disabled={isCancelStatus}
                  className={cn(
                    '[&:has([data-state=checked])>span]:bg-[#C10000]',
                    'data-[state=checked]:bg-[#BBBBBB]',
                    isCancelStatus && 'pointer-events-none'
                  )}
                  checked={field.value}
                  onCheckedChange={field.onChange}
                />
              </FormControl>
              <FormLabel className='text-'>전원취소</FormLabel>
              <FormMessage />
            </div>
          </FormItem>
        );
      }}
    />
  );
};
