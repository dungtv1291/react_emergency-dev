import { Badge } from '@/components/ui/badge';
import { HOSPITAL_OPERATION_DATETIME } from '@/domain/const/constant';
import { ResponseHospitalOperationHoursSchema } from '@/domain/hospital/schema/hospital-operation-hours';
import { HospitalOperatingHour } from '@/domain/hospital/schema/put-hospital-operation-hours';
import { useMutateHospitalOperating } from '@/domain/hospital/state/mutate/use-mutate-hospital-operating';
import { LoaderCircle, PencilLine } from 'lucide-react';
import React from 'react';
import { splitFormatTime } from '../utils/utils';
import { HospitalOperationTimePopover } from './hospital-operation-time-popover';
interface HospitalOperationTimeFormProps {
  hospitalOperationData: ResponseHospitalOperationHoursSchema;
}
export const HospitalOperationTimeForm = ({
  hospitalOperationData
}: HospitalOperationTimeFormProps) => {
  const { mutate, isPending, variables } = useMutateHospitalOperating();
  const [openPopover, setOpenPopover] = React.useState(false);

  const weekdayHours = hospitalOperationData.find(
    (data) => data.dayOfWeek === 'DAY'
  );
  const weekendHours = hospitalOperationData.find(
    (data) => data.dayOfWeek === 'WEEK'
  );

  const [selectedDayType, setSelectedDayType] = React.useState<
    'DAY' | 'WEEK' | null
  >(null);

  const handlePenClick = (dayType: 'DAY' | 'WEEK') => {
    setSelectedDayType(dayType);
    setOpenPopover(true);
  };

  const handleSubmit = async (values: HospitalOperatingHour) => {
    if (!selectedDayType) return;

    mutate({
      dayOfWeek: selectedDayType,
      openTime: values.openTime,
      closeTime: values.closeTime
    });
    setOpenPopover(false);
  };

  return (
    <div className='flex items-center gap-3'>
      <Badge
        variant={'secondary'}
        className='dark:text-[#419EFF] dark:bg-[#555555] rounded-lg py-1'>
        {HOSPITAL_OPERATION_DATETIME.DAY}
      </Badge>{' '}
      <div className='flex items-center gap-2'>
        <span>{HOSPITAL_OPERATION_DATETIME.WEEKDAY}: </span>

        {isPending && variables?.dayOfWeek === 'DAY' && (
          <LoaderCircle className='mr-2 h-4 w-4 animate-spin' />
        )}
        {(!isPending || selectedDayType !== 'DAY') && weekdayHours ? (
          <span>
            {splitFormatTime(weekdayHours.openTime)} ~{' '}
            {splitFormatTime(weekdayHours.closeTime)}
          </span>
        ) : (
          <span>운영 시간 정보 없음</span>
        )}
        <PencilLine
          width={18}
          className='cursor-pointer text-[#969696]'
          onClick={() => handlePenClick('DAY')}
        />
      </div>
      <div className='flex items-center gap-2'>
        <span>{HOSPITAL_OPERATION_DATETIME.WEEK}: </span>
        {isPending && variables?.dayOfWeek === 'WEEK' && (
          <LoaderCircle className='mr-2 h-4 w-4 animate-spin' />
        )}
        {(!isPending || selectedDayType !== 'WEEK') && weekendHours ? (
          <span>
            {splitFormatTime(weekendHours.openTime)} ~{' '}
            {splitFormatTime(weekendHours.closeTime)}
          </span>
        ) : (
          <span>운영 시간 정보 없음</span>
        )}
        <PencilLine
          width={18}
          className='cursor-pointer text-[#969696]'
          onClick={() => handlePenClick('WEEK')}
        />
      </div>
      <HospitalOperationTimePopover
        open={openPopover}
        onOpenChange={setOpenPopover}
        onSubmit={handleSubmit}
        hospitalOperationData={hospitalOperationData}
        selectedDayType={selectedDayType}
      />
    </div>
  );
};
