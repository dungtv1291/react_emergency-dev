import { UseQueryResult } from '@tanstack/react-query';
import { TransferPatientLog } from '../../schema/transfer-patient-log';
import { isEmptyObject } from '@/utils/validate-utils';
import {
  compareChangeValues,
  groupLogsByDate,
  preprocessHistoryList
} from '../../utils/history-modal';
import React from 'react';
import { Skeleton } from '@/components/ui/skeleton';
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger
} from '@/components/ui/tooltip';

interface HistoryPatientLogProps {
  query: UseQueryResult<TransferPatientLog[]>;
  onHistoryClick?: (changeValue: any, difference: any) => void; // Thêm prop callback
}
export const HistoryPatientLog = ({
  query,
  onHistoryClick
}: HistoryPatientLogProps) => {
  const { data, isLoading, isError, error } = query;
  if (isLoading) return <Skeleton className='w-full h-full' />;
  if (error) console.log(error);

  if (isError) return <div>Error</div>;
  if (!data)
    return (
      <div className='font-bold text-[16px] text-white mb-2 mt-2 pb-2'>
        No data...
      </div>
    );

  const preprocessedHistoryList = preprocessHistoryList(data);
  const updatedLogs = compareChangeValues(preprocessedHistoryList);
  const grouedLogs = groupLogsByDate(updatedLogs);
  const validatedLogs = isEmptyObject(grouedLogs);
  const [activeLogIdx, setActiveLogIdx] = React.useState<number | null>(null);

  if (validatedLogs)
    return (
      <div className='font-bold text-[16px] text-white mb-2 mt-2 pb-2'>
        No data...
      </div>
    );

  return (
    <div className='relative max-h-full overflow-y-auto pr-1 custom-scrollbar'>
      <TooltipProvider>
        {Object.entries(grouedLogs).map(([date, logs]) => (
          <div key={date}>
            <div
              className='font-bold text-[16px] text-white mb-2 mt-2 pb-2 border-b'
              style={{ borderColor: '#222326' }}>
              {date}
            </div>
            <div className='flex flex-col gap-1'>
              {logs.map(
                ({
                  changeValue,
                  changeDateTime,
                  changer,
                  logIndex,
                  difference
                }) => {
                  const time = changeDateTime.split(' ')[1];
                  const isActive = activeLogIdx === logIndex;
                  return (
                    <Tooltip key={changeDateTime + logIndex}>
                      <TooltipTrigger asChild>
                        <div
                          className={
                            'cursor-pointer px-3 py-2 rounded transition-colors text-base flex flex-col font-semibold ' +
                            (isActive
                              ? 'bg-[#419EFF1A] text-[#419EFF] '
                              : 'text-[#D5D5D5] hover:text-white')
                          }
                          onClick={() => {
                            if (isActive) return;
                            setActiveLogIdx(logIndex);
                            if (onHistoryClick) {
                              onHistoryClick(changeValue, difference);
                            }
                          }}>
                          <span className='leading-tight'>{time}</span>
                          <span className='truncate'>
                            [{changer}]
                            {logIndex === updatedLogs.length - 1
                              ? ' 최초등록'
                              : Object.keys(difference).length > 0
                                ? ' 전체 수정'
                                : ''}
                          </span>
                        </div>
                      </TooltipTrigger>
                      {Object.keys(difference).length > 0 &&
                        logIndex !== updatedLogs.length - 1 && (
                          <TooltipContent
                            container={document.getElementById('historyList')}
                            side='left'
                            className='dark:bg-[#222326] border border-[#707070] p-[20px] text-[#D5D5D5] text-md max-h-[320px] overflow-y-auto custom-scrollbar pointer-event-auto'>
                            <div className='tooltip-arrow'>
                              <div className='flex flex-col gap-2'>
                                {Object.entries(difference)
                                  .reduce(
                                    (acc, [, value]) => {
                                      const existingGroup = acc.find(
                                        (group) =>
                                          group.areaTitle === value.areaTitle
                                      );
                                      if (existingGroup) {
                                        if (
                                          !existingGroup.fieldLabels.includes(
                                            value.fieldLabel
                                          )
                                        ) {
                                          existingGroup.fieldLabels.push(
                                            value.fieldLabel
                                          );
                                        }
                                      } else {
                                        acc.push({
                                          areaTitle: value.areaTitle,
                                          fieldLabels: [value.fieldLabel]
                                        });
                                      }

                                      return acc;
                                    },
                                    [] as {
                                      areaTitle: string;
                                      fieldLabels: string[];
                                    }[]
                                  )
                                  .map((group, index) => {
                                    return (
                                      <span key={index}>
                                        [{group.areaTitle}]
                                        <br />
                                        {group.fieldLabels.map((label, idx) => (
                                          <span key={idx}>
                                            → {label}
                                            <br />
                                          </span>
                                        ))}
                                      </span>
                                    );
                                  })}
                              </div>
                            </div>
                          </TooltipContent>
                        )}
                    </Tooltip>
                  );
                }
              )}
            </div>
          </div>
        ))}
      </TooltipProvider>
    </div>
  );
};
