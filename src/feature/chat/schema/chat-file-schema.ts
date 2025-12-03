import { z } from 'zod';

/**
 *  * * * * * * * * * * *
 *  * * * * * * * * * * *
 * @description form 에서 사용하기 위한 스키마 START
 *  * * * * * * * * * * *
 *  */
const fileSizeLimit = 5 * 1024 * 1024; // 5MB
const totalSizeLimit = 10 * fileSizeLimit; // 전체 파일 합계 50MB 제한
/**
 * 
 * @returns Globals.fileUpload.Extensions.Images = .gif.jpg.jpeg.png
Globals.fileUpload.Extensions = .gif.jpg.jpeg.png.xls.xlsx.csv.mp4.pdf
 */
const allowedTypes = {
  images: '.gif.jpg.jpeg.png', // From Globals.fileUpload.Extensions.Images
  all: '.gif.jpg.jpeg.png.xls.xlsx.csv.mp4.pdf' // From Globals.fileUpload.Extensions
};

// Helper to generate the error message string and validation array
const generateAllowedExtensionsDetails = (extensionsString: string) => {
  const extensionsArray = extensionsString
    .split('.')
    .filter((ext) => ext.length > 0)
    .map((ext) => ext.toLowerCase());
  const messageString = extensionsArray
    .map((ext) => ext.toUpperCase())
    .join(', ');
  return {
    extensions: extensionsArray,
    message: `지원하지 않는 파일 형식입니다. (지원 형식: ${messageString})`
  };
};

const generalAllowedExtensions = generateAllowedExtensionsDetails(
  allowedTypes.all
);

export const chatFormFile = z.instanceof(File).refine((file) => {
  const fileName = file.name;
  const lastDot = fileName.lastIndexOf('.');
  // Ensure there's an extension, and it's not just a dot or at the beginning.
  if (lastDot === -1 || lastDot === 0 || lastDot === fileName.length - 1) {
    return false;
  }
  const fileExtension = fileName.substring(lastDot + 1).toLowerCase();
  return generalAllowedExtensions.extensions.includes(fileExtension);
}, generalAllowedExtensions.message);

const fileWrapperSchema = z.object({
  file: chatFormFile,
  id: z.string()
});

export const chatFileFormSchema = z.object({
  files: z
    .array(fileWrapperSchema)
    .min(1, '하나 이상 파일을 업로드 해주세요.')
    .max(10, '최대 10개의 파일을 업로드 해주세요.')
    .superRefine((files, ctx) => {
      const totalSize = files.reduce((acc, { file }) => acc + file.size, 0);

      if (files.length === 1 && files[0].file.size > totalSizeLimit) {
        ctx.addIssue({
          code: z.ZodIssueCode.custom,
          message: '파일 크기는 50MB를 초과할 수 없습니다.'
        });
      } else if (files.length > 1 && totalSize > totalSizeLimit) {
        ctx.addIssue({
          code: z.ZodIssueCode.custom,
          message: '총 파일 크기는 50MB를 초과할 수 없습니다.'
        });
      }
    })
});
export type ChatFileFormValues = z.infer<typeof chatFileFormSchema>;
// form 에서 사용하기 위한 스키마 END

/**
 *  * * * * * * * * * * *
 *  * * * * * * * * * * *
 * @description api 요청 스키마 START
 *  * * * * * * * * * * *
 *  */
const chatFile = z.instanceof(File);
export const requestChatFiles = z.object({
  files: z.array(chatFile),
  roomId: z.string()
});

export type RequestChatFiles = z.infer<typeof requestChatFiles>;
