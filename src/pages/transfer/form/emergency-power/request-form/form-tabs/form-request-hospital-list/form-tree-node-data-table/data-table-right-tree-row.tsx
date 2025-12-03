import { DiseaseAvailableCoreSchema } from '@/global-schema/resource/disease-available-schema';
import { Row } from '@tanstack/react-table';
import { RightTreeClassificationRow } from './data-table-right-tree-classification-row';
import { RightTreeSeverityRow } from './data-table-right-tree-severity-row';

interface RightTreeRowProps<T extends DiseaseAvailableCoreSchema> {
  row: Row<T>;
}

export const RightTreeRow = <T extends DiseaseAvailableCoreSchema>({
  row
}: RightTreeRowProps<T>) => {
  const groupingColumnId = row.groupingColumnId;

  if (groupingColumnId === 'classification') {
    return <RightTreeClassificationRow row={row} />;
  }

  if (groupingColumnId === 'severity') {
    return <RightTreeSeverityRow<T> row={row} />;
  }

  return null;
};
