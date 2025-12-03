import { TransferRequestAvailablePatientSchema } from '@/domain/transfer/schema/transfer-request-available-patient-fetch-patient';
import { Table } from '@tanstack/react-table';
import { X } from 'lucide-react';
import { DataTableGlobalFilter } from './data-table-global-filter';

interface DataTableToolbarProps<TData> {
  setIsOpen: (isOpen: boolean) => void;
  table: Table<TData>;
  showX?: boolean;
}

export const DataTableToolbar = <
  TData extends TransferRequestAvailablePatientSchema
>({
  setIsOpen,
  table,
  showX
}: DataTableToolbarProps<TData>) => {
  return (
    <div className='flex justify-between items-center w-full mb-3'>
      <div className='flex gap-4 items-center'>
        <h5 className='text-md whitespace-nowrap'>환자를 검색하세요.</h5>
        <DataTableGlobalFilter table={table} />
      </div>
      {showX && (
        <div className='bg-[#CCCCCC] rounded-full w-5 h-5 flex items-center opacity-35'>
          <X
            size={14}
            className='cursor-pointer text-black'
            onClick={() => setIsOpen(false)}
          />
        </div>
      )}
    </div>
  );
};
