import { ChevronLeft } from 'lucide-react';
import { useEffect, useState } from 'react';
import AffiliationThisHospital from './affiliation-this-hospital';
import {
  MemberSchema,
  ChatMemberInvitationSchema,
} from '@/feature/chat/schema/chat-member-invitation-schema';
type SelectedMemberType = MemberSchema & { hospitalName: string; departmentName: string };
type Props = {
  data: ChatMemberInvitationSchema[];
  expandedDepartment: { hospitalId: string; departmentId: string }[];
  addUser: (user: SelectedMemberType) => void;
  toggleDepartment: (hospitalId: string, departmentId: string) => void;
  searchQuery: string;
  resetSearchQuery: () => void;
};

export default function OtherHospitals({
  data,
  expandedDepartment,
  addUser,
  toggleDepartment,
  searchQuery,
  resetSearchQuery
}: Props) {

  const [selectedOtherHospital, setSelectedOtherHospital] =
    useState<ChatMemberInvitationSchema | null>(null);

  useEffect(() => {
    if (selectedOtherHospital !== null) {
      setSelectedOtherHospital(
        data.find((hospital) => hospital.hospitalId === selectedOtherHospital?.hospitalId)!
      );
    }
  }, [data]);

  return (
    <div className='space-y-3'>
      {selectedOtherHospital === null ? (
        data &&
        data.filter((hospital) => hospital.hospitalName.toLowerCase().includes(searchQuery.toLowerCase())).map((hospital) => (
          <button
            key={hospital.hospitalId}
            onClick={() => {
              setSelectedOtherHospital(hospital);
              resetSearchQuery();
            }}
            className='flex items-center justify-start text-left px-2 w-full rounded-lg transition-colors'>
            <img  src='/patient/images/ico_pin.png' className='!w-4 dark:text-[#969696] mr-2' />
            <span className='text-[14px] text-nowrap text-[#F0F0F0]'>
              {hospital.hospitalName}
            </span>
          </button>
        ))
      ) : (
        <div className='h-full w-full relative'>
          <button
            className='flex items-center justify-start text-left px-2 py-2 w-full rounded-lg border border-[#777777] hover:bg-[#39393D] absolute top-[-55px] left-0'
            onClick={() => setSelectedOtherHospital(null)}>
            <ChevronLeft className='!w-4 dark:text-[#969696] mr-2' />
            <span className='text-[14px] text-nowrap text-[#F0F0F0] font-bold'>
              {selectedOtherHospital?.hospitalName}
            </span>
          </button>
          <div className='h-[170px] w-full overflow-y-auto mt-[55px] custom-scrollbar custom-scrollbar-thin'>
            <AffiliationThisHospital
              data={selectedOtherHospital}
              expandedDepartment={expandedDepartment}
              addUser={addUser}
              toggleDepartment={toggleDepartment}
            />
          </div>
        </div>
      )}
    </div>
  );
}
