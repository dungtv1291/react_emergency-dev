import { PatientVOSchema } from '@/domain/patient/schema/patientVO-schema';
import { useBedPageAllEmergencyColunmFilterStore } from '@/pages/bed/state/store/all-emergency-room/use-all-emergency-global-column-filter-store';
import { useBedPageAllEmergencyGlobalFilterStore } from '@/pages/bed/state/store/all-emergency-room/use-all-emergency-global-filter-store';
import {
  ColumnDef,
  getCoreRowModel,
  getFacetedRowModel,
  getFacetedUniqueValues,
  getFilteredRowModel,
  getSortedRowModel,
  SortingState,
  useReactTable
} from '@tanstack/react-table';
import { useMemo, useState } from 'react';

interface UseReferredTableProps<TData, TValue> {
  columns: ColumnDef<TData, TValue>[];
  data: TData[];
  useFilters?: boolean;
}

export function useReferredTable<
  TData extends PatientVOSchema,
  TValue extends keyof PatientVOSchema
>({ columns, data, useFilters = true }: UseReferredTableProps<TData, TValue>) {
  const [sorting, setSorting] = useState<SortingState>([]);

  const globalFilter = useBedPageAllEmergencyGlobalFilterStore(
    (state) => state.globalFilter
  );

  const columnFilters = useBedPageAllEmergencyColunmFilterStore(
    (state) => state.columnFilters
  );

  const filtersTable = useMemo(() => {
    return columnFilters.length > 0 ? columnFilters : [{ id: 'bed', value: [] }];
  }, [columnFilters]);

  const table = useReactTable<TData>({
    columns,
    data,
    state: useFilters
      ? {
          sorting,
          globalFilter,
          columnFilters: filtersTable
        }
      : {
          sorting
        },
    onSortingChange: setSorting,
    getCoreRowModel: getCoreRowModel(),
    getFilteredRowModel: getFilteredRowModel(),
    getFacetedRowModel: getFacetedRowModel(),
    getFacetedUniqueValues: getFacetedUniqueValues(),
    getSortedRowModel: getSortedRowModel(),
    enableGlobalFilter: useFilters,
    globalFilterFn: 'includesString'
  });

  return table;
}
