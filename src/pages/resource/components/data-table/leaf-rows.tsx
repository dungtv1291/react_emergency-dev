import { ResourceCoreDiseaseSchema } from '@/global-schema/resource/disease-core-schema';
import { Row } from '@tanstack/react-table';
import React from 'react';
import { ResourceLeafRow } from './leaf-row';

interface LeafRowsProps<TData> {
  rows: Row<TData>[];
}

export const ResourceLeafRows = <TData extends ResourceCoreDiseaseSchema>({
  rows
}: LeafRowsProps<TData>) => {

  const mergeData = rows.reduce((acc: Record<string, Row<TData>[]>, row) => {
    row.subRows.forEach((subRow) => {
      const classification = subRow.original.classification;
      if (!acc[classification || '']) {
        acc[classification || ''] = [];
      }
      acc[classification || ''].push(subRow);
    });
    return acc;
  }, {});

  console.log('mergeData', mergeData);

  return (
    <React.Fragment>
      {Object.keys(mergeData).map((classification) => {
        return <ResourceLeafRow key={classification} rowMild={mergeData[classification][0]} rowSevere={mergeData[classification][1]} />
      })}
    </React.Fragment>
  );
};
