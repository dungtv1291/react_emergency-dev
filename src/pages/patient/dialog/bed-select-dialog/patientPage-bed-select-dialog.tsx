import { Skeleton } from '@/components/ui/skeleton';
import { GlobalDialogProps } from '@/global-state/types/global-dialog';
import { PatientPageBedGridManagement } from '@/pages/patient/components/draggable/patientPage-bed-grid-management';
import React, { useState } from 'react';
import { useFetchPatientBedListQuery } from '../../../../domain/patient/state/query/use-fetch-patient-bed-list-query';
import { useBedSelection } from '../../hook/use-bed-selection';

import {
  BedListPatientSchema,
  responseBedListPatientSchema
} from '@/domain/bed/schema/bedList-schema';
import { STATUS } from '@/domain/patient/schema/supabase-patient-field-schema';
import { useMutateServerPatientField } from '@/domain/patient/state/mutate/use-mutate-server-patient-update-field';
import { useMutateSupabasePatientField } from '@/domain/patient/state/mutate/use-mutate-supabase-update-field';
import { clearShareUpdatedPatient } from '@/domain/patient/state/store/use-share-updated-patient';
import { closeGlobalDialog } from '@/global-state/store/use-global-dialog-store';
import { BedDialogAction } from './patientPage-bed-dialog-action';
import { BedItem } from './patientPage-bed-Item';
import { BedPannel } from './patientPage-bed-pannel';

interface BedDialogProps extends GlobalDialogProps {
  bedId: string | null;
  onSelectedBed?: (
    isFocus?: boolean,
    bed?: BedListPatientSchema | null
  ) => void;
  hospitalId: string | null;
  updater_id: string | null;
  updater_name: string | null;
  patientId: string | undefined;
}

const BedDialog = ({
  onSelectedBed,
  bedId,
  id: dialogId,
  patientId,
  hospitalId,
  updater_id,
  updater_name,
  onClose
}: BedDialogProps) => {
  const { data, isLoading, isError, refetch } = useFetchPatientBedListQuery();
  const updateSupabasePatientFieldStatus = useMutateSupabasePatientField();
  const updateServerPatientBedField = useMutateServerPatientField();

  const dataAsArray = data ? Array.from(data.values()) : [];
  const validatedData = responseBedListPatientSchema.parse(
    dataAsArray.filter((item) => item.useAt === 'Y')
  );

  const { fromBed, toSelectedBed, selectBed } = useBedSelection({
    initialBedId: bedId,
    bedList: validatedData
  });

  const [isExit, setIsExit] = useState(false);
  const [isCleared, setIsCleared] = useState(false);

  // unmount 시 supabase patient field status 상태변경 및 update 이후(closeGlobalDialog) 이후 field status 상태변경
  React.useEffect(() => {
    return () => {
      if (!patientId) return;
      updateSupabasePatientFieldStatus.mutate({
        patientId,
        inputFieldId: 'BED_ID',
        status: STATUS.DONE,
        hospitalId: hospitalId as string,
        updater_id: updater_id as string,
        updater_name: updater_name as string
      });
    };
  }, []);
  if (isLoading) return <Skeleton className='h-40' />;
  if (isError) {
    return <div onClick={() => refetch()}>에러가 발생했습니다.</div>;
  }

  return (
    <>
      <PatientPageBedGridManagement bedList={validatedData}>
        <BedItem
          originalBedId={bedId}
          bedList={validatedData}
          onSelectedBed={(bed) => {
            setIsCleared(false);
            setIsExit(false);
            selectBed(bed);
          }}
          selectedBed={toSelectedBed}
        />
      </PatientPageBedGridManagement>
      <div className='inline-flex justify-between items-end border-t border-t-[#3B3B3D] pt-3'>
        {/* 이동병상 */}
        <div className='order-2'>
          <BedPannel
            fromBed={fromBed}
            toSelectedBed={toSelectedBed}
            isCleared={isCleared}
            isExit={isExit}
          />
        </div>
        {/* 퇴실(빈병상), 닫기,저장 버튼 */}
        <BedDialogAction
          onClose={onClose}
          onExit={() => {
            setIsExit(true);
            setIsCleared(false);
            selectBed(null);
          }}
          onClear={() => {
            setIsCleared(true);
            setIsExit(false);
            selectBed(null);
          }}
          onSave={() => {
            //등록 환자 모달 일 경우
            if (!patientId) {
              onSelectedBed?.(false, toSelectedBed);
              closeGlobalDialog(dialogId);
            }

            if (!patientId) return;
            if (isExit) {
              updateServerPatientBedField.mutate(
                {
                  endPoint: `exit/${patientId}`,
                  data: patientId,
                  field: {
                    hospitalId: hospitalId as string,
                    inputFieldId: 'BED_ID',
                    patientId,
                    status: STATUS.EDIT,
                    updater_id: updater_id as string,
                    updater_name: updater_name as string
                  }
                },
                {
                  onSettled: (_, __, variables) => {
                    onSelectedBed?.(false, null);
                    if (!variables || !variables.field?.patientId) return;
                    clearShareUpdatedPatient(
                      'BED_ID',
                      variables.field?.patientId as string
                    );
                    closeGlobalDialog();
                  }
                }
              );
            } else {
              updateServerPatientBedField.mutate(
                {
                  endPoint: 'bed',
                  data: {
                    bedId: toSelectedBed?.bedId ?? null,
                    id: patientId
                  },
                  field: {
                    hospitalId: hospitalId as string,
                    inputFieldId: 'BED_ID',
                    patientId,
                    status: STATUS.EDIT,
                    updater_id: updater_id as string,
                    updater_name: updater_name as string
                  }
                },
                {
                  onSettled: (_, __, variables) => {
                    onSelectedBed?.(false, null);
                    if (!variables || !variables.field?.patientId) return;
                    clearShareUpdatedPatient(
                      'BED_ID',
                      variables.field?.patientId as string
                    );
                    closeGlobalDialog(dialogId);
                  }
                }
              );
            }
          }}
          dialogId={dialogId}
        />
      </div>
    </>
  );
};

export default BedDialog;
