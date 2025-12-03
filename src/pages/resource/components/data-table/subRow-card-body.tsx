import { splitFormatDiagnosis } from '../../utils/utils';
interface ResourceSubRowCardBodyProps {
  body_diagnosis: string;
}
export const ResourceSubRowCardBody = ({
  body_diagnosis
}: ResourceSubRowCardBodyProps) => {
  const [title, subTitle] = splitFormatDiagnosis(body_diagnosis);
  return (
    <li className='flex flex-col'>
      <span className='font-bold ml-[3px]'>{title}</span>
      <span className='dark:text-[#777777] pt-1 py-2 ml-[2px] text-sm h-9'>
        {subTitle}
      </span>
    </li>
  );
};
