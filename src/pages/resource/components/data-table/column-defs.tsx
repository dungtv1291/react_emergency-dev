import { ResourceCoreDiseaseSchema } from '@/global-schema/resource/disease-core-schema';
import { createColumnHelper } from '@tanstack/react-table';

const columnHelper = createColumnHelper<ResourceCoreDiseaseSchema>();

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
  columnHelper.accessor('diagnosis', {
    id: 'diagnosis'
  }),
  columnHelper.accessor('classification', {
    id: 'classification'
  }),
  columnHelper.accessor('severity', {
    id: 'severity'
  })
];
