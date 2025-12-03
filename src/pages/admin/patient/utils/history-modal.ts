import { TransferPatientSchema } from '../schema/transfer-patient';
import { TransferPatientLog } from '../schema/transfer-patient-log';
export interface PreprocessedLog {
  logIndex: number;
  action: string;
  changeType: string;
  changeDateTime: string;
  changeUser: string;
  changeValue: Partial<TransferPatientSchema>;
  patientId: string;
  changer: string;
  difference: Record<
    keyof TransferPatientSchema,
    {
      oldValue: string;
      newValue: string;
      fieldLabel: string;
      areaTitle: string;
    }
  >;
}
interface AreaList {
  areaTitle: string;
  areaFields: Array<{
    fieldKey: string;
    fieldLabel: string;
  }>;
}

/**
 * @todo
 *
 */
const clazzMap: Record<string, string> = {
  refer: '의뢰 변경',
  department: '병상 변경',
  severity: '중증도 변경',
  memo: '메모 변경',
  specialnotes: '병상현황 변경',
  bed: '병상 변경',
  location: '위치 변경',
  treatment: '치료 기록',
  register: '환자 등록'
};

export const parseChangeClazz = (clazzName: string): string => {
  if (!clazzName) return '전체';

  const lowerClazzName = clazzName.toLowerCase();
  for (const key in clazzMap) {
    if (lowerClazzName.includes(key)) {
      return clazzMap[key];
    }
  }
  return '전체'; // 기본값
};
export const parsePatientData = (
  patientInfo: string | null
): TransferPatientSchema => {
  if (!patientInfo) return {} as TransferPatientSchema;

  const match = patientInfo.match(/\(([\s\S]*)\)$/);
  if (!match || !match[1]) return {} as TransferPatientSchema;

  const innerString = match[1];
  const keyValuePairs = innerString.split(', ');

  const patientData = {} as TransferPatientSchema;
  keyValuePairs.forEach((pair) => {
    const [key, value] = pair.split('=');
    if (key && value) {
      const trimKey = key.trim() as keyof Partial<TransferPatientSchema>;
      let trimValue: string | number | null | boolean = value.trim();

      // "null" 문자열을 실제 null 값으로 변환
      if (trimValue.toLowerCase() === 'null') {
        trimValue = null;
      }
      // Boolean 값 변환을 숫자 변환보다 먼저 실행
      else if (
        trimValue.toLowerCase() === 'true' ||
        trimValue.toLowerCase() === 'false'
      ) {
        trimValue = trimValue.toLowerCase() === 'true';
      }
      // 숫자인 경우 자동 변환 (소수점도 지원)

      (patientData as Record<string, unknown>)[trimKey] = trimValue;
    }
  });

  return patientData;
};

export const preprocessHistoryList = (historyList: TransferPatientLog[]) => {
  if (!historyList || historyList.length === 0) return [];

  return historyList
    .sort(
      (a, b) =>
        new Date(b.changeDate).getTime() - new Date(a.changeDate).getTime()
    )
    .map(
      (log, idx) =>
        ({
          logIndex: idx,
          action: log.changeType,
          changeType: parseChangeClazz(log.clazzName),
          changeDateTime: log.changeDate,
          changeUser: log.changer,
          changeValue: parsePatientData(log.changeValue),
          patientId: log.patientId,
          changer: log.changer,
          difference: {}
        }) as PreprocessedLog
    );
};

export const groupLogsByDate = (
  logs: PreprocessedLog[]
): Record<string, PreprocessedLog[]> => {
  if (logs.length === 0) return {};
  return logs.reduce(
    (acc, log) => {
      const changeDate = log.changeDateTime.split(' ')[0];
      if (!acc[changeDate]) acc[changeDate] = [];
      acc[changeDate].push(log);
      return acc;
    },
    {} as Record<string, PreprocessedLog[]>
  );
};

const areaList: AreaList[] = [
  {
    areaTitle: '인적사항',
    areaFields: [
      { fieldKey: 'referrerId', fieldLabel: '의뢰자' },
      { fieldKey: 'referrerCodeId', fieldLabel: '의뢰자' },
      { fieldKey: 'referrerEtcName', fieldLabel: '의뢰자' },
      { fieldKey: 'name', fieldLabel: '이름' },
      { fieldKey: 'age', fieldLabel: '나이' },
      { fieldKey: 'genderCodeId', fieldLabel: '성별' },
      { fieldKey: 'registrationNumber', fieldLabel: '환자등록번호' },
      { fieldKey: 'visitCodeId', fieldLabel: '초진여부' },
      { fieldKey: 'admissionConfirmer', fieldLabel: '수용확정자' }
    ]
  },
  {
    areaTitle: '의뢰정보',
    areaFields: [
      { fieldKey: 'symptoms', fieldLabel: '증상' },
      { fieldKey: 'diagnosis', fieldLabel: '진단명' },
      { fieldKey: 'referralReason', fieldLabel: '의뢰사유' },
      { fieldKey: 'forwardingInfo', fieldLabel: '전달사항' }
    ]
  },
  {
    areaTitle: '현재상태',
    areaFields: [
      { fieldKey: 'vitalSigns', fieldLabel: '활력징후' },
      { fieldKey: 'consciousnessCodeId', fieldLabel: '의식상태' },
      { fieldKey: 'memo', fieldLabel: '메모' },
      { fieldKey: 'memoCodeId', fieldLabel: '메모' }
    ]
  },
  {
    areaTitle: '추가정보',
    areaFields: [
      { fieldKey: 'referCodeId', fieldLabel: '의뢰분류' },
      { fieldKey: 'locationCodeId', fieldLabel: '위치분류' },
      { fieldKey: 'bedId', fieldLabel: '병상번호' },
      { fieldKey: 'severityCodeId', fieldLabel: '중증도(KTAS)' },
      { fieldKey: 'departmentId', fieldLabel: '진료과' },
      { fieldKey: 'isolationContact', fieldLabel: '격리필요 - 접촉' },
      { fieldKey: 'isolationDroplet', fieldLabel: '격리필요 - 비말' },
      { fieldKey: 'isolationCre', fieldLabel: '격리필요 - CRE' },
      { fieldKey: 'isolationEtc', fieldLabel: '격리필요 - 기타' },
      { fieldKey: 'revivalCpr', fieldLabel: '소생여부 - CPR' },
      { fieldKey: 'revivalEcmo', fieldLabel: '소생여부 - ECMO' },
      { fieldKey: 'revivalEtc', fieldLabel: '소생여부 - 기타' }
    ]
  }
];

export const compareChangeValues = (logs: Array<PreprocessedLog>) => {
  // Clone the logs array to avoid modifying the original
  const updatedLogs = JSON.parse(JSON.stringify(logs));

  type FieldMap = Record<string, { areaTitle: string; fieldLabel: string }>;
  const fieldMap: FieldMap = {};
  areaList.forEach((area) => {
    area.areaFields.forEach((field) => {
      fieldMap[field.fieldKey] = {
        areaTitle: area.areaTitle,
        fieldLabel: field.fieldLabel
      };
    });
  });

  // Iterate through logs from index 0 to length-2 to compare n and n+1
  for (let i = 0; i < updatedLogs.length - 1; i++) {
    const logN = updatedLogs[i];
    const logNPlus1 = updatedLogs[i + 1];

    // Initialize difference object for log n
    logN.difference = {};

    // Compare changeValue objects
    const changeValueN = logN.changeValue;
    const changeValueNPlus1 = logNPlus1.changeValue;

    // Compare each field and map to areaList if applicable
    Object.keys(changeValueN).forEach((key) => {
      const valueN = changeValueN[key];
      const valueNPlus1 = changeValueNPlus1[key];

      // Check if values are different (handling null/undefined cases)
      if (
        valueN !== valueNPlus1 &&
        !(valueN === null && valueNPlus1 === undefined) &&
        !(valueN === undefined && valueNPlus1 === null)
      ) {
        if (fieldMap[key]) {
          const diffEntry = {
            oldValue: valueNPlus1,
            newValue: valueN,
            fieldLabel: '',
            areaTitle: ''
          };
          diffEntry.areaTitle = fieldMap[key].areaTitle;
          diffEntry.fieldLabel = fieldMap[key].fieldLabel;
          logN.difference[key] = diffEntry;
        }
      }
    });

    // If no differences, remove the difference field
    // if (Object.keys(logN.difference).length === 0) {
    //   delete logN.difference;
    // }
  }

  // Return the updated logs
  return updatedLogs;
};
