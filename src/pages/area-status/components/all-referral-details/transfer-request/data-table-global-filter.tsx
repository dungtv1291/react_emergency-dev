import { Input } from '@/components/ui/input';
import { TransferRequestAvailablePatientSchema } from '@/domain/transfer/schema/transfer-request-available-patient-fetch-patient';
import { Table } from '@tanstack/react-table';
import { Search } from 'lucide-react';

interface DataTableGlobalFilterProps<TData> {
  table: Table<TData>;
}

export const DataTableGlobalFilter = <
  TData extends TransferRequestAvailablePatientSchema
>({
  table
}: DataTableGlobalFilterProps<TData>) => {
  return (
    <div className='relative'>
      <div className='absolute top-2 left-3'>
        <Search size={16} className=' text-[#a3a3a3]' />
      </div>
      <Input
        value={table.options.state.globalFilter}
        onChange={(e) => table.setGlobalFilter(e.target.value)}
        placeholder='검색어를 입력하세요.'
        className='pl-8 w-52 h-8 bg-search-toolbar shadow-search-shadow'
      />
    </div>
  );
};
