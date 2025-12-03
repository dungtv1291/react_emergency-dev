import { Skeleton } from '@/components/ui/skeleton';
import { CASE_MAIN_CASE_TYPE } from '@/domain/case/const/const-case-main';
import { caseCommentListSchema } from '@/domain/case/schema/case-comment-schema';
import { useFetchCaseReplyQuery } from '@/domain/case/state/query/use-fetch-case-reply-query';
import { CaseDetailCommentItem } from './case-detail-comment-item';
import React from 'react';

interface CaseDetailCommentProps {
  caseType: CASE_MAIN_CASE_TYPE;
  caseId: string;
}
export const CaseDetailComment = ({
  caseType,
  caseId
}: CaseDetailCommentProps) => {
  const { data, isLoading, isError } = useFetchCaseReplyQuery({
    caseType,
    caseId
  });
  const [isAllSelected, setIsAllSelected] = React.useState(false);
  if (isLoading) return <Skeleton className='w-full h-24' />;
  if (isError) return <div>Error loading comments.</div>;

  const validationResult = caseCommentListSchema.safeParse(data);

  if (!validationResult.success) {
    console.error('Comment validation error:', validationResult.error);
    return <div>Invalid comment data.</div>;
  }

  const comments = validationResult.data;
  const sortedComments = comments.sort(
    (a, b) =>
      new Date(b.firstRegisterDateTime).getTime() -
      new Date(a.firstRegisterDateTime).getTime()
  );

  if (sortedComments.length === 0) {
    return <div>댓글이 없습니다.</div>;
  }

  return (
    <div className='space-y-2 min-h-[220px] flex-grow'>
      <div className='flex gap-2 pb-2.5'>
        <h4 className='text-sm pt-[2px] dark:text-gray-300'>
          댓글 [{comments.length}]
        </h4>
        <h5
          onClick={() => setIsAllSelected((pre) => !pre)}
          className='ml-auto text-sm pt-[2px] cursor-pointer dark:text-gray-300'>
          댓글 전체 보기
        </h5>
      </div>
      <div
        className={`${isAllSelected ? '' : 'max-h-[240px] overflow-y-auto scrollbar-stable mr-[-15px]'} `}>
        <div className='space-y-2 pb-2'>
          {sortedComments.map((comment) => (
            <CaseDetailCommentItem key={comment.commentId} comment={comment} />
          ))}
        </div>
      </div>
    </div>
  );
};
