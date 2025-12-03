import { Button } from '@/components/ui/button';

import { DataTableSkeleton } from '@/components/@global/global-data-table-skeleton';

import { responseBedListPatientSchema } from '@/domain/bed/schema/bedList-schema';
import { returnResponseBedZoneSchema } from '@/domain/bed/schema/bedZone-schema';
import { responsePatientVOSchema } from '@/domain/patient/schema/patientVO-schema';
import { useFetchPatientBedListQuery } from '@/domain/patient/state/query/use-fetch-patient-bed-list-query';
import { useFetchBedPageReferPatientQuery } from '@/domain/patient/state/query/use-fetch-refer-patient-list-query';
import { clearTokensWithLogout } from '@/global-state/store/use-global-auth-store';
import { BedPage } from './page';
import { useFetchBedPageBedZoneQuery } from './state/query/use-fetch-bedPage-bedZone-query';

export const BedPageLayout = () => {
  const {
    data: bedListData,
    isLoading: isBedListLoading,
    isError: isBedListError,
    refetch: refetchBedList
  } = useFetchPatientBedListQuery();
  const {
    data: referredPatients,

    isError: isReferredPatients,
    isLoading: isReferredPatientsLoading,
    refetch: refetchReferredPatients
  } = useFetchBedPageReferPatientQuery();
  const {
    data: bedZoneList,
    isError: isBedZoneList,
    isLoading: isBedZoneListLoading,
    refetch: refetchBedZone
  } = useFetchBedPageBedZoneQuery();

  /**
   * @todo 승연님 로딩 Skeleton해주세요
   */
  if (isBedListLoading || isReferredPatientsLoading || isBedZoneListLoading)
    return <DataTableSkeleton columnCount={20} />;

  if (isBedListError || isReferredPatients)
    return (
      <div>
        {isReferredPatients && (
          <Button onClick={() => refetchReferredPatients()}>
            데이터 요청에 실패했습니다. 재요청 하시겠습니까?
          </Button>
        )}
        {isBedListError && (
          <Button onClick={() => refetchBedList()}>
            데이터 요청에 실패했습니다. 재요청 하시겠습니까?
          </Button>
        )}
        {isBedZoneList && (
          <Button onClick={() => refetchBedZone()}>
            데이터 요청에 실패했습니다. 재요청 하시겠습니까?
          </Button>
        )}
        <Button onClick={() => clearTokensWithLogout()}>재 로그인</Button>
      </div>
    );

  const validatedBedList = responseBedListPatientSchema.parse(
    bedListData ? Array.from(bedListData.values()) : []
  );
  const validatedReferredPatients = responsePatientVOSchema.parse(
    referredPatients ? Array.from(referredPatients.values()) : []
  );

  const validatedBedZoneList = returnResponseBedZoneSchema.parse(
    bedZoneList ? Array.from(bedZoneList.values()) : []
  );
  return (
    <BedPage
      bedList={validatedBedList}
      bedZoneList={validatedBedZoneList}
      referredPatients={validatedReferredPatients}
    />
  );
};
