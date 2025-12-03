import { TransferRequestSchema } from '@/domain/transfer/schema/transfer-patient-fetch-schema';
import { flexRender, Header } from '@tanstack/react-table';
import React from 'react';

interface RequestDataTableHeadProps<TData, TValue> {
  header: Header<TData, TValue>;
}

export const RequestDataTableHead = <
  TData extends TransferRequestSchema,
  TValue extends unknown
>({
  header
}: RequestDataTableHeadProps<TData, TValue>) => {
  return (
    <React.Fragment key={header.id}>
      {header.isPlaceholder
        ? null
        : flexRender(header.column.columnDef.header, header.getContext())}
    </React.Fragment>
  );
};
