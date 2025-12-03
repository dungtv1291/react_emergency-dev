import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue
} from '@/components/ui/select';
import { CASE_MAIN_SEARCH_CONDITION } from '@/domain/case/const/const-case-main';
interface CaseDataTableSearchConditionProps {
  onSearchConditionChange: (value: string) => void;
}
export const CaseDataTableSearchCondition = ({
  onSearchConditionChange
}: CaseDataTableSearchConditionProps) => {
  return (
    <div>
      <Select onValueChange={onSearchConditionChange} defaultValue='all'>
        <SelectTrigger className='dark:bg-[#252526] dark:shadow-[inset_0px_2px_3px_#00000029,0px_0px_3px_#FFFFFF14] w-[115px] h-[30px] flex gap-2 items-center dark:text-gray-300'>
          <SelectValue placeholder='검색 조건' />
        </SelectTrigger>
        <SelectContent>
          {CASE_MAIN_SEARCH_CONDITION.map((condition) => (
            <SelectItem key={condition.value} value={condition.value}>
              {condition.label}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
    </div>
  );
};
