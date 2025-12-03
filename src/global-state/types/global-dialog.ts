import { DialogContentProps, DialogPortalProps } from '@radix-ui/react-dialog';
import { ReactNode } from 'react';

/**
 * Global Dialog Props
 * @typedef {Object} GlobalDialogProps
 * @property {string} id - 모달 식별자 / closeGlobalDialog(id)로 모달 닫기
 */
export interface GlobalDialogProps {
  id: string;
  onOpenChange?: (isOpen: boolean) => void;
  onClose?: (id?: string) => void;
  modal?: boolean;
}

export interface ModalInstance<T = any> extends GlobalDialogProps {
  id: string;
  Component: React.ElementType<T> | null;
  props?: T & {
    id: string;
    container?: DialogPortalProps['container'];
    onOpenChange?: (isOpen: boolean) => void;
    onClose?: (id?: string) => void;
    customHeader?: ReactNode;
    modal?: boolean;
  }; //props에 항상 id 포함;
  dialogContentProps?: DialogContentProps & DialogPortalProps;
}

export interface GlobalDialogState<T = any> {
  modals: ModalInstance<T>[];
}
