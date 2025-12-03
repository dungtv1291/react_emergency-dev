import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue
} from '@/components/ui/select';
import { Table } from '@tanstack/react-table';
interface PageSizeProps<TData> {
  table: Table<TData>;
  onEnabledChange: (value: boolean) => void;
}

const pageSizeOptions = [
  { value: '10', label: '10개씩 보기' },
  { value: ' 20', label: '20개씩 보기' },
  { value: '50', label: '50개씩 보기' },
  { value: '100', label: '100개씩 보기' }
];
export const PageSize = <TData,>({
  table,
  onEnabledChange
}: PageSizeProps<TData>) => {
  return (
    <Select
      onValueChange={(value) => {
        table.setPageSize(Number(value));
        onEnabledChange(true);
      }}>
      <SelectTrigger className='w-40 dark:bg-[#252526] dark:shadow-[inset_0px_2px_3px_#00000029,0px_0px_3px_#FFFFFF14] h-8 dark:text-gray-300'>
        <SelectValue
          placeholder={`${table.getState().pagination.pageSize}개씩 보기`}
        />
      </SelectTrigger>
      <SelectContent>
        {pageSizeOptions.map(({ label, value }) => (
          <SelectItem key={value} value={value}>
            {label}
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
  );
};
