import React, { useState, useEffect } from 'react';
import { CalendarDays, CircleX } from 'lucide-react';
import { cn } from '@/lib/utils';
import { Dayjs } from 'dayjs';
import { openGlobalDialog } from '@/global-state/store/use-global-dialog-store';
import SelectDateModal from './select-date-modal';

export interface DateRangePickerProps {
  value?: [Dayjs | null, Dayjs | null];
  onChange?: (range: [Dayjs | null, Dayjs | null]) => void;
  placeholder?: string;
  format?: string;
  disabled?: boolean;
  maxRangeInDays?: number;
  className?: string;
}

export const DateRangePicker: React.FC<DateRangePickerProps> = ({
  value,
  onChange,
  placeholder = '기간선택 다운로드',
  format = 'YYYY-MM-DD',
  disabled = false,
  maxRangeInDays,
  className
}) => {
  const [selectedRange, setSelectedRange] = useState<
    [Dayjs | null, Dayjs | null]
  >(value || [null, null]);

  useEffect(() => {
    setSelectedRange(value || [null, null]);
  }, [value]);

  const handleSelectDateRange = (range: [Dayjs | null, Dayjs | null]) => {
    setSelectedRange(range);
    onChange?.(range);
  };

  const handleClear = (e: React.MouseEvent) => {
    e.stopPropagation();
    setSelectedRange([null, null]);
    onChange?.([null, null]);
  };

  const displayValue =
    selectedRange[0] && selectedRange[1]
      ? `${selectedRange[0].format(format)} ~ ${selectedRange[1].format(format)}`
      : selectedRange[0]
        ? `${selectedRange[0].format(format)} ~ `
        : '';

  return (
    <div className={cn('relative', disabled && 'pointer-events-none', className)}>
      <div className='flex flex-1 items-center justify-end mr-2'>
        {(selectedRange[0] || selectedRange[1]) && (
          <CircleX
            onClick={handleClear}
            className='w-5 h-5 text-[#777777] mr-2 cursor-pointer'
          />
        )}
        <div
          className='flex items-center hover:cursor-pointer [&_svg]:hover:text-[#fff] [&_span]:hover:text-[#fff]'
          onClick={() => {
            openGlobalDialog(SelectDateModal, {
              onSelectDateRange: handleSelectDateRange,
              startDate: selectedRange[0],
              endDate: selectedRange[1],
              maxRangeInDays,
              onClose: () => {},
              dialogContentProps: {
                className:
                  'overflow-auto max-w-sm custom-scrollbar p-4 [&>button]:bg-[#CCCCCC] [&>button]:opacity-40 [&>button]:rounded-full [&>button]:w-6 [&>button]:h-6 [&>button]:text-black gap-0'
              }
            });
          }}>
          <CalendarDays
            className={cn(
              'w-5 h-5 text-[#777777] mr-2 ',
              (selectedRange[0] || selectedRange[1]) && 'text-white'
            )}
          />
          <span
            className={cn(
              'text-[#777777] text-sm',
              (selectedRange[0] || selectedRange[1]) && 'text-white'
            )}>
            {displayValue ? displayValue : placeholder}
          </span>
        </div>
      </div>
    </div>
  );
};

export default DateRangePicker;
