import { Button } from '@/components/ui/button';
import { closeGlobalAlertDialog } from '@/global-state/store/use-glabal-alert-dialog';
import { closeGlobalDialog } from '@/global-state/store/use-global-dialog-store';
import { GlobalAlertDialogProps } from '@/global-state/types/global-alert-dialog';
import { toast } from 'sonner';
import { STATUS } from '../schema/supabase-patient-field-schema';
import { useMutateDeletePatientQuery } from '../state/mutate/use-mutate-delete-patient-query';
import { useMutateSupabasePatientField } from '../state/mutate/use-mutate-supabase-update-field';
import { usePatientInputFieldStore } from '../state/store/use-patient-input-field-store';
interface DeleteCautionProps extends GlobalAlertDialogProps {
  patientId: string;
}
export const DeleteCaution = ({ id, patientId }: DeleteCautionProps) => {
  const { mutate: mutateDeletePatient } = useMutateDeletePatientQuery();
  const { mutate: mutateSupabasePatientField } =
    useMutateSupabasePatientField();
  const { hospitalId, currentUser, updaterName } = usePatientInputFieldStore();
  return (
    <div className='flex flex-col justify-cente gap-2'>
      <div className='font-bold mt-2 text-black'>
        ⚠️ 주의 : 삭제 후 복구 불가능합니다.
      </div>
      <p className='text-sm text-red-600 font-bold'>
        해당 환자 정보는 삭제 후 복구할 수 없습니다. 삭제하시겠습니까?
      </p>
      <div className='flex gap-3  mt-3'>
        <Button
          variant='destructive'
          size='sm'
          type='button'
          className='w-44 h-10'
          onClick={() =>
            mutateDeletePatient(patientId, {
              onSuccess: (data) => {
                if (data.resultCode === 400) {
                  toast.error(data.resultMessage, {
                    description: '권한이 없습니다. ',
                    position: 'top-right'
                  });

                  return;
                }

                if (!hospitalId || !currentUser)
                  throw new Error('병원 아이디 또는 사용자 아이디가 없습니다.');
                mutateSupabasePatientField({
                  patientId: patientId,
                  inputFieldId: 'DELETED',
                  status: STATUS.DONE,
                  hospitalId: hospitalId,
                  updater_id: currentUser,
                  updater_name: updaterName
                });
                closeGlobalAlertDialog(id);
                closeGlobalDialog();
              }
            })
          }>
          삭제
        </Button>
        <Button
          variant='secondary'
          size='sm'
          type='button'
          className='w-44 h-10 bg-[#5f5f5f]'
          onClick={() => closeGlobalAlertDialog(id)}>
          닫기
        </Button>
      </div>
    </div>
  );
};
