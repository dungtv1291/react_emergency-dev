import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow
} from '@/components/ui/table';
import { TransferRequestAvailablePatientSchema } from '@/domain/transfer/schema/transfer-request-available-patient-fetch-patient';
import {
  flexRender,
  getCoreRowModel,
  getFilteredRowModel,
  getSortedRowModel,
  SortingState,
  useReactTable,
} from '@tanstack/react-table';
import { patientInformationColumnDef } from './patient-information-column-defs-';
import { DataTableToolbar } from './data-table-toolbar';

import React from 'react';

interface DataTableProps<TData> {
  data: TData[];
}

export const PatientInformationTable = <TData extends TransferRequestAvailablePatientSchema>({
  data,
}: DataTableProps<TData>) => {
  const [sorting, setSorting] = React.useState<SortingState>([
    {
      id: 'referrerDt',
      desc: true
    }
  ]);

  const table = useReactTable({
    data,
    columns: patientInformationColumnDef,
    state: {
      sorting,
    },
    onSortingChange: setSorting,
    getCoreRowModel: getCoreRowModel(),
    getSortedRowModel: getSortedRowModel(),
    getFilteredRowModel: getFilteredRowModel(),
    getColumnCanGlobalFilter: () => true
  });

  return (
    <div className='p-8 bg-[#3A3A3C] rounded-md'>
      <DataTableToolbar table={table}/>
      <div className='h-[calc(100dvh-8rem)] w-[600px] md:h-[600px] overflow-y-auto [&_td]:p-2 [&_th]:p-2'>
        <Table
          className='border-collapse [&_tr]:hover:bg-transparent'
          divClassName='w-full relative overflow-auto'>
          <TableHeader className='dark:bg-[linear-gradient(180deg,_#ffffff1a_0%,_#ffffff08_100%)] dark:shadow-[inset_0px_3px_6px_#00000029,_0px_0px_0px_#000000]'>
            {table.getHeaderGroups().map((headerGroup) => (
              <TableRow key={headerGroup.id}>
                {headerGroup.headers.map((header) => {
                  return (
                    <TableHead key={header.id}>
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
          <TableBody className='[&_tr]:border-b [&_tr]:border-[#646363] [&_td]:align-baseline'>
            {table.getRowModel().rows?.length ? (
              table.getRowModel().rows.map((row) => {
                return (
                  <React.Fragment key={row.id}>
                    <TableRow
                      data-state={row.getIsSelected() && 'selected'}
                      >
                      {row
                        .getAllCells()
                        .filter((cell) => cell.column.id !== 'referralReason')
                        .map((cell) => (
                          <TableCell
                            key={cell.id}
                            rowSpan={cell.column.columnDef.meta?.rowSpan || 1}>
                            {flexRender(
                              cell.column.columnDef.cell,
                              cell.getContext()
                            )}
                          </TableCell>
                        ))}
                    </TableRow>
                    <TableRow>
                      {row
                        .getAllCells()
                        .filter((cell) => cell.column.id === 'referralReason')
                        .map((cell) => {
                          const visibleCellCount = row.getVisibleCells().length;
                          const defaultColSpan = visibleCellCount - 1;
                          const colSpan =
                            cell.column.columnDef.meta?.colSpan ||
                            defaultColSpan;

                          return (
                            <TableCell key={cell.id} colSpan={colSpan}>
                              {flexRender(
                                cell.column.columnDef.cell,
                                cell.getContext()
                              )}
                            </TableCell>
                          );
                        })}
                    </TableRow>
                  </React.Fragment>
                );
              })
            ) : (
              <TableRow>
                <TableCell
                  colSpan={patientInformationColumnDef.length}
                  className='h-24 text-center'>
                  데이터가 없습니다
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </div>
    </div>
  );
};
