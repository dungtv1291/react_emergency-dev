import { TransferIncomingSchema } from '@/domain/transfer/schema/transfer-patient-fetch-schema';
import { Cell, flexRender } from '@tanstack/react-table';
import React from 'react';

interface IncomingDataTableBodyRowCellProps<TData, TValue> {
  cell: Cell<TData, TValue>;
}

export const IncomingDataTableBodyRowCell = <
  TData extends TransferIncomingSchema,
  TValue extends unknown
>({
  cell
}: IncomingDataTableBodyRowCellProps<TData, TValue>) => {
  return (
    <React.Fragment>
      {flexRender(cell.column.columnDef.cell, cell.getContext())}
    </React.Fragment>
  );
};
