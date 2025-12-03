import {
  FormControl,
  FormField,
  FormItem,
  FormLabel
} from '@/components/ui/form';
import { Label } from '@/components/ui/label';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { cn } from '@/lib/utils';
import { HTMLAttributes } from 'react';
import { FieldValues } from 'react-hook-form';
import { FormGlobalCommonSelectFieldProps } from '../../../types/form-types';
const LABEL_VALUE = '의뢰자';
// function extractRegion(
//   label: string | undefined | React.ReactNode,
//   detailCodeName: string
// ) {
//   if (!label) return detailCodeName;
//   const regex = new RegExp(`^${label}\\((.+)\\)$`);
//   const match = detailCodeName.match(regex);
//   return match ? match[1] : null;
// }
export const PatientHospitalGroupField = <T extends FieldValues>({
  control,
  name,
  options,
  label,
  disabled,
  className,
  ...props
}: FormGlobalCommonSelectFieldProps<T> & HTMLAttributes<HTMLDivElement>) => {
  return (
    <FormField
      control={control}
      name={name}
      render={({ field, formState }) => {
        const hospitalOptions = options?.filter(
          (f) => f.id === 50 || f.id === 51
        );

        const otherOptions = options?.filter((f) => f.id !== 50 && f.id !== 51);
        return (
          //인적사항
          <FormItem
            className={cn('space-y-0 flex items-start', className)}
            {...props}>
            <div className='whitespace-nowrap w-16 mr-2.5'>
              <Label
                className={cn(
                  `${label ? 'dark:text-gray-300' : 'hidden'}`,
                  formState.errors.referrerId &&
                    formState.errors.referrerId?.type !== 'historyChange' &&
                    '!text-red-600'
                )}>
                {LABEL_VALUE}
              </Label>
            </div>
            <FormControl>
              {/* radio 전체 감싸서 정렬 */}
              <RadioGroup
                className={cn(
                  'inline-flex flex-wrap items-center justify-start gap-3',
                  'rounded-md',
                  ' w-full',
                  '[&>div:nth-child(2)]:mr-20',
                  'dark:text-gray-300'
                )}
                disabled={disabled}
                onValueChange={field.onChange}
                value={field.value?.toString()}
                data-referrer-radio-group>
                {hospitalOptions?.map((item) => (
                  <FormItem
                    key={item.id}
                    className='flex items-center space-y-0 gap-1'>
                    <RadioGroupItem
                      className={cn(
                        `dark:border-[1px] dark:border-[#DDDDDD0D]
                          dark:bg-gradient-to-b dark:from-[#505053] dark:to-[#424246] [&:has([data-state=checked])>span>svg]:fill-[#C10000] 
                          dark:shadow-[0px_2px_3px_#0000000F]`,
                        'dark:data-[state=checked]:from-[#BBBBBB]',
                        'dark:data-[state=checked]:to-[#BBBBBB]',
                        'radio'
                      )}
                      value={item.id.toString()}
                    />
                    <FormLabel className='whitespace-nowrap w-fit items-center text-normal'>
                      {item.detailCodeName}
                    </FormLabel>
                  </FormItem>
                ))}
                {/* 라디오 버튼과 라벨 나열 */}
                {otherOptions?.map((item) => (
                  <FormItem key={item.id} className='flex space-y-0 gap-x-1'>
                    <RadioGroupItem
                      className={cn(
                        `dark:border-[1px] dark:border-[#DDDDDD0D]
                         dark:bg-gradient-to-b dark:from-[#505053] dark:to-[#424246] [&:has([data-state=checked])>span>svg]:fill-[#C10000]  
                         dark:shadow-[0px_2px_3px_#0000000F]`,
                        'dark:data-[state=checked]:from-[#BBBBBB]',
                        'dark:data-[state=checked]:to-[#BBBBBB]',
                        'radio'
                      )}
                      value={item.id.toString()}
                    />
                    <FormLabel className='text-normal'>
                      {item.detailCodeName}
                    </FormLabel>
                  </FormItem>
                ))}
              </RadioGroup>
            </FormControl>
            {/* </div>
            </div> */}
          </FormItem>
        );
      }}
    />
  );
};
