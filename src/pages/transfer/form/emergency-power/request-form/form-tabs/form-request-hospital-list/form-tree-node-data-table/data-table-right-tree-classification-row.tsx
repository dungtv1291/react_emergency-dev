import { DiseaseAvailableCoreSchema } from '@/global-schema/resource/disease-available-schema';
import { cn } from '@/lib/utils';
import { flexRender, Row } from '@tanstack/react-table';
import React from 'react';

interface RightTreeClassificationRowProps<
  T extends DiseaseAvailableCoreSchema
> {
  row: Row<T>;
}
// depth 3
export const RightTreeClassificationRow = <
  T extends DiseaseAvailableCoreSchema
>({
  row
}: RightTreeClassificationRowProps<T>) => {
  const matchingCell = row
    .getVisibleCells()
    .find((cell) => cell.column.id === row.groupingColumnId);

  const isExpanded = row.getIsExpanded();

  const value = row.getValue<string | undefined>(row.groupingColumnId!);
  /**
   * value값이 없을 경우 다음 depth가 열려야 하므로
   */
  React.useEffect(() => {
    if (!value && !isExpanded) {
      row.toggleExpanded();
    }
  }, [value, isExpanded, row]);

  if (!value) return null;
  return (
    <div
      className={cn(
        'flex items-center cursor-pointer py-1 px-2 hover:bg-muted transition-all pl-2'
      )}>
      {matchingCell &&
        flexRender(
          matchingCell.column.columnDef.cell,
          matchingCell.getContext()
        )}
    </div>
  );
};
