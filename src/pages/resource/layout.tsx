import { useFetchHospitalOperationHoursQuery } from '@/domain/hospital/state/query/use-fetch-hospital-operation-hours-query';
import { useFetchResourceDiseaseQuery } from '@/domain/resource/state/query/use-fetch-resource-query';
import { useFetchResourceSymptomQuery } from '@/domain/resource/state/query/use-fetch-resource-symptom-query';
import { clearTokensWithLogout } from '@/global-state/store/use-global-auth-store';
import { ResourcePage } from './page';

export const ResourcePageLayout = () => {
  const {
    data: tableData,
    isLoading: isTableLoading,
    refetch: isTableRefetch,
    isError: isTableError
  } = useFetchResourceDiseaseQuery();

  const { data: symptomData, isLoading: isSymptomLoading } = useFetchResourceSymptomQuery();
  const { data, error, isLoading } = useFetchHospitalOperationHoursQuery();

  if (isTableError)
    return (
      <div className='flex justify-center items-center h-[100vh] gap-3 grid-cols-2'>
        {/* {error.message} */}
        <button onClick={() => isTableRefetch()}>재요청</button>
        <button onClick={() => clearTokensWithLogout()}>재 로그인</button>
      </div>
    );

  return (
    <ResourcePage
      isTableLoading={isTableLoading}
      tableData={tableData ?? []}
      symptomData={symptomData ?? []}
      isSymptomLoading={isSymptomLoading}
      hospitalDataError={error}
      hospitalOperationData={data ?? []}
      isHospitailDataLoading={isLoading}
    />
  );
};
