import React from 'react';
import {
  neededSignupDefaultValues,
  OrgVerificationType,
  useAuthSignUpNeededValueContext
} from '../context/auth-sign-up-needed-value-context-provide';

export const useAuthSignUpNeededValue = () => {
  const { authSignUpNeededValue, setAuthSignUpNeededValue } =
    useAuthSignUpNeededValueContext();

  const setAuthSignupForNeededValues = React.useCallback(
    (values: Partial<OrgVerificationType>) => {
      setAuthSignUpNeededValue((prev) => ({ ...prev, ...values }));
    },
    [setAuthSignUpNeededValue]
  );

  const resetAuthSignupForNeededValues = React.useCallback(() => {
    setAuthSignUpNeededValue(neededSignupDefaultValues);
  }, [setAuthSignUpNeededValue]);
  return {
    authSignUpNeededValue,
    setAuthSignupForNeededValues,
    resetAuthSignupForNeededValues
  };
};
