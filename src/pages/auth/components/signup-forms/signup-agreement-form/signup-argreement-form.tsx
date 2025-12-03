import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle
} from '@/components/ui/card';
import { Checkbox } from '@/components/ui/checkbox';
import { Label } from '@/components/ui/label';
import React from 'react';
import { useAuthStep } from '../../../hooks/use-auth-step';
import { ChevronRight } from 'lucide-react';
import { cn } from '@/lib/utils';
import { openGlobalAlertDialog } from '@/global-state/store/use-glabal-alert-dialog';
import { AlertAgreement } from './alert-agreement';

export const SignupAgreementForm = () => {
  const { onSignupNextStep } = useAuthStep();
  const [agreeAll, setAgreeAll] = React.useState(false);
  const [requiredAgree1, setRequiredAgree1] = React.useState(false);
  const [requiredAgree2, setRequiredAgree2] = React.useState(false);
  const [requiredAgree3, setRequiredAgree3] = React.useState(false);

  const handleAgreeAllChange = (checked: boolean) => {
    setAgreeAll(checked);
    setRequiredAgree1(checked);
    setRequiredAgree2(checked);
    setRequiredAgree3(checked);
  };

  const handleRequiredChange1 = (checked: boolean) => {
    setRequiredAgree1(checked);
    if (!checked) {
      setAgreeAll(false);
    } else if (requiredAgree2 && requiredAgree3) {
      setAgreeAll(true);
    }
  };

  const handleRequiredChange2 = (checked: boolean) => {
    setRequiredAgree2(checked);
    if (!checked) {
      setAgreeAll(false);
    } else if (requiredAgree1 && requiredAgree3) {
      setAgreeAll(true);
    }
  };

  const handleRequiredChange3 = (checked: boolean) => {
    setRequiredAgree3(checked);
    if (!checked) {
      setAgreeAll(false);
    } else if (requiredAgree1 && requiredAgree2) {
      setAgreeAll(true);
    }
  };

  const handleOpenAgreement = () => {
    openGlobalAlertDialog(AlertAgreement, {
      alertContentProps: {
        className: 'max-w-fit max-h-[90dvh] dark:bg-[#262626] custom-scrollbar border border-[#636262] p-4'
      }
    });
  };

  return (
    <Card
      className='shadow-[0_3px_6px_#000000] border border-[#ffffff0a] bg-white/10  
    backdrop-blur-md rounded-xl p-8 w-[360px]  dark:text-gray-200'>
      <CardHeader className='flex items-center'>
        <CardTitle className='text-xl font-medium'>이용약관동의</CardTitle>
        <CardDescription className='text-xs'>
          회원 정보를 확인하기 위해 약관에 동의해주세요.
        </CardDescription>
      </CardHeader>
      <CardContent className='space-y-4 p-0'>
        <div
          className={cn(
            'flex items-center gap-2 bg-[#555556] bg-opacity-45 w-full p-3 rounded-md',
            agreeAll ? 'opacity-100' : 'opacity-50'
          )}>
          <Checkbox
            id='agreeAll'
            checked={agreeAll}
            onCheckedChange={handleAgreeAllChange}
            className={`self-start mt-1 border-none bg-[#777777] rounded-sm data-[state=checked]:text-white 
              data-[state=checked]:[&>span]:scale-[0.7] data-[state=checked]:bg-[#777777]`}
          />
          <div className='flex flex-col'>
            <Label
              htmlFor='agreeAll'
              className='font-medium text-base text-gray-300'>
              약관전체동의
            </Label>
            <p className='text-xs text-[#969696]'>
              아래 항목의 내용을 모두 확인하였으며, 전체 약관에 동의합니다.
            </p>
          </div>
        </div>
        <div className='space-y-3 border border-[#777777] p-3 rounded-md'>
          <div
            className={cn(
              'flex items-center space-x-2 w-full',
              requiredAgree1 ? 'opacity-100' : 'opacity-50'
            )}>
            <Checkbox
              id='requiredAgree'
              checked={requiredAgree1}
              onCheckedChange={handleRequiredChange1}
              className='data-[state=checked]:text-white border-none bg-[#777777]
              data-[state=checked]:[&>span]:scale-[0.7] data-[state=checked]:bg-[#777777]'
            />
            <Label htmlFor='requiredAgree' className='w-full text-gray-300'>
              응급의료 플랫폼 이용약관 동의(필수)
            </Label>
            <ChevronRight className='text-gray-300 cursor-pointer' onClick={handleOpenAgreement} />
          </div>
          <div
            className={cn(
              'flex items-center space-x-2',
              requiredAgree2 ? 'opacity-100' : 'opacity-50'
            )}>
            <Checkbox
              id='optionalAgree'
              checked={requiredAgree2}
              onCheckedChange={handleRequiredChange2}
              className='data-[state=checked]:text-white border-none bg-[#777777]
              data-[state=checked]:[&>span]:scale-[0.7] data-[state=checked]:bg-[#777777]'
            />
            <Label htmlFor='optionalAgree' className='w-full text-gray-300'>
              개인정보 수집 및 이용 동의(필수)
            </Label>
            <ChevronRight className='text-gray-300 cursor-pointer' onClick={handleOpenAgreement} />
          </div>
          <div
            className={cn(
              'flex items-center space-x-2',
              requiredAgree3 ? 'opacity-100' : 'opacity-50'
            )}>
            <Checkbox
              id='requiredAgree2'
              checked={requiredAgree3}
              onCheckedChange={handleRequiredChange3}
              className='data-[state=checked]:text-white border-none bg-[#777777]
              data-[state=checked]:[&>span]:scale-[0.7] data-[state=checked]:bg-[#777777]'
            />
            <Label htmlFor='requiredAgree2' className='w-full text-gray-300'>
              민감정보 수집 및 이용 동의(필수)
            </Label>
            <ChevronRight className='text-gray-300 cursor-pointer' onClick={handleOpenAgreement} />
          </div>
        </div>
      </CardContent>
      <CardFooter className='p-0 w-full py-6'>
        <Button
          className={`w-full  dark:text-gray-200 
        ${requiredAgree1 && requiredAgree2 && requiredAgree3 ? 'bg-red-800 hover:bg-red-900 ' : 'disabled:bg-[#555556]'}`}
          onClick={onSignupNextStep}
          disabled={!requiredAgree1 || !requiredAgree2 || !requiredAgree3}>
          다음
        </Button>
      </CardFooter>
    </Card>
  );
};
