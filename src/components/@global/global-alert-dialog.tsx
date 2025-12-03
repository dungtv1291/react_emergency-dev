import {
  closeGlobalAlertDialog,
  useGlobalAlertDialogStore
} from '@/global-state/store/use-glabal-alert-dialog';
import {
  AlertDialog,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogHeader,
  AlertDialogTitle
} from '../ui/alert-dialog';

export const GlobalAlertDialog = () => {
  const alerts = useGlobalAlertDialogStore((state) => state.alerts);
  return (
    <>
      {alerts.map(({ id, Component, props }) => (
        <AlertDialog
          key={id}
          open={true}
          onOpenChange={(open) => {
            if (!open) {
              closeGlobalAlertDialog(id);
            }
          }}>
          <AlertDialogContent
            {...props?.alertContentProps}
            // onEscapeKeyDown={(e) => e.preventDefault()}
            // onOpenAutoFocus={(e) => e.preventDefault()} // 선택적 - 포커스 자동 이동 방지
            // onPointerDown={(e) => e.stopPropagation()}
          >
            <AlertDialogHeader className='sr-only'>
              <AlertDialogTitle>Global Alert Dialog</AlertDialogTitle>
              <AlertDialogDescription>
                모든 Alert Dialog는 여기서 처리합니다.
              </AlertDialogDescription>
            </AlertDialogHeader>
            {Component ? (
              <Component {...props} id={id} />
            ) : (
              <div>띄울 데이터가 없습니다.</div>
            )}
          </AlertDialogContent>
        </AlertDialog>
      ))}
    </>
  );
};
