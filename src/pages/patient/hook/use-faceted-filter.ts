import { GlobalCommList } from '@/global-schema/global-comm-list/globalcomm-list-schema';
import { GlobalStateConfigType } from '@/global-state/types/global-comm';

/**
 * @explain
 * 진료 불필요 와 진료 필요를 그루핑 한다.
 *그루핑 기준은 useAt이 true이고, detailCode를 기준으로 한다.
 *진료 필요의 detailCode는 [SPECIAL_NOTES ,REQUEST,DIRECT,ACCEPT,ER ]
 *진료 불필요의 detailCode는 [ REJECTED,CANCELLED,DISCHARGE] 이다.
 
 *CANCELLED와 같은 경우는 2개가 있다.
 *CANCELLED의 detailCodeName은 [안옴,접취] 이다. 접취같은 경우 접수취소로 변경해야 한다.
 *필터를 할 때 접수취소와 같은 경우 접취로 변경해야 한다.
 */
interface UseFacetedFilterProps {
  globalState: GlobalStateConfigType;
}
// 필터 옵션 타입
interface FilterOption {
  refer?: string[];
  location?: (string | null)[];
  memo?: (string | null)[];
}
interface FacetedFilterItem {
  value: string; // detailCodeName을 value로 사용
  label: string; // UI에 표시할 라벨 (기본적으로 detailCodeName 사용)
  original: GlobalCommList; // 원본 데이터 유지
  tag: string;
}
// 진료 필요 코드 정의 : detailCode가 SPECIAL_NOTES, REQUEST, DIRECT, ACCEPT, ER 인 경우
const medicalRequiredCodes = [
  'SPECIAL_NOTES',
  'REQUEST',
  'DIRECT',
  'ACCEPT',
  'ER'
];
// 진료 불필요 코드 정의 : detailCode가 REJECTED, CANCELLED, DISCHARGE 인 경우
const medicalNotRequiredCodes = ['REJECTED', 'CANCELLED', 'DISCHARGE'];
const MEMO_CODE = {
  '###': 27,
  접취: 24,
  미접수: 25,
  참고: 26,
  재전원: 82
};

const LOCATION_CODE = {
  초진: 9,
  대기: 10,
  외부: 11,
  ER: 12,
  퇴실: 13
};

const REFER_CODE = {
  의뢰: 3,
  수용: 4,
  자원: 6,
  특이: 7,
  불가: 5,
  안옴: 8
};
export const useFacetedFilter = ({ globalState }: UseFacetedFilterProps) => {
  const referState = globalState.get('refer')?.data ?? [];

  const locationState = globalState.get('location')?.data ?? [];
  const memoState = globalState.get('memo')?.data ?? [];

  const needsTreatment: FacetedFilterItem[] = [];
  const notNeedsTreatment: FacetedFilterItem[] = [];

  [...referState, ...locationState, ...memoState].forEach((item) => {
    // CANCELLED 처리
    const processedItem =
      item.detailCode === 'CANCELLED' && item.detailCodeName === '접취'
        ? { ...item, detailCodeName: '접수취소' }
        : item;

    if (processedItem.useAt) {
      // 태그 결정 로직
      let tag = '';
      if (medicalRequiredCodes.includes(processedItem.detailCode)) {
        switch (processedItem.detailCode) {
          case 'REQUEST':
            tag = 'REQUEST';
            break;
          case 'ACCEPT':
            tag = 'ACCEPTED';
            break;
          case 'DIRECT':
            tag = 'DIRECT';
            break;
          case 'ER':
            tag = 'ER';
            break;
          case 'SPECIAL_NOTES':
            tag = 'ABNORMAL';
            break;
        }
      } else if (medicalNotRequiredCodes.includes(processedItem.detailCode)) {
        switch (processedItem.detailCode) {
          case 'DISCHARGE':
            tag = 'DISCHARGE';
            break;
          case 'REJECTED':
            tag = 'REJECTED';
            break;
          case 'CANCELLED':
            tag =
              processedItem.detailCodeName === '접취' ||
              processedItem.detailCodeName === '접수취소'
                ? 'MEMO_CANCELLED'
                : processedItem.codeId === 'COM003'
                  ? 'CANCELLED'
                  : '';
            break;
        }
      }

      const filterItem = {
        value:
          processedItem.detailCodeName === '접수취소'
            ? item.detailCodeName
            : processedItem.detailCodeName, // UI에 표시할 라벨로 detailCodeName 사용 (필요 시 변경 가능)
        label: processedItem.detailCodeName, // UI에 표시
        original: processedItem,
        tag // 태그 추가
      };

      if (medicalRequiredCodes.includes(processedItem.detailCode)) {
        needsTreatment.push(filterItem);
      } else if (medicalNotRequiredCodes.includes(processedItem.detailCode)) {
        notNeedsTreatment.push(filterItem);
      }
    }
  });

  // 태그별 필터 옵션 생성 함수
  const getFilterOptions = (tags: string[]): FilterOption[] => {
    const filterOptions: FilterOption[] = [];
    const referMap = new Map(
      referState?.map((item) => [item.id, item.detailCodeName]) ?? []
    );

    const locationMap = new Map(
      locationState?.map((item) => [item.id, item.detailCodeName]) ?? []
    );
    const memoMap = new Map(
      memoState?.map((item) => [item.id, item.detailCodeName]) ?? []
    );
    for (let tag of tags) {
      switch (tag) {
        case 'REQUEST':
          filterOptions.push({
            refer: [referMap.get(REFER_CODE['의뢰']) || '의뢰'],
            location: [
              null,
              ...[
                LOCATION_CODE['초진'],
                LOCATION_CODE['대기'],
                LOCATION_CODE['외부']
              ].map((id) => {
                return locationMap.get(id) || String(id);
              })
            ],
            memo: [
              null,
              ...[
                MEMO_CODE['###'],
                MEMO_CODE['미접수'],
                MEMO_CODE['참고'],
                MEMO_CODE['재전원']
              ].map((v) => memoMap?.get(v) || String(v))
            ]
          });
          break;
        case 'ACCEPTED':
          filterOptions.push({
            refer: [referMap.get(REFER_CODE['수용']) || '수용'],
            location: [
              null,
              ...[
                LOCATION_CODE['초진'],
                LOCATION_CODE['대기'],
                LOCATION_CODE['외부']
              ].map((id) => locationMap.get(id) || String(id))
            ],
            memo: [
              null,
              ...[
                MEMO_CODE['###'],
                MEMO_CODE['미접수'],
                MEMO_CODE['참고'],
                MEMO_CODE['재전원']
              ].map((v) => memoMap.get(v) || String(v))
            ]
          });
          break;
        case 'DIRECT':
          filterOptions.push({
            refer: [referMap.get(REFER_CODE['자원']) || '자원'],
            location: [
              null,
              ...[
                LOCATION_CODE['초진'],
                LOCATION_CODE['대기'],
                LOCATION_CODE['외부']
              ].map((id) => locationMap.get(id) || String(id))
            ],
            memo: [
              null,
              ...[
                MEMO_CODE['###'],
                MEMO_CODE['미접수'],
                MEMO_CODE['참고'],
                MEMO_CODE['재전원']
              ].map((v) => memoMap.get(v) || String(v))
            ]
          });
          break;
        case 'ER':
          filterOptions.push({
            location: [locationMap.get(12) || '응급실'],
            memo: [
              null,
              ...[
                MEMO_CODE['###'],
                MEMO_CODE['미접수'],
                MEMO_CODE['참고'],
                MEMO_CODE['재전원']
              ].map((v) => memoMap.get(v) || String(v))
            ]
          });
          break;
        case 'ABNORMAL':
          filterOptions.push({
            refer: [referMap.get(REFER_CODE['특이']) || '특이'],
            location: [
              null,
              ...[
                LOCATION_CODE['초진'],
                LOCATION_CODE['대기'],
                LOCATION_CODE['외부']
              ].map((id) => locationMap.get(id) || String(id))
            ],
            memo: [
              null,
              ...[
                MEMO_CODE['###'],
                MEMO_CODE['미접수'],
                MEMO_CODE['참고'],
                MEMO_CODE['재전원']
              ].map((v) => memoMap.get(v) || String(v))
            ]
          });
          break;
        case 'DISCHARGE':
          filterOptions.push({
            location: [locationMap.get(LOCATION_CODE['퇴실']) || '퇴실'],
            memo: [
              null,
              ...[
                MEMO_CODE['###'],
                MEMO_CODE['미접수'],
                MEMO_CODE['참고'],
                MEMO_CODE['재전원']
              ].map((v) => memoMap.get(v) || String(v))
            ]
          });
          break;
        case 'REJECTED':
          filterOptions.push({
            refer: [referMap.get(REFER_CODE['불가']) || '불가'],
            memo: [
              null,
              ...[
                MEMO_CODE['###'],
                MEMO_CODE['미접수'],
                MEMO_CODE['참고'],
                MEMO_CODE['재전원']
              ].map((v) => memoMap.get(v) || String(v))
            ]
          });
          break;
        case 'MEMO_CANCELLED':
          filterOptions.push({
            memo: [memoMap.get(MEMO_CODE['접취']) || '접취']
          });
          break;
        case 'CANCELLED':
          filterOptions.push({
            refer: [referMap.get(REFER_CODE['안옴']) || '안옴'],
            memo: [
              null,
              ...[
                MEMO_CODE['###'],
                MEMO_CODE['미접수'],
                MEMO_CODE['참고'],
                MEMO_CODE['재전원']
              ].map((v) => memoMap.get(v) || String(v))
            ]
          });
          break;
        default:
          break;
      }
    }

    return filterOptions;
  };

  const sortByLabelOrder = (array: FacetedFilterItem[], order: string[]) => {
    return array
      .slice()
      .sort((a, b) => order.indexOf(a.label) - order.indexOf(b.label));
  };

  return {
    NEEDS_TREATMENT: needsTreatment,
    NOT_NEEDS_TREATMENT: notNeedsTreatment,
    filterColumnsIds: ['refer', 'location', 'memo'],
    getFilterOptions,
    sortByLabelOrder
  };
};
