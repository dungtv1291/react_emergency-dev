import {
  ColumnDef,
  flexRender,
  getCoreRowModel,
  useReactTable,
  getFilteredRowModel
} from '@tanstack/react-table';

import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow
} from '@/components/ui/table';
import { MembershipListDataSchema } from '@/domain/membership/schema/membership-list-shema';
import { DataTableToolBar } from './data-table-tool-bar.tsx';
import { TablePagination } from './data-table-pagination.tsx';

interface DataTableProps<TData> {
  data: TData[];
  columns: ColumnDef<TData>[];
  refetch?: () => void;
}
export const MembershipDataTable = <TData extends MembershipListDataSchema>({
  data,
  columns,
  refetch
}: DataTableProps<TData>) => {
  const table = useReactTable({
    data,
    columns,
    getCoreRowModel: getCoreRowModel(),
    getFilteredRowModel: getFilteredRowModel()
  });

  return (
    <div className='h-full flex flex-col bg-[#222326] rounded-sm p-3'>
      <DataTableToolBar table={table} refetch={refetch} />
      <Table
        className='flex-1 [&_td:first-child]:py-0 [&_td:first-child]:pr-0 font-light text-center border-collapse border-spacing-x-0 whitespace-nowrap [&_td]:py-0 [&_th]:px-2 [&_td]:h-11 table-fixed w-full [&_th]:dark:text-[#D1D5DB]'
        divClassName='custom-scrollbar max-h-full overflow-auto'>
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
                    className='p-0'>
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
              <TableRow key={row.id} className='border-y-4'>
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
                {table.getRowModel().rows?.length === 0
                  ? '검색 결과가 없습니다.'
                  : '데이터가 없습니다.'}
              </TableCell>
            </TableRow>
          )}
        </TableBody>
      </Table>
      <TablePagination />
    </div>
  );
};
