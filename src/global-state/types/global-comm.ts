import { ResponseGlobalDepartmentListSchema } from '@/global-schema/global-comm-list/global-department-scheam';
import { ResponseGlobalHospitalListSchema } from '@/global-schema/global-comm-list/global-hospital-schema';
import { ResponseGlobalCommListSchema } from '@/global-schema/global-comm-list/globalcomm-list-schema';
import { QueryOptions } from '@tanstack/react-query';

/**
 *  `QueryConfig` - 유니온 타입으로 개별 쿼리 설정 타입들을 포함
 */
export type QueryConfig =
  | HospitalQueryConfig
  | DepartmentQueryConfig
  | CommQueryConfig;

/**
 *  `HospitalQueryConfig` - 병원 관련 데이터 조회 쿼리 설정
 */
export type HospitalQueryConfig = {
  key: 'hospital';
  options: QueryOptions<ResponseGlobalHospitalListSchema>;
};

/**
 *  `DepartmentQueryConfig` - 부서 관련 데이터 조회 쿼리 설정
 */
export type DepartmentQueryConfig = {
  key: 'department';
  options: QueryOptions<ResponseGlobalDepartmentListSchema>;
};

/**
 * `QueryResult<T>` - 공통적인 쿼리 결과 타입
 * @template T - 응답 데이터 타입
 */
export type QueryResult<T> = {
  data: T | undefined; // 쿼리 데이터
  isLoading: boolean; // 로딩 상태 여부
  error: unknown; // 에러 정보
  refetch: () => void; // 재요청 함수
};

/**
 * `ValidKeys` - 사용할 수 있는 유효한 키 목록
 */
export type ValidKeys =
  | 'hospital'
  | 'department'
  | 'consciousness'
  | 'gender'
  | 'location'
  | 'memo'
  | 'refer'
  | 'referrer'
  | 'severity'
  | 'visit'
  | 'responseTransferStatus'
  | 'requestTransferStatus'
  | 'jobHospital'
  | 'jobPrmd'
  | 'attachment';

/**
 * `CommQueryConfig` - 병원 & 부서를 제외한 공통 데이터 조회 쿼리 설정
 */
export type CommQueryConfig = {
  key: Exclude<ValidKeys, 'hospital' | 'department'>; // hospital과 department 제외
  options: QueryOptions<ResponseGlobalCommListSchema>;
};

/**
 * `QueryConfigType` - 각 `ValidKeys`에 대해 올바른 데이터 타입을 보장하는 Map 타입
 */
export type GlobalStateConfigType = Map<
  'hospital',
  QueryResult<ResponseGlobalHospitalListSchema>
> &
  Map<'department', QueryResult<ResponseGlobalDepartmentListSchema>> &
  Map<
    Exclude<ValidKeys, 'hospital' | 'department'>,
    QueryResult<ResponseGlobalCommListSchema>
  >;
