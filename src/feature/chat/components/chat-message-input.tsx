import React from 'react';

import { Textarea } from '@/components/ui/textarea';
import { openGlobalDialog } from '@/global-state/store/use-global-dialog-store';
import { FileUploadDialog } from '../dialog/file-upload-dialog/file-upload-dialog';
import { useMutateSendFilesMessage } from '../hooks/use-mutate-send-files-message';

interface ChatMessageInputProps {
  message: string;
  setMessage: (message: string) => void;
  handleSendMessage: () => void;
  disabled?: boolean;
}
export const ChatMessageInput: React.FC<ChatMessageInputProps> = ({
  message,
  setMessage,
  handleSendMessage,
  disabled
}) => {
  const { onSend } = useMutateSendFilesMessage();
  const isComposing = React.useRef(false);
  const handlePaste = React.useCallback(
    (event: React.ClipboardEvent<HTMLTextAreaElement>) => {
      const files = event.clipboardData.files;
      if (files && files.length > 0) {
        event.preventDefault();
        openGlobalDialog(FileUploadDialog, {
          files: Array.from(files),
          onSend: (selectedFiles: File[]) => {
            onSend(selectedFiles);
          },
          dialogContentProps: {
            onInteractOutside: (e) => e.preventDefault(),
            className:
              'sm:max-w-[333px] [&>button]:hidden border border-[#777777] p-3 gap-1.5'
          }
        });
      }
    },
    [onSend]
  );

  return (
    <div className='flex-1 custom-scrollbar' id='chatInputForm'>
      <Textarea
        value={message}
        onPaste={handlePaste}
        onCompositionStart={() => {
          isComposing.current = true;
        }}
        onCompositionEnd={() => {
          isComposing.current = false;
        }}
        onChange={(e) => setMessage(e.target.value)}
        onKeyDown={(e) => {
          if (e.key === 'Enter' && !e.shiftKey && !isComposing.current) {
            handleSendMessage();
            e.preventDefault();
          }
        }}
        placeholder='메시지를 입력하세요'
        rows={1}
        className='w-full h-auto resize-none py-2 text-sm focus-visible:outline-none 
               focus-visible:ring-1 border-none'
        disabled={disabled}
      />
    </div>
  );
};
