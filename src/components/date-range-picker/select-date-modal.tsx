import React, { useState } from 'react';
import { Calendar } from '@/components/calendar/calendar';
import { Dayjs } from 'dayjs';
import { cn } from '@/lib/utils';
import { GlobalDialogProps } from '@/global-state/types/global-dialog';
import { Button } from '../ui/button';
import { closeGlobalDialog } from '@/global-state/store/use-global-dialog-store';


interface SelectDateModalProps extends GlobalDialogProps {
  startDate?: Dayjs | null;
  endDate?: Dayjs | null;
  maxRangeInDays?: number;
  onSelectDateRange: (range: [Dayjs | null, Dayjs | null]) => void;
}

const SelectDateModal: React.FC<SelectDateModalProps> = ({
  startDate,
  endDate,
  maxRangeInDays,
  onSelectDateRange,
}) => {
  const [selectedRange, setSelectedRange] = useState<[Dayjs | null, Dayjs | null]>([startDate || null, endDate || null]);
  const [selecting, setSelecting] = useState<'start' | 'end'>(!startDate ? 'start' : !endDate ? 'end' : 'start');

  const handleDateSelect = (date: Dayjs | null) => {
    if (!date) return;
    if (selecting === 'start') {
      setSelectedRange([date, null]);
      setSelecting('end');
    } else {
      if (selectedRange[0] && date.isBefore(selectedRange[0], 'day')) {
        setSelectedRange([date, selectedRange[0]]);
      } else {
        setSelectedRange([selectedRange[0], date]);
      }
      // KHÔNG gọi onSelectDateRange và onClose ở đây
      setSelecting('start');
    }
  };

  return (
    <div>
      <div className='text-[14px] text-[#777777] mb-3'>조회기간 선택하기</div>
      <Calendar
        defaultSelectDate={selectedRange[selecting === 'start' ? 0 : 1] || null}
        defaultSetSelectDate={handleDateSelect}
        classNames={{
          sm_calendar_grid: 'bg-transparent border-transparent',
        }}
        render={({ day, isToday, isSameMonth, onChangeSelectDay }) => {
          let isDisabled = false;
          if (selecting === 'end' && selectedRange[0] && maxRangeInDays) {
            const from = selectedRange[0].startOf('day');
            const maxTo = from.add(maxRangeInDays - 1, 'day');
            if (day.isBefore(from, 'day') || day.isAfter(maxTo, 'day')) {
              isDisabled = true;
            }
          }
          // Highlight range
          const inRange = selectedRange[0] && selectedRange[1] &&
            day.isAfter(selectedRange[0], 'day') && day.isBefore(selectedRange[1], 'day');
          const isStart = selectedRange[0] && day.isSame(selectedRange[0], 'day');
          const isEnd = selectedRange[1] && day.isSame(selectedRange[1], 'day');
          return (
            <div
              key={day.format('YYYY-MM-DD')}
              className={cn(
                'relative flex justify-center w-8 h-8 rounded-[10px] cursor-pointer transition-colors duration-300',
                isSameMonth ? 'opacity-100' : 'opacity-50',
                isToday && 'bg-[#27272A] opacity-100',
                inRange && 'bg-[#3b3b3d] text-white',
                isStart && 'text-red-500 bg-[#3b3b3d]',
                isEnd && 'text-red-500 bg-[#3b3b3d]',
                isStart && isEnd && 'bg-[#3b3b3d] text-white',
                isDisabled && 'opacity-30 cursor-not-allowed text-[#777777]',
                !isDisabled && 'hover:bg-neutral-900 hover:text-[#bbb]'
              )}
              onClick={() => {
                if (!isDisabled) {
                  onChangeSelectDay(day);
                  handleDateSelect(day);
                }
              }}>
              <button
                type='button'
                className='w-full h-full flex items-center justify-center text-sm'
                disabled={isDisabled}>
                {day.format('D')}
              </button>
            </div>
          );
        }}
      />

      <hr className='my-4 border-[#4D4D4D]' />

    <div className="flex items-center justify-between mt-6 px-2">
      <div className="text-[16px] text-white">
        {selectedRange[0] && selectedRange[1]
          ? `${selectedRange[0].format('YYYY. MM. DD')} ~ ${selectedRange[1].format('YYYY. MM. DD')}`
          : ''}
      </div>
      <Button
        variant='destructive'
        className="bg-[#B3261E] text-white rounded-md px-4 py-1 text-[14px] font-medium"
        onClick={() => {
          if (selectedRange[0] && selectedRange[1]) {
            onSelectDateRange([selectedRange[0], selectedRange[1]]);
            closeGlobalDialog();
          }
        }}
        disabled={!(selectedRange[0] && selectedRange[1])}
      >
        확인
      </Button>
    </div>
    </div>
  );
};

export default SelectDateModal;