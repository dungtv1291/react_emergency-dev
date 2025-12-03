import { RESOURCE_AVAILABLE_TIME } from '@/domain/const/constant';
import { cn } from '@/lib/utils';
import { Row } from '@tanstack/react-table';
import { AvailableTimeBadge } from '../ui/badge';
import { ResourceCoreSymptomSchema } from '@/global-schema/resource/symptom-core-schema';

interface ResourceSubRowCardPannelProps<TData> {
  availableTimes: Row<TData>[];
}

export const ResourceSubRowCardPannel = <
  TData extends ResourceCoreSymptomSchema
>({
  availableTimes
}: ResourceSubRowCardPannelProps<TData>) => {
  // 가용 시간 배열이 있는지 확인
  const hasAllTime = availableTimes.some((time) => {
    return time.original?.additionalInfo && time.original.additionalInfo.ALL ? Object.keys(time.original.additionalInfo.ALL).length > 0 : false; 
  });

  const hasRegularTime = availableTimes.some((time) => {
    return time.original?.additionalInfo && time.original.additionalInfo.BYPASS ? Object.keys(time.original.additionalInfo.BYPASS).length > 0 : false;
  });

  const hasIrregularTime = availableTimes.some((time) => {
    return time.original?.additionalInfo && time.original.additionalInfo.EMERGENCY ? Object.keys(time.original.additionalInfo.EMERGENCY).length > 0 : false;
  });

  return (
    <div className='flex gap-2'>
      <AvailableTimeBadge
        variant='allTime'
        className={cn('', !hasAllTime && 'dark:text-[#555555]')}>
        {RESOURCE_AVAILABLE_TIME.ALL_TIME}
      </AvailableTimeBadge>
      <AvailableTimeBadge
        variant='regularTime'
        className={cn(!hasRegularTime && 'dark:text-[#555555]')}>
        {RESOURCE_AVAILABLE_TIME.REGULAR_TIME}
      </AvailableTimeBadge>
      <AvailableTimeBadge
        variant='irregularTime'
        className={cn(!hasIrregularTime && 'dark:text-[#555555]')}>
        {RESOURCE_AVAILABLE_TIME.IRREGULAR_TIME}
      </AvailableTimeBadge>
    </div>
  );
};
