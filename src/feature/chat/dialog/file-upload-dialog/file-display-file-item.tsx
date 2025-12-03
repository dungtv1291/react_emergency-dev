import { Button } from '@/components/ui/button';
import { FileCheck, X } from 'lucide-react';

interface FileDisplayFileItemProps {
  file: File;
  onRemove?: (file: File) => void;
}

export const FileDisplayFileItem = ({
  file,
  onRemove
}: FileDisplayFileItemProps) => {
  return (
    <div className='flex items-center justify-between p-1'>
      <div className='flex items-center gap-3'>
        <div className='p-1 w-11 h-9 border border-[#575757] flex items-start justify-start overflow-hidden'>
          <FileCheck className='max-w-full h-full object-fill' />
        </div>
        <div className='text-xs flex flex-col w-full justify-between'>
          <span className='inline-block max-w-[210px] truncate'>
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
