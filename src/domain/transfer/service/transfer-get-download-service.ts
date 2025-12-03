import { TRANSFER_API_URL } from '@/routes/constant';
import { TransferGetDownloadSchema } from '../schema/transfer-get-download-scheme';
import { authFetch } from '@/api/authService';

export const TransferRequestDownload = async ({
  transferType = 'EMERGENCY',
  fromDate,
  toDate = ''
}: TransferGetDownloadSchema) => {
  try {
    const p = new URLSearchParams({
      transferType: transferType as string,
      fromDate: fromDate as string,
      toDate: toDate as string
    });
    const res = await authFetch(
      `${TRANSFER_API_URL}/request/download?${p.toString()}`,
      {
        method: 'GET'
      }
    );
    return res;
  } catch (err) {
    console.error('TransferRequestDownload', err);
    throw err;
  }
};

export const TransferRequestIncomingDownload = async ({
  transferType,
  fromDate,
  toDate = ''
}: TransferGetDownloadSchema) => {
  try {
    const p = new URLSearchParams({
      transferType: transferType as string,
      fromDate: fromDate as string,
      toDate: toDate as string
    });
    const res = await authFetch(
      `${TRANSFER_API_URL}/request/incoming/download?${p.toString()}`,
      {
        method: 'GET'
      }
    );
    return res;
  } catch (err) {
    console.error('TransferRequestIncomingDownload', err);
    throw err;
  }
};
