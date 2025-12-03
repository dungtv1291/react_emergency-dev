import { GlobalHospitalListSchema } from '@/global-schema/global-comm-list/global-hospital-schema';

export const groupedByHospitalType = (data?: GlobalHospitalListSchema[]) => {
  if (!data) return {};
  const grouped: Record<string, GlobalHospitalListSchema[]> = {};

  data.forEach((item) => {
    if (!grouped[item.hospitalTypeCodeName]) {
      grouped[item.hospitalTypeCodeName] = [];
    }

    grouped[item.hospitalTypeCodeName].push(item);
  });

  return grouped;
};
