import { GlobalHospitalListSchema } from '@/global-schema/global-comm-list/global-hospital-schema';

import { _InputTransferRequestPatientSchema } from '@/domain/transfer/schema/transfer-request-patient-form-schema';
import {
  ColumnDef,
  getCoreRowModel,
  getFilteredRowModel,
  getGroupedRowModel,
  useReactTable
} from '@tanstack/react-table';
import React from 'react';
import { useFieldArray, useFormContext } from 'react-hook-form';
import { DataTableHospitalGroupListRow } from './data-table-hospital-group-list-row';

interface FormHospitalListProps<TData> {
  globalFilter?: string;
  data: TData[];
  columns: ColumnDef<TData, keyof TData>[];
  onGlobalFilterChange: (value: string) => void;
}

export const FormHospitalList = <TData extends GlobalHospitalListSchema>({
  globalFilter,
  data,
  columns,
  onGlobalFilterChange
}: FormHospitalListProps<TData>) => {
  const [grouping, _] = React.useState<string[]>(['hospitalTypeCodeName']);
  const { control, watch } =
    useFormContext<_InputTransferRequestPatientSchema>();
  const { append, remove } = useFieldArray({
    control,
    name: 'hospitalList'
  });

  const hospitals = watch('hospitalList');
  const handleToggleHospital = (hospital: {
    hospitalId: string;
    hospitalName: string;
    hospitalTypeCodeId: number;
  }) => {
    const index = hospitals?.findIndex(
      (h) => h.hospitalId === hospital.hospitalId
    );
    if (index !== -1 && index !== undefined) {
      remove(index);
    } else {
      append({
        hospitalId: hospital.hospitalId,
        hospitalName: hospital.hospitalName,
        hospitalTypeCodeId: hospital.hospitalTypeCodeId
      });
    }
  };

  const table = useReactTable<TData>({
    data,
    columns,
    state: {
      grouping,
      globalFilter
    },
    getCoreRowModel: getCoreRowModel(),
    getGroupedRowModel: getGroupedRowModel(),
    getFilteredRowModel: getFilteredRowModel(),

    filterFromLeafRows: true,
    globalFilterFn: 'includesString',
    enableGlobalFilter: true,
    onGlobalFilterChange: onGlobalFilterChange
  });

  return (
    <div
      className='dark:bg-[#252526]
      dark:shadow-[inset_0px_2px_3px_#00000029,0px_0px_2px_#FFFFFF14] rounded-md pr-1'>
      <div className='overflow-y-auto h-[380px] px-4'>
        {table.getGroupedRowModel().rows.map((row) => (
          <DataTableHospitalGroupListRow
            key={row.id}
            hospitals={row.subRows.map((child) => {
              const isSelected = hospitals?.some(
                (hospital: { hospitalId: string; hospitalName: string }) =>
                  hospital.hospitalId === child.original.hospitalId
              );

              return {
                id: child.original.hospitalId,
                name: child.original.hospitalName,
                hospitalTypeCodeId: child.original.hospitalTypeCodeId,
                isSelected,
                onToggle: () =>
                  handleToggleHospital({
                    hospitalId: child.original.hospitalId,
                    hospitalName: child.original.hospitalName,
                    hospitalTypeCodeId: child.original.hospitalTypeCodeId
                  })
              };
            })}
          />
        ))}
      </div>
    </div>
  );
};
