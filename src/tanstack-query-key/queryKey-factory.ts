/**
 * @description
 * Commcode query key 기본적으로 COMMCODE_BASE_QUERY_KEY과 APIURL을 사용한다.
 * @enum {string} COMMCODE_QUERY_KEY
 * @property {string} COMMCODE_BASE_QUERY_KEY - Commcode base query key
 * @property {string} COMMCODE_SUB_KEYS - Commcode sub query key
 * @property {string} DEPARTMENT - department code api endpoint
 * @property {string} HOSPITAL - hospital code api endpoint
 * @property {string} GENDER - gender code api endpoint
 * @property {string} CONSCIOUSNESS - consciousness code api endpoint
 * @property {string} LOCATION - location code api endpoint
 * @property {string} MEMO - memo code api endpoint
 * @property {string} REFER - refer code api endpoint
 * @property {string} SEVERITY - severity code api endpoint
 * @property {string} REFERRER - referrer code api endpoint
 * @property {string} VISIT - visit code api endpoint
 * @property {string} RESPONSE_STATUS - response status code api endpoint

 */
export enum COMMCODE_SUB_KEYS {
  DEPARTMENT = 'hospital/departments',
  HOSPITAL = 'hospital',
  GENDER = 'code/COM001',
  CONSCIOUSNESS = 'code/COM007',
  LOCATION = 'code/COM004',
  MEMO = 'code/COM012',
  REFER = 'code/COM003',
  SEVERITY = 'code/COM006',
  REFERRER = 'code/COM014',
  VISIT = 'code/COM015',
  RESPONSE_STATUS = 'code/COM009',//  전원환자 응답 모달 폼의 사용될 API
  REQUEST_STATUS = 'code/COM010',
  JOB_HOSPITAL = 'code/COM016',
  JOB_PRMD = 'code/COM017',
  ATTACHMENT = 'code/COM018'
}
/**
 * @description
 * Patient query key 기본적으로 PATIENT_BASE_QUERY_KEY과 APIURL을 사용한다.
 * @enum {string} PATIENT_QUERY_KEY
 * @property {string} PATIENT_BASE_QUERY_KEY - Patient base query key
 * @property {string} PATIENT_QUERY_KEY - Patient query key
 * @property {string} PATIENT_BEDLIST_QUERY_KEY - Patient bedlist query key
 */
export enum PATIENT_SUB_KEYS {
  PATIENT = 'list',
  REFER = 'refer',
  BEDLIST = 'bedlist',
  DASHBOARD = 'dashboard'
}
/**
 * @description
 * Bed query key 기본적으로 BED_BASE_QUERY_KEY과 APIURL을 사용한다.
 * @enum {string} BED_PAGE_QUERY_KEY
 * @property {string} BED_BASE_QUERY_KEY - Bed base query ke
 * @property {string} BED_REFER_QUERY_KEY - queryKey는 endPoint를 의미한다.
 * @property {string} BED_GROUP_QUERY_KEY - queryKey는 endPoint를 의미한다.
 */
export enum BED_SUB_KEYS {
  GROUP = 'group',
  REFER = 'refer',
  BED_ZONE = 'zone'
}
export enum RESOURCE_SUB_KEYS {
  DISEASE = 'disease',
  AVAILABLE = 'disease/available',
  SYMPTOM = 'symptom'
}

export enum SUPABASE_SUB_KEYS {
  PATIENT = 'patient'
}

export enum HOSPITAL_SUB_KEYS {
  OPERATION_HOURS = 'operating-hours'
}

/**
 * @description
 * Menu query key 기본적으로 MENU_BASE_QUERY_KEY과 APIURL을 사용한다.
 * @enum {string} MENU_QUERY_KEY
 * @property {string} MENU_BASE_QUERY_KEY - Menu base query key
 * @property {string} MENU_SUB_KEYS - Menu sub query key
 * @property {string} HEAD - menu head api endpoint
 * @property {string} SUBMENU - menu submenu api endpoint
 * @property {string} MAIN - menu main api endpoint
 */
export enum MENU_SUB_KEYS {
  HEAD = 'head',
  SUBMENU = 'sub',
  MAIN = 'main'
}

export enum TRANSFER_SUB_KEYS {
  REQUEST = 'request',
  INCOMING = 'request/incoming',
  REQUEST_AVAILABLE_PATIENT = 'request/available',
  TRANSFER_REQUEST_PATIENT = 'request/patient',
  TRANSFER_RESPONSE_PATIENT = 'request/incoming'
}
/**
 * @description
 * Chat query key 기본적으로 CHAT_BASE_QUERY_KEY과 APIURL을 사용한다.
 * @enum {string} CHAT_QUERY_KEY
 * @property {string} CHAT_BASE_QUERY_KEY - Chat base query key
 * @property {string} CHAT_SUB_KEYS - Chat sub query key
 * @property {string} ROOM - chat room api endpoint
 */
export enum CHAT_SUB_KEYS {
  ROOM_LIST = 'room/list',
  MESSAGES_LIST = 'message', // message list조회/단일 message 조회
  ROOM_BY_ID = 'room',
  MEMBERS = 'members',
  ENABLE_MEMBERS_TARGET = 'members/target',
  FILES_BY_ROOM_ID = 'files',
  UNREAD_BY_ROOM_ID = 'unread'
}

export enum QUERY_KEYS {
  COMMCODE = 'global-commcode',
  BED = 'bed',
  PATIENT = 'patient',
  TRANSFER = 'transfer',
  TRANSFER_NOTIFICATION = 'rest/v1/transfer',
  SUPABASE = 'supabase',
  RESOURCE = 'resource',
  HOSPITAL = 'hospital',
  MENU = 'menu',
  CHAT = 'chat',
  AUTH = 'auth',
  CASE = 'case',
  PRMD = '119',
  DOWNLOAD = 'download',
  EMERGENCY = 'emergency',
  MEMBERSHIP = 'uss/umt/mber/admin'
}
export enum AUTH_SUB_KEYS {
  CHECK_JOIN_CODE = 'check-join-code',
  CHECK_MEMBER_ID = 'check-id',
  FIND_MEMBER_ID = 'id'
}

export enum CASE_SUB_KEYS {
  LIST = 'list',
  COUNT = 'count',
  HOSPITAL_DETAIL = 'hospital',
  PRMD_DETAIL = 'prmd',
  REPLY = 'reply' // 사례 댓글 조회사례 댓글 조회
}

export enum EMERGENCY_SUB_KEYS {
  TRANSFER = 'transfer',
  HOSPITAL = 'hospital',
  NEDIS = 'nedis',
  PRMD = 'prmd',
  PRMD_STATUS = 'prmd-status'
}

export enum MEMBERSHIP_SUB_KEYS {
  LIST = 'list'
}

export const createQueryKey = {
  commCode: {
    all: () => [QUERY_KEYS.COMMCODE],
    department: () => [QUERY_KEYS.COMMCODE, COMMCODE_SUB_KEYS.DEPARTMENT],
    hospital: () => [QUERY_KEYS.COMMCODE, COMMCODE_SUB_KEYS.HOSPITAL],
    gender: () => [QUERY_KEYS.COMMCODE, COMMCODE_SUB_KEYS.GENDER],
    consciousness: () => [QUERY_KEYS.COMMCODE, COMMCODE_SUB_KEYS.CONSCIOUSNESS],
    location: () => [QUERY_KEYS.COMMCODE, COMMCODE_SUB_KEYS.LOCATION],
    memo: () => [QUERY_KEYS.COMMCODE, COMMCODE_SUB_KEYS.MEMO],
    refer: () => [QUERY_KEYS.COMMCODE, COMMCODE_SUB_KEYS.REFER],
    severity: () => [QUERY_KEYS.COMMCODE, COMMCODE_SUB_KEYS.SEVERITY],
    referrer: () => [QUERY_KEYS.COMMCODE, COMMCODE_SUB_KEYS.REFERRER],
    visit: () => [QUERY_KEYS.COMMCODE, COMMCODE_SUB_KEYS.VISIT],
    responseTransferStatus: () => [
      QUERY_KEYS.COMMCODE,
      COMMCODE_SUB_KEYS.RESPONSE_STATUS
    ],
    requestTransferStatus: () => [
      QUERY_KEYS.COMMCODE,
      COMMCODE_SUB_KEYS.REQUEST_STATUS
    ],
    jobHospital: () => [QUERY_KEYS.COMMCODE, COMMCODE_SUB_KEYS.JOB_HOSPITAL],
    jobPrmd: () => [QUERY_KEYS.COMMCODE, COMMCODE_SUB_KEYS.JOB_PRMD],
    attachment: () => [QUERY_KEYS.COMMCODE, COMMCODE_SUB_KEYS.ATTACHMENT],
    byId: ({ id, code }: { id: string; code: keyof COMMCODE_SUB_KEYS }) => [
      QUERY_KEYS.COMMCODE,
      'byId',
      id,
      code
    ],
    departmentByHospitalId: (hospitalId: string) => [
      QUERY_KEYS.COMMCODE,
      COMMCODE_SUB_KEYS.DEPARTMENT,
      hospitalId
    ]
  },
  bed: {
    all: () => [QUERY_KEYS.BED],
    refer: () => [QUERY_KEYS.BED, BED_SUB_KEYS.REFER], //전원의뢰 환자
    bedZone: () => [QUERY_KEYS.BED, BED_SUB_KEYS.BED_ZONE],
    group: () => [QUERY_KEYS.BED, BED_SUB_KEYS.GROUP], //bed&zone / 기존 환자 정보
    byId: (id: string) => [QUERY_KEYS.BED, 'byId', id],
    bedZoneDownload: (zoneFilter: string) => [QUERY_KEYS.BED, QUERY_KEYS.DOWNLOAD, zoneFilter]
  },
  patient: {
    all: () => [QUERY_KEYS.PATIENT],
    patient: () => [QUERY_KEYS.PATIENT, PATIENT_SUB_KEYS.PATIENT], // 환자정보
    bedList: () => [QUERY_KEYS.PATIENT, PATIENT_SUB_KEYS.BEDLIST], // bed&zone group안에 있는 환자정보와 동일함 // 병상 환자 목록 조회
    refer: () => [QUERY_KEYS.PATIENT, PATIENT_SUB_KEYS.REFER], // 예약환자
    byId: (id: string) => [QUERY_KEYS.PATIENT, id],
    dahsboard: () => [QUERY_KEYS.PATIENT, PATIENT_SUB_KEYS.DASHBOARD]
  },
  supabase: {
    patient: () => [QUERY_KEYS.SUPABASE, SUPABASE_SUB_KEYS.PATIENT]
  },
  resource: {
    all: () => [QUERY_KEYS.RESOURCE],
    disease: () => [QUERY_KEYS.RESOURCE, RESOURCE_SUB_KEYS.DISEASE],
    diseaseById: (id: string) => [
      QUERY_KEYS.RESOURCE,
      RESOURCE_SUB_KEYS.DISEASE,
      id
    ],
    diseaseAvailable: () => [QUERY_KEYS.RESOURCE, RESOURCE_SUB_KEYS.AVAILABLE],
    symptom: () => [QUERY_KEYS.RESOURCE, RESOURCE_SUB_KEYS.SYMPTOM]
  },
  hospital: {
    all: () => [QUERY_KEYS.HOSPITAL],
    operationHours: () => [
      QUERY_KEYS.HOSPITAL,
      HOSPITAL_SUB_KEYS.OPERATION_HOURS
    ]
  },
  menu: {
    all: () => [QUERY_KEYS.MENU],
    head: () => [QUERY_KEYS.MENU, MENU_SUB_KEYS.HEAD],
    submenu: (upperMenuId: number) => [
      QUERY_KEYS.MENU,
      MENU_SUB_KEYS.SUBMENU,
      upperMenuId
    ],
    main: () => [QUERY_KEYS.MENU, MENU_SUB_KEYS.MAIN]
  },
  transfer: {
    all: () => [QUERY_KEYS.TRANSFER],
    request: (transferType?: 'EMERGENCY' | 'GENERAL' | '') => [QUERY_KEYS.TRANSFER, TRANSFER_SUB_KEYS.REQUEST, transferType ?? ''],
    incoming: (transferType?: 'EMERGENCY' | 'GENERAL' | '') => [QUERY_KEYS.TRANSFER, TRANSFER_SUB_KEYS.INCOMING, transferType ?? ''],
    requestAvailablePatient: () => [
      QUERY_KEYS.TRANSFER,
      TRANSFER_SUB_KEYS.REQUEST_AVAILABLE_PATIENT
    ],
    transferRequestPatient: (transferPatientId: string) => [
      QUERY_KEYS.TRANSFER,
      TRANSFER_SUB_KEYS.TRANSFER_REQUEST_PATIENT,
      transferPatientId
    ],
    transferResponsePatient: (transferPatientId: string) => [
      QUERY_KEYS.TRANSFER,
      TRANSFER_SUB_KEYS.TRANSFER_RESPONSE_PATIENT,
      transferPatientId
    ]
  },
  chat: {
    all: () => [QUERY_KEYS.CHAT],
    room: () => [QUERY_KEYS.CHAT, CHAT_SUB_KEYS.ROOM_LIST],
    messageList: (roomId: string, queryString: string = '') => [
      QUERY_KEYS.CHAT,
      CHAT_SUB_KEYS.MESSAGES_LIST,
      roomId,
      queryString
    ],
    messageById: (messageId: string) => [
      QUERY_KEYS.CHAT,
      CHAT_SUB_KEYS.MESSAGES_LIST,
      messageId
    ],
    roomById: (roomId: string) => [
      QUERY_KEYS.CHAT,
      CHAT_SUB_KEYS.ROOM_BY_ID,
      roomId
    ],
    enableInviteMemberByRoomId: (roomId: string) => [
      QUERY_KEYS.CHAT,
      CHAT_SUB_KEYS.ROOM_BY_ID,
      roomId,
      CHAT_SUB_KEYS.ENABLE_MEMBERS_TARGET
    ],
    enableInviteMemberByRoomType: (roomType: string) => [
      QUERY_KEYS.CHAT,
      CHAT_SUB_KEYS.ROOM_BY_ID,
      roomType,
      CHAT_SUB_KEYS.ENABLE_MEMBERS_TARGET
    ],
    filesByRoomId: (roomId: string) => [
      QUERY_KEYS.CHAT,
      CHAT_SUB_KEYS.MESSAGES_LIST,
      roomId,
      CHAT_SUB_KEYS.FILES_BY_ROOM_ID
    ],
    unreadByRoomId: (roomId: string) => [
      QUERY_KEYS.CHAT,
      CHAT_SUB_KEYS.MESSAGES_LIST,
      roomId,
      CHAT_SUB_KEYS.UNREAD_BY_ROOM_ID
    ],
    memberByRoomId: (roomId: string) => [
      QUERY_KEYS.CHAT,
      CHAT_SUB_KEYS.ROOM_BY_ID,
      roomId,
      CHAT_SUB_KEYS.MEMBERS,
    ]
  },
  auth: {
    all: () => [QUERY_KEYS.AUTH],
    checkJoinCode: (joinCode: string, joinType: string) => [
      QUERY_KEYS.AUTH,
      AUTH_SUB_KEYS.CHECK_JOIN_CODE,
      joinCode,
      joinType
    ],
    checkMemberId: (memberId: string) => [
      QUERY_KEYS.AUTH,
      AUTH_SUB_KEYS.CHECK_MEMBER_ID,
      memberId
    ],
    findMemberId: (phoneNumber: string) => [
      QUERY_KEYS.AUTH,
      AUTH_SUB_KEYS.FIND_MEMBER_ID,
      phoneNumber
    ],
    getMember: () => [QUERY_KEYS.AUTH]
  },
  transferNotification: {
    transferNotificationByHospitalId: (hospitalId: string) => [
      QUERY_KEYS.TRANSFER,
      QUERY_KEYS.TRANSFER_NOTIFICATION,
      hospitalId
    ]
  },
  case: {
    all: () => [QUERY_KEYS.CASE],
    list: ({
      pageParam,
      recordCountPerPage,
      caseType,
      searchCondition,
      searchKeyword,
      startDate,
      endDate
    }: {
      pageParam: number;
      recordCountPerPage: number;
      caseType: string;
      searchCondition: string;
      searchKeyword: string;
      startDate: string;
      endDate: string;
    }) => [
      QUERY_KEYS.CASE,
      CASE_SUB_KEYS.LIST,
      pageParam,
      recordCountPerPage,
      caseType,
      searchCondition,
      searchKeyword,
      startDate,
      endDate
    ],
    count: ({
      pageParam,
      recordCountPerPage,
      caseType,
      searchCondition,
      searchKeyword,
      startDate,
      endDate
    }: {
      pageParam: number;
      recordCountPerPage: number;
      caseType: string;
      searchCondition: string;
      searchKeyword: string;
      startDate: string;
      endDate: string;
    }) => [
      QUERY_KEYS.CASE,
      CASE_SUB_KEYS.COUNT,
      pageParam,
      recordCountPerPage,
      caseType,
      searchCondition,
      searchKeyword,
      startDate,
      endDate
    ],
    hospitalDetail: (caseId: string) => [
      QUERY_KEYS.CASE,
      CASE_SUB_KEYS.HOSPITAL_DETAIL,
      caseId
    ],
    prmdDetail: (caseId: string) => [
      QUERY_KEYS.CASE,
      CASE_SUB_KEYS.PRMD_DETAIL,
      caseId
    ],
    reply: (caseType: string, caseId: string) => [
      QUERY_KEYS.CASE,
      CASE_SUB_KEYS.REPLY,
      caseType,
      caseId
    ]
  },
  prmd: {
    all: () => [QUERY_KEYS.PRMD],
    list: () => [QUERY_KEYS.PRMD]
  },
  emergency: {
    all: (searchTime: string) => [QUERY_KEYS.EMERGENCY, searchTime],
    transfer: () => [QUERY_KEYS.EMERGENCY, EMERGENCY_SUB_KEYS.TRANSFER],
    hospitalNedis: () => [QUERY_KEYS.EMERGENCY, EMERGENCY_SUB_KEYS.HOSPITAL, EMERGENCY_SUB_KEYS.NEDIS],
    hospital: () => [QUERY_KEYS.EMERGENCY, EMERGENCY_SUB_KEYS.HOSPITAL],
    prmd: () => [QUERY_KEYS.EMERGENCY, EMERGENCY_SUB_KEYS.PRMD],
    prmdStatus: (id: string) => [QUERY_KEYS.EMERGENCY, EMERGENCY_SUB_KEYS.PRMD_STATUS, id]
  },
  membership: {
    all: () => [QUERY_KEYS.MEMBERSHIP],
    list: (pageNo: number, recordCountPerPage: number, searchCondition?: string, searchKeyword?: string) => [
      QUERY_KEYS.MEMBERSHIP,
      MEMBERSHIP_SUB_KEYS.LIST,
      pageNo ?? 1,
      recordCountPerPage ?? 14,
      searchCondition ?? '',
      searchKeyword ?? ''
    ]
  }
};
