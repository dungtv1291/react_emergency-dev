import { Button } from '@/components/ui/button';
import { Form, FormControl, FormField, FormItem } from '@/components/ui/form';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';
import { CASE_MAIN_CASE_TYPE } from '../../const/const-case-main';
import {
  caseCommentFormSchema,
  CaseCommentFormSchema
} from '../../schema/case-comment-form-schema';
import { useMutatePostCaseDetailComment } from '../../state/mutate/use-mutate-post-case-detail-comment';
interface CaseCommentFormProps {
  caseType: CASE_MAIN_CASE_TYPE;
  caseId: string;
}
const maxLength = 200;

export const CaseCommentForm = ({ caseType, caseId }: CaseCommentFormProps) => {
  const form = useForm<CaseCommentFormSchema>({
    resolver: zodResolver(caseCommentFormSchema),
    defaultValues: {
      commentCn: '',
      caseType,
      caseId
    }
  });
  const { mutate: postCaseComment } = useMutatePostCaseDetailComment({
    caseType,
    caseId
  });

  return (
    <Form {...form}>
      <form
        className='flex flex-col gap-2 -mr-1 basis-[25%] flex-shrink-0'
        onSubmit={form.handleSubmit((data) =>
          postCaseComment(data, {
            onSuccess: () => {
              form.resetField('commentCn');
            }
          })
        )}>
        <div className='flex justify-between items-start'>
          <Label className='pt-1.5 dark:text-gray-300'>댓글 등록하기</Label>
          <Button className='bg-transparent border border-[#777777] dark:text-gray-300 rounded-lg h-8 px-8 hover:bg-black/60'>
            등록하기
          </Button>
        </div>
        <FormField
          control={form.control}
          name='commentCn'
          render={({ field }) => (
            <FormItem className='space-y-1 relative'>
              <FormControl>
                <>
                  <Textarea
                    {...field}
                    placeholder='댓글을 입력해주세요.'
                    className='resize-none bg-[#252526] shadow-[inset_0px_2px_3px_#00000029,0px_0px_2px_#FFFFFF14] min-h-[230px]'
                    maxLength={maxLength}
                  />
                  <div className='text-right text-sm text-gray-300 mr-2 absolute right-1 bottom-2'>
                    {field.value.length} / {maxLength}
                  </div>
                </>
              </FormControl>
            </FormItem>
          )}
        />
      </form>
    </Form>
  );
};
