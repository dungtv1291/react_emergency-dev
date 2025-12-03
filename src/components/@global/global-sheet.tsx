// components/GlobalSheet.tsx
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle
} from '@/components/ui/sheet'; // shadcn Sheet 컴포넌트
import {
  closeGlobalSheet,
  useGlobalSheetStore
} from '@/global-state/store/use-global-sheet-store';

export const GlobalSheet = () => {
  const sheets = useGlobalSheetStore((state) => state.sheets);

  return (
    <>
      {sheets.map((sheet) => {
        const {
          id,
          Component,
          props,
          onOpenChange,
          onClose,
          modal,
          sheetContentProps
        } = sheet;

        return (
          <Sheet
            modal={modal} // modal props 전달
            key={id}
            open={true} // 전역 상태에 의해 항상 열려 있음
            onOpenChange={(isOpen) => {
              if (!isOpen) {
                onClose?.(id); // 닫힐 때 onClose 호출
                closeGlobalSheet(id); // 스토어에서 제거
              }
              onOpenChange?.(isOpen); // 사용자 정의 onOpenChange 호출
            }}>
            <SheetContent
              {...sheetContentProps} // 동적으로 Sheet props 전달
            >
              {props?.customHeader ? (
                props.customHeader
              ) : (
                <SheetHeader className='sr-only'>
                  <SheetTitle>sheet</SheetTitle>
                </SheetHeader>
              )}
              {Component && <Component {...props} />}
            </SheetContent>
          </Sheet>
        );
      })}
    </>
  );
};
