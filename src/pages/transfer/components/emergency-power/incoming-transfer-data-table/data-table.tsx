import { TransferIncomingSchema } from '@/domain/transfer/schema/transfer-patient-fetch-schema';
import {
  ColumnDef,
  getCoreRowModel,
  getFilteredRowModel,
  getSortedRowModel,
  SortingState,
  useReactTable
} from '@tanstack/react-table';
import React from 'react';
import { IncomingDataTableBody } from './data-table-body';
import { IncomingDataTableHeader } from './data-table-header';
import { IncomingDataTableToolbar } from './data-table-toolbar';
import { customGlobalFilterFn } from './utils';

interface IncomingDataTableProps<TData, TValue> {
  data: TData[];
  columns: ColumnDef<TData, TValue>[];
}

export const IncomingDataTable = <
  TData extends TransferIncomingSchema,
  TValue
>({
  data,
  columns
}: IncomingDataTableProps<TData, TValue>) => {
  const [sorting, setSorting] = React.useState<SortingState>([
    {
      id: 'referrerDt',
      desc: true
    }
  ]);
  const table = useReactTable({
    data,
    columns,
    state: {
      sorting
    },
    onSortingChange: setSorting,
    getCoreRowModel: getCoreRowModel(),
    getSortedRowModel: getSortedRowModel(),
    getFilteredRowModel: getFilteredRowModel(),
    globalFilterFn: customGlobalFilterFn
  });

  return (
    <div className='p-3 overflow-hidden'>
      <div className='flex items-center h-[32px] mb-2'>
        <h4 className='text-sm  dark:text-gray-300 '>
          전원 의뢰 내역 (타병원 ⟶ 본원)
        </h4>
      </div>

      <IncomingDataTableToolbar table={table} />
      <div className='!mt-2'>
        <IncomingDataTableHeader headerGroups={table.getHeaderGroups()} />
        <IncomingDataTableBody rows={table.getRowModel()?.rows} />
      </div>
    </div>
  );
};
