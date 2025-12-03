import { TableCell, TableRow } from '@/components/ui/table';
import { cn } from '@/lib/utils';
import { Row, flexRender } from '@tanstack/react-table';
import React from 'react';

import { PatientVOSchema } from '@/domain/patient/schema/patientVO-schema';
import { categorizeBgColor } from '../../../util/filter';

interface TableRowProps<TData>
  extends React.HTMLAttributes<HTMLTableRowElement> {
  row: Row<TData>;
}

// 메모이제이션된 행 컴포넌트
export const DataTableVirtualizedRow = React.memo(function <
  TData extends PatientVOSchema
>({ row, ...props }: TableRowProps<TData>) {
  return (
    <TableRow
      key={row.id}
      {...props}
      className={cn(
        categorizeBgColor(row.original),
        'my-4 py-4 cursor-pointer'
      )}>
      {row.getVisibleCells().map((cell) => (
        <TableCell key={cell.id}>
          {flexRender(cell.column.columnDef.cell, cell.getContext())}
        </TableCell>
      ))}
    </TableRow>
  );
}) as <TData extends PatientVOSchema>(
  props: TableRowProps<TData>
) => JSX.Element;
