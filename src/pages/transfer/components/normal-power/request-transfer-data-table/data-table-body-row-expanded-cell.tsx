import { TransferRequestSchema } from '@/domain/transfer/schema/transfer-patient-fetch-schema';
import { cn } from '@/lib/utils';
import { getTransferRequestDataTableSubRowResponseStatusColor } from '../../../utils/status-color';

interface RequestDataTableBodyExpandedCellProps {
  expandedCell: TransferRequestSchema['responses'][number];
  handlePutTransferRequestConfirmedHospital: (
    confirmedHospitalId: string,
    transferPatientId: string
  ) => void;
  confirmedHospitalId: string | null;
  transferPatientId: string;
}
export const RequestDataTableBodyExpandedCell = ({
  expandedCell,
  handlePutTransferRequestConfirmedHospital,
  confirmedHospitalId,
  transferPatientId
}: RequestDataTableBodyExpandedCellProps) => {
  return (
    <div
      key={expandedCell.id}
      className='py-1 flex items-center justify-between'>
      <div>
        <span className='dark-text-[#707070]'>
          {expandedCell.responseHospitalName}
        </span>
        {
          <span
            className={cn(
              'rounded-sm',
              'bg-opacity-20',
              'px-2 py-1',
              'text-xs font-bold',
              'ml-2',
              getTransferRequestDataTableSubRowResponseStatusColor(
                expandedCell.responseStatusCodeName
              )
            )}>
            {expandedCell.responseStatusCodeName ?? '무응답'}
          </span>
        }
      </div>

      {expandedCell.responseStatusCodeName === '수용가능' && (
        <span
          className={cn(
            'cursor-pointer',
            // Use watched value for UI update
            confirmedHospitalId === expandedCell.responseHospitalId
              ? 'bg-red-700 px-2 py-1 rounded dark:text-gray-300' // Style for selected
              : 'dark:text-gray-300 px-2 py-1 rounded-md border border-gray-400 hover:bg-[#303030]', // Style for selectable
            confirmedHospitalId && 'pointer-events-none ' // Style for disabled
          )}
          role='button'
          onClick={() =>
            handlePutTransferRequestConfirmedHospital(
              expandedCell.responseHospitalId,
              transferPatientId
            )
          }>
          {confirmedHospitalId === expandedCell.responseHospitalId
            ? '확정'
            : '확정'}
        </span>
      )}
    </div>
  );
};
