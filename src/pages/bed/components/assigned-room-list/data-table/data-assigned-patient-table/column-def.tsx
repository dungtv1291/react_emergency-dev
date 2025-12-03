import { DataTableColumnHeader } from '@/components/@global/global-data-table-column-header';
import { BedPageNonNullIdPatientVOSchema } from '@/domain/bed/schema/bedList-schema';
import { MemberSchema } from '@/pages/auth/schema/member-schema';
import { ResponseGlobalCommListSchema } from '@/global-schema/global-comm-list/globalcomm-list-schema';
import { REPLACE_EMPTY } from '@/domain/patient/schema/patient-input-field-schema';
import { cn } from '@/lib/utils';
import { createColumnHelper } from '@tanstack/react-table';
const columnHelper = createColumnHelper<BedPageNonNullIdPatientVOSchema>();
export const createAssignedPatientColumns = (
  attachments: ResponseGlobalCommListSchema,
  memberInfo: MemberSchema | null
) => [
  // 침상코드
  columnHelper.accessor((row) => row.zoneBedName, {
    id: 'bed',
    header: ({ column }) => (
      <DataTableColumnHeader
        column={column}
        title='침상코드'
        buttonProps={{ className: 'text-sm' }}
      />
    ),
    cell: ({ row }) => {
      const isCanceledAcception = row.original.memoCodeId === 24; // 24는
      return (
        <div
          className={`text-left whitespace-normal 
          overflow-hidden text-ellipsis line-clamp-3 max-h-16  ${isCanceledAcception && 'line-through'}`}>
          {row.original.zoneName || row.original.bedName
            ? `${row.original.zoneName ?? ''}${row.original.bedName ?? ''}`.trim()
            : REPLACE_EMPTY.REPLACE_LABEL}
        </div>
      );
    },
    enableColumnFilter: true,
    enableSorting: true,
    size: 80
  }),

  columnHelper.accessor(
    (row) => {
      // format data excel export
      return (
        row.name +
        ((row.age !== null && row.age !== undefined && row.age !== '') ||
        (row.genderCodeNm !== null &&
          row.genderCodeNm !== undefined &&
          row.genderCodeNm !== '')
          ? '(' + (row.age ?? '') + '/' + (row.genderCodeNm ?? '') + ')'
          : '')
      );
    },
    {
      id: 'patientInfo',
      header: ({ column }) => {
        return (
          <DataTableColumnHeader
            column={column}
            title='환자명'
            className='justify-start'
            buttonProps={{ className: 'text-sm' }}
          />
        );
      },
      cell: ({ row }) => {
        const { age, name, genderCodeNm, memoCodeId } = row.original;
        const isCanceledAcception = memoCodeId === 24; // 24는 접수취소 코드 아이디
        // 렌더링할 항목 중 유효한 값만 필터링
        const hasName = !!name?.toString().trim();
        const hasAge = !!age?.toString().trim();
        const hasGender = !!genderCodeNm?.toString().trim();
        const itemCount = [hasName, hasAge || hasGender].filter(Boolean).length;

        if (!hasName && !hasAge && !hasGender) return null;

        return (
          // <div
          //   className={cn(`text-left whitespace-normal cursor-pointer ${isCanceledAcception && 'line-through'}`,
          //     '[name, age, genderCodeNm, memoCodeId].filter(v => v?.toString().trim()).length === 1 && 'items-center text-center')}
          //   )}>

          //   <div className='max-w-[68px] truncate'>
          //     {name ?? REPLACE_EMPTY.REPLACE_LABEL}
          //     {(age && String(age).length > 0) ||
          //       (genderCodeNm && genderCodeNm.length > 0) ? (
          //       <>
          //         <br />({age ?? REPLACE_EMPTY.REPLACE_LABEL}/
          //         {genderCodeNm ?? REPLACE_EMPTY.REPLACE_LABEL})
          //       </>
          //     ) : null}
          <div
            className={cn(
              'text-left whitespace-normal cursor-pointer flex flex-col justify-start items-start',
              itemCount === 1 && 'items-start justify-start',
              isCanceledAcception && 'line-through'
            )}>
            {hasName && (
              <span className='max-w-[68px] truncate text-left'>{name}</span>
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
      enableColumnFilter: true,
      enableSorting: true,
      size: 70
    }
  ),

  //상태
  // 진단명이 있으면 진단명을 , 진단명이 없으면 증상을 표기
  columnHelper.accessor((row) => row.diagnosis, {
    id: 'status',
    header: ({ column }) => (
      <DataTableColumnHeader
        column={column}
        title='상태'
        className='justify-start'
        buttonProps={{ className: 'text-sm' }}
      />
    ),
    cell: ({ row }) => {
      const { diagnosis, memoCodeId } = row.original;
      const isCanceledAcception = memoCodeId === 24; // 24는 접수취소 코드 아이디

      return (
        <div
          className={`text-left whitespace-normal dark:text-white break-all line-clamp-3 max-h-16 w-full ${isCanceledAcception ? 'line-through' : ''}`}>
          {diagnosis ? diagnosis : ''}
        </div>
      );
    },
    enableSorting: true,
    enableColumnFilter: true,
    size: 120
  }),
  //관리
  // transforNote = 인수인계
  ...(memberInfo?.jobCode == '493'
    ? [
        columnHelper.accessor((row) => row.attachment, {
          id: 'management',
          header: ({ column }) => (
            <DataTableColumnHeader
              column={column}
              title='관리'
              className='justify-start'
              buttonProps={{ className: 'text-sm' }}
            />
          ),
          cell: ({ row }) => {
            const { memoCodeId, attachment } = row.original;
            const isCanceledAcception = memoCodeId === 24; // 24는 접수취소 코드 아이디
            return (
              <div
                className={`text-left whitespace-normal dark:text-white break-all line-clamp-3 max-h-16 w-full ${isCanceledAcception && 'line-through'}`}>
                {attachment && attachment.length > 0 ? (
                  <div>
                    {attachment
                      .map(
                        (item) =>
                          attachments.find(
                            (option) => option.id === Number(item)
                          )?.detailCodeName
                      )
                      .join(', ')}
                  </div>
                ) : (
                  ''
                )}
              </div>
            );
          },
          enableSorting: true,
          enableColumnFilter: true
        })
      ]
    : []),

  //특이사항
  columnHelper.accessor('specialNotes', {
    id: 'specialNotes',
    header: ({ column }) => (
      <DataTableColumnHeader
        column={column}
        title='특이사항'
        className='justify-start'
        buttonProps={{ className: 'text-sm' }}
      />
    ),
    cell: ({ getValue }) => {
      return (
        <div
          className={`text-left whitespace-normal dark:text-white break-all line-clamp-3 max-h-16 w-full}`}>
          {getValue()}
        </div>
      );
    },
    enableSorting: true,
    enableColumnFilter: true
  }),
  //진료과
  columnHelper.accessor('departmentName', {
    id: 'department',
    header: ({ column }) => (
      <DataTableColumnHeader
        column={column}
        title='진료과'
        className='justify-start'
        buttonProps={{ className: 'text-sm' }}
      />
    ),
    cell: ({ getValue }) => {
      return (
        <div
          className={`text-left whitespace-normal dark:text-white break-all line-clamp-3 max-h-16 w-full`}>
          {getValue()}
        </div>
      );
    },
    enableSorting: true,
    enableColumnFilter: true
  })
];
