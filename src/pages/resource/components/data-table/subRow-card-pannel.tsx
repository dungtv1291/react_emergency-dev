import { RESOURCE_AVAILABLE_TIME } from '@/domain/const/constant';
import { ResourceCoreDiseaseSchema } from '@/global-schema/resource/disease-core-schema';
import { cn } from '@/lib/utils';
import { Row } from '@tanstack/react-table';
import { AvailableTimeBadge } from '../ui/badge';

interface ResourceSubRowCardPannelProps<TData> {
  availableTimes: Row<TData>[];
}

export const ResourceSubRowCardPannel = <
  TData extends ResourceCoreDiseaseSchema
>({
  availableTimes
}: ResourceSubRowCardPannelProps<TData>) => {
  // 가용 시간 배열이 있는지 확인
  const hasAllTime = availableTimes.some((time) => {
    return time.original?.severeDiseaseAvailable?.allTimeList?.length > 0;
  });

  const hasRegularTime = availableTimes.some((time) => {
    return time.original?.severeDiseaseAvailable?.regularTimeList?.length > 0;
  });

  const hasIrregularTime = availableTimes.some((time) => {
    return time.original?.severeDiseaseAvailable?.irregularTimeList?.length > 0;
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
