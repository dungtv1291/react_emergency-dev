import { MembershipListDataSchema } from '@/domain/membership/schema/membership-list-shema';
import React from 'react';
import { MembershipDataTable } from './components/data-table';
import { membershipColumnDef } from './components/column-defs';
import { useMutateModifyMemberApprovalStatus } from '@/domain/membership/state/query/mutate/use-mutate-modify-member-approval-status';
import { toast } from 'sonner';
import { ColumnDef } from '@tanstack/react-table';

interface MembershipPageProps {
  data: MembershipListDataSchema[];
  refetch: () => void;
}
export const MembershipPage = ({
  data,
  refetch
}: MembershipPageProps) => {
  const [membershipData, setMembershipData] = React.useState<MembershipListDataSchema[]>(data);
  const { mutate: mutateModifyMemberApprovalStatus } = useMutateModifyMemberApprovalStatus();

  React.useEffect(() => {
    setMembershipData(data);
  }, [data]);

  const handleApprovedChange = React.useCallback((id: string, approved: string) => {
    mutateModifyMemberApprovalStatus({ memberIds: [id], status: approved }, {
      onSuccess: (data) => {
        toast.success(data.resultMessage);
        setMembershipData(prevData => {
          const newData = prevData.map(member => 
            member.memberID === id ? { ...member, memberStatus: approved as '22' | '21' } : member
          );
          return newData;
        });
      },
      onError: (error) => {
        console.log('error', error);
      }
    });
  }, []);

  

  const membershipColumns = React.useMemo(
    () => membershipColumnDef(handleApprovedChange) as ColumnDef<MembershipListDataSchema>[],
    [handleApprovedChange]
  );
  
  return (
    <div className='p-3 overflow-hidden'>
      <div className='flex flex-col gap-3 dark:bg-[#222326] h-[calc(100dvh-4rem)] w-full mt-10 rounded-lg'>
        <MembershipDataTable
          data={membershipData}
          columns={membershipColumns}
          refetch={refetch}
        />
      </div>
    </div>
  );
};
