import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger
} from '@/components/ui/dropdown-menu';
import { EllipsisVertical, Pencil, Trash } from 'lucide-react';

interface ResourceDetailAvailableActionProps {
  onDelete: () => void;
  onEdit: () => void;
}
export const ResourceDetailAvailableAction = ({
  onDelete,
  onEdit
}: ResourceDetailAvailableActionProps) => {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <EllipsisVertical
          className='cursor-pointer ml-auto text-[#7e7e7e]'
          size={22}>
          <span className='sr-only'>Open menu</span>
        </EllipsisVertical>
      </DropdownMenuTrigger>
      <DropdownMenuContent align='end'>
        <DropdownMenuItem onClick={onEdit}>
          <Pencil />
          수정
        </DropdownMenuItem>
        <DropdownMenuItem onClick={onDelete}>
          <Trash />
          삭제
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
};
