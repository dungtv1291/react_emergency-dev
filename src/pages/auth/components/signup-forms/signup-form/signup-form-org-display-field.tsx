import { CardDescription, CardTitle } from '@/components/ui/card';
import { OrgVerificationType } from '../../../context/auth-sign-up-needed-value-context-provide';

interface SignupFormOrgDisplayProps {
  orgVerification: OrgVerificationType;
}
export const SignupFormOrgDisplayField = ({
  orgVerification
}: SignupFormOrgDisplayProps) => {
  if (orgVerification.hospitalId) {
    return (
      <CardTitle>
        <div className='flex gap-3 mb-5 ml-1'>
          <CardDescription className='text-sm'>소속병원 : </CardDescription>
          <span className='text-sm dark:text-gray-300'>
            {orgVerification?.label}
          </span>
        </div>
      </CardTitle>
    );
  }

  if (orgVerification.prmdId) {
    return (
      <CardTitle>
        <div className='flex gap-2 mb-5 ml-1'>
          <CardDescription className='text-sm'>소속 구급대 :</CardDescription>
          <p className='text-sm dark:text-gray-300'>{orgVerification?.label}</p>
        </div>
      </CardTitle>
    );
  }
  return null;
};
