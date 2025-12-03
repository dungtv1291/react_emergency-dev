import { ResourceCoreSymptomSchema } from '@/global-schema/resource/symptom-core-schema';
import React, { useState } from 'react';
import { columnDef } from '../components/data-table/column-defs';

import {
  ColumnDef,
  getCoreRowModel,
  getExpandedRowModel,
  getFilteredRowModel,
  getGroupedRowModel,
  useReactTable
} from '@tanstack/react-table';

interface ResourceDataTableProps<TData> {
  data: TData[];
}

export const useResourceSymptomDataTable = <TData extends ResourceCoreSymptomSchema>({
  data
}: ResourceDataTableProps<TData>) => {
  // columns는 data에 의존하지 않으므로 한 번만 계산
  const columns = React.useMemo(() => columnDef, []) as ColumnDef<TData>[];
  const [grouping, _] = useState<string[]>([
    'department',
    'symptoms',
    'classification',
    'severity'
  ]);

  // rows 상태 관리

  // Hook은 최상위 레벨에서 호출
  const table = useReactTable<TData>({
    columns,
    data,
    state: {
      grouping
    },
    getCoreRowModel: getCoreRowModel(),
    getFilteredRowModel: getFilteredRowModel(),
    getGroupedRowModel: getGroupedRowModel(),
    getExpandedRowModel: getExpandedRowModel(),
    globalFilterFn: 'includesString',
    filterFns: 'includesString',
    filterFromLeafRows: true,
    enableRowSelection: true,
    enableGlobalFilter: true,
    enableExpanding: true,
    getColumnCanGlobalFilter: () => true,
    // 확장 행 상태 관리  이걸 추가해야 확장 행 상태 관리가 됨 -> data 리렌더링 시 확장 행 유지가 됨
    autoResetExpanded: false
  });

  const rows = table.getRowModel().rows;

  return {
    rows,
    table
  };
};
