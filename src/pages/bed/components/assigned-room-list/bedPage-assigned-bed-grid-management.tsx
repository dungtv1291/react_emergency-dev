import { BedListPatientSchema } from '@/domain/bed/schema/bedList-schema';
import { DraggableSchema } from '@/domain/bed/schema/draggable-schema';
import { cn } from '@/lib/utils';

interface BedPageAssignedRoomGridManagementProps
  extends React.HTMLAttributes<HTMLUListElement> {
  children: React.ReactNode;
  bedList: (BedListPatientSchema & DraggableSchema)[];
}

export const BedPageAssignedRoomGridManagement = ({
  children,
  bedList,
  className,
  ...props
}: BedPageAssignedRoomGridManagementProps) => {
  return (
    <ul
      {...props}
      className={cn('relative gap-2 grid', className)}
      style={{
        gridTemplateColumns: `repeat(${Math.min(bedList.length, 8)}, 100px)`,
        gridTemplateRows: 'repeat(2, 1fr)'
      }}>
      {children}
    </ul>
  );
};
