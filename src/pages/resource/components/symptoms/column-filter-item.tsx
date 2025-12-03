import { cn } from '@/lib/utils';
import { splitFormatDepartment } from '../../utils/utils';

type Row = {
  department: string;
  rowId: string;
  count: number;
  imgUrl: string;
};

interface ResourceDataTableColumnFilterItemProps {
  onClick: (row: Row) => void;
  selectedDepartment: string;
  row: Row;
}
export const ResourceDataTableColumnFilterItem = ({
  selectedDepartment,
  row,
  onClick
}: ResourceDataTableColumnFilterItemProps) => {
  const { code, name } = splitFormatDepartment(row.department);
  return (
    <div
      className={cn(
        // default
        'flex justify-center items-center group',
        'px-4',
        'w-full',
        'rounded-lg',
        'dark:bg-[linear-gradient(180deg,_#FFFFFF0F_0%,_#FFFFFF08_100%)]',
        'dark:shadow-[inset_0px_3px_6px_#00000029,0px_3px_6px_#000000]',
        'outline dark:outline-[#FFFFFF0A] outline-1',
        'h-[138px]',
        // 클릭시 UI 변경 로직
        `${selectedDepartment === row.department
          ? 'opacity-100 outline outline-1 outline-offset-[-2px] dark:outline-white dark:text-[#F0F0F0]'
          : 'opacity-45 border-none'
        }`
      )}
      onClick={() => onClick(row)}>
      <div className='w-full flex h-full'>
        <img src={row.imgUrl} alt='' className='block py-4' />
      </div>
      <ul className='flex flex-col items-end w-full gap-2 h-fulljustify-start mr-2 transition-all duration-300'>
        <li className='dark:bg-[#242527] text-center rounded-md w-8 dark:text-[#8c8c8f] text-xs leading-5'>
          {row.count}
        </li>
        <li className='group-hover:hidden text-[#F0F0F0]'>순환기</li>
        <li className='group-hover:block hidden'>{name}</li>
        <li className='group-hover:block hidden text-3xl opacity-40 font-extrabold'>{code}</li>
      </ul>
    </div>
  );
};
