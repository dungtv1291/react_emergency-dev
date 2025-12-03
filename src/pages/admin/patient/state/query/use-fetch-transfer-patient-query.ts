import { useQuery } from '@tanstack/react-query';
import { transferPatientQueryOption } from './query-option-transfer-patient';

interface FetchTransferPatientQueryProps {
  firstIndex: number;
  recordSize: number;
  searchKeyword?: string;
  startDate: string;
  endDate: string;
}
export const useFetchTransferPatientQuery = ({
  firstIndex,
  recordSize,
  searchKeyword,
  startDate,
  endDate
}: FetchTransferPatientQueryProps) => {
  return useQuery({
    ...transferPatientQueryOption({
      firstIndex,
      recordSize,
      searchKeyword,
      startDate,
      endDate
    })
  });
};
