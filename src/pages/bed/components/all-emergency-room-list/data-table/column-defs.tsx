import { DataTableColumnHeader } from '@/components/@global/global-data-table-column-header';

import { REPLACE_EMPTY } from '@/domain/patient/schema/patient-input-field-schema';
import { PatientVOSchema } from '@/domain/patient/schema/patientVO-schema';
import { GlobalStateConfigType } from '@/global-state/types/global-comm';
import { createColumnHelper } from '@tanstack/react-table';
const columnHelper = createColumnHelper<PatientVOSchema>();
export const createReferredPatientColumns = (
  globalState: GlobalStateConfigType
) => [
    columnHelper.accessor((row) => row.zoneName, {
      id: 'bed',
      header: ({ column }) => (
        <DataTableColumnHeader
          column={column}
          className='justify-start [&>button]:px-1'
          title='병상'
        />
      ),
      cell: ({ row }) => {
        const isCanceledAcception = row.original.memoCodeId === 24; // 24는
        return (
          <div
            className={`text-left whitespace-normal dark:text-white break-all line-clamp-3 max-h-16 w-full ${isCanceledAcception && 'line-through'}`}>
            <div className='max-w-[68px] xl:max-w-full truncate'>
              {row.original.zoneName || row.original.bedName
                ? `${row.original.zoneName ?? ''}${row.original.bedName ?? ''}`.trim()
                : REPLACE_EMPTY.REPLACE_LABEL}
            </div>
          </div>
        );
      },
      enableGlobalFilter: true,
      enableSorting: true,
      enableColumnFilter: true,
      filterFn: (row: any, columnId: string, filterValue: any) => {
        if (Array.isArray(filterValue) && filterValue.length === 0) {
          return false;
        }
        const zoneName = row.getValue(columnId);
        if (Array.isArray(filterValue)) {
          return filterValue.includes(zoneName);
        }
        return true;
      },
      size: 58
    }),
    columnHelper.accessor((row) => `${row.name}${row.age}${row.genderCodeNm}`, {
      id: 'patientName',
      header: ({ column }) => {
        return (
          <DataTableColumnHeader
            column={column}
            title='환자명'
            className='justify-start'
          />
        );
      },
      // cell: ({ row }) => {
      //   const { name, age, genderCodeNm } = row.original;
      //   const isCanceledAcception = row.original.memoCodeId === 24; // 24는 접수취소 코드 아이디
      //   return (
      //     <div
      //       className={`text-left whitespace-normal cursor-pointer ${isCanceledAcception && 'line-through'}`}>
      //       <div className='truncate max-w-20'>
      //         {name ?? REPLACE_EMPTY.REPLACE_LABEL}
      //         {(age && String(age).length > 0) ||
      //           (genderCodeNm && genderCodeNm.length > 0) ? (
      //           <>
      //             <br />({age ?? REPLACE_EMPTY.REPLACE_LABEL}/
      //             {genderCodeNm ?? REPLACE_EMPTY.REPLACE_LABEL})
      //           </>
      //         ) : null}
      //       </div>
      //     </div>
      cell: ({ row }) => {
        const { name, age, genderCodeNm } = row.original;
        const isCanceledAcception = row.original.memoCodeId === 24;

        const hasName = !!name?.toString().trim();
        const hasAge = !!age?.toString().trim();
        const hasGender = !!genderCodeNm?.toString().trim();
        const itemCount = [hasName, hasAge || hasGender].filter(Boolean).length;

        if (!hasName && !hasAge && !hasGender) return null;

        return (
          <div
            className={`text-left whitespace-normal cursor-pointer flex flex-col justify-start items-start ${itemCount === 1 ? 'items-start' : ''} ${isCanceledAcception ? 'line-through' : ''}`}>
            {hasName && (
              <span className='truncate max-w-[68px] xl:max-w-full text-left'>{name}</span>
            )}
            {(hasAge || hasGender) && (
              <span className='text-sm truncate text-left'>
                ({hasAge ? age : REPLACE_EMPTY.REPLACE_LABEL}/
                {hasGender ? genderCodeNm : REPLACE_EMPTY.REPLACE_LABEL})
              </span>
            )}
          </div>
        );
      },
      enableSorting: false,
      enableGlobalFilter: true,
      enableColumnFilter: false,
      size: 56
    }),
    columnHelper.accessor((row) => `${row.referrerName ?? row.referrerEtcName}`, {
      id: 'referrer',
      header: ({ column }) => (
        <DataTableColumnHeader
          column={column}
          className='justify-start'
          title='의뢰자'
        />
      ),
      cell: ({ row }) => {
        const isCanceledAcception = row.original.memoCodeId === 24; // 24는 접수취소 코드 아이디
        const referrerData = globalState.get('referrer')?.data;
        const data = Array.isArray(referrerData) ? referrerData : [];
        const { referrerCodeId, referrerName, referrerEtcName } = row.original;

        if (referrerCodeId === 50 || referrerCodeId === 51) {
          return (
            <div
              className={`text-left whitespace-normal dark:text-white break-all line-clamp-3 max-h-16 w-full ${isCanceledAcception && 'line-through'}`}>
              [응급실] <br />{' '}
              {referrerName
                ? referrerName
                : (referrerEtcName ?? REPLACE_EMPTY.REPLACE_LABEL)}
            </div>
          );
        }
        // bedPage에서 앞단에서 그냥 환자 추가했을 때 -1값으로 받아옴
        if (referrerCodeId === -1) {
          return <div>{REPLACE_EMPTY.REPLACE_LABEL}</div>;
        }

        const referrerDetail = data?.find((item) => item.id === referrerCodeId);

        return (
          <div
            className={`text-left whitespace-normal dark:text-white break-all line-clamp-3 max-h-16 w-full
        ${isCanceledAcception && 'line-through'}`}>
            {' '}
            {referrerDetail
              ? `[${referrerDetail.detailCodeName}]`
              : '[미정]'}{' '}
            <br />
            {referrerName
              ? referrerName
              : (referrerEtcName ?? REPLACE_EMPTY.REPLACE_LABEL)}
          </div>
        );
      },
      enableSorting: false,
      enableGlobalFilter: true,
      enableColumnFilter: false,
    }),

    // 증상
    // 진단명이 있으면 진단명을 , 진단명이 없으면 증상을 표기
    columnHelper.accessor((row) => row.symptoms, {
      id: 'symptoms',
      header: ({ column }) => (
        <DataTableColumnHeader
          column={column}
          className='justify-start'
          title='증상'
        />
      ),
      cell: ({ row }) => {
        const isCanceledAcception = row.original.memoCodeId === 24; // 24는 접수취소 코드 아이디
        const { symptoms } = row.original;

        return (
          <div
            className={`text-left whitespace-normal dark:text-white break-all line-clamp-3 max-h-16 w-full ${isCanceledAcception && 'line-through'}`}>
            <div className='max-w-[150px] truncate lg:max-w-full'>
              {/* {displayText} */}
              <div>{symptoms ? symptoms : ''}</div>
            </div>
          </div>
        );
      },
      enableGlobalFilter: true,
      enableSorting: false,
      enableColumnFilter: false,
      size: 100
    })
  ];
