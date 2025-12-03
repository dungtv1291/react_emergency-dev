import React from 'react';
import usePagination from './use-pagination';

const useSearchTransferPatient = () => {
  const { onPagination } = usePagination();

  const [searchKeyword, setSearchKeyword] = React.useState<string>('');

  const onSearchChange = (value: string) => {
    const q = value.trim().length > 0 ? value : '';
    setSearchKeyword(q);
  };

  const [startDate, setStartDate] = React.useState<string>('');
  const [endDate, setEndDate] = React.useState<string>('');
  const onDateSearchChange = (startDate: string, endDate: string) => {
    const start = startDate.trim().length > 0 ? startDate : '';
    const end = endDate.trim().length > 0 ? endDate : '';
    setStartDate(start);
    setEndDate(end);
    onPagination({ pageIndex: 0, pageSize: 10 });
  };
  return {
    searchKeyword,
    onSearchChange,
    startDate,
    endDate,
    onDateSearchChange
  };
};

export default useSearchTransferPatient;
