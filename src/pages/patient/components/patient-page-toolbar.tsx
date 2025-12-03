import { Button } from '@/components/ui/button';
import { DialogDescription, DialogHeader } from '@/components/ui/dialog';
import { RegisterForm } from '@/domain/patient/form/form-register/register-form';
import { openGlobalDialog } from '@/global-state/store/use-global-dialog-store';
import React from 'react';
import { PatientPageBedDndDialog } from '../dialog/bed-dnd-dialog/patientPage-bed-dnd-dialog';
import { PatientDashboardchema } from '@/domain/patient/schema/patient-dashboard-schema';
import { DASHBOARD_OPTION } from '@/domain/patient/state/query/options/fetch-patient-dashboard-query-option';

interface PatientPageToolbarProps {
  dataDashboard: PatientDashboardchema | undefined;
}
export const PatientPageToolbar = React.memo(
  ({ dataDashboard }: PatientPageToolbarProps) => {
    const handleBedMapClick = React.useCallback(() => {
      openGlobalDialog(PatientPageBedDndDialog, {
        dialogContentProps: {
          className:
            'h-fit max-h-[90dvh] flex flex-col p-4 py-2 pt-3 overflow-auto max-w-fit custom-scrollbar [&>button]:bg-[#CCCCCC] [&>button]:opacity-40 [&>button]:rounded-full [&>button]:text-black [&>button]:w-5 [&>button]:h-5'
        },
        customHeader: (
          <DialogHeader className='block'>
            <DialogDescription className='dark:text-gray-300'>
              병상미니맵
            </DialogDescription>
          </DialogHeader>
        )
      });
    }, []);

    const handleRegisterClick = React.useCallback(() => {
      openGlobalDialog(RegisterForm, {
        disabled: false,
        dialogContentProps: {
          className:
            'max-h-[92dvh] h-fit gap-2 flex flex-col overflow-auto max-w-4xl custom-scrollbar p-4 pb-2.5 [&>button]:bg-[#CCCCCC] [&>button]:opacity-40 [&>button]:rounded-full [&>button]:w-6 [&>button]:h-6 [&>button]:text-black'
        }
      });
    }, []);

    return (
      <div className='flex justify-end mb-2 gap-2'>
        {dataDashboard && (
          <div className='flex flex-wrap items-center gap-3 [&>div]:border-r [&>div:last-child]:border-none'>
            {Object.entries(DASHBOARD_OPTION).map(([key, value]) => (
              <div key={key} className='text-[#F0F0F0] text-sm pr-3'>
                <span>{value} </span>
                <span className='font-bold'>
                  {dataDashboard[key as keyof typeof dataDashboard]}
                </span>
                명
              </div>
            ))}
          </div>
        )}

        <Button
          variant={'link'}
          className='border dark:bg-[#222326] dark:text-[#AAAAAA]'
          size={'sm'}
          onClick={handleBedMapClick}>
          병상미니맵
        </Button>
        <Button
          variant={'link'}
          size={'sm'}
          className='border bg-[#8C1E22] text-white'
          onClick={handleRegisterClick}>
          등록
        </Button>
      </div>
    );
  }
);
