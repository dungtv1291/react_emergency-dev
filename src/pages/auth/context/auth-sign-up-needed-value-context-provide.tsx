import React, { createContext } from 'react';

export interface OrgVerificationType {
  hospitalId: string | null;
  prmdId: string | null;
  label: string | null;
  mobile: string | null;

  memberID?: string;
  memberEmail?: string;
  memberName?: string;
  mainDeptId?: string;
  subDeptIds?: string[];
}

interface AuthSignUpNeededValueContextType {
  authSignUpNeededValue: OrgVerificationType;
  setAuthSignUpNeededValue: React.Dispatch<
    React.SetStateAction<OrgVerificationType>
  >;
}
const AuthSignUpNeededValueContext =
  createContext<AuthSignUpNeededValueContextType | null>(null);
export const neededSignupDefaultValues = {
  departmentId: null,
  departmentName: null,
  hospitalId: null,
  label: null,
  prmdId: null,
  mobile: null
};
export const AuthSignUpNeededValueContextProvider = ({
  children
}: {
  children: React.ReactNode;
}) => {
  const [authSignUpNeededValue, setAuthSignUpNeededValue] =
    React.useState<OrgVerificationType>(neededSignupDefaultValues);
  return (
    <AuthSignUpNeededValueContext.Provider
      value={{ authSignUpNeededValue, setAuthSignUpNeededValue }}>
      {children}
    </AuthSignUpNeededValueContext.Provider>
  );
};

export const useAuthSignUpNeededValueContext = () => {
  const context = React.useContext(AuthSignUpNeededValueContext);
  if (!context) {
    throw new Error('사용 다른 곳에 하지 마쇼');
  }
  return context;
};
