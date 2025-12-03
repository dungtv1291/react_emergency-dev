import { TransferIncomingSchema } from '@/domain/transfer/schema/transfer-patient-fetch-schema';
import { Row } from '@tanstack/react-table';
import { IncomingDataTableBodyRow } from './data-table-body-row';

interface IncomingDataTableBodyProps<TData> {
  rows: Row<TData>[];
}

export const IncomingDataTableBody = <TData extends TransferIncomingSchema>({
  rows
}: IncomingDataTableBodyProps<TData>) => {
  return (
    <div
      className='h-[calc(100dvh-14.5rem)] mt-1 overflow-auto custom-scrollbar text-sm 
    dark:bg-gradient-to-b dark:from-[#FFFFFF1A] dark:to-[#FFFFFF08] dark:shadow-[inset_0px_3px_6px_#00000029,0px_3px_6px_#000000] 
    dark:border dark:border-[#FFFFFF0A]'>
    {/* <div
      className='h-[calc(100dvh-16.5rem)] mt-1 overflow-auto custom-scrollbar text-sm 
    dark:bg-gradient-to-b dark:from-[#FFFFFF1A] dark:to-[#FFFFFF08] dark:shadow-[inset_0px_3px_6px_#00000029,0px_3px_6px_#000000] 
    dark:border dark:border-[#FFFFFF0A]'> */}
      {rows?.length ? (
        rows.map((row) => {
          return <IncomingDataTableBodyRow key={row.id} row={row} />;
        })
      ) : (
        <div className='text-center text-lg h-full grid place-content-center'>
          데이터가 없습니다.
        </div>
      )}
    </div>
  );
};
