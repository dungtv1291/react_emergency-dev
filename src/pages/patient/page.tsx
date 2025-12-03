import { PatientVOSchema } from '@/domain/patient/schema/patientVO-schema';
import { ColumnDef } from '@tanstack/react-table';
import { PatientDataTable } from './components/data-table/data-table';
import { PatientPageToolbar } from './components/patient-page-toolbar';
import { usePatientTable } from './hook/use-patient-table';
import { PatientDashboardchema } from '@/domain/patient/schema/patient-dashboard-schema';

interface PatientPageProps<TData, TValue> {
  columns: ColumnDef<TData, TValue>[];
  data: TData[];
  dataDashboard: PatientDashboardchema | undefined;
}

export function PatientPage<
  TData extends PatientVOSchema,
  TValue extends keyof PatientVOSchema
>({ columns, data, dataDashboard }: PatientPageProps<TData, TValue>) {
  // 커스텀 훅을 사용하여 테이블 인스턴스 및 성능 측정기 생성
  const { table, handleFilterStart } = usePatientTable(columns, data);

  return (
    <div className='p-2 mt-10'>
      <PatientPageToolbar dataDashboard={dataDashboard} />
      {/* 테이블 인스턴스와 필터 시작 핸들러 전달 */}
      <PatientDataTable table={table} onFilterStart={handleFilterStart} />
    </div>
  );
}
