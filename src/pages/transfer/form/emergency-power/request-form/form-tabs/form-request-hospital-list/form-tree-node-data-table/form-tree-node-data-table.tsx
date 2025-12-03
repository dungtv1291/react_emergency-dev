import { Skeleton } from '@/components/ui/skeleton';
import { DiseaseAvailableCoreSchema } from '@/global-schema/resource/disease-available-schema';
import {
  ColumnDef,
  getCoreRowModel,
  getExpandedRowModel,
  getFilteredRowModel,
  getGroupedRowModel,
  Row,
  useReactTable
} from '@tanstack/react-table';
import React from 'react';
import { HospitalCard } from './data-table-hospital-card-row';
import { LeftTreeRow } from './data-table-left-tree-row';
import { RightTreeRow } from './data-table-right-tree-row';

export const FormTreeNodeDataTable = <T extends DiseaseAvailableCoreSchema>({
  data,
  columns,
  globalFilter,
  onGlobalFilterChange,
  isLoading
}: {
  data: T[];
  columns: ColumnDef<T>[];
  globalFilter: string;
  onGlobalFilterChange: (value: string) => void;
  isLoading: boolean;
}) => {
  const [grouping, _] = React.useState<string[]>([
    'department',
    'diagnosis',
    'classification',
    'severity',
    'hospitalName'
  ]);

  const table = useReactTable<T>({
    data,
    columns,
    state: {
      grouping,
      globalFilter
    },
    enableGlobalFilter: true,
    onGlobalFilterChange: onGlobalFilterChange,
    globalFilterFn: 'includesString',
    getCoreRowModel: getCoreRowModel(),
    getGroupedRowModel: getGroupedRowModel(),
    getExpandedRowModel: getExpandedRowModel(),
    getFilteredRowModel: getFilteredRowModel(),

    filterFromLeafRows: true
  });

  const rows = table.getRowModel().rows;
  // ✅ 4구역 분리
  const leftTreeRows = rows.filter(
    (row) =>
      row.groupingColumnId === 'department' ||
      row.groupingColumnId === 'diagnosis'
  );
  const rightTreeRows = rows.filter(
    (row) =>
      row.groupingColumnId === 'classification' ||
      row.groupingColumnId === 'severity'
  );

  const hospitalCardRows = rows.filter(
    (row) => row.groupingColumnId === 'hospitalName'
  );
  if (isLoading) return <Skeleton className='w-full h-full' />;
  return (
    <>
      {/* 최상단 */}
      <div className='flex gap-2'>
        {/* 좌측 트리 */}
        <div
          className='p-2 flex-1 dark:bg-[#252526]
          dark:shadow-[inset_0px_2px_3px_#00000029,0px_0px_2px_#FFFFFF14] rounded-md'>
          <div className='overflow-y-auto h-56 w-60'>
            {leftTreeRows.map((row) => (
              <div key={row.id}>{renderRow(row)}</div>
            ))}
          </div>
        </div>
        {/* 우측 트리 */}
        <div
          className='p-2 flex-1 dark:bg-[#252526]
          dark:shadow-[inset_0px_2px_3px_#00000029,0px_0px_2px_#FFFFFF14] rounded-md'>
          <div className='flex-1 overflow-y-auto h-56'>
            {rightTreeRows.map((row) => (
              <div key={row.id}>{renderRow(row)}</div>
            ))}
          </div>
        </div>
      </div>

      {/* 중간 병원 카드 리스트 */}
      <div className=''>{renderHospitalCardList(hospitalCardRows)}</div>
    </>
  );
};
const renderRow = <T extends DiseaseAvailableCoreSchema>(row: Row<T>) => {
  const { groupingColumnId } = row;

  if (groupingColumnId === 'department' || groupingColumnId === 'diagnosis') {
    return <LeftTreeRow<T> row={row} />;
  }

  if (
    groupingColumnId === 'classification' ||
    groupingColumnId === 'severity'
  ) {
    return <RightTreeRow row={row} />;
  }

  return null;
};
const renderHospitalCardList = <T extends DiseaseAvailableCoreSchema>(
  rows: Row<T>[]
) => {
  return <HospitalCard<T> rows={rows} />;
};
