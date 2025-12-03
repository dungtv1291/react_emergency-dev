import { Button } from '@/components/ui/button';
import { Skeleton } from '@/components/ui/skeleton';
import {
  BedListPatientSchema,
  bedListPatientSchema
} from '@/domain/bed/schema/bedList-schema';
import {
  DraggableSchema,
  draggableSchema
} from '@/domain/bed/schema/draggable-schema';
import { GlobalDialogProps } from '@/global-state/types/global-dialog';
import { PatientPageBedGridManagement } from '@/pages/patient/components/draggable/patientPage-bed-grid-management';
import { useFetchPatientBedListQuery } from '../../../../domain/patient/state/query/use-fetch-patient-bed-list-query';
import { PatientPageDraggableList } from './patientPage-draggable-list';

export const PatientPageBedDndDialog = ({}: GlobalDialogProps) => {
  const { data, isLoading, isError, refetch } = useFetchPatientBedListQuery();

  if (isLoading) return <Skeleton className='h-40' />;
  if (isError)
    return (
      <Button onClick={() => refetch()}>에러가 발생했습니다. 재요청</Button>
    );
  const dataAsArray = data ? Array.from(data.values()) : [];
  const validatedItems =
    dataAsArray.map((item) => bedListPatientSchema.parse(item)) ?? [];
  const draggables =
    validatedItems
      .map(
        (item) =>
          draggableSchema.passthrough().parse(item) as DraggableSchema &
            BedListPatientSchema
      )
      .filter((item) => item.useAt === 'Y') ?? [];

  return (
    <PatientPageBedGridManagement bedList={validatedItems}>
      <PatientPageDraggableList draggables={draggables} />
    </PatientPageBedGridManagement>
  );
};
