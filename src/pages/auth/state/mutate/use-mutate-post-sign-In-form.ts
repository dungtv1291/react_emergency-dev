import { useMutation } from '@tanstack/react-query';
import { handleSignIn } from '../../service/auth-service';
import { useNavigate } from 'react-router-dom';
import { FieldValues, UseFormReturn } from 'react-hook-form';
import {
  SignInRequestSchema,
  signInResponseSchema
} from '../../schema/signin-schema';

import {
  setPatientHospitalId,
  setPatientUpdaterUser
} from '@/domain/patient/state/store/use-patient-input-field-store';
import { setGlobalAuthTokens } from '@/global-state/store/use-global-auth-store';
import { useAuthStep } from '../../hooks/use-auth-step';
import { ConfirmForceLoginAlert } from '../../components/login-form/confirm-force-login-alert';
import { closeGlobalAlertDialog, openGlobalAlertDialog } from '@/global-state/store/use-glabal-alert-dialog';
interface UseSignInProps extends FieldValues {
  form: UseFormReturn<SignInRequestSchema>;
}
export const useSignIn = ({ form }: UseSignInProps) => {
  const { onGoToStep } =
    useAuthStep();
  const navigate = useNavigate();
  
  const handleLoginSuccess = (data: SignInRequestSchema) => {
    const result = signInResponseSchema.safeParse(data);
    if (!result.success) {
      form.setError('email', {
        type: 'manual',
        message: '이메일 또는 비밀번호가 잘못되었습니다.'
      });
      form.setError('password', {
        type: 'manual',
        message: '이메일 또는 비밀번호가 잘못되었습니다.'
      });

      throw new Error('이메일 또는 비밀번호가 잘못되었습니다.');
    }
    // 환자 updater 유저 설정
    setPatientUpdaterUser({
      uniqId: result.data.userInfo.uniqId,
      name: result.data.userInfo.name
    });
    // 토큰 설정
    setGlobalAuthTokens({
      accessToken: result.data.jToken,
      refreshToken: result.data.refreshToken,
      userInfo: result.data.userInfo
    });
    if (result.data.userInfo.hospitalId) {
      setPatientHospitalId(result.data.userInfo.hospitalId);
    }
    if(result.data.userInfo.authorCode === 'ROLE_ADMIN' || result.data.userInfo.authorCode === ('ROLE_DOC_SUPER ')) {
      onGoToStep(8);
    }else {
      navigate('/');
    }
    closeGlobalAlertDialog('confirm-force-login-alert');
  }

  return useMutation({
    mutationFn: handleSignIn,
    onSuccess: async (res) => {
      if(res.resultCode == '409' && res.alreadyLoggedIn == true) {
        openGlobalAlertDialog(ConfirmForceLoginAlert, {
          form,
          id: 'confirm-force-login-alert',
          onForceLogin: (data: SignInRequestSchema) => {
            handleSignIn(data).then((resultForceLogin) => {
              handleLoginSuccess(resultForceLogin);
            }).catch((err) => {
              console.log(err, 'onError');
              form.setError('email', {
                type: 'manual',
                message: '이메일 또는 비밀번호가 잘못되었습니다.'
              });
              form.setError('password', {
                type: 'manual',
                message: '이메일 또는 비밀번호가 잘못되었습니다.'
              });
            });
          },
          isPending: false,
          alertContentProps: {
            className:
              'border-4 border-[#FEC84D] p-4 max-w-[338px] h-[300px] bg-[#252526] [&>button]:opacity-0'
          },
        })
        return
      }
      handleLoginSuccess(res);
    },
    onError: (err) => {
      console.log(err, 'onError');
      form.setError('email', {
        type: 'manual',
        message: '이메일 또는 비밀번호가 잘못되었습니다.'
      });
      form.setError('password', {
        type: 'manual',
        message: '이메일 또는 비밀번호가 잘못되었습니다.'
      });
    }
  });
};
