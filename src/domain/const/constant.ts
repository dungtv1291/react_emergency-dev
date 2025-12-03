export enum RESERVED_PATIENT_CODINTION {
  RESOURCE = 6,
  ADMISSION = 4,
  INITIAL_VISIT = 9
}

export enum HOSPITAL_OPERATION_DATETIME {
  TWENTY_FOUR_HOURS = '24시간',
  TWENTY_FOUR_HOUR_RANGE = '00시 00분 00초 ~ 23시 59분 59초',
  DAY = '정규시간',
  WEEK = '토요일',
  WEEKDAY = '평일',
  NOT_AVAILABLE_TIME = '--:--:--'
}

export enum RESOURCE_AVAILABLE_TIME {
  ALL_TIME = '24시간',
  REGULAR_TIME = '정규시간',
  IRREGULAR_TIME = '비정규시간'
}

export enum RESOURCE_CLASSIFICATION {
  ACCEPTABLE = '수용 가능',
  EMERGENCY_TREATMENT_ONLY = '응급처치만 가능',
  BYPASS_REQUIRED = 'Bypass 요함'
}

