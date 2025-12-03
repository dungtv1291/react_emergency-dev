import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow
} from '@/components/ui/table';
import { AlertCaseHospitalDetail } from '@/domain/case/alert/alert-case-hospital-detail';
import { AlertCasePrmdDetail } from '@/domain/case/alert/alert-case-prmd-detail';
import { AlertDisabledSecurityCase } from '@/domain/case/alert/alert-disabled-security-case';
import { CASE_MAIN_CASE_TYPE } from '@/domain/case/const/const-case-main';
import { CaseMainSchema } from '@/domain/case/schema/case-main-schema';
import { REPLACE_EMPTY } from '@/domain/patient/schema/patient-input-field-schema';
import { openGlobalAlertDialog } from '@/global-state/store/use-glabal-alert-dialog';
import { cn } from '@/lib/utils';
import {
  ColumnDef,
  flexRender,
  getCoreRowModel,
  getFilteredRowModel,
  getPaginationRowModel,
  getSortedRowModel,
  useReactTable
} from '@tanstack/react-table';
import { PageSize } from './data-table-page-size';
import { TablePagination } from './data-table-pagination';
import { DataTableRegisterCase } from './data-table-register-case';
import { CaseDataTableToolbar } from './data-table-toolbar';

interface CaseDataTableProps<TData, TValue> {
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
  onSearchChange: (value: string) => void;
  onEnabledChange: (value: boolean) => void;
  onSearchConditionChange: (value: string) => void;
  onCaseTypeChange: (value: string) => void;
  caseType: string;
  searchCondition: string;
  searchKeyword: string;
  onDateSearchChange: (startDate: string, endDate: string) => void;
}
export const CaseDataTable = <
  TData extends CaseMainSchema,
  TValue extends keyof TData
>({
  data,
  columns,
  rowCount,
  pagination,
  onPaginationChange,
  onSearchChange,
  onEnabledChange,
  onSearchConditionChange,
  onCaseTypeChange,
  caseType,
  searchCondition,
  searchKeyword,
  onDateSearchChange
}: CaseDataTableProps<TData, TValue>) => {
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
    <div className='mt-8 p-2'>
      <div className='flex items-center space-x-2 justify-end my-2'>
        <PageSize table={table} onEnabledChange={onEnabledChange} />
        <DataTableRegisterCase onEnabledChange={onEnabledChange} />
      </div>
      <div className='bg-[#222326] rounded-sm p-3 h-[calc(100dvh-6.5rem)]'>
        <CaseDataTableToolbar
          caseType={caseType}
          searchCondition={searchCondition}
          searchKeyword={searchKeyword}
          onPaginationChange={onPaginationChange}
          onSearchConditionChange={onSearchConditionChange}
          onSearchChange={onSearchChange}
          onEnabledChange={onEnabledChange}
          onCaseTypeChange={onCaseTypeChange}
          onDateSearchChange={onDateSearchChange}
        />

        <Table
          className='[&_td:first-child]:py-0 [&_td:first-child]:pr-0 font-light text-center border-collapse border-spacing-x-0 whitespace-nowrap [&_td]:py-0 [&_th]:px-2 [&_td]:h-11 table-fixed w-full [&_th]:dark:text-[#D1D5DB]'
          divClassName='custom-scrollbar max-h-[calc(100dvh-13rem)] overflow-auto w-full relative'>
          {/*tablegeader*/}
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
                    const { caseId, caseType, locked, readable } = row.original;
                    const isLockedAndNotReadable = locked && !readable;
                    if (isLockedAndNotReadable) {
                      openGlobalAlertDialog(AlertDisabledSecurityCase, {
                        alertContentProps: {
                          className:
                            'max-w-fit max-h-[90dvh] dark:bg-[#262626] custom-scrollbar border border-[#636262]'
                        }
                      });
                      return;
                    }

                    if (caseType === CASE_MAIN_CASE_TYPE.HOSPITAL) {
                      openGlobalAlertDialog(AlertCaseHospitalDetail, {
                        caseId,
                        onEnabledChange,
                        alertContentProps: {
                          className:
                            'w-content max-w-[1240px] max-h-[95dvh] overflow-auto dark:bg-[#2F2F31] custom-scrollbar p-6 scrollbar-stable'
                        }
                      });
                      return;
                    }

                    if (caseType === CASE_MAIN_CASE_TYPE.PRMD) {
                      openGlobalAlertDialog(AlertCasePrmdDetail, {
                        caseId,
                        onEnabledChange,
                        alertContentProps: {
                          className:
                            'w-content max-w-[1240px] max-h-[95dvh] overflow-auto dark:bg-[#2F2F31] custom-scrollbar p-6 scrollbar-stable'
                        }
                      });
                      return;
                    }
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
        <TablePagination table={table} onEnabledChange={onEnabledChange} />
      </div>
    </div>
  );
};
