import { Input } from '@/components/ui/input';
import { TransferRequestSchema } from '@/domain/transfer/schema/transfer-patient-fetch-schema';
import { useDebounceInput } from '@/hooks/use-debounce-input';
import { cn } from '@/lib/utils';
import { Table } from '@tanstack/react-table';
import { Search } from 'lucide-react';
import React, { HTMLAttributes } from 'react';
// import { TransferDataTableSelectDate } from './data-table-select-date';
// import { TransferRequestDownload } from '@/domain/transfer/service/transfer-get-download-service';
import dayjs from 'dayjs';

interface RequestDataTableGlobalFilterProps<TData> {
  table: Table<TData>;
}
export const RequestDataTableToolbar = <TData extends TransferRequestSchema>({
  table,
  className,
  ...props
}: RequestDataTableGlobalFilterProps<TData> &
  HTMLAttributes<HTMLInputElement>) => {
  const [searchTerm, setSearchTerm] = React.useState('');
  const debouncedValue = useDebounceInput({ value: searchTerm, delay: 500 });

  const [selectedDate] = React.useState<
    [dayjs.Dayjs | null, dayjs.Dayjs | null]
  >([null, null]);
  React.useEffect(() => {
    table.setGlobalFilter(debouncedValue);
  }, [debouncedValue, table]);

  React.useEffect(() => {
    // filter date by column id patient.referrerDt
    if (selectedDate[0] && selectedDate[1]) {
      const formattedDate = selectedDate[0]?.format('YYYY/MM/DD');
      const formattedEndDate = selectedDate[1]?.format('YYYY/MM/DD');
      table
        .getColumn('patient.referrerDt')
        ?.setFilterValue([formattedDate, formattedEndDate]);
    } else {
      // Clear date filter when no date is selected
      table.getColumn('patient.referrerDt')?.setFilterValue(undefined);
    }
  }, [selectedDate, table]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const newValue = e.target.value;
    setSearchTerm(newValue);
  };

  // const handleDateChange = (
  //   range: [dayjs.Dayjs | null, dayjs.Dayjs | null]
  // ) => {
  //   setSelectedDate(range);
  // };

  return (
    <div className='flex items-center justify-between dark:bg-[#3C3C40] border border-solid-[#4D4D4D] px-2 h-[50px] rounded-md'>
      <div className='relative'>
        <Search size={18} className='absolute top-1.5 left-2 text-[#a3a3a3]' />
        <Input
          {...props}
          className={cn(
            'w-30',
            'h-8',
            'pl-8',
            // 'xl:placeholder:text-base',
            'bg-search-toolbar shadow-search-shadow',
            className
          )}
          placeholder='Search...'
          onChange={handleChange}
        />
      </div>
      {/* <div className='flex items-center gap-2'>
        <TransferDataTableSelectDate
          onDateSearchChange={handleDateChange}
          fnDownload={TransferRequestDownload}
        />
      </div> */}
    </div>
  );
};
