import { openGlobalDialog } from '@/global-state/store/use-global-dialog-store';
import { CalendarDays, CircleX } from 'lucide-react';
import { CaseSelectDateModal } from '../modal/modal-select-date';
import { useState } from 'react';
import { cn } from '@/lib/utils';
import dayjs from 'dayjs';
import { useExportCase } from '@/domain/case/state/mutate/use-mutate-case-download';
interface SelectDateProps {
  onDateSearchChange: (startDate: string, endDate: string) => void;
  caseType: string;
  searchCondition: string;
  searchKeyword: string;
}
export const CaseDataTableSelectDate = ({
  onDateSearchChange,
  caseType,
  searchCondition,
  searchKeyword
}: SelectDateProps) => {
  const [dateRange, setDateRange] = useState<string | null>(null);
  const { mutate } = useExportCase();

  const selectDate = (
    startDate?: dayjs.Dayjs | null,
    endDate?: dayjs.Dayjs | null
  ) => {
    if (startDate && endDate) {
      const start = startDate.format('YYYY-MM-DD');
      const end = endDate.format('YYYY-MM-DD');
      setDateRange(`${start} ~ ${end}`);
      onDateSearchChange(start, end);
    }
  };

  const clearDate = () => {
    setDateRange(null);
    onDateSearchChange('', '');
  };

  const onExport = () => {
    if (!dateRange) return;
    const [start, end] = dateRange.split(' ~ ');

    mutate(
      {
        startDate: start,
        endDate: end,
        caseType,
        searchCondition,
        searchKeyword
      },
      {
        onSuccess: (url) => {
          if (!url) return;

          const a = document.createElement('a');
          a.href = url as string;
          a.setAttribute('download', 'download');
          a.click();
          a.remove();
        },
        onError: () => {
          // Xử lý lỗi nếu cần
          alert('Export thất bại!');
        }
      }
    );
  };

  return (
    <div className='flex flex-1 items-center justify-end mr-2'>
      {dateRange && (
        <CircleX
          onClick={() => clearDate()}
          className='w-5 h-5 text-[#777777] mr-2 cursor-pointer'
        />
      )}
      <CalendarDays
        className='w-5 h-5 text-[#777777] mr-2'
        onClick={() => {
          openGlobalDialog(CaseSelectDateModal, {
            onSelectDateRange: selectDate,
            startDate: dateRange?.split(' ~ ')[0],
            endDate: dateRange?.split(' ~ ')[1],
            dialogContentProps: {
              className:
                'overflow-auto max-w-sm custom-scrollbar p-4 [&>button]:bg-[#CCCCCC] [&>button]:opacity-40 [&>button]:rounded-full [&>button]:w-6 [&>button]:h-6 [&>button]:text-black gap-0'
            }
          });
        }}
      />
      <span
        className={cn(
          'text-[#777777] text-sm mr-2',
          dateRange && 'text-white'
        )}>
        {dateRange ?? '기간선택 다운로드'}
      </span>

      <button
        onClick={onExport}
        className={cn(
          ' p-1 rounded-sm text-white size-7 cursor-pointer  transition-colors',
          dateRange
            ? 'cursor-pointer bg-[#B3261E] hover:bg-[#8B1E1E]'
            : 'pointer-events-none bg-[#707070]'
        )}>
        <img src='/patient/images/ico_down-to-bracket.png' alt='download' />
      </button>
    </div>
  );
};
