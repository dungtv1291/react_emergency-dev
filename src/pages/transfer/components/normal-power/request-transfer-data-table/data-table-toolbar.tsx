import { Input } from '@/components/ui/input';
import { TransferRequestSchema } from '@/domain/transfer/schema/transfer-patient-fetch-schema';
import { useDebounceInput } from '@/hooks/use-debounce-input';
import { cn } from '@/lib/utils';
import { Table } from '@tanstack/react-table';
import { Search } from 'lucide-react';
import React, { HTMLAttributes } from 'react';
import dayjs from 'dayjs';
// import { Button } from '@/components/ui/button';
// import { exportToExcel } from '@/utils/export-excel-table';
import { TransferRequestDownload } from '@/domain/transfer/service/transfer-get-download-service';
import { DateRangePicker } from '@/components/date-range-picker';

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

  const [selectedDate, setSelectedDate] = React.useState<
    [dayjs.Dayjs | null, dayjs.Dayjs | null]
  >([null, null]);

  React.useEffect(() => {
    table.setGlobalFilter(debouncedValue);
  }, [debouncedValue, table]);

  React.useEffect(() => {
    // filter date by column id patient.referrerDt
    if (selectedDate) {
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

  const handleDateChange = (
    range: [dayjs.Dayjs | null, dayjs.Dayjs | null]
  ) => {
    setSelectedDate(range);
  };

  const handleDownloadClick = async () => {
    if (!selectedDate[0] || !selectedDate[1]) return;
    const url = await TransferRequestDownload({
      transferType: 'GENERAL',
      fromDate: selectedDate[0]?.format('YYYY-MM-DD') ?? '',
      toDate: selectedDate[1]?.format('YYYY-MM-DD') ?? ''
    });
    const a = document.createElement('a');
    a.href = url as string;
    a.setAttribute('download', 'download');
    a.click();
    a.remove();
  };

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
      <div className='flex items-center mr-2'>
        {/* <Button
          className='bg-[#666666] hover:bg-[#515050] text-white'
          size={'sm'}
          variant={'outline'}
          onClick={() => {}}>
          수정
        </Button> */}
        <DateRangePicker
          value={selectedDate}
          onChange={handleDateChange}
          format='YYYY-MM-DD'
          maxRangeInDays={30}
        />
        <button
          onClick={handleDownloadClick}
          className={cn(
            'p-1 rounded-sm text-white size-7 cursor-pointer  transition-colors',
            selectedDate[0] && selectedDate[1]
              ? 'cursor-pointer bg-[#B3261E] hover:bg-[#8B1E1E]'
              : 'pointer-events-none bg-[#707070]'
          )}>
          <img src={`/patient/images/${selectedDate[0] && selectedDate[1] ? 'ico_down-to-bracket.png' : 'ico_down-to-bracket-disabled.png'}`} alt='download' />
        </button>
      </div>
    </div>
  );
};
