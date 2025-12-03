import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow
} from '@/components/ui/table';
import { TransferRequestAvailablePatientSchema } from '@/domain/transfer/schema/transfer-request-available-patient-fetch-patient';
import { _InputTransferRequestPatientSchema } from '@/domain/transfer/schema/transfer-request-patient-form-schema';
import { resetTransferRequestPatientFormDisabled } from '@/domain/transfer/state/store/use-transfer-form-store';
import { setTransferPatientFormValues } from '@/domain/transfer/utils/set-transfer-patient-form-values';
import { openGlobalAlertDialog } from '@/global-state/store/use-glabal-alert-dialog';
import {
  ColumnDef,
  flexRender,
  getCoreRowModel,
  getFilteredRowModel,
  getSortedRowModel,
  SortingState,
  useReactTable,
  VisibilityState
} from '@tanstack/react-table';
import React from 'react';
import { useFormContext } from 'react-hook-form';
import { TransferAlreadyConfirmedAlert } from '../alerts/transfer-already-confirmed-alert';
import { TransferAlreadyRequestedAlert } from '../alerts/transfer-already-requested-alert';
import { DataTableToolbar } from './data-table-toolbar';

interface DataTableProps<TData> {
  data: TData[];
  columns: ColumnDef<TData>[];
  setIsOpen: (isOpen: boolean) => void;
  showX?: boolean;
}

export const DataTable = <TData extends TransferRequestAvailablePatientSchema>({
  data,
  columns,
  setIsOpen,
  showX
}: DataTableProps<TData>) => {
  const [sorting, setSorting] = React.useState<SortingState>([
    {
      id: 'referrerDt',
      desc: true
    }
  ]);
  const [columnVisibility, _] = React.useState<VisibilityState>({
    referralReason: false
  });

  const { setValue } = useFormContext<_InputTransferRequestPatientSchema>();

  const table = useReactTable({
    data,
    columns,
    state: {
      sorting,
      columnVisibility
    },
    onSortingChange: setSorting,
    getCoreRowModel: getCoreRowModel(),
    getSortedRowModel: getSortedRowModel(),
    getFilteredRowModel: getFilteredRowModel(),
    getColumnCanGlobalFilter: () => true
  });

  return (
    <div className='p-4 h-full'>
      <DataTableToolbar table={table} setIsOpen={setIsOpen} showX={showX} />
      <div className='h-[calc(100%-49px)] overflow-y-auto [&_td]:p-2 [&_th]:p-2'>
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
                const handleRowClick = () => {
                  const requestTransferPatientId =
                    row.original.transferPatientId;
                  const requestStatus = row.original.transferStatusCodeName;
                  if (requestTransferPatientId && requestStatus === '확정') {
                    return openGlobalAlertDialog(
                      TransferAlreadyConfirmedAlert,
                      {
                        alertContentProps: {
                          className:
                            'border-4 border-[#FEC84D] p-4 max-w-[338px] h-[300px] bg-[#252526] [&>button]:opacity-0'
                        },
                        transferRequestPatientValues: row.original,
                        setValue
                      }
                    );
                  }
                  if (requestTransferPatientId) {
                    return openGlobalAlertDialog(
                      TransferAlreadyRequestedAlert,
                      {
                        alertContentProps: {
                          className:
                            'border-4 border-[#FFC84D] p-4 max-w-[338px] h-[300px] [&>button]:opacity-0 bg-[#252526]'
                        },
                        transferRequestPatientValues: row.original,
                        setValue
                      }
                    );
                  }

                  setTransferPatientFormValues(row.original, setValue);
                  // 일반 환자 선택 시 폼 상태 초기화 (disabled 해제)
                  resetTransferRequestPatientFormDisabled();
                  setIsOpen(false);
                  return;
                };
                return (
                  <React.Fragment key={row.id}>
                    <TableRow
                      data-state={row.getIsSelected() && 'selected'}
                      onClick={handleRowClick}>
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
                    <TableRow onClick={handleRowClick}>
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
                  colSpan={columns.length}
                  className='h-24 text-center'>
                  데이터가 없습니다
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </div>
      <div className='border border-[#646363] w-8 mx-auto mt-2' />
    </div>
  );
};
