import { TransferIncomingSchema } from '@/domain/transfer/schema/transfer-patient-fetch-schema';
import { HeaderGroup } from '@tanstack/react-table';
import { IncomingDataTableHead } from './data-table-head';

interface IncomingDataTableHeaderProps<TData> {
  headerGroups: HeaderGroup<TData>[];
}

export const IncomingDataTableHeader = <TData extends TransferIncomingSchema>({
  headerGroups
}: IncomingDataTableHeaderProps<TData>) => {
  return (
    <div
      className='grid lg:grid-cols-[90px_70px_130px_auto_130px]
    grid-cols-[90px_60px_120px_minmax(0,1fr)_130px]
    px-2 text-sm  dark:text-gray-300
    sticky top-0 z-[9] bg-white/80 dark:bg-[#3C3C40] backdrop-blur-sm shadow-md border-b border-gray-200 dark:border-[#FFFFFF0A] w-full h-10'>
      {headerGroups.map((headerGroup) => {
        return headerGroup.headers.map((header) => {
          return <IncomingDataTableHead key={header.id} header={header} />;
        });
      })}
    </div>
  );
};
