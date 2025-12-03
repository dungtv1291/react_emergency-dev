import { AlertTitle } from '@/components/ui/alert';
import { AlertDialogAction } from '@/components/ui/alert-dialog';
import { BanIcon } from 'lucide-react';

export const AlertNoDownloadPermission = () => {
  return (
    <div className='flex flex-col items-center justify-center gap-6'>
      {/* <span>🚫</span> */}
      <span>
        <BanIcon className='w-14 h-14 text-red-600' />
      </span>
      <AlertTitle className='whitespace-nowrap'>
        다운로드할 권한이 없습니다.
      </AlertTitle>
      <div className='flex gap-6 w-full'>
        <AlertDialogAction
          type='button'
          className='text-sm bg-transparent border border-[#777777] text-white ml-auto hover:bg-[#181717] w-full'>
          닫기
        </AlertDialogAction>
      </div>
    </div>
  );
};
