import { Path, UseFormSetValue } from 'react-hook-form';
import { TransferRequestAvailablePatientSchema } from '../schema/transfer-request-available-patient-fetch-patient';
import {
  _InputTransferRequestPatientSchema,
  _ResolveTransferRequestPatientSchema
} from '../schema/transfer-request-patient-form-schema';

/**
 * 환자 데이터를 전원 요청 폼에 설정하는 유틸리티 함수
 *
 * TransferAlreadyConfirmedAlert, TransferAlreadyRequestedAlert, 환자 검색 등
 * 여러 컴포넌트에서 공통으로 사용할 수 있는 함수입니다.
 *
 * @param patientData 환자 데이터 객체
 * @param setValue react-hook-form의 setValue 함수
 */
export const setTransferPatientFormValues = (
  patientData: TransferRequestAvailablePatientSchema,
  setValue: UseFormSetValue<_InputTransferRequestPatientSchema>
) => {
  // patientId 추가 (id를 patientId로 매핑)
  const patientDataWithId = {
    ...patientData,
    patientId: patientData.id
  };

  // 스키마 검증 및 변환
  const validatedPatientInfo = _ResolveTransferRequestPatientSchema({
    editable: false
  })
    ._InputTransferRequestPatientSchema.strip()
    .parse({
      hospitalList: [],
      patientInfo: patientDataWithId
    });

  // 폼 값 설정
  const patientInfo = validatedPatientInfo.patientInfo;
  Object.entries(patientInfo).forEach(([key, value]) => {
    const fieldName =
      `patientInfo.${key}` as Path<_InputTransferRequestPatientSchema>;
    if (!fieldName.includes('patientInfo.referrerDt')) {
      setValue(fieldName, value as string);
    }
  });
};
