import React from 'react';
import { useCasePagination } from './use-case-pagination';
export const filterOptions = [
  { id: '', label: '전체' },
  { id: 'prmd', label: '소방안전본부' },
  { id: 'hospital', label: '병원' }
];

export const useSearchQuery = () => {
  const { onPagination } = useCasePagination();
  const [shouldEnabled, setShouldEnabled] = React.useState<boolean>(true);
  const onEnabledChange = (value: boolean) => {
    setShouldEnabled(value);
  };
  const [searchKeyword, setSearchKeyword] = React.useState<string>('');
  const onSearchChange = (value: string) => {
    if (shouldEnabled) {
      setShouldEnabled(false);
    }
    const q = value.trim().length > 0 ? value : '';
    setSearchKeyword(q);
  };

  const [searchCondition, setSearchCondition] = React.useState<string>('');

  /**
   * writerGroupName 작성자소속
   writerName 작성자
   caseSubject 제목
   transferReceiverName 받는이
 
   searchCondition 검색조건
   */
  const onSearchConditionChange = (value: string) => {
    if (shouldEnabled) {
      setShouldEnabled(false);
    }
    const q = value === 'all' ? '' : value;
    setSearchCondition(q);
  };

  const [caseType, setCaseType] = React.useState<string>('');
  const onCaseTypeChange = (value: string) => {
    if (shouldEnabled) {
      setShouldEnabled(false);
    }
    const q = value.trim().length > 0 ? value : '';
    setCaseType(q);
  };

  const [startDate, setStartDate] = React.useState<string>('');
  const [endDate, setEndDate] = React.useState<string>('');
  const onDateSearchChange = (startDate: string, endDate: string) => {
    const start = startDate.trim().length > 0 ? startDate : '';
    const end = endDate.trim().length > 0 ? endDate : '';
    setStartDate(start);
    setEndDate(end);
    onPagination({ pageIndex: 0, pageSize: 10 });
    setShouldEnabled(true);
  };
  return {
    searchKeyword,
    onSearchChange,
    searchCondition,
    onSearchConditionChange,
    caseType,
    onCaseTypeChange,
    shouldEnabled,
    onEnabledChange,
    startDate,
    endDate,
    onDateSearchChange
  };
};
