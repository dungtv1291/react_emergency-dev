import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle
} from '@/components/ui/card';
import { setGlobalAuthLoginMode } from '@/global-state/store/use-global-auth-store';
import { useNavigate } from 'react-router-dom';
import { useAuthStep } from '../../hooks/use-auth-step';

export default function LoginMode() {
  const navigate = useNavigate();
  const { onGoToStep } = useAuthStep();
  const handleLoginMode = (loginMode: 'normal' | 'admin') => {
    if (loginMode === 'normal') {
      setGlobalAuthLoginMode(loginMode);
      navigate('/');
    }else{
      onGoToStep(9);
    }
  };

  return (
    <Card
      className='flex flex-col justify-center shadow-[0_3px_6px_#000000] border border-[#ffffff0a] bg-white/10  
    backdrop-blur-md rounded-xl p-8 py-12 w-[340px]'>
      <CardHeader className='p-0 text-center pb-5'>
        <CardTitle className='pb-2 text-[20px]'>로그인 선택</CardTitle>
        <CardDescription className='text-[12px]'>
          관리자모드로 로그인하려면 휴대폰 인증을 거쳐야 합니다.
        </CardDescription>
      </CardHeader>
      <CardContent className='p-0 flex items-center justify-center gap-5 mt-3'>
        <div className='flex flex-col items-center justify-center w-[100px] h-[100px] bg-transparent border border-[#F0F0F0] rounded-md gap-2 cursor-pointer hover:opacity-70' onClick={() => handleLoginMode('normal')}>
          <img src="patient/images/ico_normal-user.png" alt="login-mode" />
          <span className='text-[14px] text-white'>일반모드</span>
        </div>
        <div className='flex flex-col items-center justify-center w-[100px] h-[100px] bg-transparent border border-[#FF889B] rounded-md gap-2 cursor-pointer hover:opacity-70' onClick={() => handleLoginMode('admin')}>
          <img src='patient/images/ico_admin-user.png' alt='login-mode' />
          <span className='text-[14px] text-[]'>관리자모드</span>
        </div>
      </CardContent>
    </Card>
  );
}
