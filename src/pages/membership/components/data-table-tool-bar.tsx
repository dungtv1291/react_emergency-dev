import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { useEffect, useState } from 'react';
import { Search } from 'lucide-react';
import { Checkbox } from '@/components/ui/checkbox';
import { Table } from '@tanstack/react-table';
import { MembershipListDataSchema } from '@/domain/membership/schema/membership-list-shema';
import { useMutateModifyMemberApprovalStatus } from '@/domain/membership/state/query/mutate/use-mutate-modify-member-approval-status';
import { setToolbarFilter, useToolbarFilter } from '../store/toolbar-filter';
import { toast } from 'sonner';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue
} from '@/components/ui/select';

interface DataTableToolBarProps<TData> {
  table: Table<TData>;
  refetch?: () => void;
}

export const DataTableToolBar = <TData extends MembershipListDataSchema>({
  table,
  refetch
}: DataTableToolBarProps<TData>) => {
  const { mutate: mutateModifyMemberApprovalStatus, isPending } =
    useMutateModifyMemberApprovalStatus();

  const [searchInputValue, setSearchInputValue] = useState('');
  const [pageSize, setPageSize] = useState(useToolbarFilter().recordCountPerPage ?? 10);

  const [checkedFilter, setCheckedFilter] = useState<string[]>([
    'all',
    'pending',
    'approved'
  ]);

  const listPage = [10, 20, 50, 100];

  const handleFilterChange = (filter: string) => {
    if (filter == 'all') {
      if (checkedFilter.includes('all')) {
        setCheckedFilter([]);
      } else {
        setCheckedFilter(['all', 'pending', 'approved']);
      }
    } else {
      if (checkedFilter.includes(filter)) {
        setCheckedFilter(
          checkedFilter.filter((item) => item !== filter && item !== 'all')
        );
      } else {
        setCheckedFilter([
          ...checkedFilter,
          ...[checkedFilter.length === 0 ? filter : 'all', filter]
        ]);
      }
    }
  };

  const handleApprovedAll = () => {
    mutateModifyMemberApprovalStatus(
      {
        memberIds: table
          .getFilteredRowModel()
          .rows.map((row) => row.original.memberID),
        status: '22'
      },
      {
        onSuccess: () => {
          toast.success('전체 승인 성공');
          // Gọi refetch sau khi approve thành công
          if (refetch) {
            refetch();
          }
        }
      }
    );
  };

  // useEffect(() => {
  //   table.setGlobalFilter(debouncedValue);
  // }, [debouncedValue]);

  useEffect(() => {
    // table.getColumn('approved')?.setFilterValue(checkedFilter.length ? checkedFilter.includes('all') ? 'all' : checkedFilter[0] : '000000000000000000');
    const searchCondition =
      checkedFilter.length === 3 || checkedFilter.length === 0
        ? ''
        : checkedFilter.includes('approved')
          ? '22'
          : '21';
    setToolbarFilter({ 
      searchCondition: 'meberSttus',
      searchKeyword: searchCondition
     });
  }, [checkedFilter]);

  return (
    <div className='flex items-center justify-between bg-[#3C3C40] border border-[#4D4D4D] px-3 py-2 rounded-md mb-2'>
      {/* Filter group */}
      <div className='flex items-center gap-4 text-[14px]'>
        <span>조건내 검색</span>
        <label className='flex items-center gap-2'>
          <Checkbox
            id='all'
            checked={checkedFilter.includes('all')}
            onCheckedChange={() => {
              handleFilterChange('all');
            }}
            className='w-3 h-3 border-none rounded-none
              data-[state=checked]:text-white
              data-[state=checked]:bg-gray-400
              data-[state=checked]:opacity-100
              data-[state=checked]:[&>span]:scale-[0.7]
              bg-[rgba(0,0,0,0.3)]
              flex items-center justify-center'
          />
          전체
        </label>
        <label className='flex items-center gap-2'>
          <Checkbox
            id='pending'
            checked={checkedFilter.includes('pending')}
            onCheckedChange={() => {
              handleFilterChange('pending');
            }}
            className='w-3 h-3 border-none rounded-none
              data-[state=checked]:text-white
              data-[state=checked]:bg-gray-400
              data-[state=checked]:opacity-100
              data-[state=checked]:[&>span]:scale-[0.7]
              bg-[rgba(0,0,0,0.3)]
              flex items-center justify-center'
          />
          승인대기
        </label>
        <label className='flex items-center gap-2'>
          <Checkbox
            id='approved'
            checked={checkedFilter.includes('approved')}
            onCheckedChange={() => {
              handleFilterChange('approved');
            }}
            className='w-3 h-3 border-none rounded-none
              data-[state=checked]:text-white
              data-[state=checked]:bg-gray-400
              data-[state=checked]:opacity-100
              data-[state=checked]:[&>span]:scale-[0.7]
              bg-[rgba(0,0,0,0.3)]
              flex items-center justify-center'
          />
          승인완료
        </label>
        <Button
          size={'sm'}
          variant='outline'
          className='bg-[#2E3031] text-[#419EFF]'
          onClick={() => handleApprovedAll()}
          disabled={isPending}>
          전체 승인하기
        </Button>
      </div>
      {/* Search + Download */}
      <div className='flex items-center gap-4'>
        <div className='flex items-center gap-2'>
          <div className='relative'>
            <Input
              className='h-8 pl-8 w-40 bg-search-toolbar shadow-search-shadow'
              placeholder='Search...'
              value={searchInputValue}
              onChange={(e) => setSearchInputValue(e.target.value)}
            />
            <Search size={18} className='absolute top-2 left-2 text-gray-400' />
          </div>
          <Button
            className='bg-[#666666] hover:bg-[#515050] text-white'
            size={'sm'}
            variant={'outline'}
            onClick={() => {
              setToolbarFilter({ 
                searchCondition: 'mberNm',
                searchKeyword: searchInputValue
              });
            }}>
            검색
          </Button>
        </div>

        <div className='flex items-center gap-2'>
          <Select
            onValueChange={(value) => setPageSize(Number(value))}
            value={pageSize.toString()}>
            <SelectTrigger className='w-[130px] dark:bg-[#252526] dark:shadow-[inset_0px_2px_3px_#00000029,0px_0px_2px_#FFFFFF14] h-9 dark:data-[placeholder]:text-muted-foreground dark:text-gray-300'>
              <SelectValue placeholder={pageSize.toString() + '개씩 보기'} />
            </SelectTrigger>
            <SelectContent>
              {listPage?.map((item) => (
                <SelectItem key={item} value={item.toString()}>
                  {item}개씩 보기
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
          <Button
            className='bg-[#666666] hover:bg-[#515050] text-white'
            size={'sm'}
            variant={'outline'}
            onClick={() => {
              setToolbarFilter({ recordCountPerPage: pageSize });
            }}>
            보기
          </Button>
        </div>
      </div>
    </div>
  );
};
