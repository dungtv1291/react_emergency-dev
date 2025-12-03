import { DiseaseAvailableCoreSchema } from '@/global-schema/resource/disease-available-schema';
import { cn } from '@/lib/utils';
import { flexRender, Row } from '@tanstack/react-table';

interface HospitalCardProps<T extends DiseaseAvailableCoreSchema> {
  rows: Row<T>[];
}

export const HospitalCard = <T extends DiseaseAvailableCoreSchema>({
  rows
}: HospitalCardProps<T>) => {
  const matchingCell = rows.map((row) =>
    row
      .getVisibleCells()
      .find((cell) => cell.column.id === row.groupingColumnId)
  );

  return (
    <div
      className={cn(
        'flex flex-wrap items-start gap-2',
        'whitespace-nowrap',
        'text-sm',
        'dark:bg-[#252526] dark:shadow-[inset_0px_2px_3px_#00000029, 0px_0px_2px_#FFFFFF14] rounded-md',
        'h-32',
        'overflow-y-auto',
        'mt-3',
        'p-3'
      )}>
      {matchingCell
        ?.sort((a, b) => {
          const valueA = Number(a?.row?.original?.hospitalTypeCodeId || 0);
          const valueB = Number(b?.row?.original?.hospitalTypeCodeId || 0);
          return valueA - valueB;
        })
        ?.map((cell) => {
          if (!cell) return null;
          return flexRender(cell?.column.columnDef.cell, cell?.getContext());
        })}
    </div>
  );
};
