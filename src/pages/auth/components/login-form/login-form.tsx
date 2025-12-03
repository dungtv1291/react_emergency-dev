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
import { Separator } from '@/components/ui/separator';
import { cn } from '@/lib/utils';
import { zodResolver } from '@hookform/resolvers/zod';
import { LoaderCircle } from 'lucide-react';
import { useForm } from 'react-hook-form';
import { useAuthStep } from '../../hooks/use-auth-step';
import {
  SignInRequestSchema,
  signInRequestSchema
} from '../../schema/signin-schema';
import { useSignIn } from '../../state/mutate/use-mutate-post-sign-In-form';
import { useGlobalAuthStore } from '@/global-state/store/use-global-auth-store';
import { useEffect } from 'react';

const defaultValues = {
  email: '',
  password: ''
};

export default function LoginForm() {
  const { onSignupNextStep, onPasswordResetStep, onFindMemberIdStep, onGoToStep } =
    useAuthStep();
  const form = useForm<SignInRequestSchema>({
    resolver: zodResolver(signInRequestSchema),
    defaultValues
  });
  const { mutate, isPending } = useSignIn({ form });
  const { loginMode, isAuthenticated, userInfo } = useGlobalAuthStore();
  const handleLogin = form.handleSubmit((data) => mutate(data));
  const watchPassword = form.watch('password');
  const watchEmail = form.watch('email');

  useEffect(() => {
    if (!loginMode && isAuthenticated && (userInfo?.authorCode === 'ROLE_ADMIN' || userInfo?.authorCode === 'ROLE_DOC_SUPER')) {
      onGoToStep(8);
    }
  }, []);
  
  return (
    <Card
      className='flex flex-col justify-center shadow-[0_3px_6px_#000000] border border-[#ffffff0a] bg-white/10  
    backdrop-blur-md rounded-xl p-10 py-12 w-[340px]'>
      <CardHeader className='p-0'>
        <CardTitle className='text-center font-normal leading-6 dark:text-[#e2e2e2] [text-shadow:0px_3px_6px_#00000029] p-0 pb-4'>
          Gwangju Emergency <br /> Medical Integration Center
        </CardTitle>
      </CardHeader>
      <CardContent className='p-0'>
        <Form {...form}>
          <form className='flex flex-col gap-2' onSubmit={handleLogin}>
            <FormField
              control={form.control}
              name='email'
              render={({ field }) => (
                <FormItem>
                  <FormLabel className='dark:text-[#a5a5a5]'>User ID</FormLabel>
                  <FormControl>
                    <Input
                      className='bg-[#2e2e2f] shadow-[inset_0px_2px_3px_#00000029,0px_0px_2px_#ffffff14] placeholder:text-sm'
                      placeholder='아이디 입력'
                      autoComplete='on'
                      disabled={isPending}
                      {...field}
                    />
                  </FormControl>
                  <FormMessage className='text-red-600' />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name='password'
              render={({ field }) => (
                <FormItem className='mt-0'>
                  <FormLabel className='dark:text-[#a5a5a5]'>
                    Password
                  </FormLabel>
                  <FormControl>
                    <Input
                      className='bg-[#2e2e2f] shadow-[inset_0px_2px_3px_#00000029,0px_0px_2px_#ffffff14] placeholder:text-sm'
                      placeholder='비밀번호 입력'
                      type='password'
                      disabled={isPending}
                      {...field}
                    />
                  </FormControl>
                  <FormMessage className='text-red-600' />
                </FormItem>
              )}
            />
            <div className='mt-3.5'>
              <Button
                type='submit'
                className={cn(
                  'rounded-lg p-2 w-full hover:dark:bg-red-700 hover:dark:text-white dark:bg-[#444444] dark:text-[#969696] font-bold',
                  watchPassword.length > 0 &&
                    watchEmail.length > 0 &&
                    'dark:bg-red-600 dark:text-white'
                )}>
                {isPending && (
                  <LoaderCircle className='mr-2 h-4 w-4 animate-spin' />
                )}
                로그인
              </Button>
            </div>
          </form>
        </Form>
      </CardContent>
      <CardFooter className='justify-center gap-2 mt-3 p-0 flex-col'>
        <div className='flex items-center gap-3'>
          <CardDescription
            className='cursor-pointer hover:text-white'
            onClick={() => onPasswordResetStep()}>
            비밀번호 찾기
          </CardDescription>
          <Separator orientation='vertical' className='h-4 bg-[#777777]' />
          <CardDescription
            className='cursor-pointer hover:text-white'
            onClick={() => onFindMemberIdStep()}>
            아이디 찾기
          </CardDescription>
          <Separator orientation='vertical' className='h-4 bg-[#777777]' />
          <Button
            className='cursor-pointer rounded-lg p-2 shadow-none bg-transparent hover:text-white w-14 text-muted-foreground hover:bg-transparent'
            onClick={() => onSignupNextStep()}>
            회원가입
          </Button>
        </div>
      </CardFooter>
    </Card>
  );
}
