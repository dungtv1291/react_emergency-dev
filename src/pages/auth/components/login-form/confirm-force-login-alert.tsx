import { Button } from '@/components/ui/button';
import { closeGlobalAlertDialog } from '@/global-state/store/use-glabal-alert-dialog';
import { GlobalAlertDialogProps } from '@/global-state/types/global-alert-dialog';
import { UseFormReturn } from 'react-hook-form';
import { SignInRequestSchema } from '../../schema/signin-schema';

interface ConfirmForceLginAlertProps extends GlobalAlertDialogProps {
  form: UseFormReturn<SignInRequestSchema>;
  onForceLogin: (data: SignInRequestSchema) => void;
  isPending: boolean;
}

export const ConfirmForceLoginAlert = ({
  id,
  form,
  onForceLogin,
  isPending
}: ConfirmForceLginAlertProps) => {
  return (
    <div className='flex flex-col items-center gap-3'>
      <img
        src='/patient/images/user-lock.png'
        alt='전원 요청한 이미지'
        className='w-24'
      />
      {/* <Folder size={48} className='text-yellow-400' /> */}
      <h4 className='text-md font-bold text-[#FFC84D]'>
        이미 로그인된 기기가 있습니다.
      </h4>
      <div className='flex flex-col gap-1 text-center text-sm'>
        강제 로그인 하시겠습니까?
      </div>
      <div className='flex gap-2 mt-3'>
        <Button
          className='h-10'
          variant={'destructive'}
          disabled={isPending}
          onClick={() => {
            onForceLogin({ ...form.getValues(), forceLogin: true });
          }}>
          로그인
        </Button>

        <Button
          className='bg-[#666666] h-10  hover:bg-[#969696]'
          variant={'secondary'}
          disabled={isPending}
          onClick={() => {
            closeGlobalAlertDialog(id);
          }}>
          취소
        </Button>
      </div>
    </div>
  );
};
