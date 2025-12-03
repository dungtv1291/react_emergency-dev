import {
  RESOURCE_AVAILABLE_TIME,
  RESOURCE_CLASSIFICATION
} from '@/domain/const/constant';
import { ResourceAlertMessage } from '@/domain/resource/types/global-resource-type';
import { ResourceTimeSchema } from '@/global-schema/resource/disease-detail-schema';
import { getENDaysItems, groupWeeklyItems } from '../../utils/utils';
import { AvailableTimeBadge } from '../ui/badge';
import { BadgeClassification } from '../ui/badgeClassification';
import { ENDaysTimeList } from './resource-detail-endays-time-list';
import { WeeklyTimeList } from './resource-detail-weekly-time-list';
import { cn } from '@/lib/utils';
import { Badge } from '@/components/ui/badge';

interface AvailableHoursProps {
  timeAvailable: ResourceTimeSchema[];
  variant: 'allTime' | 'regularTime' | 'irregularTime';
  badgeText:
    | RESOURCE_AVAILABLE_TIME.ALL_TIME
    | RESOURCE_AVAILABLE_TIME.REGULAR_TIME
    | RESOURCE_AVAILABLE_TIME.IRREGULAR_TIME;
  classificationType?: keyof typeof RESOURCE_CLASSIFICATION;
  templateId: string;
  availablePattern: 'ALL' | 'REGULAR' | 'IRREGULAR';
  alertMessage: ResourceAlertMessage;
  resourceType: 'DISEASE' | 'SYMPTOM';
  severity?: 'MILD' | 'SEVERE' | '';
  acceptCondition?: 'ALL' | 'EMERGENCY' | 'BYPASS';
}

export const ResourceDetailAvailableList = ({
  badgeText,
  classificationType,
  timeAvailable,
  variant,
  templateId,
  availablePattern,
  alertMessage,
  resourceType,
  severity,
  acceptCondition
}: AvailableHoursProps) => {
  if (timeAvailable.length === 0) return null;

  // Group WEEKLY items
  const weeklyGroups = groupWeeklyItems(timeAvailable);

  // Get E_NDAYS items
  const eNDaysItems = getENDaysItems(timeAvailable);

  // Check if badgeText is IRREGULAR_TIME to show times
  const showTimes = badgeText === RESOURCE_AVAILABLE_TIME.IRREGULAR_TIME;

  return (
    <div className='flex items-start gap-2'>
      {classificationType && (
        <BadgeClassification variant={classificationType}>
          {RESOURCE_CLASSIFICATION[classificationType]}
        </BadgeClassification>
      )}
      {severity && (
        <Badge
          className={cn(
            'border border-[#5f5f60] bg-transparent rounded-sm text-[#969696] h-[24px] text-nowrap min-w-[50px] text-[14px] flex items-center justify-center',
            severity === 'MILD'
              ? 'bg-[#D5D5D5] text-[#222326]'
              : 'bg-[#8C1E22] text-[#F0F0F0]'
          )}>
          {severity === 'MILD' ? '경증' : '중증'}
        </Badge>
      )}

      {severity === '' && <div className='min-w-[50px] h-[24px]' />}

      <AvailableTimeBadge variant={variant}>{badgeText}</AvailableTimeBadge>
      <div className='flex flex-col gap-2 w-full'>
        <WeeklyTimeList
          weeklyGroups={weeklyGroups}
          showTimes={showTimes}
          templateId={templateId}
          availablePattern={availablePattern}
          frequency={'WEEKLY'}
          alertMessage={alertMessage}
          isClassificationType={!!classificationType}
          resourceType={resourceType}
          acceptCondition={acceptCondition}
        />
        <ENDaysTimeList
          eNDaysItems={eNDaysItems}
          showTimes={showTimes}
          templateId={templateId}
          availablePattern={availablePattern}
          frequency={'E_NDAYS'}
          alertMessage={alertMessage}
          isClassificationType={!!classificationType}
          resourceType={resourceType}
          acceptCondition={acceptCondition}
        />
      </div>
    </div>
  );
};
