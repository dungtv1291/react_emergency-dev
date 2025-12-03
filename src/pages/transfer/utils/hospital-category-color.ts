import { TRANSFER_AVAILABLLE_HOSPITAL_CATEGORY } from '../const/status';

export const getHospitalCategoryColor = (hospitalTypeCodeId: number) => {
  switch (hospitalTypeCodeId) {
    case TRANSFER_AVAILABLLE_HOSPITAL_CATEGORY.REGIONAL_EMERGENCY_MEDICAL_CENTER: // 권역응급의료센터
      return '#E66463';
    case TRANSFER_AVAILABLLE_HOSPITAL_CATEGORY.REGIONAL_EMERGENCY_MEDICAL_INSTITUTION: // 권역응급의료기관
      return '#419EFF';
    case TRANSFER_AVAILABLLE_HOSPITAL_CATEGORY.LOCAL_EMERGENCY_MEDICAL_INSTITUTION: // 지역응급의료기관
      return '#58B100';
    case TRANSFER_AVAILABLLE_HOSPITAL_CATEGORY.REGIONAL_TRAUMATIC_MEDICAL_CENTER: // 권역외상센터
      return '#A6863B';
    case TRANSFER_AVAILABLLE_HOSPITAL_CATEGORY.EMERGENCY_MEDICAL_FACILITY: // 응급의료시설
      return '#A574FF';
    default:
      return '';
  }
};
