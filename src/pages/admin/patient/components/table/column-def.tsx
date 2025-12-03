import { DataTableColumnHeader } from '@/components/@global/global-data-table-column-header';
// import { GlobalStateConfigType } from '@/global-state/types/global-comm';
import { ColumnDef, createColumnHelper } from '@tanstack/react-table';
import { TransferPatientSchema } from '../../schema/transfer-patient';
import { DataTableRowActions } from './data-table-action-row';
import dayjs from 'dayjs';
import isSameOrAfter from 'dayjs/plugin/isSameOrAfter';
import isSameOrBefore from 'dayjs/plugin/isSameOrBefore';
import { formatDateTimeInTransferDataTable } from '@/utils/date-format';
import { GlobalStateConfigType } from '@/global-state/types/global-comm';
import { REPLACE_EMPTY } from '@/domain/patient/schema/patient-input-field-schema';

dayjs.extend(isSameOrAfter);
dayjs.extend(isSameOrBefore);

const columnHelper = createColumnHelper<TransferPatientSchema>();

export const createAdminColumnDefs = (globalState: GlobalStateConfigType) =>
  [
    columnHelper.accessor('referCodeName', {
      id: 'referrerName',
      header: ({ column }) => (
        <DataTableColumnHeader
          column={column}
          title='의뢰'
          className='justify-start'
        />
      ),
      cell: ({ row, renderValue }) => {
        const { referCodeId } = row.original;

        if (referCodeId === -1)
          return <div className='text-left pl-1'>전원의뢰</div>;
        if (referCodeId === -2)
          return <div className='text-left pl-1'>전원취소</div>;

        return (
          <div className='line-clamp-1 truncate overflow-hidden text-ellipsis text-left'>
            {renderValue()}
          </div>
        );
      },
      size: 120,
      minSize: 120
    }),
    columnHelper.accessor('locationCodeName', {
      id: 'locationCodeName',
      header: ({ column }) => (
        <DataTableColumnHeader
          column={column}
          title='위치'
          className='justify-start'
        />
      ),
      cell: ({ renderValue }) => {
        return <div className=' text-left'>{renderValue()}</div>;
      },
      enableSorting: false,
      size: 80,
      minSize: 80
    }),
    columnHelper.accessor('memo', {
      id: 'memo',
      header: ({ column }) => (
        <DataTableColumnHeader
          column={column}
          title='메모'
          className='justify-start'
        />
      ),
      cell: ({ renderValue }) => {
        return (
          <div className='whitespace-normal text-left '>{renderValue()}</div>
        );
      },
      enableSorting: false,
      size: 80,
      minSize: 80
    }),
    columnHelper.accessor(
      (row) =>
        `${row.name ?? ''} / ${row.age ?? ''} / ${row.genderCodeNm ?? ''}`,
      {
        id: 'patientName',
        header: ({ column }) => (
          <DataTableColumnHeader
            column={column}
            title='이름'
            className='justify-start'
          />
        ),
        cell: ({ row }) => {
          const { name, genderCodeNm, age } = row.original;

          return (
            <div className='text-left line-clamp-2 truncate overflow-hidden text-ellipsis '>
              {name} <br />
              {(age || genderCodeNm) && (
                <>
                  ({age ?? ''} / {genderCodeNm ?? ''})
                </>
              )}
            </div>
          );
        },
        enableSorting: false,
        size: 80,
        minSize: 80
      }
    ),
    //의뢰일시
    columnHelper.accessor('referrerDt', {
      id: 'referrerDt',
      header: ({ column }) => (
        <DataTableColumnHeader
          column={column}
          title='의뢰일시'
          className='justify-start'
        />
      ),
      cell: ({ renderValue }) => {
        return (
          <div className='whitespace-break-spaces text-left'>
            {formatDateTimeInTransferDataTable(renderValue())}
          </div>
        );
      },
      filterFn: (row, columnId, filterValue) => {
        const cellValue = dayjs(row.getValue(columnId));
        const { startDate, endDate } = filterValue || {};
        if (!startDate || !endDate) return true;
        const start = dayjs(startDate);
        const end = dayjs(endDate);
        return (
          cellValue.isSameOrAfter(start, 'day') &&
          cellValue.isSameOrBefore(end, 'day')
        );
      },
      enableSorting: false,
      size: 100,
      minSize: 100
    }),
    // 의뢰자
    columnHelper.accessor((row) => [row.referrerName, row.referrerEtcName], {
      id: 'referr',
      header: ({ column }) => (
        <DataTableColumnHeader
          column={column}
          title='의뢰자'
          className='justify-start'
        />
      ),
      cell: ({ row }) => {
        const referrerData = globalState.get('referrer')?.data;
        const data = Array.isArray(referrerData) ? referrerData : [];
        const { referrerCodeId } = row.original;
        // bedPage에서 앞단에서 그냥 환자 추가했을 때 -1값으로 받아옴
        if (referrerCodeId === -1) {
          return <div>{REPLACE_EMPTY.REPLACE_LABEL}</div>;
        }

        if (referrerCodeId === 50 || referrerCodeId === 51) {
          const { referrerName, referrerEtcName } = row.original;
          return (
            <div className={`text-left whitespace-no-wrap `}>
              [응급실] <br />
              <span className='line-clamp-1 truncate overflow-hidden text-ellipsis '>
                {referrerName ?? referrerEtcName}
              </span>
            </div>
          );
        }

        const referrerDetail = data?.find((item) => item.id === referrerCodeId);
        const validatedReferrerName =
          row.original.referrerName ?? row.original.referrerEtcName;
        return (
          <div
            className={`text-left whitespace-no-wrap truncate
          `}>
            {' '}
            {referrerDetail
              ? `[${referrerDetail.detailCodeName}]`
              : '[미정]'}{' '}
            <br />
            {validatedReferrerName ?? REPLACE_EMPTY.REPLACE_LABEL}
          </div>
        );
      },
      enableSorting: false,
      size: 90,
      minSize: 90
    }),
    // 의뢰사유
    columnHelper.accessor('referralReason', {
      id: 'reason',
      header: ({ column }) => (
        <DataTableColumnHeader
          column={column}
          title='의뢰사유'
          className='justify-start'
        />
      ),
      cell: ({ renderValue, row }) => {
        const { symptoms, diagnosis } = row.original;

        return (
          <>
            {(symptoms || diagnosis) && (
              <div className='whitespace-normal line-clamp-1 truncate overflow-hidden text-ellipsis text-left'>
                ({symptoms ?? ''} / {diagnosis ?? ''})
                <br />
              </div>
            )}
            <div className='whitespace-normal line-clamp-2 truncate overflow-hidden text-ellipsis text-left'>
              {renderValue()}
            </div>
          </>
        );
      },
      enableSorting: false,
      size: 150,
      minSize: 150
    }),
    // 전달사항
    columnHelper.accessor('forwardingInfo', {
      id: 'forwardingInfo',
      header: ({ column }) => (
        <DataTableColumnHeader
          column={column}
          title='전달사항'
          className='justify-start'
        />
      ),
      cell: ({ renderValue }) => {
        return (
          <div className='whitespace-normal line-clamp-3 truncate overflow-hidden text-ellipsis text-left'>
            {renderValue()}
          </div>
        );
      },
      enableSorting: false,
      size: 80,
      minSize: 80
    }),
    // 중증도(KTAS)
    columnHelper.accessor('severityCodeNm', {
      id: 'severityCodeNm',
      header: ({ column }) => (
        <DataTableColumnHeader
          column={column}
          title='KTAS'
          className='justify-center'
        />
      ),
      cell: ({ renderValue }) => {
        return <div className='text-center'>{renderValue()}</div>;
      },
      enableSorting: false,
      size: 70,
      minSize: 70
    }),
    // 병상
    columnHelper.accessor('bedName', {
      id: 'bedName',
      header: ({ column }) => (
        <DataTableColumnHeader
          column={column}
          title='병상'
          className='justify-start'
        />
      ),
      cell: ({ renderValue }) => {
        return <div className='text-left'>{renderValue()}</div>;
      },
      enableSorting: false,
      size: 70,
      minSize: 70
    }),

    //격리여부
    columnHelper.accessor(
      (row) => {
        return `${row.isolationContact ? '접촉격리\n' : ''}${row.isolationDroplet ? '비말격리\n' : ''}${row.isolationCre ? 'CRE격리\n' : ''}${row.isolationEtc ? '기타' : ''}`;
      },
      {
        id: 'isolationNeeded',
        header: ({ column }) => (
          <DataTableColumnHeader
            column={column}
            title='격리여부'
            className='justify-start'
          />
        ),
        cell: ({ renderValue }) => {
          return (
            <div className={`text-left whitespace-break-spaces`}>
              {renderValue()}
            </div>
          );
        },
        enableSorting: false,
        size: 70,
        minSize: 70
      }
    ),
    //진료과
    columnHelper.accessor('departmentName', {
      id: 'departmentName',
      header: ({ column }) => (
        <DataTableColumnHeader
          column={column}
          title='진료과'
          className='justify-start'
        />
      ),
      cell: ({ renderValue }) => {
        return (
          <div className='whitespace-normal line-clamp-1 truncate overflow-hidden text-ellipsis text-left'>
            {renderValue()}
          </div>
        );
      },
      enableSorting: false,
      size: 70,
      minSize: 70
    }),
    //소생
    columnHelper.accessor(
      (row) => [row.revivalCpr, row.revivalEcmo, row.revivalEtc],
      {
        id: 'revival',
        header: ({ column }) => (
          <DataTableColumnHeader
            column={column}
            title='소생'
            className='justify-start'
          />
        ),
        cell: ({ renderValue }) => {
          const [revivalCpr, revivalEcmo, revivalEtc] = renderValue() ?? [];
          const formattedRevivalValue = [
            revivalCpr ? 'CPR' : null,
            revivalEcmo ? 'ECMO' : null,
            revivalEtc ? '기타' : null
          ]
            .filter(Boolean) // null 값 제거
            .map((item, index) => (
              <div key={index} className='whitespace-normal text-left'>
                {item}
              </div>
            )); // 줄바꿈 처리
          return formattedRevivalValue;
        },
        enableSorting: false,
        size: 70,
        minSize: 70
      }
    ),
    //액션
    columnHelper.display({
      id: 'action',
      header: ({ column }) => (
        <DataTableColumnHeader column={column} title='액션' />
      ),
      cell: ({ row }) => <DataTableRowActions row={row} />,
      enableSorting: false,
      size: 80,
      minSize: 80,
      maxSize: 80
    })
  ] as ColumnDef<TransferPatientSchema>[];
