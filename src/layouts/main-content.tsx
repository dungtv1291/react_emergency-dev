import { DataTableSkeleton } from '@/components/@global/global-data-table-skeleton';
import { FilteredMenu } from '@/routes/types';

import { Outlet } from 'react-router-dom';

interface MainContentProps {
  isLoading: boolean;
  error: unknown;
  headMenus: FilteredMenu[] | null;
}

export const MainContent = ({
  isLoading,
  error,
  headMenus
}: MainContentProps) => {
  if (isLoading) {
    return <DataTableSkeleton columnCount={10} />;
  }

  if (error) {
    return (
      <div className='h-screen w-full flex flex-col justify-center items-center text-red-500'>
        <p className='text-lg font-medium'>
          서버로 부터 데이터를 불러오는 중 오류가 발생했습니다.
        </p>
        <p className='text-sm mt-2'>
          {error instanceof Error ? error.message : '알 수 없는 오류'}
        </p>
      </div>
    );
  }

  if (!headMenus || headMenus.length === 0) {
    return (
      <div className='h-screen w-full flex flex-col justify-center items-center'>
        <p className='text-lg font-medium'>접근 가능한 메뉴가 없습니다.</p>
      </div>
    );
  }

  return <Outlet />;
};
