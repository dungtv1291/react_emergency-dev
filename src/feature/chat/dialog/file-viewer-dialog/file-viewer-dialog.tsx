import {
  Carousel,
  CarouselMainContainer,
  CarouselNext,
  CarouselPrevious,
  CarouselThumbsContainer,
  SliderMainItem,
  SliderThumbItem
} from '@/components/extend-carousel/carousel';
import { GlobalDialogProps } from '@/global-state/types/global-dialog';
import { cn } from '@/lib/utils';
import { FileIcon } from 'lucide-react';
import { FILE_TYPE } from '../../const/const-chat-message';
import { ChatFileInfo } from '../../schema/chat-message-schema';
import { useChatMessageStore } from '../../state/store/use-chat-message-store';

interface FileViewerDialogProps extends GlobalDialogProps {
  roomId: string;
  selectedFileURLs: ChatFileInfo;
}
export const FileViewerDialog = ({
  roomId,
  selectedFileURLs
}: FileViewerDialogProps) => {
  const fileURLs = useChatMessageStore(
    (state) => state.messageMap[roomId]?.fileURLs || []
  ).filter(
    (f) => f.fileType === FILE_TYPE.IMAGE || f.fileType === FILE_TYPE.VIDEO
  );

  const selectedIndex = fileURLs.findIndex(
    (f) => f.fileURL === selectedFileURLs.fileURL
  );
  const initialIndex = selectedIndex !== -1 ? selectedIndex : 0;
  return (
    <Carousel
      autoFocus={false}
      className='relative my-3.5 mb-2.5 px-7'
      onContextMenu={(e) => e.preventDefault()}
      carouselOptions={{ loop: false, startIndex: initialIndex }}>
      <CarouselNext className='top-[45%] -right-3.5 -translate-y-1/2 w-10 h-10 hover:bg-[#555454]' />
      <CarouselPrevious className='top-[45%] -left-3.5 -translate-y-1/2 w-10 h-10 hover:bg-[#555454]' />
      <CarouselMainContainer>
        {fileURLs.map((file, index) => (
          <SliderMainItem
            key={file.fileURL + file.fileName + file.fileType + index}
            className='flex justify-center items-center h-[75dvh]'>
            {file.fileType === FILE_TYPE.IMAGE && (
              <picture className='h-full w-full flex items-center justify-center'>
                <source type='image/webp' />
                <img
                  src={file.fileURL}
                  alt={file.fileName}
                  className={cn(
                    'object-contain transition-transform duration-200 max-h-full max-w-full'
                  )}
                />
              </picture>
            )}
            {file.fileType === FILE_TYPE.VIDEO && (
              <video
                controls
                controlsList='nodownload'
                disablePictureInPicture
                className='w-full h-full aspect-video object-contain'>
                <source src={file.fileURL} type='video/mp4' />
                <source src={file.fileURL} type='video/webm' />
                비디오를 재생할 수 없습니다.
              </video>
            )}
            {/* {file.fileType === FILE_TYPE.FILE && (
              <div
                onContextMenu={(e) => e.preventDefault()}
                className='w-full h-full relative'>
                <iframe
                  src={`${file.fileURL}#toolbar=0`}
                  title={file.fileName}
                  className='w-full h-full border-none rounded-md'
                />
              </div>
            )} */}
          </SliderMainItem>
        ))}
      </CarouselMainContainer>
      <CarouselThumbsContainer className='space-x-1'>
        {fileURLs.map((file, index) => (
          <SliderThumbItem
            key={file.fileURL + file.fileName + file.fileType + index}
            index={index}
            className='flex justify-center items-center max-h-[13vh] rounded-md basis-1/7'>
            {file.fileType === FILE_TYPE.IMAGE && (
              <img
                src={file.fileURL}
                alt={file.fileName}
                className='w-full h-full'
              />
            )}
            {file.fileType === FILE_TYPE.VIDEO && (
              <div className='relative w-full h-full hover:opacity-100 transition-opacity group'>
                <video
                  src={file.fileURL}
                  className='w-full h-full object-cover'
                />
                <img
                  src='/patient/images/play-button.png'
                  alt='play'
                  className='absolute inset-0 m-auto w-7 h-7 opacity-60 group-hover:opacity-100 transition-opacity pointer-events-none'
                />
              </div>
            )}
            {file.fileType === FILE_TYPE.FILE && (
              <div className='w-full h-full flex items-center justify-center'>
                <FileIcon className='w-10 h-10' />
              </div>
            )}
          </SliderThumbItem>
        ))}
      </CarouselThumbsContainer>
    </Carousel>
  );
};
