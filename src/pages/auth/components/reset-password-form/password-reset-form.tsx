import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle
} from '@/components/ui/card';
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage
} from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger
} from '@/components/ui/tooltip';
import { useCountingTimer } from '@/hooks/use-counting-timer';
import { cn } from '@/lib/utils';
import { zodResolver } from '@hookform/resolvers/zod';
import { ArrowLeft, Check, LoaderCircle } from 'lucide-react';
import React from 'react';
import { useForm } from 'react-hook-form';
import { useAuthStep } from '../../hooks/use-auth-step';
import { usePasswordResetCertificationCode } from '../../hooks/use-password-reset-certification-code';
import { usePasswordResetFormSubmit } from '../../hooks/use-password-reset-form-submit';
import { usePasswordResetVerificationPhoneNumber } from '../../hooks/use-password-reset-verification-phone-number';
import {
  PasswordResetFormSchema,
  passwordResetFormSchema
} from '../../schema/password-reset-schema';
import { ResetPasswordField } from './reset-password-field';

export const PasswordResetForm = () => {
  const { onFallbackLoginStep } = useAuthStep();
  const form = useForm<PasswordResetFormSchema>({
    resolver: zodResolver(passwordResetFormSchema),

    defaultValues: {
      phoneNumber: '',
      verificationCode: '',
      password: '',
      confirmPassword: '',
      smsId: '',
      certifyCode: false
    }
  });
  // 휴대폰 문자인증 발송
  const {
    handleRequest,
    isRequestLoading,
    isRequestSuccess,
    setVerificationValue,
    smsId,
    setSmsId
  } = usePasswordResetVerificationPhoneNumber({
    form,
    onRequestSuccess: () => {
      setVerificationValue('');
      resetTimer();
    }
  });

  // 문자인증코드 확인
  const {
    handleVerifyCode,
    checkIsSuccess,
    isCheckLoading,
    setCertifyCodeValue
  } = usePasswordResetCertificationCode({
    form,
    onCodeVerifySuccess: () => {
      form.setValue('certifyCode', true);
      setVerificationValue('');
      setCertifyCodeValue('');
      setSmsId('');
      stopTimer();
    },
    smsId
  });
  const { handleSubmitResetPassword, isResetPasswordPending } =
    usePasswordResetFormSubmit();
  const { isTimeRunning, stopTimer, resetTimer, formatTime } = useCountingTimer(
    {
      initialTime: 180,
      onExpire: () => {
        form.resetField('verificationCode');
        form.resetField('smsId');
        // api 보낼 데이터들 reset
        setSmsId('');
        setVerificationValue('');
        setCertifyCodeValue('');
        form.setError('verificationCode', {
          type: 'custom',
          message: `유효시간이 만료됐어요.인증번호를 다시 보내주세요.`
        });
      }
    }
  );
  React.useEffect(() => {
    return () => {
      form.reset();
    };
  }, []);
  return (
    <TooltipProvider>
      <Card
        className='flex flex-col justify-center shadow-[0_3px_6px_#000000] border border-[#ffffff0a] bg-white/10  
    backdrop-blur-md rounded-xl p-8 py-8 w-[360px] space-y-5 dark:text-gray-200'>
        <CardHeader className='p-0 relative'>
          <Tooltip>
            <TooltipTrigger asChild>
              <Button
                onClick={onFallbackLoginStep}
                className='h-4 w-4 p-0 [&_svg]:size-5 flex justify-start absolute top-1.5 left-0 text-white/70 hover:dark:text-gray-200 hover:bg-transparent bg-transparent'>
                <ArrowLeft />
              </Button>
            </TooltipTrigger>
            <TooltipContent
              side='bottom'
              className='text-xs bg-black dark:text-gray-200 mt-2'>
              로그인 페이지로 이동
            </TooltipContent>
          </Tooltip>
          <CardTitle className='text-center'>
            <p className='text-[20px]'>비밀번호 재설정</p>
            <p className='text-[10px] text-[#777777] mt-2'>원활한 서비스 이용을 위한 휴대폰 인증을 해주세요</p>
          </CardTitle>
        </CardHeader>
        <CardContent className='p-0'>
          <Form {...form}>
            <form
              onSubmit={form.handleSubmit(handleSubmitResetPassword)}
              className='space-y-3.5 [&>div]:space-y-1'
              id='password-reset-form'
              autoComplete='off'>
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
                          onChange={(e) => {
                            setVerificationValue(e.target.value);
                            field.onChange(e);
                            form.setValue('certifyCode', false);
                          }}
                          placeholder='-를 제외한 번호만 입력'
                          disabled={isRequestLoading || isResetPasswordPending}
                          autoComplete='off'
                        />
                        <Button
                          type='button'
                          className='bg-transparent font-normal shadow-none border-none dark:text-gray-200 absolute right-0 hover:bg-transparent 
                        border border-transparent transition-all send-button'
                          onClick={handleRequest}
                          disabled={isRequestLoading}>
                          {isRequestLoading ? (
                            <LoaderCircle className='mr-2 h-4 w-4 animate-spin' />
                          ) : isRequestSuccess ? (
                            '재전송'
                          ) : (
                            '인증번호 발송'
                          )}
                        </Button>
                      </div>
                    </FormControl>
                    <FormMessage className='text-xs text-red-600' />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name='verificationCode'
                render={({ field }) => {
                  return (
                    <FormItem className='relative'>
                      <FormLabel
                        className={cn(
                          'ml-1 transition-colors',
                          form.getFieldState('verificationCode').error &&
                          'text-red-600'
                        )}>
                        인증번호
                      </FormLabel>
                      <FormControl>
                        <div className='flex gap-2 relative'>
                          <Input
                            {...field}
                            placeholder='인증번호 6자리 입력'
                            className='bg-[#2e2e2f] shadow-[inset_0px_2px_3px_#00000029,0px_0px_2px_#ffffff14] dark:text-gray-200 placeholder:text-sm phone-input'
                            disabled={isCheckLoading || isResetPasswordPending}
                            onChange={(e) => {
                              setCertifyCodeValue(e.target.value);
                              field.onChange(e);
                              form.setValue('certifyCode', false);
                            }}
                            autoComplete='one-time-code'
                          />
                          <Button
                            type='button'
                            onClick={handleVerifyCode}
                            disabled={isCheckLoading || isResetPasswordPending}
                            className='absolute right-1 top-1/2 -translate-y-1/2 h-8 text-sm w-14 px-0 py-0 dark:text-gray-200 bg-transparent hover:bg-transparent flex items-center justify-center send-button'>
                            {isCheckLoading ? (
                              <LoaderCircle className='mr-2 h-4 w-4 animate-spin' />
                            ) : (
                              '확인'
                            )}
                            {form.getValues('certifyCode') && (
                              <Check className='w-2 h-2' />
                            )}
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

              <ResetPasswordField
                disabled={isResetPasswordPending}
                form={form}
                name='password'
                label='새로운 비밀번호'
                placeholder='대문자 포함 영문, 숫자, 특수문자 8자리'
                inputProps={{ autoComplete: 'new-password' }}
              />
              <ResetPasswordField
                disabled={isResetPasswordPending}
                form={form}
                name='confirmPassword'
                label='새로운 비밀번호 확인'
                placeholder='대문자 포함 영문, 숫자, 특수문자 8자리'
                inputProps={{ autoComplete: 'new-password-confirm' }}
              />
            </form>
          </Form>
        </CardContent>
        <CardFooter className='p-0'>
          {/* <Button
            onClick={onFallbackLoginStep}
            variant='outline'
            className='w-full'>
            뒤로가기(로그인)
          </Button> */}
          <Button
            className='w-full'
            disabled={isResetPasswordPending}
            type='submit'
            form='password-reset-form'
            variant='destructive'>
            변경하기
          </Button>
        </CardFooter>
      </Card>
    </TooltipProvider>
  );
};
