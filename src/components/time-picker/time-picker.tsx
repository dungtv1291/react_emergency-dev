import { Button } from '@/components/ui/button';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
  DropdownMenuTrigger
} from '@/components/ui/dropdown-menu';
import { cn } from '@/lib/utils';
import React from 'react';
import { EmptySpace } from './components/time-picker-empty-space';
import { useTimePickerScroll } from './hooks/use-time-picker-scroll-hook';
import { useTimePickerStateHook } from './hooks/use-time-picker-state-hook';

interface TimePickerProps {
  value?: string | null;
  onChange?: (value: string) => void;
  disabled?: boolean;
  className?: string;
}

export const TimePicker = ({ value, onChange, disabled, className }: TimePickerProps) => {
  const [open, setOpen] = React.useState(false);
  const {
    periodState,
    hourState,
    minuteState,
    updateTime,
    setPeriodState,
    setHourState,
    setMinuteState
  } = useTimePickerStateHook({ value, onChange });

  const {
    periodScrollRef,
    hourScrollRef,
    minuteScrollRef,
    paddingItems,
    debouncedPeriodScroll,
    debouncedHourScroll,
    debouncedMinuteScroll,
    scrollToCenter
  } = useTimePickerScroll({
    open,
    periodState,
    hourState,
    minuteState,
    updateTime
  });

  const periods = ['오전', '오후'];
  const hours = Array.from({ length: 12 }, (_, i) => i + 1); // 1-12시
  const minutes = [0, 30]; // 0분, 30분만 표시
  React.useEffect(() => {
    return () => {
      setOpen(false);
    };
  }, []);
  return (
    <DropdownMenu open={open} onOpenChange={setOpen}>
      <DropdownMenuTrigger asChild>
        <Button
          disabled={disabled}
          variant='outline'
          className={cn('w-full justify-between dark:bg-[#252526] dark:shadow-[inset_0px_2px_3px_#00000050,0px_0px_2px_#FFFFFF29] text-white', className)}>
          {periodState || '오전'}{' '}
          {hourState !== null ? String(hourState).padStart(2, '0') : '--'}:
          {minuteState !== null ? String(minuteState).padStart(2, '0') : '--'}
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent
        className='w-[216px] dark:bg-[#3E3E40] dark:shadow-[0px_3px_6px_#00000029] text-white rounded-md shadow-lg overflow-y-auto 
        max-h-[300px] [&_span]:hidden px-0 pt-3'
        align='start'>
        {/* <div className='absolute inset-x-3 inset-y-20  pointer-events-none z-10' /> */}
        <div className='flex justify-center items-center pb-2'>
          {/* 오전/오후 */}
          <div
            ref={periodScrollRef}
            className='relative h-48 w-1/3 overflow-y-scroll snap-y snap-proximity scroll-smooth border-r border-[#7e7e7e] 
            [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden [&_div]:p-0 font-bold' // ✅ 수정: w-full → w-1/3로 너비 균등 분배, snap-mandatory → snap-proximity로 스크롤 부드럽게
            onScroll={(e) => debouncedPeriodScroll('period', e)}>
            {Array(paddingItems)
              .fill(0)
              .map((_, i) => (
                <EmptySpace key={`period-top-${i}`} />
              ))}
            <DropdownMenuRadioGroup
              className='flex flex-col justify-center p-0 m-0 gap-0 mx-2'
              value={periodState}
              onValueChange={(val) => {
                /* 선택시 스크롤 이동 */
                scrollToCenter(periodScrollRef, val, 'period');
                setPeriodState(val);
                updateTime('period', val);
              }}>
              {periods.map((period) => (
                <DropdownMenuRadioItem
                  key={period}
                  value={period}
                  //여기에 closeonselect 추가
                  onSelect={(e) => e.preventDefault()}
                  className={cn(
                    'flex items-center justify-center',
                    'h-10 min-h-[40px]',
                    'text-base text-white',
                    'cursor-pointer',
                    'snap-center',
                    periodState === period &&
                    'dark:bg-[#8C1E22] dark:shadow-[inset_0px_2px_3px_#00000029,_0px_0px_2px_#FFFFFF14] rounded-lg'
                  )}>
                  {period}
                </DropdownMenuRadioItem>
              ))}
            </DropdownMenuRadioGroup>
            {Array(paddingItems)
              .fill(0)
              .map((_, i) => (
                <EmptySpace key={`period-bottom-${i}`} />
              ))}
          </div>

          {/* 시 */}
          <div
            ref={hourScrollRef}
            className='relative h-48 w-1/3 overflow-y-scroll snap-y snap-proximity scroll-smooth border-r border-[#7e7e7e] 
            [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden [&_div]:p-0' // ✅ 수정: w-full → w-1/3로 너비 균등 분배, snap-mandatory → snap-proximity로 스크롤 부드럽게
            onScroll={(e) => debouncedHourScroll('hour', e)}>
            {Array(paddingItems)
              .fill(0)
              .map((_, i) => (
                <EmptySpace key={`hour-top-${i}`} />
              ))}
            <DropdownMenuRadioGroup
              className='flex flex-col justify-center p-0 m-0 gap-0 mx-2'
              value={String(hourState)}
              onValueChange={(val) => {
                /* 선택시 스크롤 이동 */
                scrollToCenter(hourScrollRef, Number(val), 'hour');
                setHourState(Number(val));
                updateTime('hour', val);
              }}>
              {hours.map((hour) => (
                <DropdownMenuRadioItem
                  key={hour}
                  value={String(hour)}
                  onSelect={(e) => e.preventDefault()}
                  className={cn(
                    'flex items-center justify-center',
                    'h-10 min-h-[40px]',
                    'text-base text-white',
                    'cursor-pointer',
                    'snap-center',
                    hourState === hour &&
                    'font-bold dark:bg-[#8C1E22] dark:shadow-[inset_0px_2px_3px_#00000029,_0px_0px_2px_#FFFFFF14] rounded-lg'
                  )}>
                  {String(hour).padStart(2, '0')}
                </DropdownMenuRadioItem>
              ))}
            </DropdownMenuRadioGroup>
            {Array(paddingItems)
              .fill(0)
              .map((_, i) => (
                <EmptySpace key={`hour-bottom-${i}`} />
              ))}
          </div>

          {/* 분 */}
          <div
            ref={minuteScrollRef}
            className='relative h-48 w-1/3 overflow-y-scroll snap-y snap-proximity scroll-smooth 
            [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden [&_div]:p-0' // ✅ 수정: w-full → w-1/3로 너비 균등 분배, snap-mandatory → snap-proximity로 스크롤 부드럽게
            onScroll={(e) => debouncedMinuteScroll('minute', e)}>
            {Array(paddingItems)
              .fill(0)
              .map((_, i) => (
                <EmptySpace key={`minute-top-${i}`} />
              ))}
            <DropdownMenuRadioGroup
              className='flex flex-col justify-center p-0 m-0 gap-0 mx-2'
              value={String(minuteState)}
              onValueChange={(val) => {
                /* 선택시 스크롤 이동 */
                scrollToCenter(minuteScrollRef, Number(val), 'minute');
                setMinuteState(Number(val));
                updateTime('minute', val);
              }}>
              {minutes.map((minute) => (
                <DropdownMenuRadioItem
                  key={minute}
                  value={String(minute)}
                  onSelect={(e) => e.preventDefault()}
                  className={cn(
                    'flex items-center justify-center',
                    'h-10 min-h-[40px]',
                    'text-base text-white',
                    'snap-center',
                    'cursor-pointer',
                    minuteState === minute &&
                    'font-bold dark:bg-[#8C1E22] dark:shadow-[inset_0px_2px_3px_#00000029,_0px_0px_2px_#FFFFFF14] rounded-lg'
                  )}>
                  {String(minute).padStart(2, '0')}
                </DropdownMenuRadioItem>
              ))}
            </DropdownMenuRadioGroup>
            {Array(paddingItems)
              .fill(0)
              .map((_, i) => (
                <EmptySpace key={`minute-bottom-${i}`} />
              ))}
          </div>
        </div>
        <div className='flex justify-end mr-2'>
          <Button
            type='button'
            variant='outline'
            className='w-14 h-8'
            onClick={() => {
              setOpen(false);
            }}>
            닫기
          </Button>
        </div>
      </DropdownMenuContent>
    </DropdownMenu>
  );
};
