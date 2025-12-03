import { DataTableHospitalGroupListItem } from './data-table-hospital-group-list-item';

interface HospitalGroupListProps {
  hospitals: {
    id: string;
    name: string;
    isSelected: boolean;
    onToggle: () => void;
    hospitalTypeCodeId: number;
  }[];
}

export const DataTableHospitalGroupListRow = ({
  hospitals
}: HospitalGroupListProps) => {
  return (
    <ul className='flex flex-wrap gap-2 border-[#706f6f] border-b py-2 last:border-b-0'>
      {hospitals.map((hospital) => (
        <DataTableHospitalGroupListItem
          key={hospital.id}
          hospitalId={hospital.id}
          hospitalName={hospital.name}
          isSelected={hospital.isSelected}
          onToggle={hospital.onToggle}
          hospitalTypeCodeId={hospital.hospitalTypeCodeId}
        />
      ))}
    </ul>
  );
};
