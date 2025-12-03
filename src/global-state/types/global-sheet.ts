// types/global-sheet.ts
import { SheetContentProps } from '@/components/ui/sheet';
import { DialogPortalProps } from '@radix-ui/react-dialog';
import { ReactNode } from 'react';

/**
 * Global Sheet Props
 * @typedef {Object} GlobalSheetProps
 * @property {string} id - 시트 식별자 / closeGlobalSheet(id)로 시트 닫기
 */
export interface GlobalSheetProps {
  id: string;
  onOpenChange?: (isOpen: boolean) => void;
  onClose?: (id?: string) => void;
  modal?: boolean;
}

export interface SheetInstance<T = any> extends GlobalSheetProps {
  id: string;
  Component: React.ElementType<T> | null;
  props?: T & {
    id: string;
    container?: DialogPortalProps['container'];
    onOpenChange?: (isOpen: boolean) => void;
    onClose?: (id?: string) => void;
    customHeader?: ReactNode;
    modal?: boolean;
  };
  sheetContentProps?: SheetContentProps & DialogPortalProps;
}

export interface GlobalSheetState<T = any> {
  sheets: SheetInstance<T>[];
}
