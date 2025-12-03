import { TransferRequestSchema } from '@/domain/transfer/schema/transfer-patient-fetch-schema';
import { Row } from '@tanstack/react-table';
import { RequestDataTableBodyExpandedRow } from './data-table-body-expanded-rows';
import { RequestDataTableBodyRow } from './data-table-body-row';

interface RequestDataTableBodyProps<TData> {
  rows: Row<TData>[];
}

export const RequestDataTableBody = <TData extends TransferRequestSchema>({
  rows
}: RequestDataTableBodyProps<TData>) => {
  return (
    <div className='h-[calc(100dvh-14.5rem)] mt-1 overflow-auto custom-scrollbar text-sm dark:bg-gradient-to-b dark:from-[#FFFFFF1A] dark:to-[#FFFFFF08] dark:shadow-[inset_0px_3px_6px_#00000029,0px_3px_6px_#000000] dark:border dark:border-[#FFFFFF0A]'>
    {/* <div className='h-[calc(100dvh-16.5rem)] mt-1 overflow-auto custom-scrollbar text-sm dark:bg-gradient-to-b dark:from-[#FFFFFF1A] dark:to-[#FFFFFF08] dark:shadow-[inset_0px_3px_6px_#00000029,0px_3px_6px_#000000] dark:border dark:border-[#FFFFFF0A]'> */}
      {rows?.length ? (
        rows.map((row) => {
          return (
            <RequestDataTableBodyRow key={row.id} row={row}>
              <RequestDataTableBodyExpandedRow
                expandedRow={row.original.responses}
                confirmedHospitalId={row.original.patient.confirmedHospitalId}
                transferPatientId={row.original.patient.transferPatientId}
              />
            </RequestDataTableBodyRow>
          );
        })
      ) : (
        <div className='text-center text-lg h-full grid place-content-center'>
          데이터가 없습니다.
        </div>
      )}
    </div>
  );
};
