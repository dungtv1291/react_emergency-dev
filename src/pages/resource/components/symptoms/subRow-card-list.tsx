import { ResourceCoreSymptomSchema } from '@/global-schema/resource/symptom-core-schema';
import { Row, Table } from '@tanstack/react-table';
import React from 'react';
import { ResourceSubRowCard } from './subRow-card';

interface ResourceSubRowListProps<TData> {
  rows: Row<TData>[];
  table: Table<TData>;
}

export const ResourceSubRowList = <TData extends ResourceCoreSymptomSchema>({
  rows,
  table
}: ResourceSubRowListProps<TData>) => {
  const handleSelectedRow = React.useCallback((row: Row<TData>) => {
    table.setExpanded({
      [row.id]: true
    });
  }, []);

  /**
   * 첫 번째 선택 또는 검색 시 leaf row 첫 번째 행 확장으로 UI 보여주기
   */
  React.useEffect(() => {
    const firstRow = rows[0];
    if (!firstRow) return;
    if (
      table.options.state.rowSelection &&
      table.options.state.rowSelection[firstRow.id]
    )
      return;
    table.setExpanded({
      [firstRow.id]: true
    });
  }, [table.options.state.globalFilter, table.options.state.rowSelection]);

  return (
    <div
      className='
        grid
        gap-2
        grid-cols-1
        pr-2
        '>
      {rows.map((row) => {
        const getAvailableTimes = row.subRows
          .map((subRow) => subRow.subRows)
          .flat();

        const isAvailable = row.subRows.some((subRow) =>
          subRow.subRows.some((subRow) => subRow.original.available)
        );

        const isExpanded = row.getIsExpanded();
        return (
          <ResourceSubRowCard
            key={row.id}
            subRow={row}
            isExpanded={isExpanded}
            handleSelectedRow={handleSelectedRow}
            availableTimes={getAvailableTimes}
            isAvailable={isAvailable}
          />
        );
      })}
    </div>
  );
};
