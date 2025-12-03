import { TransferIncomingSchema } from '@/domain/transfer/schema/transfer-patient-fetch-schema';
import { flexRender, Header } from '@tanstack/react-table';
import React from 'react';

interface IncomingDataTableHeadProps<TData, TValue> {
  header: Header<TData, TValue>;
}

export const IncomingDataTableHead = <
  TData extends TransferIncomingSchema,
  TValue extends unknown
>({
  header
}: IncomingDataTableHeadProps<TData, TValue>) => {
  return (
    <React.Fragment key={header.id}>
      {header.isPlaceholder
        ? null
        : flexRender(header.column.columnDef.header, header.getContext())}
    </React.Fragment>
  );
};
