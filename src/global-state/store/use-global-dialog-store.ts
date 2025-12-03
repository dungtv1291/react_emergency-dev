import { DialogContentProps, DialogPortalProps } from '@radix-ui/react-dialog';
import { nanoid } from 'nanoid';
import { ReactNode } from 'react';
import { create } from 'zustand';
import { GlobalDialogProps, GlobalDialogState } from '../types/global-dialog';

const initialValue = {
  modals: []
};
export const useGlobalDialogStore = create<GlobalDialogState>()(
  () => initialValue
);

interface DialogProps {
  id?: string;
  container?: DialogPortalProps['container'];
  onOpenChange?: (isOpen: boolean) => void;
  onClose?: (id?: string) => void;
  customHeader?: ReactNode;
  modal?: boolean;
  dialogContentProps?: DialogContentProps & DialogPortalProps;
}

export const openGlobalDialog = <T extends GlobalDialogProps>(
  Component: React.ElementType<T>,
  props?: Omit<T, 'id' | 'onOpenChange' | 'onClose' | 'container'> & DialogProps
) => {
  const newId = props?.id ?? nanoid(); // props에 id가 없으면 자동 생성
  useGlobalDialogStore.setState((state) => ({
    modals: [
      ...state.modals,
      {
        id: newId,
        Component,
        props: { ...props, id: newId },
        onOpenChange: props?.onOpenChange,
        onClose: props?.onClose,
        container: props?.container,
        modal: props?.modal,
        dialogContentProps: props?.dialogContentProps // DialogContent props
      }
    ]
  }));

  return newId; // 모달 생성시점(trigger시점)에 id 반환
};

export const closeGlobalDialog = (id?: string) =>
  useGlobalDialogStore.setState((state) => ({
    modals: id ? state.modals.filter((modal) => modal.id !== id) : []
  }));

export const closeAllGlobalDialog = () =>
  useGlobalDialogStore.setState(() => ({
    modals: []
  }));
