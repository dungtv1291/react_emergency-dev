import { Button } from '@/components/ui/button';
import { closeGlobalDialog } from '@/global-state/store/use-global-dialog-store';
import { GlobalDialogProps } from '@/global-state/types/global-dialog';
import { ResourceAlertMessageProps } from '../types/global-resource-type';

interface ResourceAlertProps extends GlobalDialogProps {
  alertMessage: ResourceAlertMessageProps;
}
export const ResourceAlert = ({ alertMessage, id }: ResourceAlertProps) => {
  const {
    department,
    diagnosis,
    classification,
    severity,
    errorMsg,
    availablePattern,
    imgUrl
  } = alertMessage;

  return (
    <div className='flex flex-col text-sm'>
      <div className='inline-flex items-center gap-6'>
        {imgUrl && <img src={imgUrl} alt={department} width={110} height={110} />}
        <div className='flex flex-col gap-2'>
          <p ><span className='font-bold'>진료과 : </span>{department}</p>
          <p ><span className='font-bold'>진단 : </span>{diagnosis}</p>
          {classification && <p ><span className='font-bold'>분류 : </span>{classification}</p>}
          <p ><span className='font-bold'>심각도 :</span> {severity === 'SEVERE' ? '중증' : '경증'}</p>
        </div>
      </div>
      <p className='flex items-center gap-2 pl-2'>
        {SwitchAvailablePattern({ availablePattern })} 가용자원에서
        <span className='text-[#C10000] font-bold text-base'>{errorMsg}</span>
      </p>
      <Button
        className='mt-auto bg-transparent border border-white hover:bg-[#652525] h-9 w-full'
        variant={'destructive'}
        onClick={() => closeGlobalDialog(id)}>
        확인
      </Button>
    </div>
  );
};

function SwitchAvailablePattern({
  availablePattern
}: {
  availablePattern: string | undefined;
}) {
  switch (availablePattern) {
    case 'ALL':
      return '24시간';
    case 'REGULAR':
      return '정규시간';
    case 'IRREGULAR':
      return '비정규시간';
    default:
      return;
  }
}
