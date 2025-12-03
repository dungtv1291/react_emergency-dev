import {
  closeGlobalAlertDialog,
  openGlobalAlertDialog
} from '@/global-state/store/use-glabal-alert-dialog';
import React from 'react';
import { UseFormReturn } from 'react-hook-form';
import { AlertConfirmDeleteCaseDetail } from '../alert/alert-confirm-delete-case-detail';
import { CaseDetailFormSchema } from '../schema/case-detail-form-schema';
import { caseDetailPutSchema } from '../schema/case-detail-put-schema';
import { CaseDetailSchema } from '../schema/case-detail-schema';
import { useMutatePutCaseDetail } from '../state/mutate/use-mutate-put-case-detail';

interface UseCaseDetailFormProps {
  caseDetail: CaseDetailSchema;
  form: UseFormReturn<CaseDetailFormSchema>;
  alertDialogId?: string;
  onEnabledChange: (value: boolean) => void;
}
export const useCaseDetailForm = ({
  caseDetail,
  form,
  alertDialogId,
  onEnabledChange
}: UseCaseDetailFormProps) => {
  const [isEditing, setIsEditing] = React.useState(false);
  const canEdit = caseDetail.editable !== false;
  const canDelete = caseDetail.deletable !== false;
  const { mutate: mutatePutCaseDetail } =
    useMutatePutCaseDetail(onEnabledChange);

  const handleChangeEditable = () => {
    if (canEdit) {
      setIsEditing((prev) => !prev);
      return;
    }
    form.clearErrors();
    form.setError('editable', {
      message: '수정할 수 없는 게시글입니다.'
    });
  };

  const handleChangeDeletable = () => {
    if (canDelete) {
      openGlobalAlertDialog(AlertConfirmDeleteCaseDetail, {
        caseDetail: caseDetail,
        detailAlertDialogId: alertDialogId,
        onEnabledChange,
        alertContentProps: {
          className:
            'border border-[#777777] p-6 max-w-[260px] bg-[#252526] h-[150px] [&>button]:opacity-0'
        }
      });

      return;
    }
    form.clearErrors();
    form.setError('deletable', {
      message: '삭제할 수 없는 게시글입니다.'
    });
  };
  const globalDisabled = !isEditing;

  const onSubmit = (data: CaseDetailFormSchema) => {
    const validatedData = caseDetailPutSchema.strip().parse(data);
    mutatePutCaseDetail(validatedData, {
      onSuccess: () => {
        closeGlobalAlertDialog(alertDialogId);
      }
    });
  };
  return {
    isEditing,
    canEdit,
    canDelete,
    handleChangeEditable,
    handleChangeDeletable,
    globalDisabled,
    onSubmit
  };
};
