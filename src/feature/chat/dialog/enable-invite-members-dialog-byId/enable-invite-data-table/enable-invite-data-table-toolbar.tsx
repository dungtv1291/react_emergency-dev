import { Input } from '@/components/ui/input';
import { ChatMemberInvitationFlattenedSchema } from '@/feature/chat/schema/chat-member-invitation-schema';
import { Table } from '@tanstack/react-table';
import { SearchIcon } from 'lucide-react';

interface EnableInviteDataTableToolbarProps {
  table: Table<ChatMemberInvitationFlattenedSchema>;
}

export const EnableInviteDataTableToolbar = ({
  table
}: EnableInviteDataTableToolbarProps) => {
  return (
    <div className='flex items-center justify-between gap-3'>
      <h3 className='text-sm ml-1 flex-shrink-0 dark:text-gray-300'>대화상대 초대</h3>
      <div className='relative w-[272px]'>
        <div className='absolute left-2 top-2'>
          <SearchIcon className=' size-4 text-[#828181]' />
        </div>
        <Input
          placeholder='Search..'
          className="w-full pl-7 h-8 max-w-sm dark:bg-[#252526] dark:shadow-[inset_0px_2px_3px_rgba(0,0,0,0.16),_0px_0px_2px_rgba(255,255,255,0.08)]"
          onChange={(e) => table.setGlobalFilter(e.target.value)}
        />
      </div>
    </div>
  );
};
