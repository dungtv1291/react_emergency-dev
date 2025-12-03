export enum CASE_MAIN_CASE_TYPE {
  HOSPITAL = 'hospital',
  PRMD = 'prmd'
}

export const CASE_MAIN_SEARCH_CONDITION = [
  {
    value: 'all',
    label: '전체'
  },
  {
    value: 'writerGroupName',
    label: '작성자 소속'
  },
  {
    value: 'writerName',
    label: '작성자'
  },
  {
    value: 'transferReceiverName',
    label: '받는이'
  },
  {
    value: 'caseSubject',
    label: '제목'
  }
];
