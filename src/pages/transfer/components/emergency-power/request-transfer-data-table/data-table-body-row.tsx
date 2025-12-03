import { TransferRequestSchema } from '@/domain/transfer/schema/transfer-patient-fetch-schema';
import { openGlobalDialog } from '@/global-state/store/use-global-dialog-store';
import { cn } from '@/lib/utils';
import { Row } from '@tanstack/react-table';
import { PropsWithChildren } from 'react';
import { TransferRequestForm } from '../../../form/emergency-power/request-form/transfer-request-form';
import { RequestDataTableBodyCell } from './data-table-body-row-cell';

interface RequestDataTableBodyRowProps<TData> extends PropsWithChildren {
  row: Row<TData>;
}
export const RequestDataTableBodyRow = <TData extends TransferRequestSchema>({
  row,
  children
}: RequestDataTableBodyRowProps<TData>) => {
  const isExpanded = row.getIsExpanded();
  return (
    <div
      className={cn(
        'grid grid-cols-[90px_80px_minmax(0,1fr)_107px] items-center',
        'hover:outline-1 hover:outline-white rounded-sm',
        'hover:outline hover:outline-offset-[-2px]',
        'border-b',
        'p-2',
        'dark:text-gray-300',
        row.original.patient.requestStatusCodeName === '취소'
          ? 'bg-black opacity-10'
          : ''
      )}
      onDoubleClick={(e) => {
        e.stopPropagation();
        openGlobalDialog(TransferRequestForm, {
          dialogContentProps: {
            className:
              'sm:h-[calc(100dvh-3.2rem)] flex flex-col max-h-[780px] overflow-auto max-w-5xl custom-scrollbar p-4 [&>button]:bg-[#CCCCCC] [&>button]:opacity-40 [&>button]:rounded-full [&>button]:w-6 [&>button]:h-6 [&>button]:text-black gap-0'
          },
          values: row.original,
          transferType: 'EMERGENCY'
        });
      }}>
      {row.getVisibleCells().map((cell) => (
        <RequestDataTableBodyCell key={cell.id} cell={cell} />
      ))}
      {isExpanded && children}
    </div>
  );
};
