import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
// import { Skeleton } from '@/components/ui/skeleton';
import { ResourceAlertMessage } from '@/domain/resource/types/global-resource-type';
import { openGlobalDialog } from '@/global-state/store/use-global-dialog-store';
import { cn } from '@/lib/utils';
import React from 'react';
import { useMutateDeleteResourceDeleteDetail } from '../../hooks/use-mutate-delete-resource-delete-detail';
import { useMutateDeleteResourceSymptomDeleteDetail } from '../../hooks/use-mutate-delete-resource-symptom-delete-detail';
import { AvailableScheduleForm as DiseaseForm } from '../../modal/form/disease-form';
import { AvailableScheduleForm as SymptomForm } from '../../modal/form/symptom-form';
import {
  createEditableValues,
  formatTime,
  splitFormatTime
} from '../../utils/utils';
import { ResourceDetailAvailableAction } from './resource-detail-available-action';

interface WeeklyGroup {
  startTime: string;
  endTime: string;
  days: string[];
  resourceDiseaseIds: { resourceDiseaseId: string }[];
  remarks: string | null;
  startDate: string | null;
}

interface WeeklyTimeListProps {
  weeklyGroups: WeeklyGroup[];
  showTimes: boolean;
  templateId: string;
  availablePattern: 'ALL' | 'REGULAR' | 'IRREGULAR';
  frequency: 'WEEKLY';
  alertMessage: ResourceAlertMessage;
  isClassificationType?: boolean;
  resourceType: 'DISEASE' | 'SYMPTOM';
  acceptCondition?: 'ALL' | 'EMERGENCY' | 'BYPASS';
}

export const WeeklyTimeList = ({
  weeklyGroups,
  showTimes,
  templateId,
  availablePattern,
  frequency,
  alertMessage,
  isClassificationType,
  resourceType,
  acceptCondition
}: WeeklyTimeListProps) => {
  if (weeklyGroups.length === 0) return null;
  const { handleMutate, mutateError, mutateReset, mutateRetry } =
    resourceType === 'SYMPTOM'
      ? useMutateDeleteResourceSymptomDeleteDetail()
      : useMutateDeleteResourceDeleteDetail();

  const onEdit = (weekly: WeeklyGroup) => {
    if(resourceType === 'DISEASE') {
      const editableValues = createEditableValues(
        templateId,
        availablePattern,
        frequency,
        {
          startTime: weekly.startTime,
          endTime: weekly.endTime,
          days: weekly.days,
          remarks: weekly.remarks ?? undefined,
          startDate: weekly.startDate ?? undefined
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
          startTime: weekly.startTime,
          endTime: weekly.endTime,
          days: weekly.days,
          remarks: weekly.remarks ?? undefined,
          startDate: weekly.startDate ?? undefined,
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
    <>
      {weeklyGroups.map((group, index) => (
        <React.Fragment key={`weekly-${index}`}>
          <div
            key={`weekly-${index}`}
            className='flex items-center gap-3 text-sm'>
            <div
              className={cn(
                'flex items-center gap-2',
                availablePattern === 'IRREGULAR' ? 'flex-col gap-1 ' : ''
              )}>
              <div className='flex items-center gap-2'>
                <Badge className='border border-[#5f5f60] bg-transparent rounded-sm text-[#969696] h-[24px] text-[14px]'>
                  {frequency === 'WEEKLY' ? '주간' : '일간'}
                </Badge>
                {showTimes && (
                  <span>
                    {isClassificationType
                      ? formatTime.toAmPmKoreanTime(group.startTime)
                      : splitFormatTime(group.startTime)}{' '}
                    ~{' '}
                    {isClassificationType
                      ? formatTime.toAmPmKoreanTime(group.endTime)
                      : splitFormatTime(group.endTime)}
                  </span>
                )}
                <span>
                  {showTimes
                    ? `(${group.days.join(', ')} 마다)`
                    : `${group.days.join(', ')} 마다`}
                </span>
              </div>
              {!isClassificationType && (
                <span
                  className={`text-xs text-muted-foreground ${
                    availablePattern === 'IRREGULAR' ? 'self-start pl-2' : ''
                  }`}>
                  {group.startDate}
                </span>
              )}
            </div>
            <ResourceDetailAvailableAction
              onDelete={() =>
                handleMutate(group.resourceDiseaseIds, templateId)
              }
              onEdit={() => onEdit(group)}
            />
          </div>
          {!isClassificationType && group.remarks && (
            <div className='text-xs text-muted-foreground pl-2 mt-1'>
              비고 - {group.remarks}
            </div>
          )}
        </React.Fragment>
      ))}
    </>
  );
};
