import {
  ColumnDef,
  flexRender,
  getCoreRowModel,
  getPaginationRowModel,
  useReactTable,
  getFilteredRowModel,
  getSortedRowModel
} from '@tanstack/react-table';

import React from 'react';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow
} from '@/components/ui/table';
import { TransferPatientSchema } from '../../schema/transfer-patient';
import { TablePagination } from './data-table-pagination';
import { CaseDataTableToolbar } from './data-table-toolbar';
import { REPLACE_EMPTY } from '@/domain/patient/schema/patient-input-field-schema';
import { cn } from '@/lib/utils';
import { openGlobalDialog } from '@/global-state/store/use-global-dialog-store';
import { PatientHistoryModal } from '../modal/modal';

interface DataTableProps<TData, TValue> {
  data: TData[];
  columns: ColumnDef<TData, TValue>[];
  rowCount: number;
  pagination: { pageIndex: number; pageSize: number };
  onPaginationChange: React.Dispatch<
    React.SetStateAction<{
      pageIndex: number;
      pageSize: number;
    }>
  >;
  searchKeyword: string;
  onSearchChange: (value: string) => void;
  onDateSearchChange: (startDate: string, endDate: string) => void;
}
export const ManageTransferPatientDataTable = <
  TData extends TransferPatientSchema,
  TValue extends keyof TData
>({
  data,
  columns,
  rowCount,
  pagination,
  onPaginationChange,
  onSearchChange,
  searchKeyword,
  onDateSearchChange
}: DataTableProps<TData, TValue>) => {
  const table = useReactTable({
    data,
    columns,
    getCoreRowModel: getCoreRowModel(),
    getPaginationRowModel: getPaginationRowModel(),
    getSortedRowModel: getSortedRowModel(),
    getFilteredRowModel: getFilteredRowModel(),
    onPaginationChange,
    manualPagination: true,
    rowCount,
    pageCount: Math.ceil(rowCount / pagination.pageSize),
    state: {
      pagination
    }
  });

  return (
    <div className='mt-10 p-2'>
      <div className='bg-[#222326] rounded-sm p-3 h-[calc(100dvh-4.5rem)]'>
        <CaseDataTableToolbar
          table={table}
          searchKeyword={searchKeyword}
          onPaginationChange={onPaginationChange}
          onSearchChange={onSearchChange}
          onDateSearchChange={onDateSearchChange}
        />

        <Table
          className='[&_td:first-child]:py-0 [&_td:first-child]:pr-0 font-light text-center border-collapse border-spacing-x-0 whitespace-nowrap [&_td]:py-0 [&_th]:px-2 [&_td]:h-11 table-fixed w-full [&_th]:dark:text-[#D1D5DB]'
          divClassName='custom-scrollbar max-h-[calc(100dvh-13rem)] overflow-auto'>
          <TableHeader
            className='sticky top-0 z-[9] bg-white/80 dark:bg-[#3C3C40] backdrop-blur-sm 
          shadow-md border-b border-gray-200 dark:border-[#FFFFFF0A]'>
            {table.getHeaderGroups().map((headerGroup) => (
              <TableRow key={headerGroup.id}>
                {headerGroup.headers.map((header) => {
                  return (
                    <TableHead
                      key={header.id}
                      colSpan={header.colSpan}
                      className={cn(
                        'p-0',
                        header.id === REPLACE_EMPTY.REPLACE_LABEL &&
                          'w-2 px-0 min-w-1 max-w-2 pr-2.5 lg:pr-2'
                      )}
                      style={
                        header.id === REPLACE_EMPTY.REPLACE_LABEL
                          ? { width: '6px', minWidth: '4px', maxWidth: '8px' }
                          : {
                              width: `${header.getSize()}px`,
                              minWidth: `${header.getSize()}px`,
                              maxWidth: `${header.getSize()}px`
                            }
                      }>
                      {header.isPlaceholder
                        ? null
                        : flexRender(
                            header.column.columnDef.header,
                            header.getContext()
                          )}
                    </TableHead>
                  );
                })}
              </TableRow>
            ))}
          </TableHeader>
          <TableBody
            className='bg-[linear-gradient(180deg,_#ffffff0f_0%,_#ffffff08_100%)] shadow-[inset_0_3px_6px_#00000029,_0_3px_6px_#000000]
          border border-[#ffffff0a]'>
            {table.getRowModel().rows?.length ? (
              table.getRowModel().rows.map((row) => (
                <TableRow
                  key={row.id}
                  onDoubleClick={() => {
                    openGlobalDialog(PatientHistoryModal, {
                      rowData: row.original,
                      display: true
                    });
                  }}
                  className='border-y-4'>
                  {row.getVisibleCells().map((cell) => {
                    return (
                      <TableCell key={cell.id}>
                        {flexRender(
                          cell.column.columnDef.cell,
                          cell.getContext()
                        )}
                      </TableCell>
                    );
                  })}
                </TableRow>
              ))
            ) : (
              <TableRow>
                <TableCell colSpan={table.getAllColumns().length}>
                  데이터가 없습니다.
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
        <TablePagination table={table} />
      </div>
    </div>
  );
};
