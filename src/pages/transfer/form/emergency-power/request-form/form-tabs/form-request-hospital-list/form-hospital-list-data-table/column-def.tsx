import { ResponseGlobalHospitalListSchema } from '@/global-schema/global-comm-list/global-hospital-schema';
import { createColumnHelper } from '@tanstack/react-table';

const columnHelper =
  createColumnHelper<
    ResponseGlobalHospitalListSchema['emergencyHospitalList']
  >();

export const hospitalListColumnDef = [
  columnHelper.accessor('hospitalTypeCodeName', {
    id: 'hospitalTypeCodeName'
  }),
  columnHelper.accessor('hospitalName', {
    id: 'hospitalName'
  }),
  columnHelper.accessor('hospitalId', {
    id: 'hospitalId'
  })
];
