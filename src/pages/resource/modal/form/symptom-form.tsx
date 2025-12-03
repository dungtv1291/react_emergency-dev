import { Form } from '@/components/ui/form';
import { GlobalDialogProps } from '@/global-state/types/global-dialog';
import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';
import {
  requestPostAvailableFormSchema,
  RequestPostAvailableFormSchema,
  requestPostAvailableSchema
} from '../../schema/available-schedule-form-schema';
import { InitStepSelectPattern } from './init-step-select-pattern';
import { InitStepSelectAcceptCondition } from './init-step-select-acceptCondition';
import { SecondStepAvailableSchedule } from './second-step-available-schedule';
import StepContainer from './step-container';
import { ENDaysCondtion } from './third-step-endays-condition';
import { ScheduleTimePicker } from './third-step-schedule-time-picker';
import { WeeklyCondition } from './third-step-weekly-condition';

import { SchedulaUiCalendar } from './schedule-ui-calendar';
import { SubmitButton } from './submit-button';

import { GlobalDialogCloseButton } from '@/components/@global/global-dialog-close';
import { ResourceAlertMessage } from '@/domain/resource/types/global-resource-type';
import { closeGlobalDialog } from '@/global-state/store/use-global-dialog-store';
import dayjs from 'dayjs';
import { RemarkField } from './common-field';
import { useMutatePutSymptomAvailableSchedule } from '@/domain/resource/state/mutate/use-mutate-put-symptom-available-schedule';
import { useMutatePostSymptomAvailableSchedule } from '@/domain/resource/state/mutate/use-mutate-post-symptom-available.schedule';

interface AvailableScheduleFormProps extends GlobalDialogProps {
  templateId: string;
  mutateId: string;
  defaultValues?: RequestPostAvailableFormSchema;
  alertMessage?: ResourceAlertMessage;
}
export const AvailableScheduleForm = ({
  templateId,
  mutateId,
  id,
  defaultValues,
  alertMessage,
}: AvailableScheduleFormProps) => {
  if (!templateId.length) return <div>서버오류 : 새로고침해주세요</div>;

  /**
   * @description 아직 수정 API가 없고 배포 및 운영은 해야 하므로 임시로 수정 모달일 경우 버튼 비활성화
   * isEdit
   */
  const isEdit = Boolean(defaultValues);

  const { mutate: mutatePostSymptom } = useMutatePostSymptomAvailableSchedule();
  const { mutate: mutatePutSymptom } = useMutatePutSymptomAvailableSchedule();

  const form = useForm<RequestPostAvailableFormSchema>({
    resolver: zodResolver(requestPostAvailableFormSchema),
    defaultValues: {
      templateId,
      startDate: dayjs().format('YYYY-MM-DD'),
      acceptCondition: 'ALL'
    },
    values: defaultValues && {
      ...defaultValues
    }
  });

  // 수정 할 경우에 조건부로 사용됨
  const isWeekly = form.getValues('frequency') !== 'WEEKLY';
  const onSubmit = form.handleSubmit(async (value) => {
    const isEndDays = value.frequency === 'E_NDAYS';
    const isWeekly = value.frequency === 'WEEKLY';

    let arrValues;
    if (isEndDays) {
      arrValues = [
        {
          ...value,
          templateId: mutateId
        }
      ];
    } else if (isWeekly) {
      arrValues = value.dayOfWeek.map((day) => ({
        ...value,
        templateId: mutateId,
        dayOfWeek: day // 각 요일을 단일 요소 배열로 변환
      }));
    }

    const validateValues = requestPostAvailableSchema.parse(arrValues);
    if (isEdit) {
      mutatePutSymptom({
        values: validateValues,
        alertMessage: {
          ...alertMessage,
          availablePattern: value.availablePattern
        }
      });
    } else {
      mutatePostSymptom({
        values: validateValues,
        alertMessage: {
          ...alertMessage,
          availablePattern: value.availablePattern
        }
      });
    }
    closeGlobalDialog(id);
  });

  return (
    <Form {...form}>
      <form className='space-y-4' id='available-schedule' onSubmit={onSubmit}>
        
        <InitStepSelectAcceptCondition
          name='acceptCondition'
          control={form.control}
          isEdit={isEdit}
        />

        {/* step 1 "ALL" | "regular" | "irregular" select */}
        <StepContainer step='first'>
          <InitStepSelectPattern
            name='availablePattern'
            control={form.control}
            isEdit={isEdit}
          />
        </StepContainer>

        <StepContainer step='second'>
          {/* step 2 "일간"/"주간" select */}
          <SecondStepAvailableSchedule
            name='frequency'
            isEdit={isEdit}
            control={form.control}
            // InitStep에서 선택한 값이 변경 될 때 내부에서는 frequency 값이 변경되지 않음
            // 따라서 key를 추가하여 값이 변경될 때 리렌더링 되도록 함
            key={form.getValues().frequency}
          />
        </StepContainer>

        {/* step 3 "반복일수(interval)" | "요일수"  select */}
        <StepContainer step='third'>
          <ENDaysCondtion name='interval' control={form.control} />
          <WeeklyCondition
            name='dayOfWeek'
            control={form.control}
            isEdit={isEdit}
          />
          <ScheduleTimePicker
            startTimeName='startTime'
            endTimeName='endTime'
            control={form.control}
            isEdit={isEdit}
          />
        </StepContainer>
      </form>

      <SchedulaUiCalendar control={form.control} />
      <RemarkField control={form.control} name='remarks' isEdit={isEdit} />
      <div className='ml-auto'>
        <GlobalDialogCloseButton id={id} className='flex gap-2'>
          {/* 수정과 주간일 경우는 update 안하기로 백엔드 측과 합의 */}
          {(!isEdit || isWeekly) && (
            <SubmitButton formId='available-schedule' />
          )}
        </GlobalDialogCloseButton>
      </div>
    </Form>
  );
};
