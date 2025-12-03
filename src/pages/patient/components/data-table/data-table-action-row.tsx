import { Button } from '@/components/ui/button';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuTrigger
} from '@/components/ui/dropdown-menu';
import { Row } from '@tanstack/react-table';
import { MoreHorizontal, Trash2 } from 'lucide-react';

import { openGlobalAlertDialog } from '@/global-state/store/use-glabal-alert-dialog';
import DeleteAlert from '../alert/delete-alert';
import {
  patientVOSchema,
  PatientVOSchema
} from '@/domain/patient/schema/patientVO-schema';
import {
  Tooltip,
  TooltipTrigger,
  TooltipContent
} from '@/components/ui/tooltip';
import { useMutateActivePatientQuery } from '@/domain/patient/state/mutate/use-mutate-active-patient-query';
import { useGlobalAuthStore } from '@/global-state/store/use-global-auth-store';

interface DataTableRowActionsProps<TData> {
  row: Row<TData>;
}
export const DataTableRowActions = <TData extends PatientVOSchema>({
  row
}: DataTableRowActionsProps<TData>) => {
  const patient = patientVOSchema.parse(row.original);
  const userInfo = useGlobalAuthStore.getState().userInfo;
  if (userInfo?.uniqId !== patient.firstResgisterId) {
    return;
  }
  const { mutate, error, reset, variables } = useMutateActivePatientQuery();
  const handleDeactive = async (row: PatientVOSchema) => {
    mutate({ row, active: false });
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
        <Tooltip>
          <TooltipTrigger asChild>
            <Trash2
              className='w-4 h-4 text-gray-400 transition-colors'
              onClick={() => {
                openGlobalAlertDialog(DeleteAlert, {
                  row: patient,
                  handleDeactive,
                  alertContentProps: {
                    className: 'max-w-sm p-0 border-none'
                  }
                });
              }}
            />
          </TooltipTrigger>
          <TooltipContent side='right' className='bg-black'>
            <span className='text-white'>삭제</span>
          </TooltipContent>
        </Tooltip>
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
                openGlobalAlertDialog(DeleteAlert, {
                  row: patient,
                  handleDeactive,
                  alertContentProps: {
                    className: 'max-w-sm p-0 border-none'
                  }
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
