import { ResourceCoreSymptomSchema } from '@/global-schema/resource/symptom-core-schema';
import { Row } from '@tanstack/react-table';
import React from 'react';
import { ResourceLeafRow } from './leaf-row';

interface LeafRowsProps<TData> {
  rows: Row<TData>[];
}

export const ResourceLeafRows = <TData extends ResourceCoreSymptomSchema>({
  rows
}: LeafRowsProps<TData>) => {
  return (
    <React.Fragment>
      {rows.map((row) => {
        return row.subRows.map((subRow) => {
          return <ResourceLeafRow key={subRow.id} row={subRow} />;
        });
      })}
    </React.Fragment>
  );
};
