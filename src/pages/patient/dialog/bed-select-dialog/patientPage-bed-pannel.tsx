import { Input } from '@/components/ui/input';
import { BedListPatientSchema } from '@/domain/bed/schema/bedList-schema';

interface BedPannelProps {
  fromBed: string | null;
  toSelectedBed: BedListPatientSchema | null;
  isCleared?: boolean;
  isExit?: boolean;
}

export const BedPannel = ({
  fromBed,
  toSelectedBed,
  isCleared,
  isExit
}: BedPannelProps) => {
  return (
    /* 이동 병상 */
    <>
      <div className='flex gap-3 items-center pointer-events-none'>
        <div className='flex gap-2 items-center'>
          <span className='text-sm'>현재병상</span>
          {/* input 으로 변경해야함*/}

          <Input
            value={fromBed ?? '삭제'}
            readOnly
            className='w-24 dark:bg-[#252526] dark:shadow-[inset_0px_2px_3px_#00000029,_0px_0px_2px_#ffffff14] h-8'
          />
        </div>
        <div>
          <img
            src='/patient/images/arrow.png'
            alt='화살표'
            className='w-5 h-auto'
          />
        </div>
        <div className='flex gap-2 items-center'>
          <span className='text-sm'>이동병상</span>
          {/* input 으로 변경해야함 */}
          <span>
            <Input
              value={
                isCleared
                  ? '삭제'
                  : isExit
                    ? '퇴실'
                    : (toSelectedBed?.zoneBedName ?? '')
              }
              readOnly
              className='w-24 dark:bg-[#252526] dark:shadow-[inset_0px_2px_3px_#00000029,_0px_0px_2px_#ffffff14] h-8'
            />
          </span>
        </div>
      </div>
    </>
  );
};
