import { DiseaseAvailableCoreSchema } from '@/global-schema/resource/disease-available-schema';
import { cn } from '@/lib/utils';
import { flexRender, Row } from '@tanstack/react-table';

interface LeftTreeDiagnosisRowProps<T extends DiseaseAvailableCoreSchema> {
  row: Row<T>;
}

export const LeftTreeDiagnosisRow = <T extends DiseaseAvailableCoreSchema>({
  row
}: LeftTreeDiagnosisRowProps<T>) => {
  const matchingCell = row
    .getVisibleCells()
    .find((cell) => cell.column.id === row.groupingColumnId);

  if (!matchingCell) return null;
  return (
    <div className='ml-3'>
      <div
        className={cn(
          'flex items-center gap-2 text-sm whitespace-nowrap pl-2',
          // depth === 1 일 때는 pl-5,
          'border-l border-[#575757]'
        )}>
        {matchingCell &&
          flexRender(
            matchingCell.column.columnDef.cell,
            matchingCell.getContext()
          )}
      </div>
    </div>
  );
};
