import { Button } from '@/components/ui/button';
import { X } from 'lucide-react';

interface FileDisplayVideoItemProps {
  file: File;
  onRemove?: (file: File) => void;
}

export const FileDisplayVideoItem = ({
  file,
  onRemove
}: FileDisplayVideoItemProps) => {
  const videoUrl = URL.createObjectURL(file);

  return (
    <div className='flex items-center gap-2 justify-between p-1 w-full'>
      <div className='flex items-center gap-4 w-full'>
        <div className='flex-shrink-0 w-16 h-14 flex items-center rounded-md overflow-hidden justify-center bg-gray-100 '>
          <video
            src={videoUrl}
            className='w-full h-full object-cover'
            controls={false}
            muted
            preload='metadata'
            onLoadedData={(e) =>
              URL.revokeObjectURL((e.target as HTMLVideoElement).src)
            }
          />
        </div>
        <div className='text-xs flex-1 flex flex-col gap-1 justify-between'>
          <span
            className='flex-1 max-w-[170px] break-all overflow-hidden truncate align-middle'
            title={file.name}
          >
            {file.name}
          </span>
          <span className='text-xs text-muted-foreground'>
            {(file.size / 1024).toFixed(0)}KB
          </span>
        </div>
      </div>
      {onRemove && (
        <Button
          variant='ghost'
          size='icon'
          className='flex-shrink-0 rounded-full [&_svg]:size-3 bg-[#5b5a5a] w-5 h-5 flex items-center text-center text-md'
          // 버튼 클릭이벤트 시 focusable이 sheet로 가서 sheet가 닫히기 때문에 기본 동작 방지
          onMouseDown={(e) => e.preventDefault()}
          onClick={() => onRemove(file)}>
          <X />
        </Button>
      )}
    </div>
  );
};
