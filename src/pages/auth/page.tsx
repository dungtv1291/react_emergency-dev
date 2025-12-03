import { useQueryClient } from '@tanstack/react-query';
import React from 'react';
import { AuthFormContainer } from './components/auth-form-container';
export default function AuthPage() {
  const queryClient = useQueryClient();

  React.useEffect(() => {
    queryClient.clear();
  }, []);
  return <AuthFormContainer />;
}
