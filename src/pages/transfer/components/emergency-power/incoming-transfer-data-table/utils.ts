import { TransferIncomingSchema } from '@/domain/transfer/schema/transfer-patient-fetch-schema';
import { FilterFn, Row } from '@tanstack/react-table';
import { TRANSFER_STATUS_COLUMN_MAP } from '../../../const/status';

/**
 * @function customGlobalFilterFn
 * @description
 * 테이블 전체에 적용되는 커스텀 전역 필터 함수입니다.
 * IncomingDataTable 컴포넌트에서 분리하여 코드 구성을 개선하고,
 * 컴포넌트 파일이 UI 렌더링 로직에 집중하도록 합니다.
 * 'responseStatusCodeName' 컬럼의 경우, '무응답' 상태를 포함하여 필터링합니다.
 * 다른 컬럼들은 기본 전역 필터와 유사하게 동작합니다.
 *
 * @param row - 필터링할 테이블 행 객체
 * @param _ - 컬럼 ID (이 함수에서는 사용되지 않음)
 * @param filterValue - 사용자가 입력한 필터 값
 * @returns {boolean} - 행이 필터 조건을 만족하면 true, 그렇지 않으면 false
 */
export const customGlobalFilterFn: FilterFn<TransferIncomingSchema> = (
  row: Row<TransferIncomingSchema>,
  _: string,
  filterValue: any
): boolean => {
  const normalizedFilterValue = String(filterValue).toLowerCase();
  if (!normalizedFilterValue) return true; // No filter applied

  const responseStatusCodeName = row.original.response?.responseStatusCodeName;
  let displayedStatusText: string;
  if (!responseStatusCodeName) {
    displayedStatusText = '무응답';
  } else {
    const displayMap =
      TRANSFER_STATUS_COLUMN_MAP.INCOMING_TABLE_COLUMN.responseStatusEnumName;
    displayedStatusText =
      displayMap[responseStatusCodeName as keyof typeof displayMap] ||
      responseStatusCodeName;
  }

  if (displayedStatusText.toLowerCase().includes(normalizedFilterValue)) {
    return true;
  }

  // Fallback: Check other visible cell values for the global filter term
  for (const cell of row.getVisibleCells()) {
    // Skip the status column as we handled it specifically
    if (cell.column.id === 'response.responseStatusCodeName') continue;

    const cellValue = cell.getValue();
    if (String(cellValue).toLowerCase().includes(normalizedFilterValue)) {
      return true;
    }
  }

  return false;
};
