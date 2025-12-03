import {
  FormControl,
  FormField,
  FormItem,
  FormMessage
} from '@/components/ui/form';
import { SquarePen } from 'lucide-react';
import { Control } from 'react-hook-form';
import { CaseDetailFormSchema } from '../../schema/case-detail-form-schema';

interface CaseDetailEditableFieldProps {
  control: Control<CaseDetailFormSchema>;
  handleChangeEditable: () => void;
}
export const CaseDetailEditableField = ({
  control,
  handleChangeEditable
}: CaseDetailEditableFieldProps) => {
  return (
    <FormField
      control={control}
      name='editable'
      render={({ fieldState }) => (
        <FormItem className=''>
          <FormControl>
            <div className='border border-[#409EFF] rounded-sm w-6 h-6 flex justify-center items-center relative'>
              <SquarePen
                className='w-4 h-4 text-[#409EFF] cursor-pointer'
                onClick={handleChangeEditable}
              />
            </div>
          </FormControl>
          <FormMessage
            className={`${fieldState.error ? 'text-red-500 absolute right-4 top-[42px]' : ''}`}
          />
        </FormItem>
      )}
    />
  );
};
