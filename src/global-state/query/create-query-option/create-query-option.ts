import {
  keepPreviousData,
  QueryFunctionContext,
  queryOptions,
  QueryOptions
} from '@tanstack/react-query';
import { ZodType } from 'zod';

interface Props<T> extends QueryFunctionContext {
  schema: ZodType<T>;
}
interface CreateQueryOptionProps<T> extends QueryOptions<T> {
  schema: ZodType<T>;
  queryKey: (string | number)[];
  fn: <T>(props: Props<T>) => Promise<T>;
}
export const createQueryOptions = <T>({
  schema,
  queryKey,
  fn
}: CreateQueryOptionProps<T>) =>
  queryOptions<T>({
    queryKey: queryKey,
    queryFn: (props) => fn<T>({ schema, ...props }),
    placeholderData: keepPreviousData
  });
