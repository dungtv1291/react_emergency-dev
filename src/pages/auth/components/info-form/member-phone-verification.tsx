import { Button } from '@/components/ui/button';
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage
} from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { useCountingTimer } from '@/hooks/use-counting-timer';
import { cn } from '@/lib/utils';
import { usePhoneCertificationForm } from '@/pages/auth/hooks/use-phone-certification-form';
import { usePhoneVerificationForm } from '@/pages/auth/hooks/use-phone-verification-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { Check, LoaderCircle } from 'lucide-react';
import React from 'react';
import { useForm } from 'react-hook-form';
import {
  signupPhoneVerificationFormSchema,
  SignupPhoneVerificationFormSchema
} from '../../schema/signup-phone-verification-form-schema';
import { GlobalDialogProps } from '@/global-state/types/global-dialog';
import { closeGlobalDialog } from '@/global-state/store/use-global-dialog-store';
import { AUTH_PURPOSE } from '../../const/const-auth';

interface FormMemberPhoneVerificationProps extends GlobalDialogProps {
  id: string;
  onVerificationSuccess: (phoneNumber: string) => void;
}

export const FormMemberPhoneVerification = ({
  id,
  onVerificationSuccess
}: FormMemberPhoneVerificationProps) => {
  const [isVerificationSent, setIsVerificationSent] = React.useState(false);
  // library
  const form = useForm<SignupPhoneVerificationFormSchema>({
    resolver: zodResolver(signupPhoneVerificationFormSchema),
    mode: 'onBlur'
  });
  
  const onSubmit = () => {
    onVerificationSuccess(form.getValues('phoneNumber'));
    closeGlobalDialog(id);
  };

  // custom hook
  const { isTimeRunning, stopTimer, resetTimer, formatTime } = useCountingTimer(
    {
      initialTime: 180,
      onExpire: () => {
        setIsVerificationSent(false);
        form.resetField('verificationCode');
        form.setError('verificationCode', {
          type: 'custom',
          message: `유효시간이 만료됐어요.인증번호를 다시 보내주세요.`
        });
      }
    }
  );

  // tanstack mutation
  // 휴대폰 인증
  const { handleSendVerificationCode, isSendSuccess, isSendLoading, smsId } =
    usePhoneVerificationForm({
      form,
      onVerificationSuccess: () => {
        setIsVerificationSent(true);
        resetTimer();
      }
    });

  // 문자인증
  const { handleVerifyCode, checkIsSuccess, isCheckLoading } =
    usePhoneCertificationForm({
      form,
      smsId,
      onCodeVerifySuccess: () => stopTimer()
    });

  React.useEffect(() => {
    return () => {
      form.reset();
    };
  }, []);
  return (
    <Form {...form}>
      <div className='text-center text-xl'>휴대폰 인증</div>
      <div className='text-center text-[12px] text-[#777777]'>
        원활한 서비스 이용을 위한 휴대폰 인증을 해주세요
      </div>
      <form onSubmit={(e) => e.preventDefault()} className='space-y-3.5'>
        <FormField
          control={form.control}
          name='phoneNumber'
          render={({ field }) => (
            <FormItem className='relative'>
              <FormLabel
                className={cn(
                  'ml-1 transition-colors',
                  form.getFieldState('phoneNumber').error &&
                  'text-red-600'
                )}>
                휴대폰 번호
              </FormLabel>
              <FormControl>
                <div className='flex gap-2 relative'>
                  <Input
                    className='bg-[#2e2e2f] shadow-[inset_0px_2px_3px_#00000029,0px_0px_2px_#ffffff14] phone-input placeholder:text-sm'
                    {...field}
                    placeholder='-를 제외한 번호만 입력'
                    disabled={isSendLoading}
                  />
                  <Button
                    type='button'
                    className='bg-transparent font-normal shadow-none border-none dark:text-gray-200 absolute right-0 hover:bg-transparent 
                   border border-transparent transition-all send-button'
                    onClick={() => handleSendVerificationCode(AUTH_PURPOSE.ADMIN_LOGIN)}
                    disabled={isSendLoading}>
                    {isSendLoading ? (
                      <LoaderCircle className='mr-2 h-4 w-4 animate-spin' />
                    ) : isSendSuccess ? (
                      '재전송'
                    ) : (
                      '인증번호 발송'
                    )}
                  </Button>
                </div>
              </FormControl>
              <FormMessage className='text-xs text-red-600 ml-1' />
            </FormItem>
          )}
        />
        <FormField
          control={form.control}
          name='verificationCode'
          render={({ field }) => {
            return (
              <FormItem>
                <FormLabel
                  className={cn(
                    'ml-1 transition-colors',
                    form.getFieldState('verificationCode').error &&
                    'text-red-600'
                  )}>
                  인증번호
                </FormLabel>
                <FormControl>
                  <div className='flex gap-2 relative [&_p]:mt-0'>
                    <Input
                      {...field}
                      placeholder='인증번호 6자리 입력'
                      className='bg-[#2e2e2f] shadow-[inset_0px_2px_3px_#00000029,0px_0px_2px_#ffffff14] dark:text-gray-200 placeholder:text-sm phone-input'
                      disabled={isCheckLoading || !isVerificationSent}
                    />
                    <Button
                      type='button'
                      onClick={handleVerifyCode}
                      disabled={isCheckLoading || !isVerificationSent}
                      className='absolute right-1 top-1/2 -translate-y-1/2 h-8 text-sm w-14 px-0 py-0 dark:text-gray-200 bg-transparent hover:bg-transparent flex items-center justify-center send-button'>
                      {isCheckLoading ? (
                        <LoaderCircle className='mr-2 h-4 w-4 animate-spin' />
                      ) : (
                        '확인'
                      )}
                      {checkIsSuccess && <Check className='w-2 h-2' />}
                    </Button>

                    {isTimeRunning && (
                      <div className='absolute right-14 top-2 text-sm text-muted-foreground'>
                        {formatTime()}
                      </div>
                    )}
                  </div>
                </FormControl>
                <FormMessage className='whitespace-pre-line text-red-600 ml-1' />
                {checkIsSuccess && (
                  <p className='text-sm dark:text-gray-200 ml-1'>
                    인증되었습니다.
                  </p>
                )}
              </FormItem>
            );
          }}
        />
        <Button
          type='button'
          onClick={onSubmit}
          disabled={!checkIsSuccess || !isSendSuccess}
          className={cn(
            'text-white w-full',
            checkIsSuccess
              ? 'bg-[#8C1E22] font-bold hover:bg-[#6d1e20]'
              : 'bg-[#419EFF] font-bold',
            isSendSuccess ? 'opacity-100 disa' : 'opacity-30 bg-[#777777]'
          )}>
          {checkIsSuccess ? '인증완료' : '인증하기'}
        </Button>
      </form>
    </Form>
  );
};
