import { ResourceCoreSymptomSchema } from '@/global-schema/resource/symptom-core-schema';
import { Row } from '@tanstack/react-table';
import { ResourceLeafRowCellBody } from './leaf-row-cell-body';
// import { ResourceLeafRowCellHead } from './leaf-row-cell-head';
import { ResourceLeafRowToolbar } from './leaf-row-toolbar';

interface ResourceLeafRowProps<TData> {
  row: Row<TData>;
}

export const ResourceLeafRow = <TData extends ResourceCoreSymptomSchema>({
  row
}: ResourceLeafRowProps<TData>) => {

  const hasAvailableTime =
  row.original.additionalInfo && Object.keys(row.original.additionalInfo).length > 0
  
  /**
   * @description 알림 메시지 타입
   * 자원가용 시간 추가, 수정 시 알림 메시지 타입
   */
  const alertMessage = {
    department: row.original.department,
    symptom: row.original.symptoms,
    classification: row.original.classification,
    severity: row.original.severity,
    imgUrl: row.original.imgUrl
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
      gap-3
      '>
      {/* <ResourceLeafRowCellHead
        classification={row.original.classification}
        severity={row.original.severity}
      /> */}
      <ResourceLeafRowToolbar
        mutateId={row.original.templateId}
        templateId={row.original.templateId}
        alertMessage={alertMessage}
      />

      {hasAvailableTime && (
        <ResourceLeafRowCellBody
          data={row.original}
          alertMessage={alertMessage}
        />
      )}
    </div>
  );
};
