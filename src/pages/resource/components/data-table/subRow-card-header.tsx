import { cn } from "@/lib/utils";

interface ResourceSubRowCardHeaderProps {
  head_department: string;
  isAvailable: boolean;
}
export const ResourceSubRowCardHeader = ({
  head_department,
  isAvailable
}: ResourceSubRowCardHeaderProps) => {
  return (
    <li className='flex justify-between items-center py-2'>
      <span className='text-sm dark:text-[#828288] border dark:border-[#58585a] rounded-md p-1'>
        {head_department}
      </span>
      {/* @todo 가용여부 UI */}
      <span className={cn('rounded-full w-4 h-4', isAvailable ? "bg-red-700" : 'bg-[#222326]')}></span>
    </li>
  );
};
