import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import {
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogFooter
} from '@/components/ui/alert-dialog';
import { GlobalAlertDialogProps } from '@/global-state/types/global-alert-dialog';
import { AlertCircle } from 'lucide-react';

interface DeleteAlertProps extends GlobalAlertDialogProps {
  handleDelete: (id: string) => Promise<void>;
  rowDataId: string;
}
const DeleteAlert = ({ rowDataId, handleDelete }: DeleteAlertProps) => {
  return (
    <Alert variant='default'>
      <AlertCircle className='h-4 w-4' />
      <AlertTitle>경고</AlertTitle>
      <AlertDescription>선택한 환자 정보를 삭제 하시겠습니까?</AlertDescription>
      <AlertDialogFooter>
        <AlertDialogCancel>취소</AlertDialogCancel>
        <AlertDialogAction
          onClick={() => {
            handleDelete(rowDataId);
          }}>
          계속
        </AlertDialogAction>
      </AlertDialogFooter>
    </Alert>
  );
};

export default DeleteAlert;
