interface ResourceLeafRowCellHeadProps {
  classification: string | null;
  severity: string;
}
export const ResourceLeafRowCellHead = ({
  classification,
  severity
}: ResourceLeafRowCellHeadProps) => {
  return (
    <div className='flex justify-between items-center border-b border-[#646363] pb-3'>
      <div className="h-5">{classification}</div>
      <div
        className={severity === 'SEVERE' ? 'bg-red-700 text-white rounded-lg px-2' : 'bg-[#969696] rounded-lg px-2'}
      >
        {severity === 'MILD' ? '경증' : '중증'}
      </div>
    </div>
  );
};
