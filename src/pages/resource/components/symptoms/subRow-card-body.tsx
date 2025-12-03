import { splitFormatDiagnosis } from '../../utils/utils';
interface ResourceSubRowCardBodyProps {
  body_diagnosis: string;
}
export const ResourceSubRowCardBody = ({
  body_diagnosis
}: ResourceSubRowCardBodyProps) => {
  const [title, subTitle] = splitFormatDiagnosis(body_diagnosis);
  return (
    <li className='flex flex-col text-[14px] text-[#AAAAAA] space-y-1'>
      <div>{title}</div>
      <div>{subTitle}</div>
    </li>
  );
};
