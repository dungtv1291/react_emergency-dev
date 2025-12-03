import { MembershipListRequestSchema } from '@/domain/membership/schema/membership-list-shema';
import { create } from 'zustand';

export const useToolbarFilter = create<MembershipListRequestSchema & { totalPages: number }>()(() => ({
  pageNo: 1,
  recordCountPerPage: 10,
  searchCondition: '',
  searchKeyword: '',
  totalPages: 0,
}));

export const setToolbarFilter = (filter: Partial<MembershipListRequestSchema & { totalPages: number }>) => {
  useToolbarFilter.setState((prev) => ({
    ...prev,
    ...filter,
  }));
};

export const resetToolbarFilter = () => {
  useToolbarFilter.setState(() => ({
    pageNo: 1,
    recordCountPerPage: 10,
    searchCondition: '',
    searchKeyword: '',
    totalPages: 0,
  }));
};