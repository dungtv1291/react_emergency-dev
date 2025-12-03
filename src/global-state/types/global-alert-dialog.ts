import {
  AlertDialogContentProps,
  AlertDialogPortalProps
} from '@radix-ui/react-alert-dialog';

export interface GlobalAlertDialogProps {
  id: string;
}

export interface AlertDialogInstance<T = any> extends GlobalAlertDialogProps {
  id: string;
  Component: React.ElementType<T> | null;
  props?: T & { id: string; className?: string }; //props에 항상 id 포함;
  alertContentProps?: AlertDialogContentProps & AlertDialogPortalProps;
}

export interface GlobalAlertDialogState<T = any> {
  alerts: AlertDialogInstance<T>[];
}
