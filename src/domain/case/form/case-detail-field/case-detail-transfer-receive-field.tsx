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
  FormLabel
} from '@/components/ui/form';
import {
  Popover,
  PopoverContent,
  PopoverTrigger
} from '@/components/ui/popover';
import React from 'react';
import { Control } from 'react-hook-form';
import { CaseDetailFormSchema } from '../../schema/case-detail-form-schema';

interface CaseDetailTransferReceiveFieldProps {
  control: Control<CaseDetailFormSchema>;
  options?: { id: string; name: string }[];
  label?: string;
  disabled?: boolean;
}
export const CaseDetailTransferReceiveField = ({
  control,
  options,
  label = '받는이',
  disabled
}: CaseDetailTransferReceiveFieldProps) => {
  const [isPopoverOpen, setIsPopoverOpen] = React.useState(false);
  return (
    <FormField
      control={control}
      name='transferReceiverId'
      render={({ field, fieldState }) => {
        return (
          <FormItem className='grid grid-cols-[90px_auto] items-center space-y-0'>
            <FormLabel
              className={`whitespace-nowrap dark:text-gray-300 ${fieldState.error ? 'text-red-500' : ''}`}>
              {label}
            </FormLabel>
            <Popover modal open={isPopoverOpen} onOpenChange={setIsPopoverOpen}>
              <PopoverTrigger asChild>
                <FormControl>
                  <Button
                    className=
                    'w-[220px] flex justify-between relative hover:dark:text-gray-300 dark:bg-[#252526] dark:shadow-[inset_0px_2px_3px_#00000029,0px_0px_2px_#FFFFFF14]'
                    variant='outline' disabled={disabled}>
                    {options?.find((option) => option.id === field.value)?.name}
                  </Button>
                </FormControl>
              </PopoverTrigger>
              <PopoverContent className='custom-scrollbar w-[220px]'>
                <Command>
                  <CommandInput placeholder='검색' />
                  <CommandList>
                    <CommandEmpty>검색결과가 없습니다.</CommandEmpty>
                    <CommandGroup heading='Suggestions'>
                      {options?.map((option) => (
                        <CommandItem
                          key={option.id}
                          onSelect={() => {
                            field.onChange(option.id);
                            setIsPopoverOpen(false);
                          }}>
                          {option.name}
                        </CommandItem>
                      ))}
                    </CommandGroup>
                  </CommandList>
                </Command>
              </PopoverContent>
            </Popover>
          </FormItem>
        );
      }}
    />
  );
};
