import { TransferRequestSchema } from '@/domain/transfer/schema/transfer-patient-fetch-schema';
import {
  ColumnDef,
  SortingState,
  getCoreRowModel,
  getExpandedRowModel,
  getFilteredRowModel,
  getSortedRowModel,
  useReactTable
} from '@tanstack/react-table';
import React from 'react';
import { RequestDataTableBody } from './data-table-body';
import { RequestDataTableHeader } from './data-table-header';
import { RequestDataTableToolbar } from './data-table-toolbar';
import { RequestDataTableToolbarButton } from './data-table-toolbar-button';

interface RequestDataTableProps<TData, TValue> {
  data: TData[];
  columns: ColumnDef<TData, TValue>[];
}
export const RequestDataTable = <
  TData extends TransferRequestSchema,
  TValue extends keyof TransferRequestSchema
>({
  data,
  columns
}: RequestDataTableProps<TData, TValue>) => {
  // 기본 정렬 상태 설정 - 의뢰일시 기준 내림차순
  const [sorting, setSorting] = React.useState<SortingState>([
    {
      id: 'patient.referrerDt',
      desc: true
    }
  ]);

  const table = useReactTable<TData>({
    data,
    columns,
    state: {
      sorting
    },
    onSortingChange: setSorting,
    getCoreRowModel: getCoreRowModel(),
    getSortedRowModel: getSortedRowModel(),
    getFilteredRowModel: getFilteredRowModel(),
    getExpandedRowModel: getExpandedRowModel(),
    getColumnCanGlobalFilter: () => true,
    getRowCanExpand: () => true
  });

  return (
    <div className='p-3 overflow-hidden'>
      <div className='flex items-center justify-between mb-2'>
        <h4 className='text-sm  dark:text-gray-300'>
          전원 요청 내역 (본원 ⟶ 타병원)
        </h4>
        <RequestDataTableToolbarButton />
      </div>

      <RequestDataTableToolbar table={table} />

      <div className='!mt-2'>
        <RequestDataTableHeader headerGroups={table.getHeaderGroups()} />
        <RequestDataTableBody rows={table.getRowModel()?.rows} />
      </div>
    </div>
  );
};
