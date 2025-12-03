import { DiseaseAvailableCoreSchema } from '@/global-schema/resource/disease-available-schema';
import { Row } from '@tanstack/react-table';
import { LeftTreeDepartmentRow } from './data-table-left-tree-department-row';
import { LeftTreeDiagnosisRow } from './data-table-left-tree-diagnosis-row';

interface LeftTreeRowProps<T extends DiseaseAvailableCoreSchema> {
  row: Row<T>;
}

export const LeftTreeRow = <T extends DiseaseAvailableCoreSchema>({
  row
}: LeftTreeRowProps<T>) => {
  const groupingColumnId = row.groupingColumnId;

  if (groupingColumnId === 'department') {
    return <LeftTreeDepartmentRow<T> row={row} />;
  }

  if (groupingColumnId === 'diagnosis') {
    return <LeftTreeDiagnosisRow<T> row={row} />;
  }

  return null;
};
