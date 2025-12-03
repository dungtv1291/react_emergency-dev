import { TransferIncomingSchema } from '@/domain/transfer/schema/transfer-patient-fetch-schema';
import { create } from 'zustand';
export interface TransferNotificationItem {
  id: string; // = response.id === transfer_request_id(supabase transfer)
  requestHospitalName: string;
  referrerDt: string;
  full: TransferIncomingSchema;
  isRead?: boolean; // optional로 처리해 유연하게 대응
}
interface TransferNotificationStore {
  items: Record<string, TransferNotificationItem>;
}
const initalValue: TransferNotificationStore = {
  items: {}
};
export const useTransferNotificationStore = create<TransferNotificationStore>(
  () => ({
    ...initalValue
  })
);

export const transferNotificationStoreMethods = {
  addNotification: (item: TransferNotificationItem) => {
    useTransferNotificationStore.setState((state) => ({
      items: { ...state.items, [item.id]: item }
    }));
  },
  removeNotification: (id: string) => {
    useTransferNotificationStore.setState((state) => {
      const { [id]: _, ...rest } = state.items;
      return { items: rest };
    });
  },
  clearNotifications: () => {
    useTransferNotificationStore.setState({ ...initalValue });
  },
  markAsRead: (id: string) => {
    useTransferNotificationStore.setState((state) => ({
      items: {
        ...state.items,
        [id]: { ...state.items[id], isRead: true }
      }
    }));
  },
  unreadCount: () => {
    return Object.values(useTransferNotificationStore.getState().items).filter(
      (item) => !item.isRead
    ).length;
  },
  isReadByTransferPatientId: (transferPatientId: string | undefined) => {
    if (!transferPatientId) {
      return undefined;
    }
    const items = Object.values(useTransferNotificationStore.getState().items);
    const notification = items.find(
      (item) => item.full.patient.transferPatientId === transferPatientId
    );

    return notification?.isRead;
  },
  getNotificationByTransferPatientId: (
    transferPatientId: string | undefined
  ) => {
    if (!transferPatientId) {
      return undefined;
    }
    const items = Object.values(useTransferNotificationStore.getState().items);
    const notification = items.find(
      (item) => item.full.patient.transferPatientId === transferPatientId
    );
    return notification;
  }
};
