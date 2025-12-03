import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Skeleton } from '@/components/ui/skeleton';
import { HOSPITAL_OPERATION_DATETIME } from '@/domain/const/constant';
import { ResponseHospitalOperationHoursSchema } from '@/domain/hospital/schema/hospital-operation-hours';
import { clearTokensWithLogout } from '@/global-state/store/use-global-auth-store';
import { HospitalOperationTimeForm } from '../hospital-operation-time-form';

interface HospitalOperationTimeProps {
  isLoading: boolean;
  error: Error | null;
  hospitalOperationData: ResponseHospitalOperationHoursSchema;
}

export const HospitalOperationTime = ({
  error,
  hospitalOperationData,
  isLoading
}: HospitalOperationTimeProps) => {
  if (isLoading)
    return (
      <div>
        <div className='flex gap-4'>
          <Skeleton className='w-20 h-10' />
          <Skeleton className='w-20 h-10' />
        </div>

        {/* DataResourceTableGlobalFilter skeleton */}
        <Skeleton className='w-20 h-10' />
      </div>
    );

  if (error)
    return (
      <div className='flex justify-center items-center h-[100vh] gap-3 grid-cols-2'>
        <h4>Error :{JSON.stringify(error)}</h4>
        <Button onClick={() => clearTokensWithLogout()}>재 로그인</Button>
      </div>
    );

  return (
    <div className='flex items-center gap-8'>
      <div className='flex items-center gap-3'>
        <Badge className='dark:bg-[#555555] dark:text-[#FF889B] rounded-lg py-1'>
          {HOSPITAL_OPERATION_DATETIME.TWENTY_FOUR_HOURS}
        </Badge>
        <span className='text-sm'>
          {HOSPITAL_OPERATION_DATETIME.TWENTY_FOUR_HOUR_RANGE}
        </span>
      </div>
      <HospitalOperationTimeForm
        hospitalOperationData={hospitalOperationData}
      />
    </div>
  );
};
