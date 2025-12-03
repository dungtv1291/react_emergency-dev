import {
  Pagination,
  PaginationContent,
  PaginationItem,
  PaginationLink,
  PaginationNext,
  PaginationPrevious
} from '@/components/ui/pagination';
import { generatePagination } from '@/utils/pagination-ssr';
import { setToolbarFilter, useToolbarFilter } from '../store/toolbar-filter';
import { useMemo } from 'react';

export const TablePagination =() => {
  const { pageNo, totalPages: totalPagesState } = useToolbarFilter();
  const currentPage = useMemo(() => {
    return pageNo;
  }, [pageNo]); // 현재 페이지
  const totalPages = useMemo(() => {
    return totalPagesState;
  }, [totalPagesState]); // 총 페이지 수

  // 유틸 함수를 사용하여 페이지 목록 생성
  const pageNumbers = generatePagination(currentPage, totalPages);
  return (
    <Pagination className='mt-2'>
      <PaginationContent>
        <PaginationItem>
          <PaginationPrevious
            role='button'
            onClick={() => {
              setToolbarFilter({ pageNo: currentPage - 1 });
            }}
            className={currentPage === 1 ? 'pointer-events-none opacity-40' : ''}
          />
        </PaginationItem>

        {/* 페이지 번호 버튼 */}
        {pageNumbers.map((page) => (
          <PaginationItem key={page}>
            <PaginationLink
              role='button'
              onClick={() => {
                setToolbarFilter({ pageNo: page });
              }}
              className={currentPage === page ? 'font-bold dark:text-gray-300' : 'opacity-60'}>
              {page}
            </PaginationLink>
          </PaginationItem>
        ))}

        <PaginationItem>
          <PaginationNext
            role='button'
            onClick={() => {
              setToolbarFilter({ pageNo: currentPage + 1 });
            }}
            className={currentPage === totalPages ? 'pointer-events-none opacity-40' : ''}
          />
        </PaginationItem>
      </PaginationContent>
    </Pagination>
  );
};
