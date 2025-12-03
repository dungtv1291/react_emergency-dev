import { Button } from '@/components/ui/button';
import {
  Command,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList
} from '@/components/ui/command';
import {
  FormControl,
  FormField,
  FormItem,
  FormMessage
} from '@/components/ui/form';
import {
  Popover,
  PopoverContent,
  PopoverTrigger
} from '@/components/ui/popover';
import { cn } from '@/lib/utils';

import { groupedByHospitalType } from '@/pages/patient/util/group';
import { Check, ChevronDown } from 'lucide-react';
import React, { HTMLAttributes } from 'react';
import { FieldValues } from 'react-hook-form';
import { FormGlobalHospitalSelectFieldProps } from '../../../types/form-types';

export const PatientHospitalPopoverField = <T extends FieldValues>({
  control,
  name,
  label,
  disabled,
  options,
  className,
  ...props
}: FormGlobalHospitalSelectFieldProps<T> &
  HTMLAttributes<HTMLButtonElement>) => {
  const [open, setOpen] = React.useState(false);

  return (
    <FormField
      control={control}
      disabled={disabled}
      name={name}
      render={({ field }) => {
        const groupedHospitals = groupedByHospitalType(options);

        /* 병원찾기 input으로 변환 */
        return (
          <div className='w-full relative grid grid-cols-[auto,1fr] mt-7 [&_p]:text-[#c10000] [&_p]:font-semibold [&_p]:absolute [&_p]:right-[2px] [&_p]:bottom-10'>
            <span className='w-[62px]'></span>
            <FormItem className='w-full mt-[-8px] dark:text-gray-300'>
              <Popover modal open={open} onOpenChange={setOpen}>
                <PopoverTrigger asChild>
                  <FormControl>
                    <Button
                      variant='outline'
                      role='combobox'
                      disabled={disabled}
                      className={cn(
                        'h-9 w-full ml:auto col-span-2',
                        'dark:bg-[#252526] dark:shadow-[inset_0px_2px_3px_#00000029,0px_0px_2px_#FFFFFF14]',
                        !field.value && 'text-muted-foreground',
                        disabled
                          ? 'pointer-events-none outline-none border-none'
                          : '',
                        className,
                        'bg-red-50'
                      )}
                      {...props}>
                      <div className='w-full flex justify-between items-center'>
                        <div>
                          {options?.find((f) => f.hospitalId === field.value)
                            ?.hospitalName ?? '병원 선택'}
                        </div>

                        <ChevronDown className='h-6 shrink-0 opacity-50' />
                      </div>
                    </Button>
                  </FormControl>
                </PopoverTrigger>
                <PopoverContent
                  className='w-[336px] custom-scrollbar overflow-y-auto px-0'
                  data-role='hospital-popover-contents'>
                  <Command>
                    <CommandInput placeholder='병원 찾기' />
                    <CommandList>
                      <CommandEmpty>결과가 없습니다.</CommandEmpty>
                      {Object.entries(groupedHospitals).map(
                        ([type, hospitals]) => (
                          <CommandGroup key={type} heading={type}>
                            {hospitals.map((hospital) => (
                              <CommandItem
                                key={hospital.hospitalId}
                                value={hospital.hospitalName}
                                onSelect={() => {
                                  field.onChange(hospital.hospitalId); // hospitalId 저장
                                  setOpen(false);
                                }}>
                                {hospital.hospitalName}
                                <Check
                                  className={cn(
                                    'ml-auto',
                                    hospital.hospitalId === field.value
                                      ? 'opacity-100'
                                      : 'opacity-0'
                                  )}
                                />
                              </CommandItem>
                            ))}
                          </CommandGroup>
                        )
                      )}
                    </CommandList>
                  </Command>
                </PopoverContent>
              </Popover>
              <FormMessage className='translate-y-[5px]' />
            </FormItem>
          </div>
        );
      }}
    />
  );
};
