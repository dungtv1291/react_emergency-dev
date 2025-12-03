import { DataTableColumnHeader } from '@/components/@global/global-data-table-column-header';
import { REPLACE_EMPTY } from '@/domain/patient/schema/patient-input-field-schema';
import { PatientVOSchema } from '@/domain/patient/schema/patientVO-schema';
import { GlobalStateConfigType } from '@/global-state/types/global-comm';
import { cn } from '@/lib/utils';
import { ColumnDef, createColumnHelper } from '@tanstack/react-table';
import { categorizePatient, multipleOrFilterFn } from '../../util/filter';

import { ColumnDepartmentBox } from './column-department-box';
import { ColumnMemoModalBox } from './column-memo-box';
import { ColumnRevivalModalBox } from './column-revival-box';
import { ColumnSelectBox } from './column-select-box';
import { ColumnTransferPatientSelectBox } from './column-transfer-patient-select-box';
import { ColumnZoneBedBox } from './column-zoneBed-box';
import { DataTableRowActions } from './data-table-action-row';

const columnHelper = createColumnHelper<PatientVOSchema>();
// Column width allocations (total ~1280px)
const COLUMN_WIDTHS = {
  refer: 70, // 의뢰
  patientLocationName: 62, // 위치
  memoCodeName: 60, // 메모
  name: 70, // 이름
  requestAt: 90, // 의뢰일시
  requestUserName: 80, // 의뢰자
  referralReason: 380, // 의뢰사유
  forwardingInfo: 220, // 전달사항
  zoneBedName: 80, // 병상
  isolation: 100, // 격리여부
  patientType: 70, // 진료과 (넓힘)
  ktas: 50, // KTAS
  cpr: 50, // 소생
  expectedArrival: 90 //도착예정
};

export const createPatientColumns = (globalState: GlobalStateConfigType) =>
  [
    columnHelper.accessor(
      (row) => [
        row.referCodeName,
        row.locationCodeName,
        row.memoCodeName,
        row.referCodeId === -1
          ? '전원의뢰'
          : row.referCodeId === -2
            ? '전원취소'
            : null
      ],
      {
        id: `${REPLACE_EMPTY.REPLACE_LABEL}`,
        size: 0,
        cell: ({ row }) => {
          return (
            <div className='flex items-stretch justify-start h-full w-1 py-[2px]'>
              <div
                className={cn(
                  `${categorizePatient(row.original)} w-1 h-auto flex-1`
                )}
              />
            </div>
          );
        }
      }
    ),
    //의뢰
    columnHelper.accessor('referCodeName', {
      id: 'refer',
      header: ({ column }) => (
        <DataTableColumnHeader
          column={column}
          className='justify-center w-[60px]'
          title='의뢰'
        />
      ),
      cell: (props) => {
        const { row } = props;
        const {
          referCodeId,
          transferRequestId,
          transferConfirmHospitalId,
          hospitalId
        } = row.original;
        if (referCodeId === -1)
          return <div className='text-left pl-1'>전원의뢰</div>;
        if (referCodeId === -2)
          return <div className='text-left pl-1'>전원취소</div>;

        const options = globalState.get('refer')?.data ?? [];
        /**
         *  transferRequestId ||
         *  (!transferConfirmHospitalId &&
         *  transferConfirmHospitalId !== hospitalId)
         * 전원환자이거나 전원확정병원과 환자의 병원이 다르면 클릭 및 수정 불가능
         */
        if (
          transferRequestId &&
          !transferConfirmHospitalId &&
          transferConfirmHospitalId !== hospitalId
        ) {
          return (
            <ColumnTransferPatientSelectBox
              options={options}
              referCodeId={row.original.referCodeId?.toString() ?? null}
            />
          );
        }

        return (
          <div className='flex items-center'>
            {' '}
            <div />
            <ColumnSelectBox
              options={options}
              endPoint='referCode'
              patientId={row.original.id}
              defaultValue={row.original.referCodeId} //  referCodeId
              hospitalId={row.original.hospitalId}
              inputFieldName='REFER_CODE_ID'
              name='referCodeId'
            />
          </div>
        );
      },
      enableSorting: false,
      enableColumnFilter: true,
      enableGlobalFilter: true,
      filterFn: multipleOrFilterFn,
      // size: 60,
      size: COLUMN_WIDTHS.zoneBedName
    }),
    // 위치
    columnHelper.accessor('locationCodeName', {
      id: 'location',
      header: ({ column }) => (
        <DataTableColumnHeader
          column={column}
          className='justify-center items-center w-[60px]'
          title='위치'
        />
      ),
      cell: (props) => {
        const { row } = props;
        const {
          locationCodeId,
          locationCodeName,
          id,
          hospitalId,
          referCodeId,
          transferRequestId,
          transferConfirmHospitalId
        } = row.original;
        /**
         *  transferRequestId ||
         *  (!transferConfirmHospitalId &&
         *  transferConfirmHospitalId !== hospitalId)
         * 전원환자이거나 전원확정병원과 환자의 병원이 다르면 클릭 및 수정 불가능
         */
        if (
          referCodeId === -1 ||
          referCodeId === -2 ||
          (transferRequestId &&
            !transferConfirmHospitalId &&
            transferConfirmHospitalId !== hospitalId)
        )
          return <div>{locationCodeName ?? REPLACE_EMPTY.REPLACE_LABEL}</div>;

        const options = globalState.get('location')?.data ?? [];
        return (
          <ColumnSelectBox
            patientId={id}
            endPoint='locationCode'
            defaultValue={locationCodeId}
            options={options}
            hospitalId={hospitalId}
            inputFieldName='LOCATION_CODE_ID'
            name='locationCodeId'
          />
        );
      },
      enableSorting: false,
      enableColumnFilter: true,
      enableGlobalFilter: true,
      filterFn: multipleOrFilterFn,
      // size: 40,
      size: COLUMN_WIDTHS.patientLocationName,
      minSize: COLUMN_WIDTHS.patientLocationName - 10,
      maxSize: COLUMN_WIDTHS.patientLocationName + 40
    }),
    // 메모
    columnHelper.accessor('memoCodeName', {
      id: 'memo',
      header: ({ column }) => (
        <DataTableColumnHeader
          column={column}
          className='justify-center pr-2'
          title='메모'
        />
      ),
      cell: ({ row }) => {
        const {
          memoCodeId,
          referrerDt,
          name,
          age,
          genderCodeNm,
          bedName,
          id,
          hospitalId,
          memo,
          memoCodeName,
          zoneBedName,
          referCodeId,
          transferRequestId,
          transferConfirmHospitalId
        } = row.original;

        const defaultValues = {
          referrerDt,
          name,
          age,
          genderCodeNm,
          bedName,
          memoCodeId,
          memo,
          id,
          hospitalId,
          zoneBedName
        };
        const options = globalState.get('memo')?.data ?? [];
        /**
         *  transferRequestId ||
         *  (!transferConfirmHospitalId &&
         *  transferConfirmHospitalId !== hospitalId)
         * 전원환자이거나 전원확정병원과 환자의 병원이 다르면 클릭 및 수정 불가능
         */
        if (
          referCodeId === -1 ||
          referCodeId === -2 ||
          (transferRequestId &&
            !transferConfirmHospitalId &&
            transferConfirmHospitalId !== hospitalId)
        )
          return <div>{memoCodeName ?? REPLACE_EMPTY.REPLACE_LABEL}</div>;
        return (
          <ColumnMemoModalBox
            defaultValues={defaultValues}
            label={memoCodeName}
            options={options}
          />
        );
      },
      enableSorting: false,
      enableColumnFilter: true,
      // enablePinning: true,
      filterFn: multipleOrFilterFn,
      // size: 60,
      size: COLUMN_WIDTHS.memoCodeName,
      minSize: 80
    }),
    //이름
    columnHelper.accessor((row) => [row.name, row.age, row.genderCodeNm], {
      id: 'name',
      header: ({ column }) => (
        <DataTableColumnHeader
          column={column}
          className='justify-start'
          title='이름'
        />
      ),
      cell: ({ row }) => {
        // const { age, name, genderCodeNm, transferRequestId } = row.original;
        const {
          age,
          name,
          genderCodeNm,
          transferRequestId,
          registrationNumber
        } = row.original;
        // if (!name && !age && !genderCodeNm && !registrationNumber) {
        //   return null;
        // }
        if (
          [name, age, genderCodeNm, registrationNumber].every(
            (v) => v?.toString().trim() === ''
          )
        ) {
          return null;
        }
        return (
          <div className='flex items-center justify-start h-full w-full'>
            <div
              className={cn(
                'flex flex-col justify-start items-start text-left w-full'
              )}>
              {name && (
                <div className='flex items-center justify-start w-full relative'>
                  {transferRequestId && (
                    <span className='absolute -left-3.5 text-3xl text-red-600 -top-3.5'>
                      •
                    </span>
                  )}
                  <span className='truncate w-full text-left'>{name}</span>
                </div>
              )}

              {(age || genderCodeNm) && (
                <span className='text-sm'>
                  ({age ?? REPLACE_EMPTY.REPLACE_LABEL}/
                  {genderCodeNm ?? REPLACE_EMPTY.REPLACE_LABEL})
                </span>
              )}
              {registrationNumber && (
                <p className='text-sm'>{registrationNumber}</p>
              )}
            </div>
          </div>
        );
      },
      enableSorting: false,
      enableGlobalFilter: true,
      filterFn: 'arrIncludesSome',
      // size: 80
      size: COLUMN_WIDTHS.name,
      minSize: 80
    }),
    //의뢰일시 not null
    columnHelper.accessor('referrerDt', {
      id: 'referrerDt',
      header: ({ column }) => (
        <DataTableColumnHeader
          column={column}
          title='의뢰일시'
          className='justify-start [&_button]:pl-0'
          buttonProps={{ size: 'lg' }}
        />
      ),
      cell: ({ getValue }) => {
        return (
          <div className={`text-left whitespace-break-spaces`}>
            {getValue() ?? REPLACE_EMPTY.REPLACE_LABEL}
          </div>
        );
      },
      enableSorting: true,
      sortDescFirst: true,
      size: COLUMN_WIDTHS.requestAt,
      minSize: 80
    }),
    //의뢰자(병원,개인, 119, 기타, 광주지역, 광주외)
    // 의뢰자
    columnHelper.accessor((row) => [row.referrerName, row.referrerEtcName], {
      id: 'referr',
      header: ({ column }) => (
        <DataTableColumnHeader
          column={column}
          className='justify-start'
          title='의뢰자'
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
            <div className={`text-left  whitespace-no-wrap`}>
              [응급실] <br />
              <span className='whitespace-normal line-clamp-1 truncate overflow-hidden text-ellipsis'>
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
      enableGlobalFilter: true,
      filterFn: 'arrIncludesSome',
      // enablePinning: true,
      // size: 75
      size: COLUMN_WIDTHS.requestUserName,
      minSize: 120
    }),
    // 의뢰사유
    columnHelper.accessor(
      (row) => [row.symptoms, row.diagnosis, row.vitalSigns],
      {
        id: 'referralReason',
        header: ({ column }) => (
          <DataTableColumnHeader
            column={column}
            className='justify-start'
            title='의뢰사유'
          />
        ),
        cell: ({ row }) => {
          // const {row} = props;
          const { symptoms, diagnosis, vitalSigns } = row.original;
          const replace = vitalSigns?.replace(/-/g, '');

          const isSymptomsEmpty = !symptoms || symptoms.trim() === '';
          const isDiagnosisEmpty = !diagnosis || diagnosis.trim() === '';

          return (
            <div
              className={cn(
                `text-left whitespace-normal overflow-hidden truncate`,
                [symptoms, diagnosis, vitalSigns].filter((v) =>
                  v?.toString().trim()
                ).length === 1 && 'items-center text-left flex'
                // isSymptomsEmpty && isDiagnosisEmpty
                //   ? 'h-10'
                //   : (row.original?.referralReason || '').length > 30
                //     ? 'min-h-[60px]'
                //     : 'min-h-[40px]'
              )}>
              <div>
                {' '}
                {/*  증상/진단/활력징후 한줄 처리 */}
                {/* 증상/진단명/활력징후 줄: 빈 문자열이면 렌더링 X */}
                {!isSymptomsEmpty || !isDiagnosisEmpty ? (
                  <div className='truncate overflow-hidden text-ellipsis'>
                    {symptoms ? `${symptoms}` : REPLACE_EMPTY.REPLACE_LABEL}
                    {diagnosis ? `/${diagnosis}` : REPLACE_EMPTY.REPLACE_LABEL}
                    {Number(replace) === 0
                      ? REPLACE_EMPTY.REPLACE_LABEL
                      : `/${vitalSigns}`}
                  </div>
                ) : null}
              </div>
              {/* 의뢰사유 2줄 처리 */}
              <div className='whitespace-normal line-clamp-2  truncate overflow-hidden text-ellipsis'>
                {row.original.referralReason}
              </div>
            </div>
          );
        },
        enableSorting: false,
        enableGlobalFilter: true,
        filterFn: 'arrIncludesSome',
        size: COLUMN_WIDTHS.referralReason,
        minSize: 300,
        maxSize: 480
      }
    ),
    // 전달사항
    columnHelper.accessor('forwardingInfo', {
      id: 'forwardingInfo',
      header: ({ column }) => (
        <DataTableColumnHeader
          column={column}
          className='justify-start'
          title='전달사항'
        />
      ),
      cell: ({ getValue }) => {
        // const {getValue} = props;
        return (
          <div
            className={`text-left whitespace-normal   
            overflow-hidden text-ellipsis line-clamp-3 max-w-full truncate xl:pl-1`}>
            {' '}
            {getValue() ?? REPLACE_EMPTY.REPLACE_LABEL}
          </div>
        );
      },
      enableSorting: false,
      enableGlobalFilter: true,
      // size: 140
      size: COLUMN_WIDTHS.forwardingInfo,
      minSize: 220
      // maxSize: 300,
    }),

    //병상
    columnHelper.accessor('zoneBedName', {
      id: 'bed',
      header: ({ column }) => (
        <DataTableColumnHeader column={column} title='병상' />
      ),
      cell: ({ row }) => {
        const {
          bedId,
          zoneBedName,
          hospitalId,
          id,
          referCodeId,
          transferRequestId,
          transferConfirmHospitalId
        } = row.original;
        /**
         *  transferRequestId ||
         *  (!transferConfirmHospitalId &&
         *  transferConfirmHospitalId !== hospitalId)
         * 전원환자이거나 전원확정병원과 환자의 병원이 다르면 클릭 및 수정 불가능
         */
        if (
          referCodeId === -1 ||
          referCodeId === -2 ||
          (transferRequestId &&
            !transferConfirmHospitalId &&
            transferConfirmHospitalId !== hospitalId)
        )
          return <div>{zoneBedName ?? REPLACE_EMPTY.REPLACE_LABEL}</div>;
        return (
          <ColumnZoneBedBox
            bedId={bedId}
            zoneBedName={zoneBedName}
            hospitalId={hospitalId}
            id={id}
          />
        );
      },
      enableSorting: false,
      enableGlobalFilter: true,
      // size: 60
      size: COLUMN_WIDTHS.zoneBedName,
      minSize: COLUMN_WIDTHS.zoneBedName - 10,
      maxSize: COLUMN_WIDTHS.zoneBedName + 40
    }),
    // 격리여부
    columnHelper.accessor(
      (row) => {
        return `${row.isolationContact ? '접촉격리\n' : ''}${row.isolationDroplet ? '비말격리\n' : ''}${row.isolationCre ? 'CRE격리\n' : ''}${row.isolationEtc ? '기타' : ''}`;
      },
      {
        id: 'isolationNeeded',
        header: ({ column }) => (
          <DataTableColumnHeader
            column={column}
            className='justify-start'
            title='격리여부'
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
        size: 80
      }
    ),
    // 진료과
    columnHelper.accessor('departmentName', {
      id: 'department',
      header: ({ column }) => (
        <DataTableColumnHeader
          column={column}
          className='justify-start px-1'
          title='진료과'
        />
      ),
      cell: ({ row }) => {
        const {
          departmentName,
          departmentId,
          id,
          hospitalId,
          referCodeId,
          transferRequestId,
          transferConfirmHospitalId
        } = row.original;
        /**
         *  transferRequestId ||
         *  (!transferConfirmHospitalId &&
         *  transferConfirmHospitalId !== hospitalId)
         * 전원환자이거나 전원확정병원과 환자의 병원이 다르면 클릭 및 수정 불가능
         */
        if (
          referCodeId === -1 ||
          referCodeId === -2 ||
          (transferRequestId &&
            !transferConfirmHospitalId &&
            transferConfirmHospitalId !== hospitalId)
        )
          return (
            <div className='text-left'>
              {departmentName ?? REPLACE_EMPTY.REPLACE_LABEL}
            </div>
          );

        const options = globalState.get('department')?.data ?? [];
        return (
          <ColumnDepartmentBox
            patientId={id}
            hospitalId={hospitalId}
            options={options}
            defaultValue={departmentId}
            name={departmentName}
          />
        );
      },
      enableSorting: false,
      // size: 130,
      size: COLUMN_WIDTHS.isolation,
      minSize: 130
    }),
    // KTAS(중증도)
    columnHelper.accessor('severityCodeNm', {
      id: 'ktas',
      header: ({ column }) => (
        <DataTableColumnHeader
          column={column}
          className='w-[64px]'
          title='KTAS'
        />
      ),
      cell: ({ row }) => {
        const {
          severityCodeId,
          severityCodeNm,
          id,
          hospitalId,
          referCodeId,
          transferRequestId,
          transferConfirmHospitalId
        } = row.original;
        if (
          referCodeId === -1 ||
          referCodeId === -2 ||
          (transferRequestId &&
            !transferConfirmHospitalId &&
            transferConfirmHospitalId !== hospitalId)
        )
          return <div>{severityCodeNm ?? REPLACE_EMPTY.REPLACE_LABEL}</div>;

        const options = globalState.get('severity')?.data ?? [];
        return (
          <div className='[&_button]:justify-center [&_button]:gap-4'>
            <ColumnSelectBox
              patientId={id}
              defaultValue={severityCodeId}
              endPoint='severityCode'
              options={options}
              hospitalId={hospitalId}
              inputFieldName='SEVERITY_CODE_ID'
              name='severityCodeId'
            />
          </div>
        );
      },
      enableSorting: false,
      enableGlobalFilter: true,
      // size: 60
      size: COLUMN_WIDTHS.patientType,
      minSize: COLUMN_WIDTHS.patientType - 10,
      maxSize: COLUMN_WIDTHS.patientType + 40
    }),
    // 소생
    columnHelper.accessor(
      (row) => [row.revivalCpr, row.revivalEcmo, row.revivalEtc],
      {
        id: 'revival',
        header: ({ column }) => (
          <DataTableColumnHeader
            column={column}
            className='justify-start'
            title='소생'
          />
        ),
        cell: ({ getValue, row }) => {
          const [cpr, ecmo, etc] = getValue();
          const {
            age,
            id,
            name,
            bedName,
            referrerDt,
            genderCodeNm,
            hospitalId,
            zoneBedName,
            referCodeId,
            transferRequestId,
            transferConfirmHospitalId,
            cprStartPnttm,
            cprEndPnttm
          } = row.original;

          const formattedRevivalValue = [
            cpr ? 'CPR' : null,
            ecmo ? 'ECMO' : null,
            etc ? '기타' : null
          ]
            .filter(Boolean) // null 값 제거
            .map((item, index) => (
              <div key={index} className='whitespace-normal'>
                {item}
              </div>
            )); // 줄바꿈 처리
          /**
           *  transferRequestId ||
           *  (transferConfirmHospitalId &&
           *  transferConfirmHospitalId !== hospitalId)
           * 전원환자이거나 전원확정병원과 환자의 병원이 다르면 클릭 및 수정 불가능
           */
          if (
            referCodeId === -1 ||
            referCodeId === -2 ||
            (transferRequestId &&
              !transferConfirmHospitalId &&
              transferConfirmHospitalId !== hospitalId)
          )
            return (
              <div className='text-center'>
                {formattedRevivalValue ?? REPLACE_EMPTY.REPLACE_LABEL}
              </div>
            );
          const defaultValues = {
            revivalCpr: cpr,
            revivalEcmo: ecmo,
            revivalEtc: etc,
            name,
            age,
            referrerDt,
            genderCodeNm,
            bedName,
            id,
            hospitalId,
            zoneBedName,
            cprStartPnttm,
            cprEndPnttm
          };
          return (
            <ColumnRevivalModalBox
              defaultValues={defaultValues}
              label={formattedRevivalValue}
            />
          );
        },
        enableSorting: false,
        enableGlobalFilter: true,
        filterFn: 'arrIncludesSome',
        // size: 50
        size: COLUMN_WIDTHS.ktas,
        minSize: COLUMN_WIDTHS.ktas - 10,
        maxSize: COLUMN_WIDTHS.ktas + 40
      }
    ),
    //도착예정
    columnHelper.accessor((row) => row.expectedArrival, {
      id: 'expectedArrival',
      header: ({ column }) => (
        <DataTableColumnHeader
          column={column}
          title='도착예정'
          className='justify-start [&_button]:pl-0'
          buttonProps={{ size: 'lg' }}
        />
      ),
      cell: ({ getValue }) => {
        return (
          <div className={`text-left whitespace-break-spaces`}>
            {getValue() ?? REPLACE_EMPTY.REPLACE_LABEL}
          </div>
        );
      },
      enableSorting: false,
      size: COLUMN_WIDTHS.expectedArrival,
      minSize: 80
    }),

    //액션
    columnHelper.display({
      id: 'action',
      header: ({ column }) => (
        <DataTableColumnHeader column={column} title='액션' />
      ),
      cell: ({ row }) => <DataTableRowActions row={row} />,
      size: 80
    })

    // //환성여부
    // columnHelper.accessor('active', {
    //   id: 'active',
    //   header: ({ column }) => (
    //     <DataTableColumnHeader
    //       column={column}
    //       className='justify-center'
    //       title='환성여부'
    //     />
    //   ),
    //   cell: ({ getValue }) => {
    //     const active = getValue();
    //     return (
    //       <Checkbox
    //         className='pointer-events-none'
    //         disabled={true}
    //         checked={!!active}
    //       />
    //     );
    //   },
    //   enableSorting: false,
    //   size: 60
    // })
  ] as ColumnDef<PatientVOSchema>[];
