// global-sheet.ts
import { SheetContentProps } from '@/components/ui/sheet';
import { DialogPortalProps } from '@radix-ui/react-dialog';
import { nanoid } from 'nanoid';
import { ReactNode } from 'react';
import { create } from 'zustand';
import { GlobalSheetProps, GlobalSheetState } from '../types/global-sheet';

const initialValue = {
  sheets: []
};

export const useGlobalSheetStore = create<GlobalSheetState>()(
  () => initialValue
);

interface SheetProps {
  id?: string;
  container?: DialogPortalProps['container'];
  onOpenChange?: (isOpen: boolean) => void;
  onClose?: (id?: string) => void;
  customHeader?: ReactNode;
  modal?: boolean;
  sheetContentProps?: SheetContentProps & DialogPortalProps;
}

export const openGlobalSheet = <T extends GlobalSheetProps>(
  Component: React.ElementType<T>,
  props?: Omit<T, 'id' | 'onOpenChange' | 'onClose' | 'side' | 'container'> &
    SheetProps
) => {
  const newId = props?.id ?? nanoid(); // props에 id가 없으면 자동 생성
  useGlobalSheetStore.setState((state) => ({
    sheets: [
      ...state.sheets,
      {
        id: newId,
        Component,
        props: { ...props, id: newId },
        onOpenChange: props?.onOpenChange,
        onClose: props?.onClose,
        container: props?.container,
        modal: props?.modal,
        sheetContentProps: props?.sheetContentProps // SheetContent props
      }
    ]
  }));

  return newId; // 시트 생성 시점(trigger 시점)에 id 반환
};

export const closeGlobalSheet = (id?: string) =>
  useGlobalSheetStore.setState((state) => ({
    sheets: id ? state.sheets.filter((sheet) => sheet.id !== id) : []
  }));
