import { cn } from '@/lib/utils';
import { ResponseBedListPatientSchema } from '../../../../domain/bed/schema/bedList-schema';
import { validatedColRow } from '../../../../domain/bed/schema/draggable-schema';

interface BedManagementProps {
  bedList: ResponseBedListPatientSchema;
  children?: React.ReactNode;
  className?: string;
}

export const PatientPageBedGridManagement = ({
  bedList,
  className,
  children
}: BedManagementProps) => {
  const validatedBedList = bedList.map((bed) =>
    validatedColRow.passthrough().parse(bed)
  );
  const totalColumns = Math.max(
    0,
    ...validatedBedList.map((bed) => bed.colIndex + bed.colSpan)
  );

  return (
    <ul
      className={cn('grid max-w-fit', className)}
      style={{
        gridTemplateColumns: `repeat(${totalColumns}, minmax(28px, 1fr))`,
        gridTemplateRows: `repeat(auto-fit, 1fr)`,
        gap: '6px',
        gridAutoFlow: 'dense'
      }}>
      {children}
    </ul>
  );
};
