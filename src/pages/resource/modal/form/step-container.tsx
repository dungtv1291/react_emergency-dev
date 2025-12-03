import React from 'react';
import { useFormContext } from 'react-hook-form';
import { RequestPostAvailableFormSchema } from '../../schema/available-schedule-form-schema';

interface StepContainerProps {
  children: React.ReactNode;
  step: 'first' | 'second' | 'third';
}

const StepContainer = ({ step, children }: StepContainerProps) => {
  const form = useFormContext<RequestPostAvailableFormSchema>();
  const [initialTrigger, secondTrigger] = form.watch([
    'availablePattern',
    'frequency'
  ]);
  // unmount 시 초기화
  React.useEffect(() => {
    return () => {
      form.reset();
    };
  }, []);

  // 	두 번째 단계 초기화
  React.useEffect(() => {
    if (step === 'first') {
      if (form.getFieldState('availablePattern').isDirty) {
        form.unregister('frequency');
        form.unregister('interval');
        form.unregister('startTime');
        form.unregister('endTime');
        form.unregister('dayOfWeek');
        // form.resetField('interval', {
        //   defaultValue: undefined
        // });
        // form.resetField('startTime', {
        //   defaultValue: undefined
        // });
        // form.resetField('endTime', {
        //   defaultValue: undefined
        // });
        // form.resetField('dayOfWeek', {
        //   defaultValue: undefined
        // });
      }
    }
  }, [initialTrigger]);

  // 세번째 단계 초기화
  React.useEffect(() => {
    if (step === 'second') {
      if (form.getFieldState('interval').isDirty || form.getValues('interval'))
        form.unregister('interval');
      if (
        form.getFieldState('startTime').isDirty ||
        form.getValues('startTime')
      )
        form.unregister('startTime');
      if (form.getFieldState('endTime').isDirty || form.getValues('endTime'))
        form.unregister('endTime');
      if (
        form.getFieldState('dayOfWeek').isDirty ||
        form.getValues('dayOfWeek')
      ) {
        form.unregister('dayOfWeek');
      }
    }
  }, [initialTrigger, secondTrigger]);

  return <>{children}</>;
};

export default StepContainer;
