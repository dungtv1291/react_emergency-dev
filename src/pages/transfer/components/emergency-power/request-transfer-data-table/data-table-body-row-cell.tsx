import { TransferRequestSchema } from '@/domain/transfer/schema/transfer-patient-fetch-schema';
import { Cell, flexRender } from '@tanstack/react-table';
import React from 'react';

interface RequestDataTableBodyCellProps<TData, TValue> {
  cell: Cell<TData, TValue>;
}

export const RequestDataTableBodyCell = <
  TData extends TransferRequestSchema,
  TValue extends unknown
>({
  cell
}: RequestDataTableBodyCellProps<TData, TValue>) => {
  return (
    <React.Fragment>
      {flexRender(cell.column.columnDef.cell, cell.getContext())}
    </React.Fragment>
  );
};
