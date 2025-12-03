import React from 'react';

export const useCasePagination = () => {
  const [pagination, setPagination] = React.useState({
    pageIndex: 0, // firstIndex
    pageSize: 10 // recordSize
  });

  return {
    pagination,
    onPagination: setPagination
  };
};
