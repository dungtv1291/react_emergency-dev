import { Button, buttonVariants } from '@/components/ui/button';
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
import { Check, ChevronDown, X } from 'lucide-react';
import { usePatientFieldDisabled } from '@/domain/patient/hooks/use-patient-field-disabled';
import {
  PatientInputFieldSchema,
  patientInputFieldSchemas,
  REPLACE_EMPTY
} from '@/domain/patient/schema/patient-input-field-schema';
import { STATUS } from '@/domain/patient/schema/supabase-patient-field-schema';
import { useMutateServerPatientField } from '@/domain/patient/state/mutate/use-mutate-server-patient-update-field';
import { useMutateSupabasePatientField } from '@/domain/patient/state/mutate/use-mutate-supabase-update-field';
import {
  clearShareUpdatedPatient,
  useShareUpdatedPatient
} from '@/domain/patient/state/store/use-share-updated-patient';
import { clearTokensWithLogout } from '@/global-state/store/use-global-auth-store';
import { PatientInputFieldId } from '@/global-state/types/global-realtime-store-type';
import { cn } from '@/lib/utils';
import React, { HTMLAttributes } from 'react';
import { FieldValue, FieldValues, useFormContext } from 'react-hook-form';

import { Badge } from '@/components/ui/badge';
import { ZodObject } from 'zod';
import { FormGlobalCommonSelectFieldProps } from '../../types/form-types';
import { Command, CommandEmpty } from '@/components/ui/command';
import { CommandGroup, CommandInput } from '@/components/ui/command';
import { CommandItem, CommandList } from '@/components/ui/command';

type FieldName = {
  inputFieldName: PatientInputFieldId;
  endPoint: keyof PatientInputFieldSchema;
};

export const PatientCommSelectMultiField = <T extends FieldValues>({
  options,
  control,
  name,
  label,
  className,
  inputFieldName,
  endPoint,
  placeholder,
  badgeClassName,
  disabled,
  ...props
}: FormGlobalCommonSelectFieldProps<T> &
  HTMLAttributes<HTMLDivElement> &
  FieldName & { badgeClassName?: string }) => {
  const { getValues, resetField } = useFormContext();
  const patientId = getValues('id') as string | undefined;
  const updatedPatient = useShareUpdatedPatient((state) =>
    state.updates.get(inputFieldName)?.get(patientId ?? '')
  ) as FieldValue<T>;

  const isRemoveBadge = React.useRef(false);

  const updateSupabasePatientFieldStatus = useMutateSupabasePatientField();
  const updateServerPatientCodeIdField = useMutateServerPatientField();
  const fieldStatus = usePatientFieldDisabled({
    patientId,
    fieldName: inputFieldName
  });

  const [isFocus, setIsFocus] = React.useState(false);
  const [isPopoverOpen, setIsPopoverOpen] = React.useState(false);
  const [searchValue, setSearchValue] = React.useState('');

  // RT UPDATE
  React.useEffect(() => {
    if (!patientId || !updatedPatient) return;

    /**
     * @Important
     * The value of updatedPatient[name] is null | number, but if you put it directly into setValue, it causes infinite rendering. The reason is that the select value only accepts string | undefined, so it needs to be converted. Therefore, the convertToInputFieldValue function is used for conversion. In the code below, EMPTY.REPLACE_VALUE is used because updatedPatient[name] can be null and needs to be converted.
     */
    const schema = patientInputFieldSchemas[endPoint];
    if (schema instanceof ZodObject) {
      const validatedValue = schema
        .strip()
        .parse(updatedPatient) as FieldValues;
      resetField(name, {
        keepDirty: false,
        defaultValue: validatedValue[name] ?? REPLACE_EMPTY.REPLACE_VALUE
      });
      clearShareUpdatedPatient(inputFieldName, patientId);
    }
  }, [updatedPatient]);

  // mount & update
  React.useEffect(() => {
    if (!patientId) return;
    if (
      fieldStatus.disabled &&
      fieldStatus.status === STATUS.EDIT &&
      !isFocus
    ) {
      setIsFocus(true);
    }
    if (
      !fieldStatus.disabled &&
      fieldStatus.status === STATUS.DONE &&
      isFocus
    ) {
      setIsFocus(false);
    }
  }, [fieldStatus.disabled, fieldStatus.status]);

  const isDisabled =
    patientId && isFocus && !disabled ? fieldStatus.disabled : disabled;
  // Editing by me
  const editingByME =
    patientId && isFocus && !fieldStatus.disabled && !disabled;
  // Editing by another user
  const editingByOther =
    patientId && isFocus && fieldStatus.disabled && !disabled;
  // error
  if (updateServerPatientCodeIdField.error) {
    return (
      <div>
        <div className={buttonVariants({ variant: 'destructive' })}>
          에러 발생
        </div>
        <Button onClick={() => updateServerPatientCodeIdField.reset()}>
          reset
        </Button>
        <Button onClick={() => clearTokensWithLogout()}>재 로그인</Button>
      </div>
    );
  }
  return (
    <FormField
      name={name}
      control={control}
      render={({ field, formState }) => {
        if (!Array.isArray(field.value)) {
          field.onChange([]);
        }

        const handleOpenChange = (isOpen: boolean) => {
          // Only call when there is a patientId and not disabled
          if (!patientId || disabled) return;

          // Update popover state
          setIsPopoverOpen(isOpen);

          // Reset search value when closing popover
          if (!isOpen) {
            setSearchValue('');
          }

          if (isOpen) {
            // When opening popover - only update status
            return updateSupabasePatientFieldStatus.mutate(
              {
                hospitalId: fieldStatus.hospitalId as string,
                patientId: patientId as string,
                inputFieldId: inputFieldName,
                status: STATUS.EDIT,
                updater_id: fieldStatus.currentUser,
                updater_name: fieldStatus.updaterName ?? null
              },
              {
                onSettled: () => {
                  setIsFocus(true);
                }
              }
            );
          } else {
            // When closing popover - update server data and status
            const currentValue = getValues(name);

            const defaultValue = formState.defaultValues?.[name] ?? [];

            // Convert to strings for comparison
            const currentValueStr = Array.isArray(currentValue)
              ? JSON.stringify(currentValue.sort())
              : JSON.stringify([]);
            const defaultValueStr = Array.isArray(defaultValue)
              ? JSON.stringify(defaultValue.sort())
              : JSON.stringify([]);

            const isDirtyField = currentValueStr !== defaultValueStr;
            console.log(
              'isDirtyField',
              isDirtyField,
              currentValue,
              currentValueStr,
              defaultValueStr
            );

            if (isDirtyField || isRemoveBadge.current) {
              isRemoveBadge.current = false;
              // Update server data first
              return updateServerPatientCodeIdField.mutate(
                {
                  endPoint: endPoint,
                  data: {
                    [name]: currentValue,
                    id: patientId as string
                  },
                  field: {
                    hospitalId: fieldStatus.hospitalId as string,
                    patientId: patientId as string,
                    inputFieldId: inputFieldName,
                    status: STATUS.EDIT,
                    updater_id: fieldStatus.currentUser,
                    updater_name: fieldStatus.updaterName ?? null
                  }
                },
                {
                  onSettled: (_, __) => {
                    // Then update status to DONE
                    updateSupabasePatientFieldStatus.mutate(
                      {
                        hospitalId: fieldStatus.hospitalId as string,
                        patientId: patientId as string,
                        inputFieldId: inputFieldName,
                        status: STATUS.DONE,
                        updater_id: fieldStatus.currentUser,
                        updater_name: fieldStatus.updaterName ?? null
                      },
                      {
                        onSettled: () => {
                          setIsFocus(false);
                        }
                      }
                    );
                  }
                }
              );
            } else {
              // No changes, just update status to DONE
              return updateSupabasePatientFieldStatus.mutate(
                {
                  hospitalId: fieldStatus.hospitalId as string,
                  patientId: patientId as string,
                  inputFieldId: inputFieldName,
                  status: STATUS.DONE,
                  updater_id: fieldStatus.currentUser,
                  updater_name: fieldStatus.updaterName ?? null
                },
                {
                  onSettled: () => {
                    setIsFocus(false);
                  }
                }
              );
            }
          }
        };

        return (
          // Gender, First Visit, Consciousness State
          <FormItem
            className={cn(
              'grid grid-cols-[auto,1fr] items-center relative justify-between gap-3', // Specify label width so that input width is automatically adjusted
              'space-y-0 w-full',
              '[&_label]:w-[84px]', // Set label width based on patient registration label

              className
            )}
            {...props}>
            <FormLabel className={`${label ? 'dark:text-gray-300' : 'hidden'}`}>
              {label}
            </FormLabel>

            <div
              className={cn(
                'flex flex-col gap-2',
                editingByME &&
                  'dark:bg-black dark:border-2 dark:border-stone-50',
                editingByOther &&
                  'dark:bg-[#3D3D40] dark:shadow-[inset_0px_2px_3px_#00000029,0px_0px_2px_#FFFFFF14] border border-[#dfdfe0] pointer-events-none dark:text-[#969696] disabled:opacity-100'
              )}>
              {editingByOther && (
                <div
                  data-editing-by-other
                  className={cn(
                    'text-xs absolute -top-5 left-0 z-50 w-fit truncate',
                    badgeClassName
                  )}>
                  <Badge className='bg-yellow-500 p-0 px-1 !text-black '>
                    {fieldStatus.updaterName ?? '익명 사용자'}
                  </Badge>
                </div>
              )}

              <Popover open={isPopoverOpen} onOpenChange={handleOpenChange}>
                <PopoverTrigger asChild>
                  <FormControl>
                    <Button
                      variant='outline'
                      className={cn(
                        'dark:bg-[#252526] dark:shadow-[inset_0px_2px_3px_#00000029,0px_0px_3px_#FFFFFF14]',
                        'dark:data-[state=open]:border-stone-50',
                        'select-trigger',
                        '!w-full h-8 px-3',
                        'dark:text-[#969696]',
                        'dark:data-[placeholder]:text-muted-foreground dark:text-gray-300',
                        'flex items-center justify-between'
                      )}
                      disabled={isDisabled}>
                      {/* {'Select Department'} */}

                      {Array.isArray(field.value) && field.value.length > 0 ? (
                        <span className='truncate'>
                          {field.value.length}개 선택
                        </span>
                      ) : (
                        <span className='text-[#a3a3a3]'>{placeholder}</span>
                      )}
                      <ChevronDown className='ml-2 h-4 w-4 text-[#D4D4D480]' />
                    </Button>
                  </FormControl>
                </PopoverTrigger>
                <PopoverContent
                  className='w-full p-0 custom-scrollbar'
                  style={{ width: 'var(--radix-popover-trigger-width)' }}>
                  <Command shouldFilter={false}>
                    <CommandInput
                      placeholder=''
                      value={searchValue}
                      onValueChange={setSearchValue}
                    />
                    <CommandList>
                      <CommandEmpty>검색결과가 없습니다.</CommandEmpty>
                      <CommandGroup>
                        {options
                          ?.filter((option) =>
                            option.detailCodeName
                              .toLowerCase()
                              .includes(searchValue.toLowerCase())
                          )
                          .map((option) => {
                            const isSelected = Array.isArray(field.value)
                              ? field.value.includes(option.id.toString())
                              : false;
                            return (
                              <CommandItem
                                key={option.id}
                                value={option.detailCodeName}
                                // If already selected, do not allow selecting again
                                onSelect={() => {
                                  if (isSelected) return; // If already selected, do nothing
                                  const currentValue = Array.isArray(
                                    field.value
                                  )
                                    ? field.value
                                    : [];
                                  const newValue = [
                                    ...currentValue,
                                    option.id.toString()
                                  ];
                                  field.onChange(newValue as FieldValue<T>);
                                  // Clear search after selecting
                                  setSearchValue('');
                                  // Do not call handleOpenChange here, will be called on blur
                                }}
                                // If already selected, disable pointer event to prevent re-selection
                                style={
                                  isSelected
                                    ? { pointerEvents: 'none', opacity: 0.6 }
                                    : {}
                                }>
                                {option.detailCodeName}
                                <Check
                                  className={cn(
                                    'ml-auto h-4 w-4',
                                    isSelected ? 'opacity-100' : 'opacity-0'
                                  )}
                                />
                              </CommandItem>
                            );
                          })}
                      </CommandGroup>
                    </CommandList>
                  </Command>
                </PopoverContent>
              </Popover>

              {Array.isArray(field.value) && field.value.length > 0 && (
                <div className={cn('flex flex-wrap gap-1')}>
                  {field.value.map((value: string) => (
                    <Badge
                      key={value}
                      variant='secondary'
                      className='flex items-center gap-1 justify-between w-auto dark:bg-[#3b3b3e] border border-[#616060] shadow-lg backdrop-blur-lg'>
                      {
                        options?.find((option) => option.id === Number(value))
                          ?.detailCodeName
                      }
                      <button
                        type='button'
                        onClick={() => {
                          const newValue = Array.isArray(field.value)
                            ? field.value.filter((v: string) => v !== value)
                            : [];
                          field.onChange(newValue as FieldValue<T>);
                          isRemoveBadge.current = true;
                          handleOpenChange(false);
                        }}
                        className='rounded-full hover:bg-muted-foreground/20 ml-1 p-1'>
                        <span className='flex items-center rounded-full bg-[#777777]'>
                          <X className='h-3 w-3 rounded-full' />
                        </span>
                      </button>
                    </Badge>
                  ))}
                </div>
              )}
            </div>

            <FormMessage />
          </FormItem>
        );
      }}
    />
  );
};
