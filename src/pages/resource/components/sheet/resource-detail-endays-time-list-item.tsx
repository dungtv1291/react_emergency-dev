import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
// import { Skeleton } from '@/components/ui/skeleton';
import { ResourceAlertMessage } from '@/domain/resource/types/global-resource-type';
import { ResourceTimeSchema } from '@/global-schema/resource/disease-detail-schema';
import { openGlobalDialog } from '@/global-state/store/use-global-dialog-store';
import { cn } from '@/lib/utils';
import React from 'react';
import { useMutateDeleteResourceDeleteDetail } from '../../hooks/use-mutate-delete-resource-delete-detail';
import { useMutateDeleteResourceSymptomDeleteDetail } from '../../hooks/use-mutate-delete-resource-symptom-delete-detail';
import { AvailableScheduleForm as DiseaseForm } from '../../modal/form/disease-form';
import { AvailableScheduleForm as SymptomForm } from '../../modal/form/symptom-form';
import { createEditableValues, formatTime, splitFormatTime } from '../../utils/utils';
import { ResourceDetailAvailableAction } from './resource-detail-available-action';

interface AvailableHoursItemProps {
  time: ResourceTimeSchema;
  showTimes: boolean;
  templateId: string;
  availablePattern: 'ALL' | 'REGULAR' | 'IRREGULAR';
  frequency: 'WEEKLY' | 'E_NDAYS';
  alertMessage: ResourceAlertMessage;
  isClassificationType?: boolean;
  resourceType: 'DISEASE' | 'SYMPTOM';
  acceptCondition?: 'ALL' | 'EMERGENCY' | 'BYPASS';
}
export const ENDaysTimeListItem = ({
  time,
  showTimes,
  templateId,
  availablePattern,
  frequency,
  alertMessage,
  isClassificationType,
  resourceType,
  acceptCondition
}: AvailableHoursItemProps) => {
  const { handleMutate, mutateError, mutateReset, mutateRetry } =
    resourceType === 'SYMPTOM'
      ? useMutateDeleteResourceSymptomDeleteDetail()
      : useMutateDeleteResourceDeleteDetail();
  const {
    startTime,
    endTime,
    interval,
    resourceDiseaseId,
    remarks,
    startDate
  } = time;
  // startTime과 endTime이 null일 경우 기본값 처리
  const safeStartTime = startTime ?? '00:00:00';
  const safeEndTime = endTime ?? '00:00:00';

  const onEdit = () => {

    if (resourceType === 'DISEASE') {
      const editableValues = createEditableValues(
        templateId,
        availablePattern,
        frequency,
        {
          startTime: startTime,
          endTime: endTime,
          interval: interval,
          remarks: remarks,
          resourceDiseaseId: resourceDiseaseId,
          startDate: startDate
        }
      );
      openGlobalDialog(DiseaseForm, {
        templateId,
        mutateId: templateId,
        defaultValues: editableValues,
        alertMessage,
        dialogContentProps: {
          className: cn(
            'max-w-[340px]',
            // 닫기 버튼 스타일
            '[&>button]:mt-2 [&>button]:bg-[#CCCCCC] [&>button]:opacity-20 [&>button]:rounded-full [&>button]:w-5 [&>button]:h-5 [&>button]:text-black [&>button]:px-[2px] [&>button]:text-center'
          )
        }
      });
    }else {
      const editableValues = createEditableValues(
        templateId,
        availablePattern,
        frequency,
        {
          startTime: startTime,
          endTime: endTime,
          interval: interval,
          remarks: remarks,
          resourceDiseaseId: resourceDiseaseId,
          startDate: startDate,
        }
      );
      openGlobalDialog(SymptomForm, {
        templateId,
        mutateId: templateId,
        defaultValues: {
          ...editableValues,
          acceptCondition: acceptCondition
        },
        alertMessage,
        dialogContentProps: {
          className: cn(
            'max-w-[340px]',
            // 닫기 버튼 스타일
            '[&>button]:mt-2 [&>button]:bg-[#CCCCCC] [&>button]:opacity-20 [&>button]:rounded-full [&>button]:w-5 [&>button]:h-5 [&>button]:text-black [&>button]:px-[2px] [&>button]:text-center'
          )
        }
      });
    }
   
  };
  // if (isPending) return <Skeleton className='w-full h-[30px] rounded-sm' />;
  if (mutateError)
    return (
      <div className='flex flex-col text-red-500'>
        삭제 실패 : {mutateError.message}
        <div className='flex'>
          <Button variant='secondary' onClick={() => mutateReset}>
            취소 (Reset)
          </Button>
          <Button variant='destructive' onClick={() => mutateRetry}>
            재요청 (Retry)
          </Button>
        </div>
      </div>
    );
  return (
    <React.Fragment>
      <div className='flex items-center text-sm gap-3'>
        <div
          className={cn(
            'flex items-center gap-2',
            availablePattern === 'IRREGULAR' ? 'flex-col gap-1 ' : ''
          )}>
          <div className='flex items-center gap-2'>
            <Badge className='border border-[#5f5f60] bg-transparent rounded-sm text-[#969696] hover:bg-[#8c1e22] hover:text-white h-[24px] text-[14px]'>
              {frequency  === 'E_NDAYS' ? '일간' : '주간'}
            </Badge>
            {showTimes ? (
              <span>
                {isClassificationType ? formatTime.toAmPmKoreanTime(safeStartTime) : splitFormatTime(safeStartTime)} ~{' '}
                {isClassificationType ? formatTime.toAmPmKoreanTime(safeEndTime) : splitFormatTime(safeEndTime)}({interval} 일마다)
              </span>
            ) : (
              <span>{interval}일 마다</span>
            )}
          </div>
          {!isClassificationType && (
            <span
              className={`text-xs text-muted-foreground ${availablePattern === 'IRREGULAR' ? 'self-start pl-2' : ''
                }`}>
              {startDate}
            </span>
          )}
        </div>
        <ResourceDetailAvailableAction
          onEdit={onEdit}
          onDelete={() => handleMutate([{ resourceDiseaseId }], templateId)}
        />
      </div>
      {remarks && (
        <div className='text-xs text-muted-foreground pl-2'>
          비고 - {remarks}
        </div>
      )}
    </React.Fragment>
  );
};
