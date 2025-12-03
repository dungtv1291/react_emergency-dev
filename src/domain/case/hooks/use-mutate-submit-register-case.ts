import {
  closeGlobalAlertDialog,
  openGlobalAlertDialog
} from '@/global-state/store/use-glabal-alert-dialog';
import { closeGlobalDialog } from '@/global-state/store/use-global-dialog-store';
import { toast } from 'sonner';
import { AlertConfirmRegisterCase } from '../alert/alert-confirm-register-case';
import {
  caseRegisterRequestSchema,
  CaseRegisterSchema
} from '../schema/case-register-schema';
import { useMutatePostRegisterCase } from '../state/mutate/use-mutate-post-register-case';
interface UseMutateSubmitRegisterCaseProps {
  dialogId?: string;
  onEnabledChange: (value: boolean) => void;
}
export const useMutateSubmitRegisterCase = ({
  dialogId,
  onEnabledChange
}: UseMutateSubmitRegisterCaseProps) => {
  const { mutate, isPending } = useMutatePostRegisterCase(onEnabledChange);

  const onSubmit = (data: CaseRegisterSchema) => {
    const validatedData = caseRegisterRequestSchema.strip().parse(data);
    openGlobalAlertDialog(AlertConfirmRegisterCase, {
      alertContentProps: {
        className: 'max-w-[300px] dark:bg-[#262626] border border-[#636262]'
      },
      id: 'confirm-register-case',
      onConfirm: () => {
        mutate(validatedData, {
          onSuccess: () => {
            closeGlobalAlertDialog('confirm-register-case');
            closeGlobalDialog(dialogId);
            toast.success('사례가 등록되었습니다.', {
              position: 'top-center'
            });
          },
          // error 처리
          onError: () => {
            toast.error('사례 등록에 실패했습니다.', {
              position: 'top-center'
            });
          }
        });
      }
    });
  };
  return { isPending, onSubmit };
};
