import {
  AlertDialogAction,
  AlertDialogCancel
} from '@/components/ui/alert-dialog';
import { PatientVOSchema } from '@/domain/patient/schema/patientVO-schema';
import { GlobalAlertDialogProps } from '@/global-state/types/global-alert-dialog';

interface DeleteAlertProps extends GlobalAlertDialogProps {
  handleDeactive: (row: PatientVOSchema) => Promise<void>;
  row: PatientVOSchema;
}
const DeleteAlert = ({ row, handleDeactive }: DeleteAlertProps) => {
  return (
    <div className='w-[340px] bg-[#303033] border-[5px] border-[#FF889B] rounded-2xl p-6 flex flex-col items-center shadow-lg'>
      <div className='flex flex-col items-center mb-6 mt-2'>
        <div className='mb-4'>
          <img
            src='/patient/images/triangle-exclamation.svg'
            alt='triangle-exclamation'
          />
        </div>
        <div className='text-center text-[#F0F0F0] leading-relaxed '>
          <div className='mb-1'>삭제한 후에는</div>
          <div>데이터를 다시 되살릴 수 없습니다.</div>
          <div className='mt-2'>정말 삭제하시겠습니까?</div>
        </div>
      </div>
      <div className='flex w-full gap-4 mt-2'>
        <AlertDialogCancel asChild>
          <button className='flex-1 h-12 rounded-md !bg-[#666666] text-white !text-[16px] font-bold transition-colors !py-5'>
            취소
          </button>
        </AlertDialogCancel>
        <AlertDialogAction asChild>
          <button
            className='flex-1 h-12 rounded-md !bg-[#8C1E22] text-white !text-[16px] font-bold transition-colors !py-5'
            onClick={() => handleDeactive(row)}>
            확인
          </button>
        </AlertDialogAction>
      </div>
    </div>
  );
};

export default DeleteAlert;
