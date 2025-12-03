import { ResourceAlertMessage } from '@/domain/resource/types/global-resource-type';
import { ResourceTimeSchema } from '@/global-schema/resource/disease-detail-schema';
import { ENDaysTimeListItem } from './resource-detail-endays-time-list-item';
interface ENDaysTimeListProps {
  eNDaysItems: ResourceTimeSchema[];
  showTimes: boolean;
  templateId: string;
  availablePattern: 'ALL' | 'REGULAR' | 'IRREGULAR';
  frequency: 'E_NDAYS';
  alertMessage: ResourceAlertMessage;
  isClassificationType?: boolean;
  resourceType: 'DISEASE' | 'SYMPTOM';
  acceptCondition?: 'ALL' | 'EMERGENCY' | 'BYPASS';
}
export const ENDaysTimeList = ({
  eNDaysItems,
  showTimes,
  templateId,
  availablePattern,
  frequency,
  alertMessage,
  isClassificationType,
  resourceType,
  acceptCondition
}: ENDaysTimeListProps) => {
  if (eNDaysItems.length === 0) return null;

  return (
    <>
      {eNDaysItems.map((time) => (
        <ENDaysTimeListItem
          key={time.resourceDiseaseId}
          time={time}
          showTimes={showTimes}
          templateId={templateId}
          availablePattern={availablePattern}
          frequency={frequency}
          alertMessage={alertMessage}
          isClassificationType={isClassificationType}
          resourceType={resourceType}
          acceptCondition={acceptCondition}
        />
      ))}
    </>
  );
};
