import { useQuery } from '@tanstack/react-query';
import { globalHospitalQueryOption } from '@/global-state/query/options/use-global-option';
import { useState } from 'react';
import { useGlobalAuthStore } from '@/global-state/store/use-global-auth-store';
import {
  Select,
  SelectTrigger,
  SelectValue,
  SelectContent,
  SelectItem
} from '@/components/ui/select';
import { cn } from '@/lib/utils';
import { REPLACE_EMPTY } from '@/domain/patient/schema/patient-input-field-schema';
import { useMutatePostHospitalChange } from '@/pages/auth/state/mutate/use-mutate-post-hospital-change';
import { setGlobalAuthTokens } from '@/global-state/store/use-global-auth-store';

import { UserInfoSchema } from '../../schema/signin-schema';

export const SelectHospitalChangeAdmin = () => {
  const { userInfo, refreshToken } = useGlobalAuthStore();
  const [selectedHospital, setSelectedHospital] = useState<string | undefined>(
    userInfo?.hospitalId ?? undefined
  );
  const { mutate: hospitalChange } = useMutatePostHospitalChange();
  const { data: hospitalList } = useQuery({
    ...globalHospitalQueryOption,
    select: (data) => data.emergencyHospitalList ?? []
  });

  return (
    <Select
      value={selectedHospital}
      onOpenChange={() => {}}
      onValueChange={(value) => {
        setSelectedHospital(value);
        hospitalChange(value, {
          onSuccess: (res) => {
            const accessToken = res.accessToken;
            if (accessToken) {
              setGlobalAuthTokens({
                accessToken: accessToken,
                refreshToken: refreshToken ?? '',
                userInfo: {
                  ...userInfo,
                  hospitalId: value
                } as UserInfoSchema
              });
              window.location.reload();
            }
          }
        });
      }}>
      <SelectTrigger
        className={cn(
          'dark:text-gray-300',
          'flex items-center w-full',
          'dark:bg-[#252526] dark:shadow-[inset_0px_2px_3px_#00000050,0px_0px_2px_#FFFFFF29] h-8',
          'flex-shrink-0 w-[200px] h-[30px]'
        )}>
        <SelectValue placeholder='병원 선택' />
      </SelectTrigger>
      <SelectContent>
        {hospitalList?.map((hospital) => {
          if (hospital.hospitalName.length === 0)
            return (
              <SelectItem
                key={hospital.hospitalId}
                value={hospital.hospitalId.toString()}>
                {REPLACE_EMPTY.REPLACE_LABEL}
              </SelectItem>
            );
          return (
            <SelectItem
              key={hospital.hospitalId}
              value={hospital.hospitalId.toString()}>
              {hospital.hospitalName}
            </SelectItem>
          );
        })}
      </SelectContent>
    </Select>
  );
};
