import { TransferIncomingSchema } from '@/domain/transfer/schema/transfer-patient-fetch-schema';
import { openGlobalDialog } from '@/global-state/store/use-global-dialog-store';
import { cn } from '@/lib/utils';
import { Row } from '@tanstack/react-table';
import { IncomingDataTableBodyRowCell } from './data-table-body-row-cell';
import { TransferIncomingFormContainer } from '@/pages/transfer/form/emergency-power/incoming-form/transfer-incoming-form-container';

interface IncomingDataTableBodyRowProps<TData> {
  row: Row<TData>;
}

export const IncomingDataTableBodyRow = <TData extends TransferIncomingSchema>({
  row
}: IncomingDataTableBodyRowProps<TData>) => {
  return (
    <div
      className={cn(
        'p-2 border-b',
        'grid lg:grid-cols-[90px_70px_130px_auto_130px] items-center',
        'grid-cols-[90px_60px_120px_minmax(0,1fr)_130px]',
        'dark:text-gray-300'
      )}
      onDoubleClick={() => {
        openGlobalDialog(TransferIncomingFormContainer, {
          dialogContentProps: {
            className:
              'sm:h-[calc(100dvh-4rem)] flex flex-col  max-h-[550px] overflow-auto max-w-lg custom-scrollbar p-4 [&>button]:bg-[#CCCCCC] [&>button]:opacity-40 [&>button]:rounded-full [&>button]:w-6 [&>button]:h-6 [&>button]:text-black gap-0'
          },
          defaultValues: row.original
        });
      }}>
      {row.getVisibleCells().map((cell) => (
        <IncomingDataTableBodyRowCell key={cell.id} cell={cell} />
      ))}
    </div>
  );
};
