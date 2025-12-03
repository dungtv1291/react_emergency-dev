import {
  AlertDialogContentProps,
  AlertDialogPortalProps
} from '@radix-ui/react-alert-dialog';
import { nanoid } from 'nanoid';
import { create } from 'zustand';
import {
  GlobalAlertDialogProps,
  GlobalAlertDialogState
} from '../types/global-alert-dialog';

const initialValue = {
  alerts: []
};

export const useGlobalAlertDialogStore = create<GlobalAlertDialogState>()(
  () => initialValue
);

export const openGlobalAlertDialog = <T extends GlobalAlertDialogProps>(
  Component: React.ElementType<T>,
  props?: Omit<T, 'id'> & {
    id?: string;
    alertContentProps?: AlertDialogContentProps & AlertDialogPortalProps;
  }
) => {
  const newId = props?.id ?? nanoid();
  useGlobalAlertDialogStore.setState((state) => ({
    alerts: [
      ...state.alerts,
      {
        id: newId,
        Component,
        props: { ...props, id: newId },
        alertContentProps: props?.alertContentProps
      }
    ]
  }));
  return newId; // 모달 생성시점(trigger시점)에 id 반환
};

export const closeGlobalAlertDialog = (id?: string) =>
  useGlobalAlertDialogStore.setState((state) => ({
    alerts: id ? state.alerts.filter((alert) => alert.id !== id) : []
  }));

export const closeAllGlobalAlertDialog = () =>
  useGlobalAlertDialogStore.setState(() => ({
    alerts: []
  }));
