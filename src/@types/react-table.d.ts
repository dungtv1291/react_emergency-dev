import '@tanstack/react-table';
import '@tanstack/table-core';
/**
 * @description
 * Tanstack에서는 커스텀 filter, globalFilter등을 사용하기 위해 react-table의 타입을 확장해야 한다.
 */
declare module '@tanstack/react-table' {
  interface TableOptions<TData extends RowData> {
    filterFns?: FilterFns & {
      customGlobalFilter?: FilterFn<TData>;
    };
    globalFilterFn?: FilterFn<TData>;
  }

  // 컬럼 메타데이터 확장 - rowSpan 속성 추가
  interface ColumnMeta<TData, TValue> {
    rowSpan?: number;
    colSpan?: number;
  }
}

// declare module '@tanstack/table-core' {
//   interface FilterFns {
//     customGlobalFilter?: FilterFn<unknown>;
//   }
// }
