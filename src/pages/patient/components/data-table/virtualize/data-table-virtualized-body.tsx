import { TableBody, TableCell, TableRow } from '@/components/ui/table';
import { EditablePatientForm } from '@/domain/patient/form/form-editable/editable-patient-form';
import { PatientVOSchema } from '@/domain/patient/schema/patientVO-schema';
import { openGlobalDialog } from '@/global-state/store/use-global-dialog-store';
import { Row } from '@tanstack/react-table';
import { Virtualizer } from '@tanstack/react-virtual';
import React, { useEffect, useRef } from 'react';
import { DataTableVirtualizedRow } from './data-table-virtualized-row';

interface DataTableVirtualizedBodyProps<TData> {
  rows: Row<TData>[];
  rowVirtualizer: Virtualizer<HTMLDivElement, Element>;
  virtualPaddingTop: number;
  virtualPaddingBottom: number;
}
const VirtualPadding = ({ height }: { height: number }) => {
  return (
    <TableRow
      style={{
        height: `${height}px`
      }}
      className={`pointer-events-none`}
      aria-hidden='true'>
      <TableCell />
    </TableRow>
  );
};
export const DataTableVirtualizedBody = React.memo(function <
  TData extends PatientVOSchema
>({
  rows,
  rowVirtualizer,
  virtualPaddingTop,
  virtualPaddingBottom
}: DataTableVirtualizedBodyProps<TData>) {
  const rowsRef = useRef<Row<TData>[] | null>(rows);
  const tableBodyRef = useRef<HTMLTableSectionElement>(null);

  useEffect(() => {
    rowsRef.current = rows;

    return () => {
      rowsRef.current = null;
    };
  }, [rows]);

  useEffect(() => {
    const tableBody = tableBodyRef.current;
    if (!tableBody) return;

    const handleDoubleClick = (event: MouseEvent) => {
      const tr = (event.target as HTMLElement).closest('tr');
      if (!tr || !tr.dataset.index) return;

      const index = parseInt(tr.dataset.index, 10);

      const row = rowsRef.current?.[index];

      if (row) {
        openGlobalDialog(EditablePatientForm, {
          defaultValues: row.original,
          dialogContentProps: {
            className:
              'max-h-[92dvh] flex flex-col gap-2 overflow-auto max-w-4xl custom-scrollbar p-4 pb-2 [&>button]:bg-[#CCCCCC] [&>button]:opacity-40 [&>button]:rounded-full [&>button]:w-6 [&>button]:h-6 [&>button]:text-black'
          }
        });
      }
    };

    tableBody.ondblclick = handleDoubleClick;

    return () => {
      tableBody.ondblclick = null;
    };
  }, []);

  return (
    <TableBody ref={tableBodyRef} className='[&_td]:px-1 relative'>
      {/* 상단 패딩용 빈 row */}
      {virtualPaddingTop > 0 && <VirtualPadding height={virtualPaddingTop} />}

      {/* 가상화된 가시 행들 */}
      {rowVirtualizer.getVirtualItems().map((virtualRow) => {
        const row = rows[virtualRow.index];
        return (
          <DataTableVirtualizedRow
            // dbClick을 위한 data-index
            data-index={virtualRow.index}
            key={virtualRow.key}
            row={row}
          />
        );
      })}

      {/* 하단 패딩용 빈 row */}
      {virtualPaddingBottom > 0 && (
        <VirtualPadding height={virtualPaddingBottom} />
      )}
    </TableBody>
  );
}) as <TData extends PatientVOSchema>(
  props: DataTableVirtualizedBodyProps<TData>
) => JSX.Element;
