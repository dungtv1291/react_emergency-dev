import { cn } from '@/lib/utils';

import { ResponseBedListPatientSchema } from '@/domain/bed/schema/bedList-schema';
import { BedPageBedZoneSchema } from '@/domain/bed/schema/bedZone-schema';
import { calculateTotalGridSize } from '@/domain/bed/utils/draggable-utils';
import React from 'react';

interface BedPageAllRoomBedManagementProps {
  bedList: ResponseBedListPatientSchema;
  bedZoneList: BedPageBedZoneSchema[];
  className?: string;
  children: React.ReactNode;
}
export const BedPageAllRoomGridManagement = React.memo(
  ({
    bedList,
    bedZoneList,
    className,
    children
  }: BedPageAllRoomBedManagementProps) => {
    // // totalColumn의 갯수를 구한다.
    const { totalColumns, totalRows } = calculateTotalGridSize({
      bedZoneList,
      bedList
    });
    return (
      <ul
        className={cn(className, 'grid pb-2')}
        style={{
          gridTemplateColumns: `repeat(${totalColumns}, minmax(40px,55px))`,
          gridTemplateRows: `repeat(${totalRows}, minmax(20px,1fr))`,
          gap: '6px',
          gridAutoFlow: 'dense'
        }}>
        {children}
      </ul>
    );
  }
);
