import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow
} from '@/components/ui/table';
import { cn } from '@/lib/utils';
import { Table as TableType, flexRender } from '@tanstack/react-table';

import { REPLACE_EMPTY } from '@/domain/patient/schema/patient-input-field-schema';
import { PatientVOSchema } from '@/domain/patient/schema/patientVO-schema';
import { usePatientTableVirtualization } from '../../hook/use-patient-table-virtualization';
import DataTableToolbar from './data-table-tool-bar';
import { DataTableVirtualizedBody } from './virtualize/data-table-virtualized-body';

interface DataTableProps<TData> {
  table: TableType<TData>;
  onFilterStart?: (action: string) => void;
}

export function PatientDataTable<TData extends PatientVOSchema>({
  table,
  onFilterStart
}: DataTableProps<TData>) {
  const { rows } = table.getRowModel();

  const { tableRef, rowVirtualizer, virtualPaddingBottom, virtualPaddingTop } =
    usePatientTableVirtualization<TData>({
      rows,
      estimateSize: 50
    });
  return (
    <div className='dark:bg-[#222326] px-3 py-2 h-[calc(100dvh-6.2rem)] overflow-hidden'>
      <DataTableToolbar table={table} onFilterStart={onFilterStart} />

      {/* virtualized */}
      <div
        ref={tableRef}
        className='custom-scrollbar [&_th]:h-9 lg:max-h-[calc(100dvh-9.5rem)] md:max-h-[calc(100dvh-12rem)] max-h-[calc(100dvh-15rem)] overflow-auto'>
        <Table
          className='[&_td:first-child]:py-0 [&_td:first-child]:pr-0 font-light text-center border-separate 
          border-spacing-y-1 border-spacing-x-0 whitespace-nowrap [&_td]:py-0 [&_th]:pl-1 [&_td]:h-10 table-fixed w-full [&_td]:text-gray-300'>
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
          {tableRef.current && rows.length > 0 ? (
            <DataTableVirtualizedBody
              rows={rows}
              rowVirtualizer={rowVirtualizer}
              virtualPaddingBottom={virtualPaddingBottom}
              virtualPaddingTop={virtualPaddingTop}
            />
          ) : (
            <TableBody>
              <TableRow>
                <TableCell colSpan={table.getAllColumns().length}>
                  데이터가 없습니다.
                </TableCell>
              </TableRow>
            </TableBody>
          )}
        </Table>
      </div>
    </div>
  );
}
