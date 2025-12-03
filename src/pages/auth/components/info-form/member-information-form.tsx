import { Button } from '@/components/ui/button';
import { Form } from '@/components/ui/form';
import { zodResolver } from '@hookform/resolvers/zod';
import React from 'react';
import { useForm } from 'react-hook-form';
import {
  UpdateMemberFormSchema,
  updateMemberFormSchema
} from '../../schema/update-member-form-scema';
import {
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage
} from '@/components/ui/form';
import { useGlobalAuthStore } from '@/global-state/store/use-global-auth-store';
import { SignupFormDepartmentSelectionField } from '../signup-forms/signup-form/signup-form-department-selection-field';
import { JobCodeSelectionField } from './jobCode-selection-field';
import { useGlobalGetDepartmentListByHospitalIdQuery } from '@/global-state/query/use-global-get-comm-list-query';
import { useMutateUpdateMember } from '@/pages/auth/state/mutate/use-mutate-put-member-form';
import { LoaderCircle } from 'lucide-react';
import { MemberPasswordResetForm } from './member-password-reset-form';
import { openGlobalDialog } from '@/global-state/store/use-global-dialog-store';
import { useGlobalGetListQuery } from '@/global-state/query/use-global-get-list-query';
import { useFetchMemberQuery } from '@/pages/auth/state/query/use-fetch-member-query';
import { handleComprehensiveLogout } from '@/utils/auth-utils';
import { handleLogOut } from '../../service/auth-service';
import { useQueryClient } from '@tanstack/react-query';

export const FormMemberInformation = () => {
  const queryClient = useQueryClient();
  const { data: memberInfo } = useFetchMemberQuery();
  const { globalState } = useGlobalGetListQuery();
  const { userInfo } = useGlobalAuthStore();
  const {
    data: departmentList,
    isLoading: isDepartmentListLoading,
    refetch,
    isError
  } = useGlobalGetDepartmentListByHospitalIdQuery({
    hospitalId: userInfo?.hospitalId ?? ''
  });
  const form = useForm<UpdateMemberFormSchema>({
    resolver: zodResolver(updateMemberFormSchema),
    defaultValues: {
      memberName: userInfo?.name ?? '',
      mobile: userInfo?.mobile ?? '',
      memberEmail: userInfo?.email ?? '',
      mainDeptId: userInfo?.departmentId ?? '',
      subDeptIds: Array.isArray(userInfo?.subDepartments)
        ? userInfo.subDepartments
        : []
    }
  });

  const { mutate: mutateUpdateMember, isPending: isPendingUpdateMember } =
    useMutateUpdateMember({ form });

  const submit = () => {
    form.handleSubmit((data) => mutateUpdateMember(data))();
  };
  React.useEffect(() => {
    return () => {
      form.reset();
    };
  }, []);

  // Watch all form values to detect changes
  const watchedValues = form.watch();
  const defaultValues = {
    memberName: userInfo?.name ?? '',
    mobile: userInfo?.mobile ?? '',
    memberEmail: userInfo?.email ?? '',
    mainDeptId: userInfo?.departmentId ?? '',
    subDeptIds: Array.isArray(userInfo?.subDepartments)
      ? userInfo.subDepartments
      : []
  };

  const isChanged = React.useMemo(() => {
    return (
      watchedValues.memberName !== defaultValues.memberName ||
      watchedValues.mobile !== defaultValues.mobile ||
      watchedValues.memberEmail !== defaultValues.memberEmail ||
      watchedValues.mainDeptId !== defaultValues.mainDeptId ||
      JSON.stringify(watchedValues.subDeptIds) !==
      JSON.stringify(defaultValues.subDeptIds)
    );
  }, [watchedValues, defaultValues]);

  return (
    <Form {...form}>
      <div className='text-center text-xl'>회원정보</div>
      <div className='text-center text-sm text-[#aaaaaa]'>
        원활한 서비스 이용을 위한 휴대폰 인증을 해주세요
      </div>

      <form
        onSubmit={(e) => {
          e.preventDefault();
          submit();
        }}
        className='space-y-5 [&>div]:space-y-1 [&>div]:grid [&>div]:grid-cols-[96px_auto] [&>div]:items-center [&>div]:mb-2 mt-5 text-sm'>
        <div className='mb-2 flex items-center !grid-cols-[60px_auto]'>
          <span className='text-sm text-[#e1e0e0] text-start ml-1'>
            소속병원 :
          </span>
          <span className='text-sm !mt-0 ml-1'>
            {memberInfo?.hospitalNm || memberInfo?.prmdNm || ''}
          </span>
        </div>
        <div className='mb-2 flex items-center'>
          <span className='text-sm text-[#e1e0e0] text-start ml-1'>아이디</span>
          <div className='!mt-0 flex items-center gap-3'>
            <span>{userInfo?.id}</span>
            <button
              className='w-fit px-2 bg-[#44444400] border border-[#666666] rounded-[6px] text-[#AAAAAA] text-sm cursor-pointer !mt-0 hover:bg-[#b43333] hover:text-white'
              onClick={() => {
                handleLogOut();
                handleComprehensiveLogout();
                queryClient.clear();
              }}>
              로그아웃
            </button>
          </div>
        </div>
        <FormField
          control={form.control}
          name='memberName'
          render={({ field }) => (
            <FormItem className='space-y-0'>
              <FormLabel className='ml-1 transition-colors text-[#e1e0e0]'>
                이름
              </FormLabel>
              <FormControl>
                <span className='!mt-0'>{field.value}</span>
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name='memberEmail'
          render={({ field }) => (
            <FormItem className='space-y-0'>
              <FormLabel className='ml-1 transition-colors text-[#e1e0e0]'>
                이메일
              </FormLabel>
              <FormControl>
                <span className='!mt-0'>{field.value}</span>
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <FormField
          name='password'
          render={() => (
            <FormItem className='space-y-0'>
              <FormLabel className='ml-1 transition-colors text-[#e1e0e0]'>
                비밀번호
              </FormLabel>
              <FormControl>
                <button
                  className='w-fit px-2 bg-[#44444400] border border-[#666666] rounded-[6px]  text-[#AAAAAA] text-sm cursor-pointer !mt-0 hover:bg-[#b43333] hover:text-white'
                  onClick={(e) => {
                    e.preventDefault();
                    e.stopPropagation();
                    openGlobalDialog(MemberPasswordResetForm, {
                      dialogContentProps: {
                        className:
                          '!w-[350px] custom-scrollbar p-4 pb-2 [&>button]:bg-[#CCCCCC] [&>button]:opacity-40 [&>button]:rounded-full [&>button]:w-6 [&>button]:h-6 [&>button]:text-black'
                      },
                      id: 'member-password-reset-form'
                    });
                  }}>
                  변경하기
                </button>
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name='mobile'
          render={({ field }) => (
            <FormItem className='space-y-0'>
              <FormLabel className='ml-1 transition-colors text-[#e1e0e0]'>
                휴대폰
              </FormLabel>
              <FormControl>
                <div className='flex items-center gap-2 !mt-0'>
                  <span className='!mt-0'>
                    {field.value
                      ? field.value.replace(
                        /(\d{3})(\d{3,4})(\d{4})/,
                        '$1-$2-$3'
                      )
                      : ''}
                  </span>
                </div>
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <hr className='border-[#3B3B3D]' />

        {userInfo?.hospitalId && (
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
              disabled={true}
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
              disabled={true}
            />
          </>
        )}

        <JobCodeSelectionField
          value={memberInfo?.jobCode ?? ''}
          onChange={() => { }}
          options={
            globalState.get(userInfo?.hospitalId ? 'jobHospital' : 'jobPrmd')
              ?.data || []
          }
          isLoading={false}
          isError={false}
          refetch={() => { }}
          disabled={true}
        />

        <div className='pt-6'>
          <Button
            type='submit'
            disabled={!isChanged}
            className='rounded-md bg-blue-700 text-white w-full hover:bg-blue-800 flex h-11 col-span-2 disabled:bg-[#444444] disabled:text-[#969696] disabled:cursor-not-allowed'>
            {isPendingUpdateMember && (
              <LoaderCircle className='mr-2 h-4 w-4 animate-spin' />
            )}
            확인
          </Button>
        </div>
      </form>
    </Form>
  );
};