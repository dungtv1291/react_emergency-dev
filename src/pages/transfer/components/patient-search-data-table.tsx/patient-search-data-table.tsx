import { Skeleton } from '@/components/ui/skeleton';
import { TransferRequestAvailablePatientSchema } from '@/domain/transfer/schema/transfer-request-available-patient-fetch-patient';
import { useFetchTransferRequestAvailablePatientQuery } from '@/domain/transfer/state/query/use-fetch-transfer-request-available-patient-query';
import { ColumnDef } from '@tanstack/react-table';
import React from 'react';
import { patientSearchColumnDef } from './column-def';
import { DataTable } from './data-table';
import { cn } from '@/lib/utils';

interface PatientSearchDataTableProps {
  setIsOpen: (isOpen: boolean) => void;
  className?: string;
  showX?: boolean;
}

export const PatientSearchDataTable = ({
  setIsOpen,
  className,
  showX
}: PatientSearchDataTableProps) => {
  const { data, isLoading } = useFetchTransferRequestAvailablePatientQuery();

  const columns = React.useMemo(
    () => patientSearchColumnDef,
    []
  ) as ColumnDef<TransferRequestAvailablePatientSchema>[];

  if (isLoading) return <Skeleton className='w-full h-full' />;
  return (
    <div className={cn('absolute top-0 left-0 bottom-0 right-0 w-full h-[690px] dark:bg-[#3A3A3C] dark:shadow-[0px_3px_6px_#00000029] rounded-md', className)} >
      <DataTable data={data ?? []} columns={columns} setIsOpen={setIsOpen} showX={showX} />
    </div>
  );
};
