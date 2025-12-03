import { Button } from '@/components/ui/button';
import { openGlobalDialog } from '@/global-state/store/use-global-dialog-store';
import { FileVideo } from 'lucide-react';
import React from 'react';
import { FileUploadDialog } from '../dialog/file-upload-dialog/file-upload-dialog';
import { useMutateSendFilesMessage } from '../hooks/use-mutate-send-files-message';
/**
 * 
 * @returns Globals.fileUpload.Extensions.Images = .gif.jpg.jpeg.png
Globals.fileUpload.Extensions = .gif.jpg.jpeg.png.xls.xlsx.csv.mp4.pdf
 */
const ACCEPT_FILE_TYPE = '.mp4';
type Props = { disabled: boolean };
export const ChatVideoUpload: React.FC<Props> = ({ disabled }) => {
  const videoInputRef = React.useRef<HTMLInputElement | null>(null);
  const { onSend, isLoading: isSendingFiles } = useMutateSendFilesMessage();

  const handleClick = React.useCallback(() => {
    videoInputRef.current?.click();
  }, []);

  const handleFileChange = React.useCallback(
    (event: React.ChangeEvent<HTMLInputElement>) => {
      const files = event.target.files;
      if (files && files.length > 0) {
        openGlobalDialog(FileUploadDialog, {
          files: Array.from(files),
          onSend: (selectedFiles: File[]) => {
            onSend(selectedFiles);
          },
          dialogContentProps: {
            className:
              'sm:max-w-[333px] [&>button]:hidden border border-[#777777] p-3 gap-1.5'
          }
        });
      }
      // 파일 선택 초기화
      if (videoInputRef.current) {
        videoInputRef.current.value = '';
      }
    },
    []
  );

  const isDisabled = disabled || isSendingFiles;

  return (
    <Button
      variant='ghost'
      size='icon'
      onClick={handleClick}
      disabled={isDisabled}
      className='w-8 border-none bg-transparent hover:bg-transparent'>
      <input
        type='file'
        accept={ACCEPT_FILE_TYPE}
        className='hidden'
        ref={videoInputRef}
        onChange={handleFileChange}
      />
      <FileVideo className='w-5 h-5' />
    </Button>
  );
};
