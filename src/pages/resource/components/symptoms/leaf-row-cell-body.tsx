import { RESOURCE_AVAILABLE_TIME } from '@/domain/const/constant';
import { ResourceAlertMessage } from '@/domain/resource/types/global-resource-type';
import { ResourceCoreSymptomSchema } from '@/global-schema/resource/symptom-core-schema';
import React from 'react';
import { ResourceDetailAvailableList } from '../sheet/resource-detail-available-list';

interface ResourceLeafRowCellBodyProps<TData> {
  data: TData;
  alertMessage: ResourceAlertMessage;
}

// Define a type for the additionalInfo property to allow string indexing
type AdditionalInfoType = {
  [key: string]: {
    ALL?: any[];
    REGULAR?: any[];
    IRREGULAR?: any[];
  };
};

export const ResourceLeafRowCellBody = <
  TData extends ResourceCoreSymptomSchema & {
    additionalInfo?: AdditionalInfoType;
  }
>({
  data,
  alertMessage
}: ResourceLeafRowCellBodyProps<TData>) => {
  return (
    <React.Fragment>
      {data.additionalInfo &&
        Object.keys(data.additionalInfo).length > 0 &&
        Object.keys(data.additionalInfo).map((key, index) => {
          const info = data.additionalInfo?.[key];
          const hasAvailableTime =
            (Array.isArray(info?.ALL) && info.ALL?.length > 0) ||
            (Array.isArray(info?.REGULAR) && info.REGULAR?.length > 0) ||
            (Array.isArray(info?.IRREGULAR) && info.IRREGULAR?.length > 0);

          return (
            hasAvailableTime && (
            <div
              key={key + index}
              className='flex flex-col gap-5 overflow-auto custom-scrollbar scrollbar-stable -mr-3 -mb-1'>
              <ResourceDetailAvailableList
                templateId={data.templateId}
                timeAvailable={info && info.ALL ? info.ALL : []}
                badgeText={RESOURCE_AVAILABLE_TIME.ALL_TIME}
                classificationType={'ACCEPTABLE'}
                availablePattern={'ALL'}
                variant='allTime'
                alertMessage={alertMessage}
                resourceType={'SYMPTOM'}
                acceptCondition={key as 'ALL' | 'EMERGENCY' | 'BYPASS'}
              />

              <ResourceDetailAvailableList
                templateId={data.templateId}
                timeAvailable={info && info.REGULAR ? info.REGULAR : []}
                badgeText={RESOURCE_AVAILABLE_TIME.REGULAR_TIME}
                classificationType={'EMERGENCY_TREATMENT_ONLY'}
                availablePattern={'REGULAR'}
                variant='regularTime'
                alertMessage={alertMessage}
                resourceType={'SYMPTOM'}
                acceptCondition={key as 'ALL' | 'EMERGENCY' | 'BYPASS'}
              />

              <ResourceDetailAvailableList
                templateId={data.templateId}
                timeAvailable={info && info.IRREGULAR ? info.IRREGULAR : []}
                badgeText={RESOURCE_AVAILABLE_TIME.IRREGULAR_TIME}
                classificationType={'BYPASS_REQUIRED'}
                availablePattern={'IRREGULAR'}
                variant='irregularTime'
                alertMessage={alertMessage}
                resourceType={'SYMPTOM'}
                acceptCondition={key as 'ALL' | 'EMERGENCY' | 'BYPASS'}
              />
            </div>
            )
          );
        })}
    </React.Fragment>
  );
};
