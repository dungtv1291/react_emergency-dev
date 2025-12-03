import { RESOURCE_AVAILABLE_TIME } from '@/domain/const/constant';
import { ResourceAlertMessage } from '@/domain/resource/types/global-resource-type';
import { ResourceCoreDiseaseSchema } from '@/global-schema/resource/disease-core-schema';
import React from 'react';
import { ResourceDetailAvailableList } from '../sheet/resource-detail-available-list';

interface ResourceLeafRowCellBodyProps<TData> {
  data: TData;
  alertMessage: ResourceAlertMessage;
}

export const ResourceLeafRowCellBody = <
  TData extends ResourceCoreDiseaseSchema
>({
  data,
  alertMessage
}: ResourceLeafRowCellBodyProps<TData>) => {
  const { allTimeList, regularTimeList, irregularTimeList } =
    data.severeDiseaseAvailable;

  return (
    <React.Fragment>
      <div className='flex flex-col gap-3 overflow-auto custom-scrollbar scrollbar-stable -mr-3 -mb-1'>
        <ResourceDetailAvailableList
          templateId={data.templateId}
          timeAvailable={allTimeList}
          badgeText={RESOURCE_AVAILABLE_TIME.ALL_TIME}
          availablePattern={'ALL'}
          variant='allTime'
          alertMessage={alertMessage}
          resourceType={'DISEASE'}
          severity={allTimeList.length > 0 ? data.severity as 'MILD' | 'SEVERE' : ''}
        />

        <ResourceDetailAvailableList
          templateId={data.templateId}
          timeAvailable={regularTimeList}
          badgeText={RESOURCE_AVAILABLE_TIME.REGULAR_TIME}
          availablePattern={'REGULAR'}
          variant='regularTime'
          alertMessage={alertMessage}
          resourceType={'DISEASE'}
          severity={allTimeList.length == 0 && regularTimeList.length > 0 ? data.severity as 'MILD' | 'SEVERE' : ''}
        />

        <ResourceDetailAvailableList
          templateId={data.templateId}
          timeAvailable={irregularTimeList}
          badgeText={RESOURCE_AVAILABLE_TIME.IRREGULAR_TIME}
          availablePattern={'IRREGULAR'}
          variant='irregularTime'
          alertMessage={alertMessage}
          resourceType={'DISEASE'}
          severity={allTimeList.length == 0 && regularTimeList.length == 0 && irregularTimeList.length > 0 ? data.severity as 'MILD' | 'SEVERE' : ''}
        />
      </div>
    </React.Fragment>
  );
};
