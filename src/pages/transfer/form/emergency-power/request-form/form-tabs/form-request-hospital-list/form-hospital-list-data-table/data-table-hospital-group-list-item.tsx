import { Label } from '@/components/ui/label';
import { _InputTransferRequestPatientSchema } from '@/domain/transfer/schema/transfer-request-patient-form-schema';
import { cn } from '@/lib/utils';
import { getHospitalCategoryColor } from '@/pages/transfer/utils/hospital-category-color';
import { Check, Plus } from 'lucide-react';
import { useFormContext } from 'react-hook-form';

interface HospitalListItemProps {
  hospitalId: string;
  hospitalName: string;
  hospitalTypeCodeId: number;
  isSelected: boolean;
  onToggle: () => void;
}

export const DataTableHospitalGroupListItem = ({
  hospitalId,
  hospitalName,
  hospitalTypeCodeId,
  isSelected,
  onToggle
}: HospitalListItemProps) => {
  const { getValues } = useFormContext<_InputTransferRequestPatientSchema>();
  const transferPatientId = getValues('transferPatientId');
  const isDisabled = transferPatientId ? true : false;
  return (
    <li
      className={cn(
        'outline outline-1 outline-[#444444]',
        'opacity-100',
        'rounded-2xl',
        'p-2 pl-6',
        'relative',
        'dark:text-gray-300',
        'leading-none',
        'cursor-pointer',
        isDisabled && 'pointer-events-none',
        // getHospitalCategoryColor(hospitalTypeCodeId),
        isSelected && 'opacity-40 pointer-events-none'
      )}
      onClick={onToggle}>
      <div
        className={cn(
          'absolute',
          'left-3 top-1/2 -translate-y-1/2',
          'w-1 h-4',
          'rounded-sm'
        )}
        style={{
          backgroundColor: getHospitalCategoryColor(hospitalTypeCodeId)
        }}
      />
      <Label
        htmlFor={hospitalId}
        className='flex items-center justify-between whitespace-nowrap gap-2 dark:text-gray-300'>
        {hospitalName}{' '}
        {isSelected ? (
          <div className='bg-[#9c9c9c] rounded-full w-4 h-4 flex items-center '>
            <Check size={12} />
          </div>
        ) : (
          <div className='w-4 h-4 cursor-pointer'>
            <Plus size={14} className='text-[#F0F0F0]' />
          </div>
        )}
      </Label>
    </li>
  );
};
