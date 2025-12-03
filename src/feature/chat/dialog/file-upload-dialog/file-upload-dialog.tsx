import { Button } from '@/components/ui/button';
import {
  DialogFooter,
  DialogHeader,
  DialogTitle
} from '@/components/ui/dialog';
import { ScrollArea } from '@/components/ui/scroll-area';
import {
  chatFileFormSchema,
  ChatFileFormValues
} from '@/feature/chat/schema/chat-file-schema';
import { closeGlobalDialog } from '@/global-state/store/use-global-dialog-store';
import { GlobalDialogProps } from '@/global-state/types/global-dialog';
import { zodResolver } from '@hookform/resolvers/zod';
import { nanoid } from 'nanoid';
import React from 'react';
import { useFieldArray, useForm } from 'react-hook-form';
import { FileDisplayFileItem } from './file-display-file-item';
import { FileDisplayImageItem } from './file-display-image-item';
import { FileDisplayVideoItem } from './file-display-video-item';

interface FileUploadDialogProps extends GlobalDialogProps {
  files: File[];
  onSend: (files: File[]) => void;
}

export const FileUploadDialog: React.FC<FileUploadDialogProps> = ({
  id: dialogId,
  files: initialFiles,
  onSend
}) => {
  const {
    control,
    handleSubmit,
    formState: { errors },
    setValue
  } = useForm<ChatFileFormValues>({
    resolver: zodResolver(chatFileFormSchema),
    defaultValues: {
      files: initialFiles.map((file) => ({
        file,
        id: nanoid()
      }))
    }
  });

  const { fields, remove } = useFieldArray<ChatFileFormValues>({
    control,
    name: 'files'
  });

  React.useEffect(() => {
    setValue(
      'files',
      initialFiles.map((file) => ({
        file,
        id: nanoid()
      })),
      { shouldValidate: true }
    );
  }, [initialFiles, setValue]);

  const handleRemoveFile = (fileToRemove: File) => {
    const indexToRemove = fields.findIndex(
      (field) => field.file === fileToRemove
    );
    if (indexToRemove !== -1) {
      remove(indexToRemove);
    }
  };

  const handleSend = (data: ChatFileFormValues) => {
    onSend(data.files.map((file) => file.file));
    closeGlobalDialog(dialogId);
  };

  const imageFiles = fields.filter((field) =>
    field.file.type.startsWith('image/')
  );
  const videoFiles = fields.filter((field) =>
    field.file.type.startsWith('video/')
  );

  const otherFiles = fields.filter(
    (field) =>
      !field.file.type.startsWith('image/') &&
      !field.file.type.startsWith('video/')
  );

  return (
    <>
      <DialogHeader className='w-full flex justify-center'>
        <DialogTitle className='self-center text-md font-extrabold pt-1'>
          파일 전송
        </DialogTitle>
      </DialogHeader>
      <ScrollArea className='h-auto border rounded-md border-[#3d3d3d] w-full custom-scrollbar'>
        {fields.length === 0 && (
          <div className='flex items-center justify-center h-full text-muted-foreground mt-3'>
            전송할 파일이 없습니다.
          </div>
        )}
        <form
          id='file-upload-form'
          className='grid grid-cols-1 gap-2 max-h-[250px] overflow-y-auto p-2'
          onSubmit={handleSubmit(handleSend)}>
          {imageFiles.map((field) => (
            <FileDisplayImageItem
              key={field.id}
              file={field.file}
              onRemove={handleRemoveFile}
            />
          ))}

          {videoFiles.map((field) => (
            <FileDisplayVideoItem
              key={field.id}
              file={field.file}
              onRemove={handleRemoveFile}
            />
          ))}

          {otherFiles.map((field) => (
            <FileDisplayFileItem
              key={field.id}
              file={field.file}
              onRemove={handleRemoveFile}
            />
          ))}
        </form>
      </ScrollArea>
      <DialogFooter className='mt-3'>
        <div className='w-full'>
          {(errors.files?.message || errors.files?.root?.message) && (
            <div className='text-red-500 text-sm p-1'>
              {errors.files.message || errors.files.root?.message}
            </div>
          )}
          <div className='flex gap-3'>
            <Button
              className='border border-[#777777] w-full bg-[#2b2a2a] hover:bg-[#000000]'
              variant='outline'
              // 버튼 클릭이벤트 시 focusable이 sheet로 가서 sheet가 닫히기 때문에 기본 동작 방지
              onMouseDown={(e) => e.preventDefault()}
              onClick={() => closeGlobalDialog(dialogId)}>
              취소
            </Button>
            <Button
              // 버튼 클릭이벤트 시 focusable이 sheet로 가서 sheet가 닫히기 때문에 기본 동작 방지
              onMouseDown={(e) => e.preventDefault()}
              className='w-full bg-blue-700 text-white hover:bg-blue-800'
              type='submit'
              form='file-upload-form'
              disabled={fields.length === 0}>
              {fields.length > 0 ? `${fields.length}개 전송` : '전송'}
            </Button>
          </div>
        </div>
      </DialogFooter>
    </>
  );
};
