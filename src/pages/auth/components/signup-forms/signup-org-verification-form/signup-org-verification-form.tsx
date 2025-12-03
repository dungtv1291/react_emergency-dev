import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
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
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue
} from '@/components/ui/select';
import { useAuthSignUpNeededValueContext } from '@/pages/auth/context/auth-sign-up-needed-value-context-provide';
import { useAuthStep } from '@/pages/auth/hooks/use-auth-step';
import { useOrgVerificationForm } from '@/pages/auth/hooks/use-org-verification-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { Check, LoaderCircle } from 'lucide-react';
import React from 'react';
import { useForm } from 'react-hook-form';
import {
  ORG_TYPE,
  signupOrgVerificationFormSchema,
  SignupOrgVerificationFormSchema
} from '../../../schema/signup-org-verification-form-schema';

import { cn } from '@/lib/utils';

export const SignupOrgVerificationForm = () => {
  const form = useForm<SignupOrgVerificationFormSchema>({
    resolver: zodResolver(signupOrgVerificationFormSchema),
    mode: 'onBlur',
    defaultValues: {
      code: '',
      departmentId: ''
    }
  });

  const selectedType = form.watch('type');
  const code = form.watch('code');

  const { onSignupNextStep, setStep } = useAuthStep();
  const { setAuthSignUpNeededValue } = useAuthSignUpNeededValueContext();
  const {
    data,
    isLoading,
    isSuccess,
    handleFetchOrgVerification,
    handleTypeChange
  } = useOrgVerificationForm({
    form,
    code,
    selectedType
  });

  const handleNext = React.useCallback(() => {
    // 공통으로 저장할 데이터
    const commonValues = {
      label: data?.name ?? null,
      departmentId: null,
      departmentName: null
    };

    if (selectedType === ORG_TYPE.HOSPITAL.value) {
      setAuthSignUpNeededValue((prev) => ({
        ...prev,
        ...commonValues,
        hospitalId: data?.id ?? null,
        prmdId: null
      }));
    }

    if (selectedType === ORG_TYPE.PRMD.value) {
      setAuthSignUpNeededValue((prev) => ({
        ...prev,
        ...commonValues,
        hospitalId: null,
        prmdId: data?.id ?? null
      }));
    }
    onSignupNextStep();
  }, [data, onSignupNextStep, selectedType, setAuthSignUpNeededValue, setStep]);
  React.useEffect(() => {
    return () => {
      form.reset();
    };
  }, []);
  return (
    <Card
      className='flex flex-col justify-center shadow-[0_3px_6px_#000000] border border-[#ffffff0a] bg-white/10  
    backdrop-blur-md rounded-xl p-8 w-[320px] space-y-2 dark:text-gray-200'>
      <CardHeader className='p-0 text-center pb-5'>
        <CardTitle className='pb-2'>소속 인증</CardTitle>
        <CardDescription>소속 인증을 위한 정보를 입력해주세요.</CardDescription>
      </CardHeader>
      <CardContent className='p-0'>
        <Form {...form}>
          <form onSubmit={(e) => e.preventDefault()} className='space-y-4'>
            <FormField
              control={form.control}
              name='type'
              render={({ field }) => (
                <FormItem>
                  <FormLabel className='ml-1'>소속 유형</FormLabel>
                  <Select
                    onValueChange={handleTypeChange}
                    defaultValue={field.value}>
                    <FormControl>
                      <SelectTrigger className='bg-[#2e2e2f] shadow-[inset_0px_2px_3px_#00000029,0px_0px_2px_#ffffff14] phone-input placeholder:text-sm'>
                        <SelectValue placeholder='소속 유형을 선택해주세요.' />
                      </SelectTrigger>
                    </FormControl>
                    <SelectContent>
                      <SelectItem value={ORG_TYPE.HOSPITAL.value}>
                        {ORG_TYPE.HOSPITAL.label}
                      </SelectItem>
                      <SelectItem value={ORG_TYPE.PRMD.value}>
                        {ORG_TYPE.PRMD.label}
                      </SelectItem>
                    </SelectContent>
                  </Select>
                  <FormMessage />
                </FormItem>
              )}
            />
            {selectedType === ORG_TYPE.HOSPITAL.value && data && (
              <p className='text-sm flex pl-[2px] pb-[6px] pt-[8px] !mt-0 gap-2 text-[#b4b2b2]'>
                <span className='font-bold'>소속병원</span>
                <span>{data.name}</span>
              </p>
            )}
            {selectedType === ORG_TYPE.PRMD.value && data && (
              <p className='text-sm flex pl-[2px] pb-[6px] pt-[8px] !mt-0 gap-2 text-[#b4b2b2]'>
                <span className='font-bold'>소속구급대</span>
                <span>{data.name}</span>
              </p>
            )}
            {selectedType && (
              <FormField
                control={form.control}
                name='code'
                render={({ field }) => (
                  <FormItem>
                    <FormLabel
                      className={cn(
                        'ml-1',
                        form.getFieldState('code').error && 'text-red-600'
                      )}>
                      조직 코드
                    </FormLabel>
                    <FormControl>
                      <div className='flex gap-2 items-center'>
                        <Input
                          className='bg-[#2e2e2f] shadow-[inset_0px_2px_3px_#00000029,0px_0px_2px_#ffffff14] phone-input placeholder:text-sm'
                          {...field}
                          onChange={(e) => {
                            field.onChange(e.target.value);
                          }}
                          placeholder='소속 코드를 입력해주세요.'
                          maxLength={6}
                        />
                        <Button
                          onClick={handleFetchOrgVerification}
                          type='button'
                          disabled={code?.length !== 6 || isLoading}
                          className={
                            isSuccess
                              ? 'bg-blue-700 w-9 dark:text-gray-200 hover:bg-blue-700'
                              : 'bg-[#575757] hover:bg-[#454545] h-8 w-10 dark:text-gray-200'
                          }>
                          {isLoading ? (
                            <LoaderCircle className='mr-2 h-4 w-4 animate-spin' />
                          ) : isSuccess ? (
                            <Check className='w-9 dark:text-gray-200' />
                          ) : (
                            '조회'
                          )}
                        </Button>
                      </div>
                    </FormControl>
                    <FormMessage className='text-red-600' />
                  </FormItem>
                )}
              />
            )}
          </form>
        </Form>
      </CardContent>
      <CardFooter className='p-0 text-center pt-5'>
        <Button
          className={cn(
            'text-white w-full',
            isSuccess
              ? 'bg-[#8C1E22] font-bold hover:bg-[#6d1e20]'
              : 'opacity-30 bg-[#777777]'
          )}
          type='button'
          disabled={!isSuccess}
          onClick={handleNext}>
          소속인증 완료
        </Button>
      </CardFooter>
    </Card>
  );
};
