import { openGlobalDialog } from '@/global-state/store/use-global-dialog-store';
import { cn } from '@/lib/utils';
import { FileIcon } from 'lucide-react';
import React from 'react';
import { FILE_TYPE } from '../const/const-chat-message';
import { FileViewerDialog } from '../dialog/file-viewer-dialog/file-viewer-dialog';
import { ChatFileInfo } from '../schema/chat-message-schema';
import { useChatRoomStore } from '../state/store/use-chat-room-store';
import { ChatFileOverlay } from './chat-file-overlay';

const MAX_VISIBLE_IMAGES = 4;

interface ChatFileGridProps {
  files: ChatFileInfo[];
  className?: string;
}

export const ChatFileGrid = ({ files, className }: ChatFileGridProps) => {
  const shouldShowOverlay = files.length > MAX_VISIBLE_IMAGES;
  const visibleFiles = shouldShowOverlay
    ? files.slice(0, MAX_VISIBLE_IMAGES)
    : files;
  const remainingCount = files.length - MAX_VISIBLE_IMAGES;
  const roomId = useChatRoomStore((state) => state.currentRoomId);

  const handleClickFile = React.useCallback(
    (file: ChatFileInfo) => {
      if (!roomId) return console.log('file preview roomId가 없습니다.');
      openGlobalDialog(FileViewerDialog, {
        roomId,
        selectedFileURLs: file,
        dialogContentProps: {
          className:
            'flex flex-col z-[52] [&>button]:w-6 [&>button]:h-6 [&>button]:top-2.5 [&>button]:right-3 overflow-auto h-fit max-w-6xl custom-scrollbar p-4 [&>button]:bg-[#CCCCCC] [&>button]:opacity-40 [&>button]:rounded-full [&>button]:text-black gap-0'
        }
      });
    },
    [roomId]
  );
  return (
    <div
      className={cn('flex gap-3', className)}
      onContextMenu={(e) => e.preventDefault()}>
      <div
        className={cn(
          files.length <= 3
            ? 'grid grid-cols-' + files.length // 이미지가 1~3장일 경우: 한 줄에 나란히 출력
            : 'grid grid-cols-2 grid-rows-2 gap-[2px]', // 이미지가 4장 이상일 경우: 2x2 정렬
          'cursor-pointer gap-[2px]'
        )}>
        {visibleFiles.map((file, index) => {
          if (file.fileType === FILE_TYPE.IMAGE) {
            return (
              <figure
                onClick={() => handleClickFile(file)}
                key={file.fileURL + '-image' + index}
                className='relative rounded-sm overflow-hidden drop-shadow-[0_2px_4px_rgba(0,0,0,0.6)] 
                hover:opacity-90 transition-opacity'>
                <img
                  src={file.fileURL}
                  alt={`File ${index + 1}`}
                  className={cn(
                    'w-52',
                    files.length > 1 && 'rounded-md',
                    files.length === 1 && 'object-contain bg-black',
                    files.length === 2 && 'object-cover h-28 border',
                    files.length >= 3 && 'object-cover h-24 border'
                  )}
                />
                {shouldShowOverlay && index === MAX_VISIBLE_IMAGES - 1 && (
                  <ChatFileOverlay
                    remainingCount={remainingCount}
                    onClick={() => handleClickFile(file)}
                  />
                )}
              </figure>
            );
          }
          if (file.fileType === FILE_TYPE.VIDEO) {
            return (
              <figure
                key={file.fileURL + '-video' + index}
                className='relative w-52 h-28 rounded-md overflow-hidden hover:opacity-100 transition-opacity group'
                onClick={() => handleClickFile(file)}>
                <video
                  src={file.fileURL}
                  className='rounded-md object-cover w-full h-full'
                />
                <img
                  src='/patient/images/play-button.png'
                  alt='play'
                  className='absolute inset-0 m-auto w-7 h-7 opacity-60 group-hover:opacity-100 transition-opacity pointer-events-none'
                />
              </figure>
            );
          }

          if (file.fileType === FILE_TYPE.FILE) {
            return (
              <div
                className='rounded-lg w-fit h-20 flex items-center'
                key={file.fileURL + '-file' + index}>
                <figure
                  className='rounded-md w-fit h-16'
                  onClick={() => handleClickFile(file)}>
                  <FileIcon className='h-full object-cover rounded-md w-full' />
                </figure>
              </div>
            );
          }
        })}
      </div>
    </div>
  );
};
