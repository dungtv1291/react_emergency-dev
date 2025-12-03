import { ResponseHospitalOperationHoursSchema } from '@/domain/hospital/schema/hospital-operation-hours';
import { Table } from '@tanstack/react-table';
import { HospitalOperationTime } from '../hospital-operation-time';
import { DataResourceTableGlobalFilter } from './data-resource-table-filter';
import { ResourceDiseaseDownload } from '@/domain/resource/state/query/options/fetch-resource-disease-download';

interface DataResourceTableToolBarProps<TData> {
  table: Table<TData>;
  isLoading: boolean;
  error: Error | null;
  hospitalOperationData: ResponseHospitalOperationHoursSchema;
}

export const DataResourceTableToolBar = <TData,>({
  table,
  error,
  isLoading,
  hospitalOperationData
}: DataResourceTableToolBarProps<TData>) => {
  const handleDownloadClick = async () => {
    const url = await ResourceDiseaseDownload()
    const a = document.createElement('a');
    a.href = url as string;
    a.setAttribute('download', 'download');
    a.click();
    a.remove();

  };
  return (
    <div className='flex justify-between my-3 rounded-md dark:bg-[#3C3C40] dark:border-[#4D4D4D] p-3 text-sm'>
      <HospitalOperationTime
        error={error}
        isLoading={isLoading}
        hospitalOperationData={hospitalOperationData}
      />
      <div className='flex items-center gap-4'>
        <DataResourceTableGlobalFilter table={table} />

        <div className='flex items-center '>
          <span className='text-[14px] text-[#8B8B8B] mr-2'>다운로드</span>
          <button
            onClick={handleDownloadClick}
            className='bg-[#B3261E] p-1 rounded-sm text-white size-7 cursor-pointer hover:bg-[#8B1E1E] transition-colors'>
            <img src='/patient/images/ico_down-to-bracket.png' alt='download' />
          </button>
        </div>
      </div>
    </div>
  );
};
