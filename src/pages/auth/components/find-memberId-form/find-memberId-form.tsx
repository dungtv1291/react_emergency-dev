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
import { useFindMemberIdCertificationCode } from '../../hooks/use-find-memberId-certification-code';
import { useFindMemberIdForm } from '../../hooks/use-find-memberId-form';
import { useFindMemberIdPhoneVerification } from '../../hooks/use-find-memberId-phone-verification';
import {
  findMemberIdFormSchema,
  FindMemberIdFormSchema
} from '../../schema/find-memberId-form-schema';

export const FindMemberIdForm = () => {
  const { onFallbackLoginStep } = useAuthStep();
  const form = useForm<FindMemberIdFormSchema>({
    resolver: zodResolver(findMemberIdFormSchema),
    defaultValues: {
      phoneNumber: '',
      verificationCode: '',
      smsId: '',
      confirmVerificationCode: false,
      confirmCodeId: false
    }
  });
  const {
    memberId,
    setMemberId,
    setEnableQueryOfPhoneNumber,
    handleResetQueryOfPhoneNumber,
    isSuccessFetchMemberId,
    isLoadingFetchMemberId
  } = useFindMemberIdForm({ form });
  const {
    handleRequest,
    isRequestLoading,
    isRequestSuccess,
    smsId,
    setSmsId,
    setVerificationValue
  } = useFindMemberIdPhoneVerification({
    form,
    onRequestSuccess: () => {
      setVerificationValue('');
      setMemberId('');
      resetTimer();
      form.setValue('confirmVerificationCode', true);
    }
  });
  const {
    handleVerifyCode,
    isCheckLoading,
    checkIsSuccess,
    setCertifyCodeValue
  } = useFindMemberIdCertificationCode({
    form,
    smsId,
    onCodeVerifySuccess: () => {
      setVerificationValue('');
      setCertifyCodeValue('');
      setSmsId('');
      setMemberId('');
      handleResetQueryOfPhoneNumber();
      stopTimer();
      form.setValue('confirmCodeId', true);
    }
  });

  const handleSubmit = async (_: FindMemberIdFormSchema) => {
    const result = await form.trigger('verificationCode');
    const smsIdResult = await form.trigger('smsId');
    const phoneNumberResult = await form.trigger('phoneNumber');
    if (!result || !smsIdResult || !phoneNumberResult) {
      handleResetQueryOfPhoneNumber();
      return;
    }
    setEnableQueryOfPhoneNumber(form.getValues('phoneNumber'));
  };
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
        setMemberId('');
        handleResetQueryOfPhoneNumber();
        form.setError('verificationCode', {
          type: 'custom',
          message: `유효시간이 만료됐어요.인증번호를 다시 보내주세요.`
        });

        form.resetField('confirmVerificationCode');
        form.resetField('confirmCodeId');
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
    backdrop-blur-md rounded-xl p-10 py-10 w-[340px] space-y-5 dark:text-gray-200'>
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
          <CardTitle className='text-center pb-2'>
            <p className='text-[20px]'>아이디 찾기</p>
            <p className='text-[10px] text-[#777777] mt-2'>원활한 서비스 이용을 위한 휴대폰 인증을 해주세요</p>
          </CardTitle>
        </CardHeader>
        <CardContent className='p-0'>
          <Form {...form}>
            <form
              className='space-y-3.5 [&>div]:space-y-1'
              id='find-memberId-form'
              onSubmit={form.handleSubmit(handleSubmit)}>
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
                            handleResetQueryOfPhoneNumber();

                            field.onChange(e);
                          }}
                          placeholder='-를 제외한 번호만 입력'
                          disabled={isRequestLoading || isLoadingFetchMemberId}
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
                            disabled={isCheckLoading || isLoadingFetchMemberId}
                            onChange={(e) => {
                              setCertifyCodeValue(e.target.value);
                              field.onChange(e);
                              handleResetQueryOfPhoneNumber();
                            }}
                          />
                          <Button
                            type='button'
                            onClick={handleVerifyCode}
                            disabled={isCheckLoading}
                            className='absolute right-1 top-1/2 -translate-y-1/2 h-8 text-sm w-14 px-0 py-0 dark:text-gray-200 bg-transparent hover:bg-transparent flex items-center justify-center send-button'>
                            {isCheckLoading ? (
                              <LoaderCircle className='mr-2 h-4 w-4 animate-spin' />
                            ) : (
                              '확인'
                            )}
                            {form.getValues('confirmCodeId') && (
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
            </form>
          </Form>
        </CardContent>
        <CardFooter className='flex gap-5 flex-col p-0'>
          <div className='flex gap-2 w-full'>
            <Button
              className='w-full bg-blue-600 dark:text-gray-200 hover:bg-blue-700'
              type='submit'
              form='find-memberId-form'
              disabled={isLoadingFetchMemberId}>
              아이디 찾기
            </Button>
            {isSuccessFetchMemberId && (
              <Button onClick={onFallbackLoginStep} className='bg-[#444444] dark:text-gray-200 w-full hover:bg-[#777777]'>로그인으로 이동</Button>
            )}
          </div>
          <div className='flex gap-4 w-full items-center'>
            <p className='text-sm dark:text-gray-200 flex-shrink-0'>본인 아이디</p>
            <Input
              className='bg-[#2e2e2f] shadow-[inset_0px_2px_3px_#00000029,0px_0px_2px_#ffffff14] dark:text-gray-200 placeholder:text-sm opacity-100 disabled:opacity-70'
              value={memberId ?? ''}
              disabled
            />
          </div>
        </CardFooter>
      </Card>
    </TooltipProvider>
  );
};
