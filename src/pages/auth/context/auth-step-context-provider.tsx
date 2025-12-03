import React, { createContext } from 'react';

interface AuthStepContextType {
  step: number;
  setStep: React.Dispatch<React.SetStateAction<number>>;
}

const AuthStepContext = createContext<AuthStepContextType | null>(null);

export const AuthStepContextProvider = ({
  children
}: {
  children: React.ReactNode;
}) => {
  const [step, setStep] = React.useState(0);

  return (
    <AuthStepContext.Provider value={{ step, setStep }}>
      <div className='min-h-screen grid place-items-center bg-auth-bg bg-cover bg-center'>
        {children}
      </div>
    </AuthStepContext.Provider>
  );
};

export const useAuthContextStep = () => {
  const context = React.useContext(AuthStepContext);
  if (!context) {
    throw new Error('사용 다른 곳에 하지 마쇼');
  }
  return context;
};
