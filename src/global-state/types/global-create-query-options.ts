import { QueryFunctionContext } from '@tanstack/react-query';
import { ZodType } from 'zod';

/**
 * `CreateQueryOptions` - 쿼리 생성 옵션
 * @template T - 응답 데이터 타입
 *
 * @todo queryOption사용중 타입 제거 이후 교체
 */
export interface CreateQueryOptions<T> extends QueryFunctionContext {
  schema: ZodType<T>;
}
