import { Button } from '@/components/ui/button';
import { X } from 'lucide-react';

interface FileDisplayImageItemProps {
  file: File;
  onRemove?: (file: File) => void;
}

export const FileDisplayImageItem = ({
  file,
  onRemove
}: FileDisplayImageItemProps) => {
  const imageUrl = URL.createObjectURL(file);
  return (
    <div className='flex items-center justify-between p-[2px]'>
      <div className='flex items-center gap-3'>
        <div className='w-11 flex-shrink-0 h-9 p-1 border border-[#575757] flex items-center overflow-hidden rounded-md'>
          <img
            src={imageUrl}
            alt={file.name}
            className='w-full h-full aspect-square object-cover'
            onLoad={(e) =>
              URL.revokeObjectURL((e.target as HTMLImageElement).src)
            }
          />
        </div>
        <div className='text-sm flex flex-col justify-between w-full'>
          <span className='inline-block max-w-[190px] truncate'>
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
          className='flex-shrink-0 rounded-full [&_svg]:size-3  bg-[#5b5a5a] w-5 h-5 flex items-center text-center text-md'
          // 버튼 클릭이벤트 시 focusable이 sheet로 가서 sheet가 닫히기 때문에 기본 동작 방지
          onMouseDown={(e) => e.preventDefault()}
          onClick={() => onRemove(file)}>
          <X />
        </Button>
      )}
    </div>
  );
};
