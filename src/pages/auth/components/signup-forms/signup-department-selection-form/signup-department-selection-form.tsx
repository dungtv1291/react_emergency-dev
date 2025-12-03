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
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue
} from '@/components/ui/select';
import { useGlobalGetDepartmentListByHospitalIdQuery } from '@/global-state/query/use-global-get-comm-list-query';
import { useAuthSignUpNeededValueContext } from '@/pages/auth/context/auth-sign-up-needed-value-context-provide';
import { useAuthContextStep } from '@/pages/auth/context/auth-step-context-provider';
import {
  SignupDepartmentSelectionFormSchema,
  signupDepartmentSelectionFormSchema
} from '@/pages/auth/schema/signup-department-selection-form-schema';
import { zodResolver } from '@hookform/resolvers/zod';
import { LoaderCircle } from 'lucide-react';
import { useForm } from 'react-hook-form';

export const SignupDepartmentSelectionForm = () => {
  const { authSignUpNeededValue, setAuthSignUpNeededValue } =
    useAuthSignUpNeededValueContext();
  const { setStep } = useAuthContextStep();

  const form = useForm<SignupDepartmentSelectionFormSchema>({
    resolver: zodResolver(signupDepartmentSelectionFormSchema),
    mode: 'onChange',
    defaultValues: {
      departmentId: ''
    }
  });

  const { data: departmentList, isLoading: isDepartmentListLoading } =
    useGlobalGetDepartmentListByHospitalIdQuery({
      hospitalId: authSignUpNeededValue.hospitalId
    });

  const handleNext = (formData: SignupDepartmentSelectionFormSchema) => {
    const selectedDepartment = departmentList?.find(
      (department) => department.departmentId === formData.departmentId
    );

    if (selectedDepartment) {
      setAuthSignUpNeededValue((prev) => ({
        ...prev,
        departmentId: selectedDepartment.departmentId,
        departmentName: selectedDepartment.departmentName
      }));
      setStep(4); // 약관 동의 단계로 이동
    }
  };
  if (isDepartmentListLoading) {
    return (
      <div className='flex justify-center items-center'>
        <LoaderCircle className='h-8 w-8 animate-spin' />
      </div>
    );
  }
  return (
    <Card
      className='flex flex-col justify-center shadow-[0_3px_6px_#000000] border border-[#ffffff0a] bg-white/10  
  backdrop-blur-md rounded-xl p-8 w-[320px] space-y-2'>
      <CardHeader className='p-0 text-center pb-5'>
        <CardTitle className='pb-2'>부서 선택</CardTitle>
        <CardDescription>소속된 부서를 선택해주세요.</CardDescription>
      </CardHeader>
      <CardContent className='p-0'>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(handleNext)} className='space-y-4'>
            {departmentList && departmentList.length > 0 && (
              <FormField
                control={form.control}
                name='departmentId'
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>소속 부서</FormLabel>
                    <Select
                      onValueChange={field.onChange}
                      defaultValue={field.value}>
                      <FormControl>
                        <SelectTrigger>
                          <SelectValue placeholder='소속 부서를 선택해주세요.' />
                        </SelectTrigger>
                      </FormControl>
                      <SelectContent>
                        {departmentList.map((department) => (
                          <SelectItem
                            key={department.departmentId}
                            value={department.departmentId}>
                            {department.departmentName}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                    <FormMessage />
                  </FormItem>
                )}
              />
            )}
          </form>
        </Form>
      </CardContent>
      <CardFooter className='p-0 text-center pt-5'>
        <Button
          className='w-full bg-blue-600 text-white'
          type='button'
          disabled={!form.formState.isValid}
          onClick={form.handleSubmit(handleNext)}>
          선택 완료
        </Button>
      </CardFooter>
    </Card>
  );
};
