import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader
} from '@/components/ui/card';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger
} from '@/components/ui/dropdown-menu';
import { Textarea } from '@/components/ui/textarea';
import { CaseCommentSchema } from '@/domain/case/schema/case-comment-schema';
import { useMutateDeleteCaseReply } from '@/domain/case/state/mutate/use-mutate-delete-case-reply';
import { useMutatePutCaseReply } from '@/domain/case/state/mutate/use-mutate-put-case-reply';
import { MoreVertical } from 'lucide-react';
import React from 'react';

interface CommentItemProps {
  comment: CaseCommentSchema;
}
export const CaseDetailCommentItem = ({ comment }: CommentItemProps) => {
  const [isEditing, setIsEditing] = React.useState(false);
  const [content, setContent] = React.useState(comment.commentCn);
  const { mutate: deleteCaseReply } = useMutateDeleteCaseReply({
    caseType: comment.caseType,
    caseId: comment.caseId
  });
  const { mutate: putCaseReply, isPending: isPutCaseReplyPending } =
    useMutatePutCaseReply({
      caseType: comment.caseType,
      caseId: comment.caseId
    });

  const maxLength = 200;

  return (
    <Card className='bg-[#252526] shadow-[inset_0px_2px_3px_#00000029,0px_0px_2px_#FFFFFF14] rounded-lg flex flex-col px-2'>
      <CardHeader className='p-0 px-3'>
        <div className='border-b-[#545454] border-b w-full flex justify-between py-2 h-14'>
          <div className='flex items-center gap-2'>
            <p className='font-medium text-sm rounded-xl bg-[#961212aa] text-center w-fit px-3 h-7 flex items-center dark:text-gray-300'>
              {comment.writerName}
            </p>
            <p className='text-xs text-muted-foreground'>
              {new Date(comment.firstRegisterDateTime).toLocaleString()}
            </p>
          </div>
          {(comment.editable || comment.deletable) && (
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button
                  className='!m-0 group hover:dark:text-gray-300'
                  variant='ghost'
                  size='icon'>
                  <MoreVertical className='h-4 w-4 text-[#959595] group-hover:dark:text-gray-300' />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent>
                {comment.editable && (
                  <DropdownMenuItem onClick={() => setIsEditing(true)}>
                    수정
                  </DropdownMenuItem>
                )}
                {comment.deletable && (
                  <DropdownMenuItem
                    onClick={() =>
                      deleteCaseReply({
                        commentId: comment.commentId,
                        useAt: false
                      })
                    }
                    className='text-red-500'>
                    삭제
                  </DropdownMenuItem>
                )}
              </DropdownMenuContent>
            </DropdownMenu>
          )}
        </div>
      </CardHeader>
      <CardContent className='p-4'>
        {isEditing ? (
          <div>
            <Textarea
              value={content}
              maxLength={maxLength}
              onChange={(e) => setContent(e.target.value)}
              rows={4}
              className='resize-none'
            />
            <div className='text-right text-sm text-gray-300 mr-2 pt-1'>
              {content.length} / {maxLength}
            </div>
          </div>
        ) : (
          <p className='text-sm whitespace-pre-wrap'>{comment.commentCn}</p>
        )}
      </CardContent>

      {isEditing && (
        <CardFooter className='p-0 px-3'>
          <div className='border-t-[#545454] border-t w-full p-2 flex justify-end gap-2'>
            <Button
              className='border border-[#777777] h-8 hover:bg-black/40 dark:text-gray-300'
              variant='ghost'
              onClick={() => setIsEditing(false)}>
              닫기
            </Button>
            <Button
              className='bg-red-800 dark:text-gray-100 h-8 hover:bg-red-900'
              disabled={!content.trim() || isPutCaseReplyPending}
              onClick={() =>
                putCaseReply(
                  { commentId: comment.commentId, commentCn: content },
                  {
                    onSuccess: () => {
                      setIsEditing(false);
                    }
                  }
                )
              }>
              저장
            </Button>
          </div>
        </CardFooter>
      )}
    </Card>
  );
};
