import { PatientVOSchema } from '@/domain/patient/schema/patientVO-schema';
import { Row } from '@tanstack/react-table';
import { useVirtualizer } from '@tanstack/react-virtual';
import React from 'react';

interface UsePatientTableVirtualizationProps<TData> {
  rows: Row<TData>[];
  overScan?: number;
  estimateSize?: number;
}

/**
 * 환자 테이블 가상화 훅
 * @param rows 테이블 데이터
 * @param overScan 오버스캔 값
 * @param estimateSize 추정 행 높이
 * @returns 테이블 참조, 가상화 뷰어, 패딩 높이
 */
export const usePatientTableVirtualization = <TData extends PatientVOSchema>({
  rows,
  overScan = 10,
  estimateSize = 80
}: UsePatientTableVirtualizationProps<TData>) => {
  const tableRef = React.useRef<HTMLDivElement>(null);

  const rowVirtualizer = useVirtualizer({
    count: rows.length,
    getScrollElement: () => tableRef.current,
    estimateSize: () => estimateSize,
    overscan: overScan
  });

  // 가상화된 가시 행들의 총 높이
  const totalHeight = rowVirtualizer.getTotalSize();

  // 상단 패딩 높이
  const virtualPaddingTop = rowVirtualizer.getVirtualItems()[0]?.start || 0;

  // Virtualization이 적용된 패딩 관리를 위한 스타일
  const virtualPaddingBottom =
    totalHeight -
    (virtualPaddingTop +
      (rowVirtualizer.getVirtualItems().at(-1)?.end || 0) -
      (rowVirtualizer.getVirtualItems()[0]?.start || 0));

  return {
    tableRef,
    rowVirtualizer,
    virtualPaddingBottom,
    virtualPaddingTop
  };
};
