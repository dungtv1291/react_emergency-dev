import { TransferRequestAvailablePatientSchema } from '@/domain/transfer/schema/transfer-request-available-patient-fetch-patient';
import { Table } from '@tanstack/react-table';
import { DataTableGlobalFilter } from './data-table-global-filter';

interface DataTableToolbarProps<TData> {
  table: Table<TData>;
}

export const DataTableToolbar = <
  TData extends TransferRequestAvailablePatientSchema
>({
  table
}: DataTableToolbarProps<TData>) => {
  return (
    <div className='flex justify-between items-center w-full mb-3'>
      <div className='flex gap-4 items-center'>
        <h5 className='text-md whitespace-nowrap'>환자를 검색하세요.</h5>
        <DataTableGlobalFilter table={table} />
      </div>
    </div>
  );
};
