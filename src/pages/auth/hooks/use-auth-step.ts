import React from 'react';
import { useAuthContextStep } from '../context/auth-step-context-provider';

export const useAuthStep = () => {
  const { step, setStep } = useAuthContextStep();

  const onSignupNextStep = React.useCallback(() => {
    setStep((prev) => prev + 1);
  }, [setStep]);

  const onGoToStep = React.useCallback((step: number) => {
    setStep(step);
  }, [setStep]);

  const onPasswordResetStep = React.useCallback(() => {
    setStep(6);
  }, [setStep]);
  const onFallbackLoginStep = React.useCallback(() => {
    setStep(0);
  }, [setStep]);
  // 회원가입 요청 시 필요 목록
  const onFindMemberIdStep = React.useCallback(() => {
    setStep(7);
  }, [setStep]);
  return {
    step,
    setStep,
    onGoToStep,
    onSignupNextStep,
    onPasswordResetStep,
    onFallbackLoginStep,
    onFindMemberIdStep
  };
};
