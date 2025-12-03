import {
  BedListPatientSchema,
  ResponseBedListPatientSchema
} from '@/domain/bed/schema/bedList-schema';
import { ReturnResponseBedZoneShema } from '@/domain/bed/schema/bedZone-schema';
import {
  draggableSchema,
  DraggableSchema
} from '@/domain/bed/schema/draggable-schema';
import { validateAndMap } from '@/domain/bed/utils/draggable-utils';
import { ResponsePatientVOSchema } from '@/domain/patient/schema/patientVO-schema';
import React from 'react';
import { groupByZoneFilter } from '../utils/bed-zone-util';
interface UseAssignedGroupedPatientProps {
  bedList: ResponseBedListPatientSchema;
  referredPatients: ResponsePatientVOSchema;
  bedZoneList: ReturnResponseBedZoneShema;
}
export const useAssignedGroupedPatient = ({
  bedList,
  referredPatients,
  bedZoneList
}: UseAssignedGroupedPatientProps) => {
  // 스키마 검증
  const validateBedList = validateAndMap(
    bedList,
    draggableSchema,
    () => true, // 추가 조건 없음
    (item) => item as BedListPatientSchema & DraggableSchema
  );

  // 그룹핑
  const groupByZonePatient = React.useMemo(
    () => groupByZoneFilter(validateBedList, bedZoneList),
    [bedList, bedZoneList]
  );

  // 그룹핑
  const groupByZoneReferredPatient = React.useMemo(
    () => groupByZoneFilter(referredPatients, bedZoneList),
    [referredPatients, bedZoneList]
  );
  return {
    groupByZonePatient,
    groupByZoneReferredPatient
  };
};
