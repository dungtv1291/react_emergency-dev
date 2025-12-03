import { ResourceCoreDiseaseSchema } from '@/global-schema/resource/disease-core-schema';
import { Row, Table } from '@tanstack/react-table';
import { ResourceDataTableColumnFilterList } from './column-filter-list';
import { ResourceLeafRows } from './leaf-rows';
import { ResourceSubRowList } from './subRow-card-list';

interface DataResourceTableProps<TData> {
  rows: Row<TData>[];
  table: Table<TData>;
}

export const DataResourceTable = <TData extends ResourceCoreDiseaseSchema>({
  table,
  rows
}: DataResourceTableProps<TData>) => {
  const subRows = rows
    ?.filter((row) => row.getIsSelected())
    .map((row) => row.subRows)
    .flat();

  const leafRows = subRows
    ?.filter((row) => row.getIsExpanded())
    .map((row) => row.subRows)
    .flat();

    
  return (
    <div
      className=
      'grid gap-3 grid-cols-[0.8fr_1fr_2fr]'>

      {/* 왼쪽 사이드바: Department 목록 */}
      {/* <div className='h-[calc(100dvh-11.5rem)]
        overflow-auto scrollbar-stable min-w-[240px] lg:w-full'> */}
      <div className='h-[calc(100dvh-10rem)]
        overflow-auto scrollbar-stable min-w-[240px] lg:w-full'>
        <ResourceDataTableColumnFilterList table={table} rows={rows} />
      </div>
      {/* <div
        className='h-[calc(100dvh-11.5rem)]
        overflow-auto scrollbar-stable min-w-[260px] lg:w-full'> */}
      <div
        className='h-[calc(100dvh-10rem)]
        overflow-auto scrollbar-stable min-w-[260px] lg:w-full'>
        <ResourceSubRowList table={table} rows={subRows} />
      </div>

      {/* <div className='h-[calc(100dvh-11.5rem)] overflow-auto space-y-2 mt-1 scrollbar-stable'> */}
      <div className='h-[calc(100dvh-10rem)] overflow-auto space-y-2 mt-1 scrollbar-stable'>
        <ResourceLeafRows rows={leafRows} />
      </div>
    </div>
  );
};
