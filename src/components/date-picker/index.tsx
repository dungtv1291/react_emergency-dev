/**
 * DatePicker Component
 * Props:
 * @param value - Current date value (Dayjs object)
 * @param onChange - Callback when date changes
 * @param placeholder - Placeholder text for input
 * @param format - Display date format (default: YYYY-MM-DD)
 * @param disabled - Disable component
 * @param className - CSS class for container
 * @param inputClassName - CSS class for input
 * @param calendarClassName - CSS class for calendar
 * @param size - Component size ('sm' | 'md' | 'lg')
 * @param showClearButton - Show clear button
 * @param minDate - Minimum selectable date
 * @param maxDate - Maximum selectable date
 * @param isPastDayEnabled - Allow selecting past dates
 *
 * Usage:
 * ```tsx
 * <DatePicker
 *   value={selectedDate}
 *   onChange={setSelectedDate}
 *   placeholder="Select date"
 *   format="YYYY/MM/DD"
 *   size="sm"
 *   showClearButton={true}
 * />
 * ```
 */

import React, { useState, useRef, useEffect } from 'react';
import { Calendar } from '@/components/calendar/calendar';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import {
  Popover,
  PopoverContent,
  PopoverTrigger
} from '@/components/ui/popover';
import { X } from 'lucide-react';
import { cn } from '@/lib/utils';
import { Dayjs } from 'dayjs';
import 'dayjs/locale/ko';

interface DatePickerProps {
  value?: Dayjs | null;
  onChange?: (date: Dayjs | null) => void;
  placeholder?: string;
  format?: string;
  disabled?: boolean;
  className?: string;
  inputClassName?: string;
  calendarClassName?: string;
  size?: 'sm' | 'md' | 'lg';
  showClearButton?: boolean;
  minDate?: Dayjs;
  maxDate?: Dayjs;
  isPastDayEnabled?: boolean;
}

export const DatePicker: React.FC<DatePickerProps> = ({
  value,
  onChange,
  placeholder = '기간선택 다운로드',
  format = 'YYYY-MM-DD',
  disabled = false,
  className,
  inputClassName,
  calendarClassName,
  size = 'sm',
  showClearButton = true,
  minDate,
  maxDate,
  isPastDayEnabled = false,
  ...props
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const [selectedDate, setSelectedDate] = useState<Dayjs | null>(value || null);
  const inputRef = useRef<HTMLInputElement>(null);
  const popoverRef = useRef<HTMLDivElement>(null);

  // Update internal state when external value changes
  useEffect(() => {
    setSelectedDate(value || null);
  }, [value]);

  const handleDateSelect = (date: Dayjs | null) => {
    setSelectedDate(date);
    onChange?.(date);
    setIsOpen(false);
  };

  const handleClear = (e: React.MouseEvent) => {
    e.stopPropagation();
    setSelectedDate(null);
    onChange?.(null);
  };

  const handleInputClick = () => {
    if (!disabled) {
      setIsOpen(true);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      handleInputClick();
    }
  };

  // Close popover when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        popoverRef.current &&
        !popoverRef.current.contains(event.target as Node) &&
        inputRef.current &&
        !inputRef.current.contains(event.target as Node)
      ) {
        setIsOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);

  const getSizeClasses = () => {
    switch (size) {
      case 'sm':
        return {
          input: 'h-8 text-sm',
          button: 'h-8 w-8',
          icon: 'h-3 w-3',
          clearButton: 'h-6 w-6'
        };
      case 'lg':
        return {
          input: 'h-12 text-base',
          button: 'h-12 w-12',
          icon: 'h-5 w-5',
          clearButton: 'h-8 w-8'
        };
      default:
        return {
          input: 'h-10 text-sm',
          button: 'h-10 w-10',
          icon: 'h-4 w-4',
          clearButton: 'h-7 w-7'
        };
    }
  };

  const sizeClasses = getSizeClasses();

  return (
    <div className={cn('relative', className)}>
      <Popover open={isOpen} onOpenChange={setIsOpen}>
        <PopoverTrigger asChild>
          <div className='relative'>
            <div className='absolute left-2 top-1/2 -translate-y-1/2 flex items-center pointer-events-none'>
              <img src='/patient/images/ico_calendar-day.png' alt='calendar' />
              {/* <CalendarIcon
                className={cn(
                  'text-[#a3a3a3]',
                  sizeClasses.icon,
                  disabled && 'opacity-50'
                )}
              /> */}
            </div>
            <Input
              ref={inputRef}
              type='text'
              value={selectedDate ? selectedDate.format(format) : ''}
              placeholder={placeholder}
              readOnly
              disabled={disabled}
              onClick={handleInputClick}
              onKeyDown={handleKeyDown}
              className={cn(
                // Nền tối, chữ sáng, padding trái cho icon, padding phải cho nút xoá
                'cursor-pointer pl-9 text-[#a3a3a3] placeholder:text-[#a3a3a3] border-none shadow-none bg-search-toolbar shadow-search-shadow',
                sizeClasses.input,
                inputClassName
              )}
              {...props}
            />
            <div className='absolute right-2 top-1/2 -translate-y-1/2 flex items-center gap-1'>
              {showClearButton && selectedDate && (
                <Button
                  type='button'
                  variant='ghost'
                  size='sm'
                  onClick={handleClear}
                  className={cn(
                    'h-auto w-auto p-0 hover:bg-transparent',
                    sizeClasses.clearButton
                  )}
                  disabled={disabled}>
                  <X
                    className={cn(
                      'text-[#a3a3a3] hover:text-gray-600',
                      sizeClasses.icon
                    )}
                  />
                </Button>
              )}
            </div>
          </div>
        </PopoverTrigger>
        <PopoverContent
          ref={popoverRef}
          className={cn('w-auto p-0 border-0 shadow-lg', calendarClassName)}
          align='start'>
          <Calendar
            // defaultDate={selectedDate || dayjs()}
            defaultSelectDate={selectedDate || null}
            defaultSetSelectDate={handleDateSelect}
            size='sm'
            isPastDayEnabled={isPastDayEnabled}
            onClickHandler={(values) => {
              // Handle click on date with values if needed
              console.log('Calendar clicked with values:', values);
            }}
            render={({
              selectDay,
              day,
              size: _calendarSize,
              value,
              cellDateFormat,
              isToday,
              isSameMonth,
              isPastDay,
              onChangeSelectDay
              //   onClickDayHandler,
              //   classNames
            }) => {
              // Custom render function to handle disabled dates
              const isDisabled =
                (minDate && day.isBefore(minDate, 'day')) ||
                (maxDate && day.isAfter(maxDate, 'day')) ||
                (isPastDay && !isPastDayEnabled);

              return (
                <div
                  key={day.format('YYYY-MM-DD')}
                  className={cn(
                    'relative flex justify-center w-8 h-8 rounded-[10px] cursor-pointer transition-colors duration-300',
                    isSameMonth ? 'opacity-100' : 'opacity-50',
                    isToday && 'bg-[#27272A] opacity-100',
                    selectDay?.isSame(day, 'day') &&
                      'bg-white text-black opacity-100',
                    isDisabled && 'opacity-30 cursor-not-allowed bg-gray-100',
                    !isDisabled && 'hover:bg-neutral-900 hover:text-[#bbb]'
                  )}
                  onClick={() => {
                    if (!isDisabled) {
                      onChangeSelectDay(day);
                    }
                  }}>
                  <button
                    type='button'
                    className='w-full h-full flex items-center justify-center text-sm'
                    disabled={isDisabled}>
                    {day.format(cellDateFormat)}
                  </button>
                  {value.length > 0 && (
                    <div className='absolute top-1 right-1 w-1 h-1 rounded-full bg-[#ff6600]' />
                  )}
                </div>
              );
            }}
          />
        </PopoverContent>
      </Popover>
    </div>
  );
};

export default DatePicker;
