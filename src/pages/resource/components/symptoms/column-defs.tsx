import { ResourceCoreSymptomSchema } from '@/global-schema/resource/symptom-core-schema';
import { createColumnHelper } from '@tanstack/react-table';

const columnHelper = createColumnHelper<ResourceCoreSymptomSchema>();

export const columnDef = [
  columnHelper.accessor('templateId', {
    id: 'templateId'
  }),
  columnHelper.accessor('department', {
    id: 'department'
  }),
  columnHelper.accessor('imgUrl', {
    id: 'imgUrl'
  }),

  columnHelper.accessor('synonymName', {
    id: 'synonymName'
  }),
  columnHelper.accessor('symptoms', {
    id: 'symptoms'
  }),
  columnHelper.accessor('classification', {
    id: 'classification'
  }),
  columnHelper.accessor('severity', {
    id: 'severity'
  })
];
