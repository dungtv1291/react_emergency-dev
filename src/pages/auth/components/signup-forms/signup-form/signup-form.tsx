import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Form } from '@/components/ui/form';
import { zodResolver } from '@hookform/resolvers/zod';
import { LoaderCircle } from 'lucide-react';
import React, { useMemo } from 'react';
import { useForm } from 'react-hook-form';
import {
  SignUpRequestSchema,
  signupRequestSchema
} from '../../../schema/signup-form-schema';
import { useMutateCreateSignupForm } from '../../../state/mutate/use-mutate-post-sign-up-form';
import { useGlobalGetDepartmentListByHospitalIdQuery } from '@/global-state/query/use-global-get-comm-list-query';
import { useAuthSignUpNeededValue } from '@/pages/auth/hooks/use-auth-sign-up-needed-value';
import { SignupFormEmailField } from './signup-form-email-field';
// import { SignupFormMainDepartmentSelectionField } from './signup-form-main-department-selection-field';
import { SignupFormMemberIdField } from './signup-form-member-id-field';
import { SignupFormMemberNameField } from './signup-form-memberName-field';
import { SignupFormOrgDisplayField } from './signup-form-org-display-field';
import { SignupFormPasswordField } from './signup-form-password-field';
// import { SignupFormSubDepartmentSelectionField } from './signup-form-sub-department-selection-field';
import { SignupFormDepartmentSelectionField } from './signup-form-department-selection-field';
import { SignupFormJobCodeSelectionField } from './signup-form-jobCode-selection-field';
import { useGlobalGetListQuery } from '@/global-state/query/use-global-get-list-query';

const defaultValues = {
  memberID: '',
  memberEmail: '',
  memberName: '',
  password: '',
  confirmPassword: '',
  confirmMemberId: false
};

export const SignupFinalForm = () => {
  const { globalState } = useGlobalGetListQuery();
  const {
    authSignUpNeededValue,
    resetAuthSignupForNeededValues,
    setAuthSignupForNeededValues
  } = useAuthSignUpNeededValue();

  const { hospitalId, prmdId, mobile } = authSignUpNeededValue;
  const form = useForm<SignUpRequestSchema>({
    resolver: zodResolver(signupRequestSchema),
    defaultValues: {
      ...defaultValues,
      ...{
        hospitalId,
        prmdId,
        mobile
      }
    }
  });
  const {
    data: departmentList,
    isLoading: isDepartmentListLoading,
    refetch,
    isError
  } = useGlobalGetDepartmentListByHospitalIdQuery({
    hospitalId: authSignUpNeededValue.hospitalId
  });

  const jobList = useMemo(
    () =>
      globalState.get(
        authSignUpNeededValue.hospitalId ? 'jobHospital' : 'jobPrmd'
      )?.data || [],
    [globalState]
  );

  const { mutate, isPending } = useMutateCreateSignupForm({ form });

  const handleSignup = () => {
    setAuthSignupForNeededValues(form.getValues());
    console.log('value form: ', form.getValues());
    form.handleSubmit((data) => mutate(data))();
  };

  React.useEffect(() => {
    return () => {
      resetAuthSignupForNeededValues();
      form.reset();
    };
  }, []);

  return (
    <Card
      className='dark:text-gray-200 flex flex-col justify-center shadow-[0_3px_6px_#000000] border border-[#ffffff0a] bg-white/10  
      backdrop-blur-md rounded-xl w-[450px] px-10 py-12 [&_label]:ml-1 [&_p]:text-red-600 [&_p]:col-span-2 [&_p]:ml-1'>
      <CardHeader className='p-0'>
        <CardTitle className='text-center text-xl pb-2'>회원가입</CardTitle>
        <SignupFormOrgDisplayField orgVerification={authSignUpNeededValue} />
      </CardHeader>
      <CardContent className='p-0 [&_input]:bg-[#2e2e2f] [&_input]:shadow-[inset_0px_2px_3px_#00000029,0px_0px_2px_#ffffff14]'>
        <Form {...form}>
          <form
            autoComplete='off'
            onSubmit={(e) => {
              e.preventDefault();
              handleSignup();
            }}
            className='space-y-4 [&>div]:space-y-1 [&>div]:grid [&>div]:grid-cols-[100px_auto] [&>div]:items-center'>
            <SignupFormMemberIdField form={form} name='memberID' />
            <SignupFormPasswordField
              form={form}
              name='password'
              label='비밀번호'
              inputProps={{ autoComplete: 'new-password' }}
            />
            <SignupFormPasswordField
              form={form}
              name='confirmPassword'
              label='비밀번호 확인'
              inputProps={{ autoComplete: 'new-password-confirm' }}
            />
            <SignupFormMemberNameField form={form} name='memberName' />
            <SignupFormEmailField form={form} name='memberEmail' />

            <hr className='my-4 border-t border-[#565659]' />

            {
              authSignUpNeededValue?.hospitalId && (
                <>
                  <SignupFormDepartmentSelectionField
                    form={form}
                    name='mainDeptId'
                    label='메인 진료과'
                    placeholder='메인 진료과 선택'
                    isLoading={isDepartmentListLoading}
                    departmentList={departmentList || []}
                    isError={isError}
                    refetch={refetch}
                  />
                  <SignupFormDepartmentSelectionField
                    form={form}
                    name='subDeptIds'
                    label='부 진료과'
                    placeholder='부 진료과 선택 (3개)'
                    isLoading={isDepartmentListLoading}
                    departmentList={departmentList || []}
                    isError={isError}
                    refetch={refetch}
                  />
                  {/* <SignupFormMainDepartmentSelectionField
                    form={form}
                    name='mainDeptId'
                    isLoading={isDepartmentListLoading}
                    departmentList={departmentList}
                    isError={isError}
                    refetch={refetch}
                  />
                  <SignupFormSubDepartmentSelectionField
                    form={form}
                    name='subDeptIds'
                    isLoading={isDepartmentListLoading}
                    departmentList={departmentList}
                    isError={isError}
                    refetch={refetch}
                  /> */}
                </>
              )
              // : (
              //   <div className='flex justify-center items-center'>
              //     <LoaderCircle className='h-4 w-4 animate-spin' />
              //   </div>
              // )
            }

            <SignupFormJobCodeSelectionField
              form={form}
              name='jobCode'
              isLoading={isDepartmentListLoading}
              jobList={jobList}
              isError={isError}
              refetch={refetch}
            />

            {form.formState.errors.root && (
              <p className='text-red-600'>
                {form.formState.errors.root.message}
                <br /> 잠시 후 시도해 주세요
              </p>
            )}
            <div className='pt-6'>
              <Button
                type='submit'
                className='rounded-md bg-blue-700 text-white w-full hover:bg-blue-800 flex h-11 col-span-2'>
                {isPending && (
                  <LoaderCircle className='mr-2 h-4 w-4 animate-spin' />
                )}
                회원가입
              </Button>
            </div>
          </form>
        </Form>
      </CardContent>
    </Card>
  );
};
