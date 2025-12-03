import {
  attechmentSchema,
  basePatientSchema,
  ccSchema,
  consciousnessSchema,
  departmentSchema,
  locationSchema,
  memoSchema,
  noteSchema,
  patientInfoSchema,
  patientStatusSchema,
  referrerSchema,
  referSchema,
  revivalSchema,
  serveritySchema,
  transferSchema,
  visitSchema,
  transferPatientSchema as transferPatientSchemaType,
  editableSchema
} from '@/global-schema/patient/patient-schema';
import {
  bedSchema,
  bedZoneSchema,
  zoneSchema
} from '@/global-schema/station/station-bed-schema';
import { GlobalStateConfigType } from '@/global-state/types/global-comm';
import { isEmptyObject } from '@/utils/validate-utils';

import { z } from 'zod';
const baseTransferPatientSchema = basePatientSchema;

const transferPatientInfoSchema = patientInfoSchema;

const transferPatientBedZoneSchema = bedSchema
  .omit({
    rowIndex: true,
    colIndex: true,
    rowSpan: true,
    colSpan: true
  })
  .merge(
    zoneSchema.omit({
      groupName: true,
      groupType: true,
      zoneColor: true,
      zoneId: true,
      zoneFilter: true
    })
  );

export const transferPatientSchema = baseTransferPatientSchema.extend({
  ...departmentSchema.shape,
  ...transferPatientInfoSchema.shape,
  ...referSchema.shape,
  ...locationSchema.shape,
  ...referrerSchema.shape,
  ...transferSchema.shape,
  ...patientStatusSchema.shape,
  ...serveritySchema.shape,
  ...revivalSchema.shape,
  ...ccSchema.shape,
  ...memoSchema.shape,
  ...attechmentSchema.shape,
  ...noteSchema.shape,
  ...consciousnessSchema.shape,
  ...visitSchema.shape,
  ...referrerSchema.shape,
  ...transferPatientBedZoneSchema.shape,
  ...editableSchema.shape,

  // bed zone
  ...bedSchema.pick({ bedId: true, bedName: true }).shape,
  ...zoneSchema.pick({ zoneName: true }).shape,

  ...bedZoneSchema.shape,
  // 전원환자 field 추가
  ...transferPatientSchemaType.shape,
  firstResgisterId: z.string().nullable()
});

export const responseTransferPatientListSchema = z.array(transferPatientSchema);

export type TransferPatientSchema = z.infer<typeof transferPatientSchema>;

export type ResponseTransferPatientListSchema = z.infer<
  typeof responseTransferPatientListSchema
>;

export const transferPatientFormSchema = transferPatientSchema.extend({
  sys: z.string().nullable(),
  dia: z.string().nullable(),
  heartRate: z.string().nullable(),
  breathRate: z.string().nullable(),
  oxygen: z.string().nullable(),
  temperature: z.string().nullable(),
  bedZone: z.object({
    bedId: z.string().nullable(),
    bedName: z.string().nullable(),
    zoneName: z.string().nullable()
  }),
  date: z.object({
    date: z.string().nullable(),
    time: z.string().nullable()
  })
});

export type TransferPatientFormSchema = z.infer<
  typeof transferPatientFormSchema
>;

export const requestTransferPatientListSchema = transferPatientFormSchema.omit({
  sys: true,
  dia: true,
  heartRate: true,
  breathRate: true,
  oxygen: true,
  temperature: true,
  bedZone: true,
  date: true
});

export type RequestTransferPatientListSchema = z.infer<
  typeof requestTransferPatientListSchema
>;

export const mapToTransferPatientForm = (
  data: Partial<TransferPatientSchema>
) => {
  // vitalSigns 파싱: 없으면 "------"로 기본값 설정
  const vitalSignsParts = (data?.vitalSigns || '------').split('-');
  // 최대 6개까지만 사용하고, 부족하면 null로 채움
  const paddedVitalSigns = vitalSignsParts
    .slice(0, 6)
    .concat(Array(Math.max(0, 6 - vitalSignsParts.length)).fill(null));
  const [
    sys = null,
    dia = null,
    heartRate = null,
    breathRate = null,
    oxygen = null,
    temperature = null
  ] = paddedVitalSigns;

  // referrerDt 파싱: 없으면 null로 초기화
  const [date = null, time = null] = data?.referrerDt
    ? data.referrerDt.split(' ')
    : [];

  return {
    ...data,
    sys,
    dia,
    heartRate,
    breathRate,
    oxygen,
    temperature,
    bedZone: {
      bedId: data?.bedId ?? null,
      bedName: data?.bedName ?? null,
      zoneName: data?.zoneName ?? null
    },
    date: {
      date: date ?? null,
      time: time ?? null
    }
  };
};

export const generateDynamicallySchema = (
  globalStatus: GlobalStateConfigType,
  historyLog?: Partial<TransferPatientSchema> | null
) => {
  if (!historyLog || isEmptyObject(historyLog))
    return transferPatientFormSchema;
  // historyLog 값을 rowData 형식으로 변환
  const mappedHistoryLog = mapToTransferPatientForm(historyLog);
  return transferPatientFormSchema.superRefine((data, ctx) => {
    if (
      String(data.date.date) !== String(mappedHistoryLog.date.date) ||
      String(data.date.time) !== String(mappedHistoryLog.date.time)
    ) {
      const originValue = data.date.date
        ? `${data.date.date} ${data.date.time}`
        : '미정';
      const changeValue = mappedHistoryLog.date.date
        ? `${mappedHistoryLog.date.date} ${mappedHistoryLog.date.time}`
        : '미정';
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        path: ['date'],
        message: `값이 변경됨: ${changeValue} → ${originValue}`
      });
    }

    if (
      'referrerCodeId' in mappedHistoryLog &&
      String(data.referrerCodeId) !== String(mappedHistoryLog.referrerCodeId)
    ) {
      const originValue = globalStatus
        .get('referrer')
        ?.data?.filter(
          (item) => item.id === data.referrerCodeId
        )[0]?.detailCodeName;

      const changeValue = globalStatus
        .get('referrer')
        ?.data?.filter(
          (item) => item.id === Number(mappedHistoryLog.referrerCodeId)
        )[0]?.detailCodeName;
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        path: ['referrerCodeId'],
        message: `값이 변경됨: ${data.referrerCodeId === -1 ? '대기' : `${originValue}`} → ${Number(mappedHistoryLog.referrerCodeId) === -1 ? '대기' : `${changeValue}`}`
      });
    }

    if (
      'referrerName' in mappedHistoryLog &&
      String(data.referrerName) !== String(mappedHistoryLog.referrerName)
    ) {
      const originValue =
        data.referrerCodeId === -1
          ? '미정'
          : data.referrerName
            ? data.referrerName
            : data.referrerEtcName;
      const changeValue =
        Number(mappedHistoryLog.referrerCodeId) === -1
          ? '미정'
          : mappedHistoryLog.referrerName
            ? mappedHistoryLog.referrerName
            : mappedHistoryLog.referrerEtcName;
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        path: ['referrerName'],
        message: `값이 변경됨: ${changeValue} → ${originValue}  `
      });
    }

    if (
      'name' in mappedHistoryLog &&
      String(data.name) !== String(mappedHistoryLog.name)
    ) {
      const originValue = data.name ? data.name : '미정';
      const changeValue = mappedHistoryLog.name
        ? mappedHistoryLog.name
        : '미정';
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        path: ['name'],
        message: `값이 변경됨: ${changeValue} → ${originValue} `
      });
    }

    if (
      'age' in mappedHistoryLog &&
      String(data.age) !== String(mappedHistoryLog.age)
    ) {
      const originValue = data.age ? data.age : '미정';
      const changeValue = mappedHistoryLog.age ? mappedHistoryLog.age : '미정';
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        path: ['age'],
        message: `값이 변경됨: ${changeValue} → ${originValue}`
      });
    }

    if (
      'genderCodeId' in mappedHistoryLog &&
      String(data.genderCodeId) !== String(mappedHistoryLog.genderCodeId)
    ) {
      const originValue =
        globalStatus
          .get('gender')
          ?.data?.filter((item) => item.id === data.genderCodeId)[0]
          ?.detailCodeName ?? '미정';
      const changeValue =
        globalStatus
          .get('gender')
          ?.data?.filter(
            (item) => item.id === Number(mappedHistoryLog.genderCodeId)
          )[0]?.detailCodeName ?? '미정';
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        path: ['genderCodeId'],
        message: `값이 변경됨: ${changeValue} → ${originValue}`
      });
    }

    if (
      'registrationNumber' in mappedHistoryLog &&
      String(data.registrationNumber) !==
        String(mappedHistoryLog.registrationNumber)
    ) {
      const originValue = data.registrationNumber
        ? data.registrationNumber
        : '미정';
      const changeValue = mappedHistoryLog.registrationNumber
        ? mappedHistoryLog.registrationNumber
        : '미정';
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        path: ['registrationNumber'],
        message: `값이 변경됨: ${changeValue} → ${originValue}`
      });
    }

    if (
      'visitCodeId' in mappedHistoryLog &&
      String(data.visitCodeId) !== String(mappedHistoryLog.visitCodeId)
    ) {
      const originValue =
        globalStatus
          .get('visit')
          ?.data?.filter((item) => item.id === data.visitCodeId)[0]
          ?.detailCodeName ?? '미정';
      const changeValue =
        globalStatus
          .get('visit')
          ?.data?.filter(
            (item) => item.id === Number(mappedHistoryLog.visitCodeId)
          )[0]?.detailCodeName ?? '미정';
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        path: ['visitCodeId'],
        message: `값이 변경됨: ${originValue} → ${changeValue}`
      });
    }

    if (
      'admissionConfirmer' in mappedHistoryLog &&
      String(data.admissionConfirmer) !==
        String(mappedHistoryLog.admissionConfirmer)
    ) {
      const originValue = data.admissionConfirmer
        ? data.admissionConfirmer
        : '미정';

      const changeValue = mappedHistoryLog.admissionConfirmer
        ? mappedHistoryLog.admissionConfirmer
        : '미정';
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        path: ['admissionConfirmer'],
        message: `값이 변경됨: ${changeValue} → ${originValue}`
      });
    }

    if (
      'symptoms' in mappedHistoryLog &&
      String(data.symptoms) !== String(mappedHistoryLog.symptoms)
    ) {
      const originValue = data.symptoms ? data.symptoms : '미정';
      const changeValue = mappedHistoryLog.symptoms
        ? mappedHistoryLog.symptoms
        : '미정';
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        path: ['symptoms'],
        message: `값이 변경됨: ${changeValue} → ${originValue}  `
      });
    }

    if (
      'diagnosis' in mappedHistoryLog &&
      String(data.diagnosis) !== String(mappedHistoryLog.diagnosis)
    ) {
      const originValue = data.diagnosis ? data.diagnosis : '미정';
      const changeValue = mappedHistoryLog.diagnosis
        ? mappedHistoryLog.diagnosis
        : '미정';
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        path: ['diagnosis'],
        message: `값이 변경됨: ${changeValue} → ${originValue}`
      });
    }

    if (
      'referralReason' in mappedHistoryLog &&
      String(data.referralReason) !== String(mappedHistoryLog.referralReason)
    ) {
      const originValue = data.referralReason ? data.referralReason : '미정';
      const changeValue = mappedHistoryLog.referralReason
        ? mappedHistoryLog.referralReason
        : '미정';
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        path: ['referralReason'],
        message: `값이 변경됨: ${changeValue} → ${originValue}`
      });
    }

    if (
      'forwardingInfo' in mappedHistoryLog &&
      String(data.forwardingInfo) !== String(mappedHistoryLog.forwardingInfo)
    ) {
      const originValue = data.forwardingInfo ? data.forwardingInfo : '미정';
      const changeValue = mappedHistoryLog.forwardingInfo
        ? mappedHistoryLog.forwardingInfo
        : '미정';
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        path: ['forwardingInfo'],
        message: `값이 변경됨: ${changeValue} → ${originValue}`
      });
    }

    if (
      'sys' in mappedHistoryLog &&
      String(data.sys) !== String(mappedHistoryLog.sys)
    ) {
      const originValue = data.sys
        ? data.sys.length > 0
          ? data.sys
          : '미확인'
        : '미확인';
      const changeValue = mappedHistoryLog.sys
        ? mappedHistoryLog.sys.length > 0
          ? mappedHistoryLog.sys
          : '미확인'
        : '미확인';
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        path: ['sys'],
        message: `값이 변경됨: ${changeValue} → ${originValue}`
      });
    }

    if (
      'dia' in mappedHistoryLog &&
      String(data.dia) !== String(mappedHistoryLog.dia)
    ) {
      const originValue = data.dia
        ? data.dia.length > 0
          ? data.dia
          : '미확인'
        : '미확인';
      const changeValue = mappedHistoryLog.dia
        ? mappedHistoryLog.dia.length > 0
          ? mappedHistoryLog.dia
          : '미확인'
        : '미확인';
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        path: ['dia'],
        message: `값이 변경됨: ${changeValue} → ${originValue}`
      });
    }

    if (
      'heartRate' in mappedHistoryLog &&
      String(data.heartRate) !== String(mappedHistoryLog.heartRate)
    ) {
      const originValue = data.heartRate ? data.heartRate : '미확인';
      const changeValue = mappedHistoryLog.heartRate
        ? mappedHistoryLog.heartRate
        : '미확인';
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        path: ['heartRate'],
        message: `값이 변경됨: ${changeValue} → ${originValue}`
      });
    }

    if (
      'breathRate' in mappedHistoryLog &&
      String(data.breathRate) !== String(mappedHistoryLog.breathRate)
    ) {
      const originValue = data.breathRate ? data.breathRate : '미확인';
      const changeValue = mappedHistoryLog.breathRate
        ? mappedHistoryLog.breathRate
        : '미확인';
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        path: ['breathRate'],
        message: `값이 변경됨: ${changeValue} → ${originValue}`
      });
    }

    if (
      'oxygen' in mappedHistoryLog &&
      String(data.oxygen) !== String(mappedHistoryLog.oxygen)
    ) {
      const originValue = data.oxygen ? data.oxygen : '미확인';
      const changeValue = mappedHistoryLog.oxygen
        ? mappedHistoryLog.oxygen
        : '미확인';
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        path: ['oxygen'],
        message: `값이 변경됨: ${changeValue} → ${originValue}`
      });
    }

    if (
      'temperature' in mappedHistoryLog &&
      String(data.temperature) !== String(mappedHistoryLog.temperature)
    ) {
      const originValue = data.temperature ? data.temperature : '미확인';
      const changeValue = mappedHistoryLog.temperature
        ? mappedHistoryLog.temperature
        : '미확인';
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        path: ['temperature'],
        message: `값이 변경됨: ${changeValue} → ${originValue}`
      });
    }

    if (
      'consciousnessCodeId' in mappedHistoryLog &&
      String(data.consciousnessCodeId) !==
        String(mappedHistoryLog.consciousnessCodeId)
    ) {
      const originValue =
        globalStatus
          .get('consciousness')
          ?.data?.filter((item) => item.id === data.consciousnessCodeId)[0]
          ?.detailCodeName ?? '미정';
      const changeValue =
        globalStatus
          .get('consciousness')
          ?.data?.filter(
            (item) => item.id === Number(mappedHistoryLog.consciousnessCodeId)
          )[0]?.detailCodeName ?? '미정';
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        path: ['consciousnessCodeId'],
        message: `값이 변경됨: ${changeValue} → ${originValue}`
      });
    }

    if (
      'memoCodeId' in mappedHistoryLog &&
      String(data.memoCodeId) !== String(mappedHistoryLog.memoCodeId)
    ) {
      const originValue =
        globalStatus
          .get('memo')
          ?.data?.filter((item) => item.id === data.memoCodeId)[0]
          ?.detailCodeName ?? '미정';
      const changeValue =
        globalStatus
          .get('memo')
          ?.data?.filter(
            (item) => item.id === Number(mappedHistoryLog.memoCodeId)
          )[0]?.detailCodeName ?? '미정';
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        path: ['memoCodeId'],
        message: `값이 변경됨: ${changeValue} → ${originValue}`
      });
    }

    if (
      'memo' in mappedHistoryLog &&
      String(data.memo) !== String(mappedHistoryLog.memo)
    ) {
      const originValue = data.memo ? data.memo : '미정';
      const changeValue = mappedHistoryLog.memo
        ? mappedHistoryLog.memo
        : '미정';
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        path: ['memo'],
        message: `값이 변경됨: ${changeValue} → ${originValue}`
      });
    }

    if (
      'referCodeId' in mappedHistoryLog &&
      String(data.referCodeId) !== String(mappedHistoryLog.referCodeId)
    ) {
      const originValue =
        globalStatus
          .get('refer')
          ?.data?.filter((item) => item.id === data.referCodeId)[0]
          ?.detailCodeName ?? '미정';
      const changeValue =
        globalStatus
          .get('refer')
          ?.data?.filter(
            (item) => item.id === Number(mappedHistoryLog.referCodeId)
          )[0]?.detailCodeName ?? '미정';
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        path: ['referCodeId'],
        message: `값이 변경됨:${changeValue} → ${originValue}`
      });
    }

    if (
      'locationCodeId' in mappedHistoryLog &&
      String(data.locationCodeId) !== String(mappedHistoryLog.locationCodeId)
    ) {
      const originValue =
        globalStatus
          .get('location')
          ?.data?.filter((item) => item.id === data.locationCodeId)[0]
          ?.detailCodeName ?? '미정';
      const changeValue =
        globalStatus
          .get('location')
          ?.data?.filter(
            (item) => item.id === Number(mappedHistoryLog.locationCodeId)
          )[0]?.detailCodeName ?? '미정';
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        path: ['locationCodeId'],
        message: `값이 변경됨: ${changeValue} → ${originValue}`
      });
    }

    if (String(data.bedZone.bedId) !== String(mappedHistoryLog.bedZone.bedId)) {
      const originValue = data.bedZone.bedId
        ? `${data.bedZone.zoneName}${data.bedZone.bedName}`
        : '미정';
      const changeValue = mappedHistoryLog.bedZone.bedId
        ? `${mappedHistoryLog.bedZone.zoneName}${mappedHistoryLog.bedZone.bedName}`
        : '미정';
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        path: ['bedZone'],
        message: `값이 변경됨: ${changeValue} → ${originValue}`
      });
    }

    if (
      'departmentId' in mappedHistoryLog &&
      String(data.departmentId) !== String(mappedHistoryLog.departmentId)
    ) {
      const originValue = globalStatus
        .get('department')
        ?.data?.filter(
          (item) => item.departmentId === data.departmentId
        )[0]?.departmentName;

      const changeValue = globalStatus
        .get('department')
        ?.data?.filter(
          (item) => item.departmentId === mappedHistoryLog.departmentId
        )[0]?.departmentName;
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        path: ['departmentId'],
        message: `값이 변경됨: ${changeValue} → ${originValue}`
      });
    }

    if (
      'severityCodeId' in mappedHistoryLog &&
      String(data.severityCodeId) !== String(mappedHistoryLog.severityCodeId)
    ) {
      const originValue =
        globalStatus
          .get('severity')
          ?.data?.filter((item) => item.id === data.severityCodeId)[0]
          ?.detailCodeName ?? '미정';
      const changeValue =
        globalStatus
          .get('severity')
          ?.data?.filter(
            (item) => item.id === Number(mappedHistoryLog.severityCodeId)
          )[0]?.detailCodeName ?? '미정';
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        path: ['severityCodeId'],
        message: `값이 변경됨: ${changeValue} → ${originValue}`
      });
    }

    if (
      'isolationNeeded' in mappedHistoryLog &&
      String(data.isolationNeeded) !== String(mappedHistoryLog.isolationNeeded)
    ) {
      const originValue = data.isolationNeeded ? '격리' : '해제';
      const changeValue = mappedHistoryLog.isolationNeeded ? '격리' : '해제';
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        path: ['isolationNeeded'],
        message: `값이 변경됨: ${changeValue} → ${originValue}`
      });
    }

    if (
      'revivalCpr' in mappedHistoryLog &&
      String(data.revivalCpr) !== String(mappedHistoryLog.revivalCpr)
    ) {
      const originValue = data.revivalCpr ? '실시' : '미실시';
      const changeValue = mappedHistoryLog.revivalCpr ? '실시' : '미실시';
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        path: ['revivalCpr'],
        message: `값이 변경됨: ${changeValue} → ${originValue}`
      });
    }

    if (
      'revivalEcmo' in mappedHistoryLog &&
      String(data.revivalEcmo) !== String(mappedHistoryLog.revivalEcmo)
    ) {
      const originaValue = data.revivalEcmo ? '실시' : '미실시';
      const changeValue = mappedHistoryLog.revivalEcmo ? '실시' : '미실시';
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        path: ['revivalEcmo'],
        message: `값이 변경됨: ${changeValue} → ${originaValue}`
      });
    }

    if (
      'revivalEtc' in mappedHistoryLog &&
      String(data.revivalEtc) !== String(mappedHistoryLog.revivalEtc)
    ) {
      const originValue = data.revivalEtc ? data.revivalEtc : '미정';
      const changeValue = mappedHistoryLog.revivalEtc
        ? mappedHistoryLog.revivalEtc
        : '미정';
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        path: ['revivalEtc'],
        message: `값이 변경됨: ${changeValue} → ${originValue}`
      });
    }
  });
};
