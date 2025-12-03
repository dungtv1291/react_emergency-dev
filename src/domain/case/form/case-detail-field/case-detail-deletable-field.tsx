import {
  FormControl,
  FormField,
  FormItem,
  FormMessage
} from '@/components/ui/form';
import { Trash2 } from 'lucide-react';
import { Control } from 'react-hook-form';
import { CaseDetailFormSchema } from '../../schema/case-detail-form-schema';
interface CaseDetailDeletableFieldProps {
  control: Control<CaseDetailFormSchema>;
  handleChangeDeletable: () => void;
}
export const CaseDetailDeletableField = ({
  control,
  handleChangeDeletable
}: CaseDetailDeletableFieldProps) => {
  return (
    <FormField
      control={control}
      name='deletable'
      render={({ fieldState }) => (
        <FormItem>
          <FormControl>
            <div className='border border-[#a6a6a6] rounded-sm w-6 h-6 flex justify-center items-center relative'>
              <Trash2
                className='w-4 h-4 cursor-pointer text-[#a6a6a6]'
                onClick={handleChangeDeletable}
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
