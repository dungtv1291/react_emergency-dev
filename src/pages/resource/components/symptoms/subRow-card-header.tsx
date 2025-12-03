import { cn } from "@/lib/utils";

interface ResourceSubRowCardHeaderProps {
  head_symptom: string;
  isAvailable: boolean;
}
export const ResourceSubRowCardHeader = ({
  head_symptom,
  isAvailable
}: ResourceSubRowCardHeaderProps) => {
  return (
    <li className='flex justify-between items-center'>
      <span className='font-bold'>
        {head_symptom}
      </span>
      {/* @todo 가용여부 UI */}
      <span className={cn('rounded-full w-4 h-4', isAvailable ? "bg-red-700" : 'bg-[#222326]')}></span>
    </li>
  );
};
