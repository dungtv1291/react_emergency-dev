import { closeGlobalAlertDialog } from '@/global-state/store/use-glabal-alert-dialog';
import { clearTokensWithLogout } from '@/global-state/store/use-global-auth-store';
import { useNavigate } from 'react-router-dom';

export const GlobalError = () => {
  const navigate = useNavigate();
  return (
    <div className='flex flex-col items-center justify-center h-screen mt-10'>
      <h1>Global Error</h1>
      <button
        onClick={() => {
          clearTokensWithLogout();
          navigate('/login');
          closeGlobalAlertDialog();
        }}>
        Go to Login
      </button>
    </div>
  );
};
