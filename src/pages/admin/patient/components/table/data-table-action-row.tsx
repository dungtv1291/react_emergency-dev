import { Button } from '@/components/ui/button';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuTrigger
} from '@/components/ui/dropdown-menu';
import { openGlobalDialog } from '@/global-state/store/use-global-dialog-store';
import { Row } from '@tanstack/react-table';
import { History, MoreHorizontal, Trash2 } from 'lucide-react';
import {
  transferPatientSchema,
  TransferPatientSchema
} from '../../schema/transfer-patient';

import { openGlobalAlertDialog } from '@/global-state/store/use-glabal-alert-dialog';
import useDeleteHistoryPatient from '../../state/mutate/use-delete-history-patient';
import DeleteAlert from '../alert/delete-alert';
import { PatientHistoryModal } from '../modal/modal';
interface DataTableRowActionsProps<TData> {
  row: Row<TData>;
}
export const DataTableRowActions = <TData extends TransferPatientSchema>({
  row
}: DataTableRowActionsProps<TData>) => {
  const patient = transferPatientSchema.parse(row.original);
  const { mutate, error, reset, variables } = useDeleteHistoryPatient();
  const handleDelete = async (id: string) => {
    mutate(id);
  };
  if (error) {
    return (
      <div>
        삭제 실패 :{error.message}
        <div className='flex gap-2 mt-2'>
          <Button variant='secondary' onClick={reset}>
            취소 (Reset)
          </Button>
          <Button variant='destructive' onClick={() => mutate(variables)}>
            재요청 (Retry)
          </Button>
        </div>
      </div>
    );
  }
  return (
    <>
      <div className='hidden space-x-2 items-center justify-center lg:flex'>
        <Button
          className='w-8 h-8 flex items-center justify-center rounded-lg border border-purple-400 bg-transparent hover:bg-purple-900/20 transition-colors'
          onClick={() => {
            openGlobalDialog(PatientHistoryModal, {
              rowData: patient,
              display: true,
              dialogContentProps: {
                className:
                  'max-h-[92dvh] flex flex-col gap-2 overflow-auto max-w-4xl custom-scrollbar p-4 pb-2 [&>button]:bg-[#CCCCCC] [&>button]:opacity-40 [&>button]:rounded-full [&>button]:w-6 [&>button]:h-6 [&>button]:text-black'
              }
            });
          }}>
          <History className='w-4 h-4 text-purple-400' />
        </Button>
        <Button
          className='w-8 h-8 flex items-center justify-center rounded-lg border border-gray-400 bg-transparent hover:bg-gray-700/20 transition-colors'
          onClick={() => {
            openGlobalAlertDialog(DeleteAlert, {
              rowDataId: patient.id as string,
              handleDelete
            });
          }}>
          <Trash2 className='w-4 h-4 text-gray-400 hover:text-red-500 transition-colors' />
        </Button>
      </div>
      <DropdownMenu>
        <DropdownMenuTrigger asChild className='block lg:hidden'>
          <Button
            variant='ghost'
            className='w-full flex h-8 p-0 data-[state=open]:bg-muted'>
            <MoreHorizontal />
            <span className='sr-only'>Open menu</span>
          </Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent align='end' className='w-[160px]'>
          <DropdownMenuGroup>
            <DropdownMenuItem
              onClick={() => {
                openGlobalDialog(PatientHistoryModal, {
                  rowData: patient,
                  display: true,
                  dialogContentProps: {
                    className:
                      'max-h-[92dvh] flex flex-col gap-2 overflow-auto max-w-4xl custom-scrollbar p-4 pb-2 [&>button]:bg-[#CCCCCC] [&>button]:opacity-40 [&>button]:rounded-full [&>button]:w-6 [&>button]:h-6 [&>button]:text-black'
                  }
                });
              }}>
              <History />
              변경 히스토리
            </DropdownMenuItem>
            <DropdownMenuItem
              onClick={() => {
                openGlobalAlertDialog(DeleteAlert, {
                  rowDataId: patient.id as string,
                  handleDelete
                });
              }}>
              <Trash2 />
              삭제
            </DropdownMenuItem>
          </DropdownMenuGroup>
        </DropdownMenuContent>
      </DropdownMenu>
    </>
  );
};
