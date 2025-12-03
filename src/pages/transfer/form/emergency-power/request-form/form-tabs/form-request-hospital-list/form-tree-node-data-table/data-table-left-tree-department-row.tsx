import { DiseaseAvailableCoreSchema } from '@/global-schema/resource/disease-available-schema';
import { cn } from '@/lib/utils';

import { flexRender, Row } from '@tanstack/react-table';

interface LeftTreeDepartmentRowProps<T extends DiseaseAvailableCoreSchema> {
  row: Row<T>;
}

export const LeftTreeDepartmentRow = <T extends DiseaseAvailableCoreSchema>({
  row
}: LeftTreeDepartmentRowProps<T>) => {
  const matchingCell = row
    .getVisibleCells()
    .find((cell) => cell.column.id === row.groupingColumnId);

  if (!matchingCell) return null;

  return (
    <div
      className={cn(
        'flex items-center text-sm whitespace-nowrap pl-2',
        // depth === 0 일 때는 pl-2,
        'pl-2',
        'w-56'
      )}>
      <div className=''>
        {matchingCell &&
          flexRender(
            matchingCell.column.columnDef.cell,
            matchingCell.getContext()
          )}
      </div>
    </div>
  );
};
