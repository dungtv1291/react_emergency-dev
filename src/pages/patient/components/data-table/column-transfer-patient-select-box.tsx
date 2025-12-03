import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue
} from '@/components/ui/select';
import { REPLACE_EMPTY } from '@/domain/patient/schema/patient-input-field-schema';
import { ResponseGlobalCommListSchema } from '@/global-schema/global-comm-list/globalcomm-list-schema';
import { cn } from '@/lib/utils';
interface ColumnTransferPatientSelectBoxProps {
  referCodeId: string | null;
  disabled?: boolean;
  options: ResponseGlobalCommListSchema;
}
export const ColumnTransferPatientSelectBox = ({
  referCodeId,
  options,
  disabled = true
}: ColumnTransferPatientSelectBoxProps) => {
  return (
    <div
      className={cn(
        '[&_button]:px-1 [&_button]:w-[64px] [&_button]:justify-end [&_button]:gap-3 [&_button]:shadow-none'
      )}>
      <Select
        disabled={disabled}
        value={referCodeId ?? REPLACE_EMPTY.REPLACE_VALUE}>
        <SelectTrigger
          className={cn(
            'bg-transparent justify-between gap-1 items-center',
            'border border-transparent' // 기본 보더색상 없애기 , 편집중 다른사람이 편집중일때 보더 색상 나오게 하기
          )}>
          <SelectValue />
        </SelectTrigger>
        <SelectContent>
          <SelectGroup>
            <SelectItem key={'null'} value={REPLACE_EMPTY.REPLACE_VALUE}>
              {REPLACE_EMPTY.REPLACE_LABEL}
            </SelectItem>
            {options.map((option) => {
              return (
                option.useAt && (
                  <SelectItem key={option.id} value={String(option.id)}>
                    {option.detailCodeName}
                  </SelectItem>
                )
              );
            })}
          </SelectGroup>
        </SelectContent>
      </Select>
    </div>
  );
};
