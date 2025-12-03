import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow
} from '@/components/ui/table';
import { ReferredForm } from '@/domain/patient/form/form-referred/referred-form';
import { PatientVOSchema } from '@/domain/patient/schema/patientVO-schema';
import { openGlobalDialog } from '@/global-state/store/use-global-dialog-store';

import { useBedPageAssignedGlobalColumnFilterStore } from '@/pages/bed/state/store/assigned-room/use-assigned-global-column-filter-store';
import { useBedPageAssignedGlobalFilterStore } from '@/pages/bed/state/store/assigned-room/use-assigned-global-filter-store';
import {
  ColumnDef,
  flexRender,
  getCoreRowModel,
  getFilteredRowModel,
  getSortedRowModel,
  SortingState,
  useReactTable
} from '@tanstack/react-table';
import React from 'react';
import { useCheckPatientAccessPermissions } from '@/pages/bed/hooks/check-patient-access-permissions';
interface DataTableProps<TData, TValue> {
  columns: ColumnDef<TData, TValue>[];
  data: TData[];
}
export const AssignedReferredPatientDataTable = <
  TData extends PatientVOSchema,
  TValue extends keyof PatientVOSchema
>({
  columns,
  data
}: DataTableProps<TData, TValue>) => {
  const [sorting, setSorting] = React.useState<SortingState>([]);
  const columnFilters = useBedPageAssignedGlobalColumnFilterStore(
    (state) => state.columnFilters
  );
  const { isAccessPermissions } = useCheckPatientAccessPermissions();
  const globalFilter = useBedPageAssignedGlobalFilterStore(
    (state) => state.globalFilter
  );
  const table = useReactTable<TData>({
    columns,
    data,
    state: {
      sorting,
      columnFilters,
      globalFilter
    },
    onSortingChange: setSorting,
    getCoreRowModel: getCoreRowModel(),
    getFilteredRowModel: getFilteredRowModel(),
    getSortedRowModel: getSortedRowModel(),
    enableGlobalFilter: true,
    globalFilterFn: 'includesString'
  });
  return (
    <Table
      className='text-center border-collapse whitespace-nowrap [&_td]:h-14 [&_td]:dark:text-[#D1D5DB] [&_td]:px-2 [&_th]:px-2'
      divClassName='overflow-auto mt-3 custom-scrollbar w-full relative'>
      {/*tablegeader*/}
      <TableHeader className='sticky top-0 z-[9] bg-white/80 dark:bg-[#3C3C40] backdrop-blur-sm shadow-md border-b border-gray-200 dark:border-[#FFFFFF0A]'>
        {table.getHeaderGroups()?.map((headerGroup) => (
          <TableRow key={headerGroup.id} className=''>
            {headerGroup.headers.map((header) => {
              return (
                <TableHead
                  key={header.id}
                  colSpan={header.colSpan}
                  className={`w-[${header.getSize()}px]
                          p-0
                          ${header.id === 'row-color' ? 'p-0' : ''} `}
                  style={{
                    width: `${header.getSize()}px`,
                    minWidth: `${header.getSize()}px`,
                    maxWidth: `${header.getSize()}px`
                  }}>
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
      <TableBody className='dark:bg-gradient-to-b dark:from-[#FFFFFF1A] dark:to-[#FFFFFF08] dark:shadow-[inset_0px_3px_6px_#00000029,0px_3px_6px_#000000] dark:border dark:border-[#FFFFFF0A]'>
        {table.getRowModel().rows?.length ? (
          table.getRowModel().rows?.map((row) => (
            <TableRow
              key={row.id}
              onDoubleClick={(e) => {
                e.stopPropagation();
                if (!isAccessPermissions(row.original || null)) {
                  return;
                }
                openGlobalDialog(ReferredForm, {
                  defaultValues: row.original,
                  dialogContentProps: {
                    className:
                      'sm:max-h-[calc(100dvh-6rem)] max-h-[600px] flex flex-col overflow-auto max-w-lg custom-scrollbar [&>button]:bg-[#CCCCCC] [&>button]:opacity-40 [&>button]:rounded-full [&>button]:w-5 [&>button]:h-5 [&>button]:text-black [&>button]:mt-2'
                  }
                });
              }}
              className='border-y-4'>
              {row.getVisibleCells().map((cell, idx) => (
                <TableCell
                  key={cell.id}
                  className={`${cell.id === `${idx}_row-color` ? 'p-0' : ''}p-0`}>
                  {flexRender(cell.column.columnDef.cell, cell.getContext())}
                </TableCell>
              ))}
            </TableRow>
          ))
        ) : (
          <TableRow>
            <TableCell colSpan={columns.length}>데이터가 없습니다.</TableCell>
          </TableRow>
        )}
      </TableBody>
    </Table>
  );
};
