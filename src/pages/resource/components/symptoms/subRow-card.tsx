import { ResourceCoreSymptomSchema } from '@/global-schema/resource/symptom-core-schema';
import { Row } from '@tanstack/react-table';
// import { ResourceSubRowCardBody } from './subRow-card-body';

import { cn } from '@/lib/utils';
import { ResourceSubRowCardHeader } from './subRow-card-header';
import { ResourceSubRowCardPannel } from './subRow-card-pannel';

interface ResourceSubRowCardProps<TData extends ResourceCoreSymptomSchema> {
  subRow: Row<TData>;
  handleSelectedRow: (row: Row<TData>) => void;
  availableTimes: Row<TData>[];
  isExpanded: boolean;
  isAvailable: boolean;
}

export const ResourceSubRowCard = <TData extends ResourceCoreSymptomSchema>({
  subRow,
  handleSelectedRow,
  availableTimes,
  isExpanded,
  isAvailable
}: ResourceSubRowCardProps<TData>) => {
  const head_symptom = subRow.original.symptoms;
  // const body_diagnosis = subRow.original.diagnosis;

  return (
    <ul
      onClick={() => handleSelectedRow(subRow)}
      className={cn(
        'rounded-lg',
        'dark:shadow-[inset_0px_3px_6px_#00000029,0px_3px_6px_#000000]',
        'dark:bg-[linear-gradient(180deg,_#FFFFFF0F_0%,_#FFFFFF08_100%)] dark:border dark:border-[#FFFFFF0A]',
        'flex flex-col justify-start p-3 py-5',
        isExpanded &&
        'outline outline-1 outline-offset-[-2px] dark:outline-white dark:text-[#F0F0F0]'
      )}>
      <ResourceSubRowCardHeader
        head_symptom={head_symptom}
        isAvailable={isAvailable}
      />
      {/* <div className='pt-2'>
        <ResourceSubRowCardBody body_diagnosis={body_diagnosis} />
      </div> */}

      <div className='pt-4'>
        <ResourceSubRowCardPannel availableTimes={availableTimes} />
      </div>
    </ul>
  );
};
