import { PatientVOSchema } from '@/domain/patient/schema/patientVO-schema';
import { FilterFn, FilterFnOption } from '@tanstack/react-table';

/**
 * @todo filter 기능 최적화 하기 렌더링 껌벅임
 * @param row
 * @param _
 * @param filterValues
 * @returns
 */

export const multipleOrFilterFn: FilterFn<PatientVOSchema> = (
  row,
  _,
  filterValues
) => {
  if (!filterValues || filterValues.length === 0) {
    return true; // 필터 값이 없으면 모든 행 표시
  }

  //console.log(filterValues, 'filterValues');
  const rowValues = row.original;
  const referValue = rowValues.referCodeName;
  const locationValue = rowValues.locationCodeName;
  const memoValue = rowValues.memoCodeName;

  for (let key of filterValues) {
    const referFilter = key.refer ?? [];
    const locationFilter = key.location ?? [];
    const memoFilter = key.memo ?? [];

    let isMatch = true;

    if (referFilter.length > 0 && !referFilter.includes(referValue)) {
      isMatch = false;
    }
    if (locationFilter.length > 0 && !locationFilter.includes(locationValue)) {
      isMatch = false;
    }
    if (memoFilter.length > 0 && !memoFilter.includes(memoValue)) {
      isMatch = false;
    }

    if (isMatch) {
      return true; // 하나라도 매칭되면 true 반환
    }
  }

  return false; // 모든 필터 조건을 만족하지 않으면 false 반환
};

export const globalPatientTableFilter:
  | FilterFnOption<PatientVOSchema>
  | undefined = (row, columnId, filterValue) => {
  // 필터 값을 소문자로 변환
  const search = filterValue.toLowerCase();

  // 열 값 가져오기
  const value = row.getValue(columnId);
  // 값이 배열인지 확인하고 처리
  if (Array.isArray(value)) {
    return value.some((item) => String(item).toLowerCase().includes(search));
  }

  // 값이 배열이 아니면 문자열로 변환 후 검색
  return String(value).toLowerCase().includes(search);
};

/**
 * 

.row-default {
  background-color: #ffffff !important;
  color: #000000 !important;
}
.row-request {
  background-color: #7bc768 !important;
  color: #000000 !important;
}
.row-gray-light {
  background-color: #9d9d9d !important;
  color: #000000 !important;
}
.row-gray-dark {
  background-color: #454545 !important;
  color: #000000 !important;
}
.row-yellow {
  background-color: #f4e317 !important;
  color: #000000 !important;
}
.row-orange {
  background-color: #f79552 !important;
  color: #000000 !important;
}
.row-blue {
  background-color: #81d3eb !important;
  color: #000000 !important;
} 
*/
export const categorizePatient = (patient: PatientVOSchema) => {
  //전원의뢰 || 전원 취소
  if (patient.referCodeId === -1 || patient.referCodeId === -2) {
    return 'column-dark-green'; //청록색
  }
  if (patient.locationCodeId === 12) {
    return 'column-default';
  }

  if (patient.locationCodeId !== null && patient.locationCodeId === 13) {
    return 'column-dark-gray'; // 어두운 회색
  }

  if (
    patient.locationCodeId !== null &&
    (patient.locationCodeId === 9 ||
      patient.locationCodeId === 10 ||
      patient.locationCodeId === 11)
  ) {
    return 'column-blue'; // 파란색
  }

  if (
    (patient.memoCodeId !== null && patient.memoCodeId === 24) ||
    (patient.referCodeId !== null &&
      (patient.referCodeId === 5 || patient.referCodeId === 8))
  ) {
    return 'column-light-gray'; // 밝은 회색
  }

  if (
    patient.referCodeId !== null &&
    (patient.referCodeId === 4 || patient.referCodeId === 6)
  ) {
    return 'column-purple'; // 보라색
  }
  if (patient.referCodeId !== null && patient.referCodeId === 7) {
    return 'column-light-green'; // 연두색
  }
  if (patient.referCodeId !== null && patient.referCodeId === 3) {
    return 'column-pink'; // 의뢰 요청 (핑크)
  }
  return 'column-default'; // 기본
};

export const categorizeBgColor = (patient: PatientVOSchema) => {
  //전원의뢰 || 전원 취소
  if (patient.referCodeId === -1 || patient.referCodeId === -2) {
    return 'row-border-dark-green'; //청록색
  }
  if (patient.locationCodeId === 12) {
    return 'row-border-default';
  }

  // 접수취소 & 퇴실 일경우 bg색 변경 추가
  if (patient.locationCodeId !== null && patient.locationCodeId === 13) {
    return 'row-border-dark-gray'; // 어두운 회색
  }

  if (
    patient.locationCodeId !== null &&
    (patient.locationCodeId === 9 ||
      patient.locationCodeId === 10 ||
      patient.locationCodeId === 11)
  ) {
    return 'row-border-blue'; // 파란색
  }

  // 접수취소 & 퇴실 일경우 bg색 변경 추가
  if (
    (patient.memoCodeId !== null && patient.memoCodeId === 24) ||
    (patient.referCodeId !== null &&
      (patient.referCodeId === 5 || patient.referCodeId === 8))
  ) {
    return 'row-border-light-gray'; // 밝은 회색
  }

  if (
    patient.referCodeId !== null &&
    (patient.referCodeId === 4 || patient.referCodeId === 6)
  ) {
    return 'row-border-purple'; // 보라색
  }
  if (patient.referCodeId !== null && patient.referCodeId === 7) {
    return 'row-border-light-green'; // 연두색
  }
  if (patient.referCodeId !== null && patient.referCodeId === 3) {
    return 'row-border-pink'; // 의뢰 요청 (핑크)
  }
  return 'row-border-default';
};

//진료 불필요, 퇴실, 접수
//
