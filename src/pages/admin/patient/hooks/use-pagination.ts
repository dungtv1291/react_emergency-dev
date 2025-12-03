import React from 'react';

const usePagination = () => {
  const [pagination, setPagination] = React.useState({
    pageIndex: 0, // firstIndex
    pageSize: 10 // recordSize
  });

  return {
    pagination,
    onPagination: setPagination
  };
};

export default usePagination;
