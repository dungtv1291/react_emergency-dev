import { Skeleton } from '@/components/ui/skeleton';

export const ChatFileUploadSkeleton = () => {
  return (
    <div className='flex flex-col ml-auto relative'>
      <div className='grid grid-cols-2 items-center justify-end rounded-md gap-1'>
        <Skeleton className='h-20 w-20 rounded-md bg-gray-200' />
        <Skeleton className='h-20 w-20 rounded-md bg-gray-200' />
        <Skeleton className='h-20 w-20 rounded-md bg-gray-200' />
        <Skeleton className='h-20 w-20 rounded-md bg-gray-200' />
      </div>
      <span className='text-sm text-muted-foreground self-end'>
        업로드 중...
      </span>
    </div>
  );
};
