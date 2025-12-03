import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow
} from '@/components/ui/table';
import { BedPageNonNullIdPatientVOSchema } from '@/domain/bed/schema/bedList-schema';
import { EditableSpecialNotesForm } from '@/domain/patient/form/form-editable/editable-specialNotes-form';
import { openGlobalDialog } from '@/global-state/store/use-global-dialog-store';

//   import { useBedPageAllEmergencyColunmFilterStore } from '@/pages/bed/state/store/all-emergency-room/use-all-emergency-global-column-filter-store'
//   import { useBedPageAllEmergencyGlobalFilterStore } from '@/pages/bed/state/store/all-emergency-room/use-all-emergency-global-filter-store';
import {
  ColumnDef,
  flexRender,
  getCoreRowModel,
  getFilteredRowModel,
  getSortedRowModel,
  SortingState,
  useReactTable
} from '@tanstack/react-table';
import { useState } from 'react';
import { useCheckPatientAccessPermissions } from '@/pages/bed/hooks/check-patient-access-permissions';

interface DataTableProps<TData, TValue> {
  columns: ColumnDef<TData, TValue>[];
  data: TData[];
}

export const AssignedPatientDataTable = <
  TData extends BedPageNonNullIdPatientVOSchema,
  TValue extends keyof BedPageNonNullIdPatientVOSchema
>({
  columns,
  data
}: DataTableProps<TData, TValue>) => {
  const [sorting, setSorting] = useState<SortingState>([]);
  const { isAccessPermissions } = useCheckPatientAccessPermissions();
  // const columnFilters = useBedPageAllEmergencyColunmFilterStore(
  //   (state) => state.columnFilters
  // );

  // const globalFilter = useBedPageAllEmergencyGlobalFilterStore(
  //   (state) => state.globalFilter
  // );

  const table = useReactTable<TData>({
    columns,
    data,
    state: {
      sorting
      // columnFilters,
      // globalFilter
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
      className='text-center border-collapse whitespace-nowrap [&_td]:px-2 [&_th]:px-2 [&_td]:dark:text-[#D1D5DB]'
      divClassName='custom-scrollbar overflow-auto h-full [&_td]:h-[48px] [&_td]:py-2 w-full relative'>
      {/*tablegeader*/}
      <TableHeader className='sticky top-0 z-[9] bg-white/80 dark:bg-[#3C3C40] backdrop-blur-sm shadow-md border-b border-gray-200 dark:border-[#FFFFFF0A]'>
        {table.getHeaderGroups().map((headerGroup) => (
          <TableRow key={headerGroup.id}>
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
        {table?.getRowModel().rows?.length ? (
          table?.getRowModel().rows.map((row) => (
            <TableRow
              key={row.id}
              onDoubleClick={(e) => {
                e.stopPropagation();
                if (!isAccessPermissions(row.original || null)) {
                  return;
                }
                openGlobalDialog(EditableSpecialNotesForm, {
                  defaultValues: {
                    patient: row.original,
                    bedId: row.original.bedId,
                    bedName: row.original.bedName,
                    zoneName: row.original.zoneName,
                    zoneBedName: row.original.zoneBedName,
                    colIndex: null,
                    rowIndex: null,
                    colSpan: null,
                    rowSpan: null,
                    useAt: null,
                    zoneColor: null,
                    zoneId: null,
                    zoneFilter: ''
                  },
                  dialogContentProps: {
                    className:
                      'sm:max-h-[calc(100dvh-4rem)] max-h-[500px] overflow-auto max-w-lg custom-scrollbar p-4 [&>button]:bg-[#CCCCCC] [&>button]:opacity-40 [&>button]:rounded-full [&>button]:w-5 [&>button]:h-5 [&>button]:text-black'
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
