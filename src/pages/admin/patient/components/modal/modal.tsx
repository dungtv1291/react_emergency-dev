import { GlobalDialogProps } from '@/global-state/types/global-dialog';

import { useFetchPatientHistoryQuery } from '../../state/query/use-fetch-patient-history-query';

import {
  Dialog,
  DialogContentTwoColumn,
  DialogDescription,
  DialogHeader,
  DialogTitle
} from '@/components/ui/dialog';
import { closeGlobalDialog } from '@/global-state/store/use-global-dialog-store';
import { cn } from '@/lib/utils';
import { HistoryPatientLog } from './history-patient-log';
import { EditablePatientForm } from '@/domain/patient/form/form-editable/editable-patient-form';
import {
  patientVOSchema,
  PatientVOSchema
} from '@/domain/patient/schema/patientVO-schema';
import React from 'react';
import { PreprocessedLog } from '../../utils/history-modal';

interface PatientHistoryMoadlProps extends GlobalDialogProps {
  rowData: PatientVOSchema;
  display?: boolean;
}

export const PatientHistoryModal = ({
  id,
  modal,
  rowData,
  display
}: PatientHistoryMoadlProps) => {
  const query = useFetchPatientHistoryQuery({ id: rowData.id as string });

  const [formValues, setFormValues] = React.useState(rowData);
  const [difference, setDifference] = React.useState<
    PreprocessedLog['difference'] | null
  >(null);

  const castPatientVOFields = (obj: PatientVOSchema): PatientVOSchema => {
    return {
      ...formValues,
      ...obj,
      genderCodeId:
        obj.genderCodeId !== null &&
        obj.genderCodeId !== undefined &&
        typeof obj.genderCodeId === 'string'
          ? Number(obj.genderCodeId)
          : 0,
      locationCodeId:
        obj.locationCodeId !== null &&
        obj.locationCodeId !== undefined &&
        typeof obj.locationCodeId === 'string'
          ? Number(obj.locationCodeId)
          : 0,
      referCodeId:
        obj.referCodeId !== null &&
        obj.referCodeId !== undefined &&
        typeof obj.referCodeId === 'string'
          ? Number(obj.referCodeId)
          : 0,
      memoCodeId:
        obj.memoCodeId !== null &&
        obj.memoCodeId !== undefined &&
        typeof obj.memoCodeId === 'string'
          ? Number(obj.memoCodeId)
          : 0,
      locationSeq:
        obj.locationSeq !== null &&
        obj.locationSeq !== undefined &&
        typeof obj.locationSeq === 'string'
          ? Number(obj.locationSeq)
          : 0,
      referrerCodeId:
        obj.referrerCodeId !== null &&
        obj.referrerCodeId !== undefined &&
        typeof obj.referrerCodeId === 'string'
          ? Number(obj.referrerCodeId)
          : 0,
      isTransfer:
        obj.isTransfer !== null &&
        obj.isTransfer !== undefined &&
        typeof obj.isTransfer === 'string'
          ? Number(obj.isTransfer)
          : null,
      severityCodeId:
        obj.severityCodeId !== null &&
        obj.severityCodeId !== undefined &&
        typeof obj.severityCodeId === 'string'
          ? Number(obj.severityCodeId)
          : 0,
      visitCodeId:
        obj.visitCodeId !== null &&
        obj.visitCodeId !== undefined &&
        typeof obj.visitCodeId === 'string'
          ? Number(obj.visitCodeId)
          : 0,
      consciousnessCodeId:
        obj.consciousnessCodeId !== null &&
        obj.consciousnessCodeId !== undefined &&
        typeof obj.consciousnessCodeId === 'string'
          ? Number(obj.consciousnessCodeId)
          : 0,
      editable:
        typeof obj.editable === 'boolean'
          ? obj.editable
          : obj?.editable === 'true'
            ? true
            : obj.editable === 'false'
              ? false
              : false,
      departmentName: obj.departmentName ?? '',
      referrerEtcName: obj.referrerEtcName ?? '',
      referralReason: obj.referralReason ?? '',
      forwardingInfo: obj.forwardingInfo ?? '',
      memo: obj.memo ?? '',
      age: obj.age ?? '',
      admissionConfirmer: obj.admissionConfirmer ?? '',
      registrationNumber: obj.registrationNumber ?? ''
    };
  };
  const handleHistoryClick = (
    changeValue: PatientVOSchema,
    difference: PreprocessedLog['difference']
  ) => {
    setFormValues(() =>
      patientVOSchema.parse(castPatientVOFields(changeValue))
    );
    setDifference(difference);
  };

  return (
    <Dialog
      modal={modal}
      key={id}
      open={true}
      onOpenChange={() => {
        closeGlobalDialog(id);
      }}>
      <DialogHeader className='sr-only'>
        <DialogTitle>Global Dialog</DialogTitle>
        <DialogDescription>모든 모달은 여기서 처리합니다.</DialogDescription>
      </DialogHeader>
      <DialogContentTwoColumn
        className={cn(
          'dark:bg-[#2F2F31]',
          '[&>button:nth-child(4)]:bg-[#CCCCCC] [&>button:nth-child(4)]:bg-opacity-70 [&>button:nth-child(4)]:rounded-full ',
          ' [&>button:nth-child(4)]:w-5 [&>button:nth-child(4)]:h-5',
          ' [&_svg:nth-child(1)]:w-full',
          '[&>button:nth-child(4)]:text-black [&>button:nth-child(4)]:text-xs'
        )}
        tabIndex={undefined} // 포커스 가능 요소로 간주되지 않도록 설정
        onOpenAutoFocus={(e) => e.preventDefault()} // 자동 포커스 방지
      >
        <EditablePatientForm
          id={id}
          defaultValues={formValues}
          disabled={display}
          difference={difference}
        />
        <HistoryPatientLog query={query} onHistoryClick={handleHistoryClick} />
      </DialogContentTwoColumn>
    </Dialog>
  );
};
