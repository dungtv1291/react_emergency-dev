import { DataTableSkeleton } from '@/components/@global/global-data-table-skeleton';
import { useFetchTransferIncomingQuery } from '@/domain/transfer/state/query/use-fetch-transfer-incoming-query';
import { useFetchTransferRequestQuery } from '@/domain/transfer/state/query/use-fetch-transfer-request-query';
import { TransferPage } from './page';

export const TransferPageLayout = () => {
  const {
    data: requestDataEmergency,
    isLoading: requestLoadingEmergency,
    error: requestErrorEmergency
  } = useFetchTransferRequestQuery('EMERGENCY');
  const {
    data: incomingDataEmergency,
    isLoading: incomingLoadingEmergency,
    error: incomingErrorEmergency
  } = useFetchTransferIncomingQuery('EMERGENCY');

  const {
    data: requestDataGeneral,
    isLoading: requestLoadingGeneral,
    error: requestErrorGeneral
  } = useFetchTransferRequestQuery('GENERAL');
  const {
    data: incomingDataGeneral,
    isLoading: incomingLoadingGeneral,
    error: incomingErrorGeneral
  } = useFetchTransferIncomingQuery('GENERAL');


  if (requestLoadingEmergency || incomingLoadingEmergency || requestLoadingGeneral || incomingLoadingGeneral)
    return <DataTableSkeleton columnCount={15} />;
  if (requestErrorEmergency || incomingErrorEmergency || requestErrorGeneral || incomingErrorGeneral)
    return <div>Error: {requestErrorEmergency?.message || incomingErrorEmergency?.message || requestErrorGeneral?.message || incomingErrorGeneral?.message}</div>;
  return (
    <TransferPage
      requestDataEmergency={requestDataEmergency   ?? []}
      incomingDataEmergency={incomingDataEmergency ?? []}
      requestDataGeneral={requestDataGeneral ?? []}
      incomingDataGeneral={incomingDataGeneral ?? []}
    />
  );
};
