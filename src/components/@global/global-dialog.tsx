import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader
} from '@/components/ui/dialog';
import {
  closeGlobalDialog,
  useGlobalDialogStore
} from '@/global-state/store/use-global-dialog-store';
import { cn } from '@/lib/utils';
import { DialogTitle } from '@radix-ui/react-dialog';

export const GlobalDialog = () => {
  const modals = useGlobalDialogStore((state) => state.modals);

  return (
    <>
      {modals.map((dialog) => {
        const { modal, dialogContentProps, id, Component, props } = dialog;

        return (
          <Dialog
            modal={modal}
            key={id}
            open={true}
            onOpenChange={(val) => {
              props?.onOpenChange && props.onOpenChange(val);
              closeGlobalDialog(id);
            }}>
            <DialogContent
              {...dialogContentProps}
              className={cn(
                'dark:bg-[#2F2F31]',
                '[&>button:nth-child(4)]:bg-[#CCCCCC] [&>button:nth-child(4)]:bg-opacity-70 [&>button:nth-child(4)]:rounded-full ',
                ' [&>button:nth-child(4)]:w-5 [&>button:nth-child(4)]:h-5',
                ' [&_svg:nth-child(1)]:w-full',
                '[&>button:nth-child(4)]:text-black [&>button:nth-child(4)]:text-xs',
                dialogContentProps?.className
              )}
              tabIndex={undefined} // 포커스 가능 요소로 간주되지 않도록 설정
              onOpenAutoFocus={(e) => e.preventDefault()} // 자동 포커스 방지
              // onFocusOutside={(e) => e.preventDefault()} // 외부 포커스 방지
              //onPointerDown={(e) => e.stopPropagation()} // 클릭 이벤트 전파 방지
              // onInteractOutside={(e) => e.preventDefault()} 외부 클릭시 모달 닫힘 방지
            >
              {props?.customHeader ? (
                props.customHeader
              ) : (
                <DialogHeader className='sr-only'>
                  <DialogTitle>Global Dialog</DialogTitle>
                  <DialogDescription>
                    모든 모달은 여기서 처리합니다.
                  </DialogDescription>
                </DialogHeader>
              )}

              {Component ? (
                <Component {...props} id={id} />
              ) : (
                <div>띄울 데이터가 없습니다.</div>
              )}
            </DialogContent>
          </Dialog>
        );
      })}
    </>
  );
};
