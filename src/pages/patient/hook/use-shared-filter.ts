import { createQueryKey } from '@/tanstack-query-key/queryKey-factory';
import { sessionStorageUtil } from '@/utils/storage-utils';
import { useQueryClient } from '@tanstack/react-query';
import { Table } from '@tanstack/react-table';
import React from 'react';

interface FilterOption {
  refer?: string[];
  location?: (string | null)[];
  memo?: (string | null)[];
}

interface UseSharedFilterProps<TData> {
  table: Table<TData>;
  filterColumnsIds: string[];
  getFilterOptions: (tags: string[]) => FilterOption[];
  needsTreatmentOptions: { tag: string }[];
  notNeedsTreatmentOptions: { tag: string }[];
  onFilterStart?: (action: string, dataLength?: number) => void;
  isLoadingGlobalState?: boolean;
}
const NEEDS_TREATMENT_STORAGE_KEY = 'facetedFilter-진료 필요';
const NOT_NEEDS_TREATMENT_STORAGE_KEY = 'facetedFilter-진료 불필요';

export const useSharedFilter = <TData>({
  table,
  filterColumnsIds,
  getFilterOptions,
  needsTreatmentOptions,
  notNeedsTreatmentOptions,
  onFilterStart,
  isLoadingGlobalState
}: UseSharedFilterProps<TData>) => {
  // 공유된 필터 상태 (Set 사용 유지)
  const [sharedFilterValues, setSharedFilterValues] = React.useState<
    Set<string>
  >(() => {
    const needsStored =
      sessionStorageUtil.get<string[]>('facetedFilter-진료 필요') || [];
    const notNeedsStored =
      sessionStorageUtil.get<string[]>('facetedFilter-진료 불필요') || [];
    return new Set([...needsStored, ...notNeedsStored]);
  });

  // 테이블 필터 업데이트 함수
  const updateTableFilters = React.useCallback(
    (values: string[]) => {
      filterColumnsIds.forEach((columnId) => {
        table.getColumn(columnId)?.setFilterValue(() => {
          return values.length > 0 ? getFilterOptions(values) : [];
        });
      });
    },
    [table, filterColumnsIds, getFilterOptions]
  );

  // 초기 마운트 시 저장된 필터 값 적용
  React.useEffect(() => {
    if (isLoadingGlobalState) return;
    const initialValues = Array.from(sharedFilterValues);
    if (initialValues.length > 0) {
      updateTableFilters(initialValues);
    }
  }, [isLoadingGlobalState]); // 빈 의존성 배열로 마운트 시 한 번만 실행

  // 필터 값 변경 처리
  const handleValueChange = React.useCallback(
    (values: string[], allValues: string[], storageKey: string) => {
      // 필터 적용 시작 알림
      if (onFilterStart) {
        const action = values.length > 0 ? '필터 적용' : '필터 초기화';
        onFilterStart(action, values.length);
      }

      let newValues: string[];

      if (
        values.length === allValues.length &&
        values.every((v) => allValues.includes(v))
      ) {
        // "전체" 선택 시 (길이와 값이 동일하면 전체로 간주)
        if (sharedFilterValues.size === allValues.length) {
          newValues = Array.from(sharedFilterValues).filter(
            (v) => !allValues.includes(v)
          );
        } else {
          newValues = [
            ...Array.from(sharedFilterValues),
            ...allValues.filter((v) => !sharedFilterValues.has(v))
          ];
        }
      } else {
        const otherFilterValues = Array.from(sharedFilterValues).filter((v) =>
          storageKey === 'facetedFilter-진료 필요'
            ? !needsTreatmentOptions.some((opt) => opt.tag === v)
            : !notNeedsTreatmentOptions.some((opt) => opt.tag === v)
        );
        newValues = [...otherFilterValues, ...values];
      }

      const updatedValues = new Set(newValues);
      setSharedFilterValues(updatedValues);

      sessionStorageUtil.setOrRemove(
        'facetedFilter-진료 필요',
        newValues.filter((v) =>
          needsTreatmentOptions.some((opt) => opt.tag === v)
        )
      );
      sessionStorageUtil.setOrRemove(
        'facetedFilter-진료 불필요',
        newValues.filter((v) =>
          notNeedsTreatmentOptions.some((opt) => opt.tag === v)
        )
      );
      updateTableFilters(newValues);
    },
    [
      sharedFilterValues,
      updateTableFilters,
      needsTreatmentOptions,
      notNeedsTreatmentOptions,
      onFilterStart
    ]
  );
  // 초기화 함수
  const handleResetFilters = React.useCallback(() => {
    setSharedFilterValues(new Set());
    sessionStorageUtil.remove('facetedFilter-진료 필요');
    sessionStorageUtil.remove('facetedFilter-진료 불필요');
    table.resetColumnFilters();
    useQueryClient().invalidateQueries({
      queryKey: createQueryKey.patient.all()
    });
  }, [table]);

  return {
    sharedFilterValues,
    handleValueChange,
    handleResetFilters,
    NEEDS_TREATMENT_STORAGE_KEY,
    NOT_NEEDS_TREATMENT_STORAGE_KEY
  };
};
