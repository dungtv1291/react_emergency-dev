import { DiseaseAvailableCoreSchema } from '@/global-schema/resource/disease-available-schema';
import { cn } from '@/lib/utils';
import { flexRender, Row } from '@tanstack/react-table';

interface RightTreeSeverityRowProps<T extends DiseaseAvailableCoreSchema> {
  row: Row<T>;
}
// depth 4
export const RightTreeSeverityRow = <T extends DiseaseAvailableCoreSchema>({
  row
}: RightTreeSeverityRowProps<T>) => {
  const matchingCell = row
    .getVisibleCells()
    .find((cell) => cell.column.id === row.groupingColumnId);

  if (!matchingCell) return null;

  return (
    <div
      className={cn(
        'flex items-center cursor-pointer py-1 hover:bg-muted transition-all',
        'pl-1.5',
        'ml-3.5',
        'border-l border-[#575757]'
      )}>
      {matchingCell &&
        flexRender(
          matchingCell.column.columnDef.cell,
          matchingCell.getContext()
        )}
    </div>
  );
};
