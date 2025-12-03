import { ResourceCoreDiseaseSchema } from '@/global-schema/resource/disease-core-schema';
import { Row } from '@tanstack/react-table';
import { ResourceSubRowCardBody } from './subRow-card-body';

import { cn } from '@/lib/utils';
import { ResourceSubRowCardHeader } from './subRow-card-header';
import { ResourceSubRowCardPannel } from './subRow-card-pannel';

interface ResourceSubRowCardProps<TData extends ResourceCoreDiseaseSchema> {
  subRow: Row<TData>;
  handleSelectedRow: (row: Row<TData>) => void;
  availableTimes: Row<TData>[];
  isExpanded: boolean;
  isAvailable: boolean;
}

export const ResourceSubRowCard = <TData extends ResourceCoreDiseaseSchema>({
  subRow,
  handleSelectedRow,
  availableTimes,
  isExpanded,
  isAvailable
}: ResourceSubRowCardProps<TData>) => {
  const head_department = subRow.original.department;
  const body_diagnosis = subRow.original.diagnosis;

  return (
    <ul
      onClick={() => handleSelectedRow(subRow)}
      className={cn(
        'rounded-lg',
        'dark:shadow-[inset_0px_3px_6px_#00000029,0px_3px_6px_#000000]',
        'dark:bg-[linear-gradient(180deg,_#FFFFFF0F_0%,_#FFFFFF08_100%)] dark:border dark:border-[#FFFFFF0A]',
        'pt-2',
        'flex flex-col justify-start p-3',
        isExpanded &&
        'outline outline-1 outline-offset-[-2px] dark:outline-white dark:text-[#F0F0F0]'
      )}>
      <ResourceSubRowCardHeader
        head_department={head_department}
        isAvailable={isAvailable}
      />
      <ResourceSubRowCardBody body_diagnosis={body_diagnosis} />
      <ResourceSubRowCardPannel availableTimes={availableTimes} />
    </ul>
  );
};
