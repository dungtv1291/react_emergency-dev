import { ResourceCoreSymptomSchema } from '@/global-schema/resource/symptom-core-schema';
import { Row, Table } from '@tanstack/react-table';
import React from 'react';
import { ResourceDataTableColumnFilterItem } from './column-filter-item';
import { useResourcePageSelectItemSymptomStore, setResourcePaegSelectItem } from '../../state/store/use-resourcePage-select-item-symptom-store';

interface ResourceDataTableColumnFilterProps<TData> {
  table: Table<TData>;
  rows: Row<TData>[];
}

export const ResourceDataTableColumnFilterList = <
  TData extends ResourceCoreSymptomSchema
>({
  table,
  rows
}: ResourceDataTableColumnFilterProps<TData>) => {
  const { departmentSelected } = useResourcePageSelectItemSymptomStore();
  // // 필터링된 rows에서 department 목록 추출 (글로벌 필터링 반영)

  const departments = React.useMemo(() => {
    return rows.map((row) => ({
      department: row.original.department,
      rowId: row.id,
      count: row.subRows.length,
      imgUrl: row.original.imgUrl || '' // Fallback to empty string if null
    }));
  }, [rows]);

  //mount and update( globalFilter )
  React.useEffect(() => {
    const firstRow = rows[0];
    const firstDept = departments[0];

    if (!firstRow || !firstDept) return;
    if (
      table.options.state.rowSelection &&
      table.options.state.rowSelection[firstRow.id]
    )
      return;

    table.setRowSelection({
      [firstRow.id]: true
    });

    setResourcePaegSelectItem(firstDept.department);
  }, [table.options.state.globalFilter]);

  const handleRowSelection = React.useCallback(
    (row: { department: string; rowId: string }) => {
      setResourcePaegSelectItem(row.department);
      table.setRowSelection({
        [row.rowId]: true
      });
    },
    []
  );

  if (departments.length === 0) return <div>부서가 없습니다.</div>;

  return (
    <div className='pr-2 gap-2 grid grid-cols-1 lg:w-full w-[220px]'>
      {departments.map((row) => {
        return (
          <ResourceDataTableColumnFilterItem
            key={row.rowId}
            row={row}
            selectedDepartment={departmentSelected}
            onClick={handleRowSelection}
          />
        );
      })}
    </div>
  );
};
