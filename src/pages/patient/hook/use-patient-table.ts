import { PatientVOSchema } from '@/domain/patient/schema/patientVO-schema';
import {
  ColumnDef,
  ColumnFiltersState,
  SortingState,
  getCoreRowModel,
  getFacetedRowModel,
  getFacetedUniqueValues,
  getFilteredRowModel,
  getSortedRowModel,
  useReactTable
} from '@tanstack/react-table';
import React from 'react';
import { PerformanceMonitor } from '../performance/PerformanceMonitor';
import { globalPatientTableFilter } from '../util/filter';

/**
 * 환자 테이블 인스턴스를 생성하는 커스텀 훅
 * 필터링 및 정렬 성능 측정 기능 포함
 *
 * @param columns 테이블 칼럼 정의
 * @param data 테이블 데이터
 * @returns 테이블 인스턴스
 */
export function usePatientTable<
  TData extends PatientVOSchema,
  TValue extends keyof PatientVOSchema
>(columns: ColumnDef<TData, TValue>[], data: TData[]) {
  // 성능 모니터 인스턴스 생성
  const performanceMonitor = React.useRef(PerformanceMonitor.getInstance());
  const isInitialRender = React.useRef(true);
  const prevFilteredRowCount = React.useRef(data.length);

  const [sorting, setSorting] = React.useState<SortingState>([
    { id: 'referrerDt', desc: true }
  ]);
  const [columnFilters, setColumnFilters] = React.useState<ColumnFiltersState>(
    []
  );
  const [globalFilter, setGlobalFilter] = React.useState('');

  // 테이블 인스턴스 생성
  const table = useReactTable<TData>({
    columns,
    data,
    state: {
      sorting,
      columnFilters,
      globalFilter
    },
    // 상태 변경 핸들러 (성능 측정 포함)
    onColumnFiltersChange: (filters) => {
      const prevFiltersCount = columnFilters.length;
      const newFiltersCount = filters.length;

      // 필터 추가 또는 제거될 때만 측정 시작
      if (prevFiltersCount !== newFiltersCount) {
        const action =
          newFiltersCount > prevFiltersCount
            ? '컬럼 필터 적용'
            : '컬럼 필터 초기화';
        performanceMonitor.current.startFilterMeasure(action, data.length);
      }
      setColumnFilters(filters);
    },
    onGlobalFilterChange: (value) => {
      const prevValue = globalFilter;
      const action =
        !prevValue && value
          ? '글로벌 필터 적용'
          : prevValue && !value
            ? '글로벌 필터 초기화'
            : '필터 변경';

      if (prevValue !== value) {
        performanceMonitor.current.startFilterMeasure(action, data.length);
      }
      setGlobalFilter(value);
    },
    onSortingChange: setSorting,

    // 테이블 기능 설정
    getCoreRowModel: getCoreRowModel(),
    getFilteredRowModel: getFilteredRowModel(),
    getFacetedRowModel: getFacetedRowModel(),
    getFacetedUniqueValues: getFacetedUniqueValues(),
    getSortedRowModel: getSortedRowModel(),
    getColumnCanGlobalFilter: () => true,
    // 필터링 설정
    enableGlobalFilter: true,
    globalFilterFn: globalPatientTableFilter

    // // 디버깅
    // debugTable: process.env.NODE_ENV === 'development'
  });

  // 테이블 참조 생성
  const tableRef = React.useRef(table);
  tableRef.current = table;

  // 초기 렌더링 시간 측정
  React.useEffect(() => {
    if (isInitialRender.current) {
      const dataSize = new TextEncoder().encode(JSON.stringify(data)).length;
      performanceMonitor.current.startInitialRender(data.length, dataSize);

      // 브라우저가 페이지를 완전히 렌더링한 후 측정 완료
      const timerId = setTimeout(() => {
        performanceMonitor.current.markInitialRenderComplete();
        isInitialRender.current = false;
      }, 100);

      return () => clearTimeout(timerId);
    }
  }, [data]);

  // 필터링 변경 감지 (필터링 후 행 수 변경 시)
  React.useEffect(() => {
    const filteredRows = table.getFilteredRowModel().rows;
    const currentFilteredRowCount = filteredRows.length;

    // 필터링이 방금 적용되었는지 확인
    if (prevFilteredRowCount.current !== currentFilteredRowCount) {
      // 필터링 완료 시점 기록
      performanceMonitor.current.markFilterEnd(currentFilteredRowCount);
      prevFilteredRowCount.current = currentFilteredRowCount;
    }
  }, [table.getFilteredRowModel().rows.length]);

  // 렌더링 완료 감지
  React.useEffect(() => {
    // 렌더링 완료 시점 기록
    performanceMonitor.current.markRenderEnd();
  }, [table.getRowModel().rows]);

  // 필터 시작 지점 핸들러 - 외부 컴포넌트에서 사용 가능
  const handleFilterStart = React.useCallback(
    (action: string) => {
      performanceMonitor.current.startFilterMeasure(action, data.length);
    },
    [data.length]
  );

  // 테이블 인스턴스와 성능 측정 핸들러 반환
  return {
    table,
    handleFilterStart,
    performanceMonitor: performanceMonitor.current
  };
}
