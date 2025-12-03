// src/components/form/SubmitButton.tsx
import { Button } from '@/components/ui/button';
import { useAvailableScheduleValidation } from '../../hooks/use-available-scheduleValidation';

interface SubmitButtonProps {
  formId: string;
}

export const SubmitButton = ({ formId }: SubmitButtonProps) => {
  const { isFormValid } = useAvailableScheduleValidation();

  return (
    <Button
      form={formId}
      variant='outline'
      type='submit'
      disabled={!isFormValid}
      className='bg-[#8C1E22] text-white hover:bg-[#6c1d21]'>
      저장
    </Button>
  );
};
