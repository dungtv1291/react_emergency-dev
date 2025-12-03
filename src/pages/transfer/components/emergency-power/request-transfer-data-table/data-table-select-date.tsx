import { useState } from 'react';
import { cn } from '@/lib/utils';
import { TransferGetDownloadSchema } from '@/domain/transfer/schema/transfer-get-download-scheme';
import { Dayjs } from 'dayjs';
import DateRangePicker from '@/components/date-range-picker';

interface TransferDataTableSelectDateProps {
  value?: [Dayjs | null, Dayjs | null];
  maxRangeInDays?: number;
  placeholder?: string;
  format?: string;
  onDateSearchChange: (range: [Dayjs | null, Dayjs | null]) => void;
  fnDownload: ({}: TransferGetDownloadSchema) => Promise<unknown>;
}
export const TransferDataTableSelectDate = ({
  value,
  onDateSearchChange,
  fnDownload
}: TransferDataTableSelectDateProps) => {
  const [selectedRange, setSelectedRange] = useState<
    [Dayjs | null, Dayjs | null]
  >(value || [null, null]);

  const selectDate = (range: [Dayjs | null, Dayjs | null]) => {
    setSelectedRange(range);
    onDateSearchChange(range);
  };

  const onExport = async () => {
    if (!selectedRange) return;
    const startDate = selectedRange[0]?.format('YYYY-MM-DD') ?? '';
    const endDate = selectedRange[1]?.format('YYYY-MM-DD') ?? '';
    if (!fnDownload) return;
    const url = await fnDownload({
      fromDate: startDate,
      toDate: endDate,
      transferType: 'EMERGENCY'
    });
    const a = document.createElement('a');
    a.href = url as string;
    a.setAttribute('download', 'download');
    a.click();
    a.remove();
  };

  return (
    <div className='flex flex-1 items-center justify-end mr-2'>
      <DateRangePicker
        value={selectedRange}
        onChange={selectDate}
        format='YYYY-MM-DD'
        maxRangeInDays={30}
      />

      <button
        onClick={onExport}
        className={cn(
          ' p-1 rounded-sm text-white size-7 cursor-pointer  transition-colors',
          selectedRange[0] || selectedRange[1]
            ? 'cursor-pointer bg-[#B3261E] hover:bg-[#8B1E1E]'
            : 'pointer-events-none bg-[#707070]'
        )}>
        <img
          src={`/patient/images/${selectedRange[0] && selectedRange[1] ? 'ico_down-to-bracket.png' : 'ico_down-to-bracket-disabled.png'}`}
          alt='download'
        />
      </button>
    </div>
  );
};
