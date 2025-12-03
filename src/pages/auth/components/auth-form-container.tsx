import React from 'react';
import { AuthSignUpNeededValueContextProvider } from '../context/auth-sign-up-needed-value-context-provide';
import {
  AuthStepContextProvider,
  useAuthContextStep
} from '../context/auth-step-context-provider';
import LoginForm from './login-form/login-form';
import LoginMode from './login-form/login-mode';
import { LoginPhoneVerificationForm } from './login-form/login-phone-verification-form';
import { FindMemberIdForm } from './find-memberId-form/find-memberId-form';
import { PasswordResetForm } from './reset-password-form/password-reset-form';
import { SignupAgreementForm } from './signup-forms/signup-agreement-form/signup-argreement-form';
import { SignupFinalForm } from './signup-forms/signup-form/signup-form';
import { SignupOrgVerificationForm } from './signup-forms/signup-org-verification-form/signup-org-verification-form';
import { SignupPhoneVerificationForm } from './signup-forms/signup-phone-verification-form/signup-phone-verification-form';

const StepComponent = () => {
  const { step, setStep } = useAuthContextStep();
  React.useEffect(() => {
    return () => {
      setStep(0);
    };
  }, []);
  switch (step) {
    case 0:
      return <LoginForm />;
    case 1:
      return <SignupAgreementForm />;
    case 2:
      return <SignupPhoneVerificationForm />;
    case 3:
      return <SignupOrgVerificationForm />;
    case 4:
      return <SignupFinalForm />;

    case 6:
      return <PasswordResetForm />;
    case 7:
      return <FindMemberIdForm />;
    case 8:
      return <LoginMode />;
    case 9:
      return <LoginPhoneVerificationForm />;
    default:
      return null;
  }
};
export const AuthFormContainer = () => {
  return (
    <AuthStepContextProvider>
      <AuthSignUpNeededValueContextProvider>
        <StepComponent />
      </AuthSignUpNeededValueContextProvider>
    </AuthStepContextProvider>
  );
};
