import { GlobalStateConfigType } from '@/global-state/types/global-comm';
import { getHospitalCategoryColor } from '@/pages/transfer/utils/hospital-category-color';

interface FormTransferRequestHospitalCategoryPanelProps {
  globalState: GlobalStateConfigType;
}
export const FormTransferRequestHospitalCategoryPanel = ({
  globalState
}: FormTransferRequestHospitalCategoryPanelProps) => {
  const hospitalList =
    globalState.get('hospital')?.data?.emergencyHospitalList ?? [];
  const uniqueCategoriesMap = new Map<
    number,
    { hospitalTypeCodeId: number; hospitalTypeCodeName: string }
  >();
  hospitalList.forEach((hospital) => {
    // hospital 객체와 hospitalTypeCodeId가 유효하고, Map에 아직 없는 경우에만 추가합니다.
    if (
      hospital?.hospitalTypeCodeId &&
      !uniqueCategoriesMap.has(hospital.hospitalTypeCodeId)
    ) {
      uniqueCategoriesMap.set(hospital.hospitalTypeCodeId, {
        hospitalTypeCodeId: hospital.hospitalTypeCodeId,
        // hospitalTypeCodeName이 없을 경우 '알 수 없는 유형'으로 표시합니다.
        hospitalTypeCodeName: hospital.hospitalTypeCodeName
      });
    }
  });
  const uniqueCategories = Array.from(uniqueCategoriesMap.values()).sort(
    (a, b) => a.hospitalTypeCodeId - b.hospitalTypeCodeId
  );

  return (
    <div className='flex gap-6 justify-center items-center text-xs mt-1'>
      {uniqueCategories.map((category) => (
        <span className='relative' key={category.hospitalTypeCodeId}>
          {category.hospitalTypeCodeName}
          {/* getHospitalCategoryColor style 추가 */}
          <div
            className='absolute w-2 h-2 -left-3 top-1 rounded-full'
            style={{
              backgroundColor: getHospitalCategoryColor(
                category.hospitalTypeCodeId
              )
            }}
          />
        </span>
      ))}
    </div>
  );
};
