export const generatePagination = (
  currentPage: number,
  totalPages: number,
  maxVisiblePages = 5
): number[] => {
  if (totalPages === 0) return [1];

  let startPage = Math.max(1, currentPage - Math.floor(maxVisiblePages / 2));
  let endPage = Math.min(totalPages, startPage + maxVisiblePages - 1);

  // 총 페이지 수가 maxVisiblePages보다 작다면 전체 페이지를 표시
  if (totalPages <= maxVisiblePages) {
    startPage = 1;
    endPage = totalPages;
  }

  return Array.from(
    { length: endPage - startPage + 1 },
    (_, i) => startPage + i
  );
};
