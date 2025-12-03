import { ResourceCoreDiseaseSchema } from '@/global-schema/resource/disease-core-schema';
import { Row } from '@tanstack/react-table';
import { ResourceLeafRowCellBody } from './leaf-row-cell-body';
import { ResourceLeafRowCellHead } from './leaf-row-cell-head';
import { ResourceLeafRowToolbar } from './leaf-row-toolbar';

interface ResourceLeafRowProps<TData> {
  rowMild: Row<TData>;
  rowSevere: Row<TData>;
}

export const ResourceLeafRow = <TData extends ResourceCoreDiseaseSchema>({
  rowMild,
  rowSevere
}: ResourceLeafRowProps<TData>) => {
  const hasAvailableTime1 =
    rowMild.original.severeDiseaseAvailable.allTimeList.length > 0 ||
    rowMild.original.severeDiseaseAvailable.regularTimeList.length > 0 ||
    rowMild.original.severeDiseaseAvailable.irregularTimeList.length > 0;

  const hasAvailableTime2 =
    rowSevere.original.severeDiseaseAvailable.allTimeList.length > 0 ||
    rowSevere.original.severeDiseaseAvailable.regularTimeList.length > 0 ||
    rowSevere.original.severeDiseaseAvailable.irregularTimeList.length > 0;

  /**
   * @description 알림 메시지 타입
   * 자원가용 시간 추가, 수정 시 알림 메시지 타입
   */
  const alertMessage = {
    department: rowMild.original.department,
    diagnosis: rowMild.original.diagnosis,
    classification: rowMild.original.classification,
    severity: rowMild.original.severity,
    imgUrl: rowMild.original.imgUrl
  };
  return (
    <div
      className='
      rounded-lg 
      dark:shadow-[inset_0px_3px_6px_#00000029,0px_3px_6px_#000000] 
      dark:bg-[linear-gradient(180deg,_#FFFFFF0F_0%,_#FFFFFF08_100%)] dark:border dark:border-[#FFFFFF0A] 
      flex
      flex-col
      justify-start
      p-5
      w-[calc(100%-8px)]
      '>
      <ResourceLeafRowCellHead
        classification={rowMild.original.classification}
      />
      <ResourceLeafRowToolbar
        mutateId={rowMild.original.templateId}
        templateId={rowMild.original.templateId}
        alertMessage={alertMessage}
      />
      {hasAvailableTime1 && (
        <ResourceLeafRowCellBody
          data={rowMild.original}
          alertMessage={alertMessage}
        />
      )}
      {hasAvailableTime1 && hasAvailableTime2 && <hr className='border-b border-[#7676763b] my-3' />}
      {hasAvailableTime2 && (
        <ResourceLeafRowCellBody
          data={rowSevere.original}
          alertMessage={alertMessage}
        />
      )}
    </div>
  );
};
