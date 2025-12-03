import { ScrollArea } from '@/components/ui/scroll-area';
import { SidebarGroupLabel, SidebarSeparator } from '@/components/ui/sidebar';
import { Skeleton } from '@/components/ui/skeleton';

interface SidebarMenuSkeletonProps {
  itemCount?: number;
  showTitle?: boolean;
  titleText?: string;
}

export const SidebarMenuSkeleton = ({
  itemCount = 5,
  showTitle = true,
  titleText = '로딩 중...'
}: SidebarMenuSkeletonProps) => {
  return (
    <ScrollArea>
      {showTitle && (
        <SidebarGroupLabel className='text-xl mb-4'>
          {titleText}
        </SidebarGroupLabel>
      )}

      {Array.from({ length: itemCount }).map((_, index) => (
        <div key={index}>
          <div className='flex items-center justify-between p-2 rounded-lg'>
            {/* 프로필 이미지 스켈레톤 */}
            <Skeleton className='h-10 w-10 rounded-full' />

            <div className='flex-1 min-w-0 ml-3'>
              <div className='flex items-center justify-between'>
                {/* 방 제목 스켈레톤 */}
                <Skeleton className='h-4 w-24' />
                {/* 시간 스켈레톤 */}
                <Skeleton className='h-3 w-10' />
              </div>
              <div className='flex items-center justify-between mt-1'>
                {/* 마지막 메시지 스켈레톤 */}
                <Skeleton className='h-3 w-32 mt-2' />
                {/* 가끔 뱃지 표시 */}
                {Math.random() > 0.5 && (
                  <Skeleton className='h-5 w-5 rounded-full' />
                )}
              </div>
            </div>
          </div>
          <SidebarSeparator className='my-2' />
        </div>
      ))}
    </ScrollArea>
  );
};
