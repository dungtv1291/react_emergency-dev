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
  FormLabel,
  FormMessage
} from '@/components/ui/form';
import {
  Popover,
  PopoverContent,
  PopoverTrigger
} from '@/components/ui/popover';
import { ResponseGlobalHospitalListSchema } from '@/global-schema/global-comm-list/global-hospital-schema';
import { ParamedicRequestSchema } from '@/global-schema/prmd/prmd-schema';
import { cn } from '@/lib/utils';
import { ChevronDown } from 'lucide-react';
import React from 'react';
import { Control } from 'react-hook-form';
import { CASE_MAIN_CASE_TYPE } from '../../const/const-case-main';
import { CaseRegisterSchema } from '../../schema/case-register-schema';
interface CaseRegisterTransferReceiveFieldProps {
  caseType: CASE_MAIN_CASE_TYPE.HOSPITAL | CASE_MAIN_CASE_TYPE.PRMD;
  prmdList?: ParamedicRequestSchema;
  hospitalList?: ResponseGlobalHospitalListSchema;
  control: Control<CaseRegisterSchema>;
}

export const CaseRegisterTransferReceiveField = ({
  caseType,
  prmdList,
  hospitalList,
  control
}: CaseRegisterTransferReceiveFieldProps) => {
  const [isPopoverOpen, setIsPopoverOpen] = React.useState(false);
  const formattedOptions =
    caseType === CASE_MAIN_CASE_TYPE.PRMD
      ? hospitalList?.emergencyHospitalList?.map((h) => ({
        id: h.hospitalId,
        name: h.hospitalName
      }))
      : prmdList?.emergencyParamedicList?.map((p) => ({
        id: p.prmdId,
        name: p.prmdNm
      }));

  return (
    <FormField
      control={control}
      name='transferReceiverId'
      render={({ field, fieldState }) => {
        return (
          <FormItem className='grid grid-cols-[90px_auto] items-center space-y-0 w-full'>
            <FormLabel
              className={`whitespace-nowrap ${fieldState.error ? 'text-red-500' : ''}`}>
              받는이
            </FormLabel>
            <Popover modal open={isPopoverOpen} onOpenChange={setIsPopoverOpen}>
              <PopoverTrigger asChild>
                <FormControl>
                  <Button
                    variant='outline'
                    role='combobox'
                    className={cn(
                      'flex justify-between relative hover:dark:text-gray-300 w-full',
                      'dark:bg-[#252526] dark:shadow-[inset_0px_2px_3px_#00000029,0px_0px_2px_#FFFFFF14]',
                      !field.value && 'text-muted-foreground'
                    )}>
                    {field.value ? (
                      formattedOptions?.find(
                        (option) => option.id === field.value
                      )?.name
                    ) : (
                      <span className='flex items-center gap-2 text-sm'>
                        선택해주세요
                      </span>
                    )}
                    <span className='absolute right-3 top-2.5'>
                      <ChevronDown className='h-3 w-3 ' />
                    </span>
                  </Button>
                </FormControl>
              </PopoverTrigger>
              <PopoverContent className='w-[508px] dark:text-gray-300 p-0 custom-scrollbar'>
                <Command>
                  <CommandInput placeholder='검색' />
                  <CommandList>
                    <CommandEmpty>검색결과가 없습니다.</CommandEmpty>
                    <CommandGroup heading='Suggestions'>
                      {formattedOptions?.map((option) => (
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
            <FormMessage
              className={`${fieldState.error ? 'text-red-500 whitespace-nowrap ml-24 pt-1' : ''}`}
            />
          </FormItem>
        );
      }}
    />
  );
};
