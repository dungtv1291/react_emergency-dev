import {
  Pagination,
  PaginationContent,
  PaginationItem,
  PaginationLink,
  PaginationNext,
  PaginationPrevious
} from '@/components/ui/pagination';
import { generatePagination } from '@/utils/pagination-ssr';
import { Table } from '@tanstack/react-table';

interface TablePaginationProps<TData> {
  table: Table<TData>;
  // onEnabledChange: (value: boolean) => void;
}
export const TablePagination = <TData,>({
  table
  // onEnabledChange
}: TablePaginationProps<TData>) => {
  const currentPage = table.getState().pagination.pageIndex + 1; // 현재 페이지
  const totalPages = table.getPageCount(); // 총 페이지 수

  // 유틸 함수를 사용하여 페이지 목록 생성
  const pageNumbers = generatePagination(currentPage, totalPages);
  return (
    <Pagination className='mt-2'>
      <PaginationContent>
        <PaginationItem>
          <PaginationPrevious
            role='button'
            onClick={() => {
              table.previousPage();
              // onEnabledChange(true);
            }}
            className={
              !table.getCanPreviousPage()
                ? 'pointer-events-none opacity-40'
                : ''
            }
          />
        </PaginationItem>

        {/* 페이지 번호 버튼 */}
        {pageNumbers.map((page) => (
          <PaginationItem key={page}>
            <PaginationLink
              role='button'
              onClick={() => {
                table.setPageIndex(page - 1);
                // onEnabledChange(true);
              }}
              className={
                currentPage === page
                  ? 'font-bold dark:text-gray-300'
                  : 'opacity-60'
              }>
              {page}
            </PaginationLink>
          </PaginationItem>
        ))}

        <PaginationItem>
          <PaginationNext
            role='button'
            onClick={() => {
              table.nextPage();
              // onEnabledChange(true);
            }}
            className={
              !table.getCanNextPage() ? 'pointer-events-none opacity-40' : ''
            }
          />
        </PaginationItem>
      </PaginationContent>
    </Pagination>
  );
};
