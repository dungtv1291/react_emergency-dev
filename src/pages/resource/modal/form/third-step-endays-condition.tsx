import { Button } from '@/components/ui/button';
import {
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage
} from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { Control, FieldValues, useFormContext } from 'react-hook-form';
import { RequestPostAvailableFormSchema } from '../../schema/available-schedule-form-schema';

interface IENDaysCondtionProps<TFieldValues extends FieldValues = FieldValues> {
  name: 'interval';
  control: Control<TFieldValues, 'interval'>;
}
export const ENDaysCondtion = ({
  name,
  control
}: IENDaysCondtionProps<RequestPostAvailableFormSchema>) => {
  const form = useFormContext<RequestPostAvailableFormSchema>();
  const trigger = form.watch('frequency');

  if (trigger !== 'E_NDAYS') return null;
  return (
    <FormField
      name={name}
      control={control}
      render={({ field, formState }) => {
        const errorMsg = formState.errors.interval;
        // 현재 interval 값 (문자열 또는 숫자, null/undefined 처리)
        const currentValue = field.value ? Number(field.value) : 0;

        // + 버튼: 값 증가
        const handleIncrement = () => {
          const newValue = currentValue + 1;
          form.setValue(name, newValue, { shouldValidate: true });
        };

        // - 버튼: 값 감소, 최소 1 유지
        const handleDecrement = () => {
          const newValue = Math.max(1, currentValue - 1);
          form.setValue(name, newValue, { shouldValidate: true });
        };

        return (
          <FormItem className='space-y-0 flex whitespace-nowrap items-center gap-8 pt-5 pb-1 border-t border-[#676768] relative [&_p]:absolute [&_p]:-bottom-4 [&_p]:dark:text-red-600'>
            <FormLabel className={formState.errors.interval && 'text-red-600'}>반복일수</FormLabel>
            <FormControl>
              <div className='flex items-center gap-3'>
                <Input
                  className={`dark:bg-[#252526] dark:shadow-[inset_0px_2px_3px_#00000050, 0px_0px_2px_#FFFFFF29]
                  h-9 w-[120px] ${errorMsg ? '' : ''}`}
                  {...field}
                  value={field.value ?? ''} // 빈문자열로 해줘야 user에게 보여지는 input창이 원하는 기능대로 동작
                  placeholder={errorMsg ? errorMsg.message : '최대 7일'}
                  onChange={(e) => {
                    const value = e.target.value;
                    if (!/^\d*$/.test(value)) return; // 텍스트 입력방지
                    field.onChange(value);
                  }}
                  onBlur={async () => {
                    await form.trigger(name); // 0인지 onBlur 시 Zod 검증 실행
                  }}
                  min={1}
                  max={7} // 최대 7로 백엔드와 합의함
                />
                <div className='flex items-center gap-1'>
                  <Button
                    type='button'
                    variant='outline'
                    size='sm'
                    onClick={handleDecrement}
                    disabled={currentValue <= 1} // 최소값 1일 때 비활성화
                    className='w-10 h-8 dark:bg-[#505050] text-2xl text-black font-black p-0 disabled:opacity-100 group'>
                    {/* - */}
                    {/* <Minus
                      size={30}
                      className='stroke-black font-black group-hover:stroke-white'
                    /> */}
                    <span className='text-black/50 font-black group-hover:text-white block'>-</span>
                  </Button>
                  <Button
                    className='w-9 h-8 dark:bg-[#505050] text-xl text-black/50 font-black p-0'
                    type='button'
                    variant='outline'
                    size='sm'
                    onClick={handleIncrement}>
                    +{/* <Plus /> */}
                  </Button>
                </div>
              </div>
            </FormControl>
            <FormMessage />
          </FormItem>
        );
      }}
    />
  );
};
