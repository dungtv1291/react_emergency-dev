import { _InputTransferRequestPatientSchema } from '@/domain/transfer/schema/transfer-request-patient-form-schema';
import { DiseaseAvailableCoreSchema } from '@/global-schema/resource/disease-available-schema';
import { cn } from '@/lib/utils';
import { getHospitalCategoryColor } from '@/pages/transfer/utils/hospital-category-color';
import { createColumnHelper } from '@tanstack/react-table';
import { Check } from 'lucide-react';
import React from 'react';
import { useFieldArray, useFormContext } from 'react-hook-form';

const columnHelper = createColumnHelper<DiseaseAvailableCoreSchema>();

export const treeNodeColumns = [
  columnHelper.accessor('department', {
    id: 'department',
    cell: (props) => {
      const { row, getValue } = props;

      const toggle = row.getToggleExpandedHandler();
      const isExpanded = row.getIsExpanded();
      return (
        <div
          className='flex items-center gap-1 text-sm justify-start text-[#969696]'
          onClick={toggle}>
          {isExpanded ? (
            <div>
              <img src='/patient/images/open_folder.png' alt='폴더' />
            </div>
          ) : (
            <div>
              <img src='/patient/images/folder-plus-2.png' alt='폴더' />
            </div>
          )}
          {getValue()}
        </div>
      );
    },
    enableGlobalFilter: true
  }),
  columnHelper.accessor('diagnosis', {
    id: 'diagnosis',
    cell: (props) => {
      const { row, getValue, table } = props;

      const isParentExpanded = row.getParentRow()?.getIsExpanded();
      const isExpanded = row.getIsExpanded();

      const handleClick = () => {
        const isExpanded = row.getIsExpanded();
        const targetDepth = row.depth;

        table.setExpanded((old) => {
          if (typeof old === 'boolean') {
            return { [row.id]: !isExpanded };
          }
          const newExpanded = { ...old };

          // 1. 현재 열려있는 같은 depth의 row들을 찾는다
          const expandedSameDepthRows = table
            .getExpandedRowModel()
            .rows.filter((r) => r.getIsExpanded() && r.depth === targetDepth);

          // 2. 같은 depth끼리 전부 collapse 시키기
          expandedSameDepthRows.forEach((r) => {
            newExpanded[r.id] = false;
          });

          // 3. 클릭한 row를 토글
          newExpanded[row.id] = true;
          return newExpanded;
        });
      };

      if (!getValue()) return null;
      if (!isParentExpanded) return null;
      return (
        <div className='flex' onClick={handleClick}>
          <div className='flex-shrink-0 w-5 items-start'>
            {isExpanded ? (
              <img
                src='/patient/images/folder-open-3.png'
                alt=''
                className='mt-1'
              />
            ) : (
              // <FolderOpen size={14} className='mt-1' />
              <img
                src='/patient/images/close_folder.png'
                alt=''
                className='block mt-[6px] ml-1'
              />
            )}
          </div>
          <div
            className={cn(
              'whitespace-normal text-sm break-words w-44',
              isExpanded ? 'dark:text-gray-300 font-bold' : 'text-[#969696]'
            )}>
            {getValue()}
          </div>
        </div>
      );
    },
    enableGlobalFilter: true
  }),

  columnHelper.accessor('classification', {
    id: 'classification',
    cell: (props) => {
      const { row, getValue } = props;

      const isExpanded = row.getIsExpanded();
      const toggle = row.getToggleExpandedHandler();
      const isParentExpanded = row.getParentRow()?.getIsExpanded();
      React.useEffect(() => {
        if (row.index === 0 && isExpanded === false) {
          row.toggleExpanded(true);
        }
      }, []);
      if (!getValue()) return null;
      if (!isParentExpanded) return null;

      return (
        <div className='flex gap-1' onClick={toggle}>
          <div className='flex-shrink-0 items-start mt-1'>
            {isExpanded ? (
              // <FolderOpen size={14} />
              <img src='/patient/images/folder-open-2.png' alt='폴더' />
            ) : (
              <img src='/patient/images/close_folder.png' alt='폴더' />
            )}
          </div>
          <div
            className={cn(
              'whitespace-normal text-sm break-words',
              isExpanded ? 'dark:text-gray-300 font-bold' : 'text-[#969696]'
            )}>
            {getValue()}
          </div>
        </div>
      );
    },
    enableGlobalFilter: true
  }),
  columnHelper.accessor('severity', {
    id: 'severity',
    cell: (props) => {
      const { row, getValue, table } = props;

      const isExpanded = row.getIsExpanded();
      const isParentExpanded = row.getParentRow()?.getIsExpanded();
      const handleClick = () => {
        const isExpanded = row.getIsExpanded();
        const targetDepth = row.depth;

        table.setExpanded((old) => {
          if (typeof old === 'boolean') {
            return { [row.id]: !isExpanded };
          }
          const newExpanded = { ...old };

          // 1. 현재 열려있는 같은 depth의 row들을 찾는다
          const expandedSameDepthRows = table
            .getExpandedRowModel()
            .rows.filter((r) => r.getIsExpanded() && r.depth === targetDepth);

          // 2. 같은 depth끼리 전부 collapse 시키기
          expandedSameDepthRows.forEach((r) => {
            newExpanded[r.id] = false;
          });

          // 3. 클릭한 row를 토글
          newExpanded[row.id] = !isExpanded;

          return newExpanded;
        });
      };

      if (!isParentExpanded) return null;

      return (
        <div
          className='flex items-center gap-1 text-sm whitespace-nowrap pl-2 -ml-[2px]'
          onClick={handleClick}>
          <div>
            {isExpanded ? (
              <img
                src='/patient/images/folder-open-3.png'
                alt=''
                className='mt-1'
              />
            ) : (
              <img
                src='/patient/images/close_folder.png'
                alt=''
                className='mt-1'
              />
            )}
          </div>
          <div
            className={cn(
              'whitespace-normal text-sm break-words',
              isExpanded ? 'dark:text-gray-300 font-bold' : 'text-[#969696]'
            )}>
            {getValue() === 'MILD' ? '경증' : '중증'}
          </div>
        </div>
      );
    },
    enableGlobalFilter: true
  }),
  columnHelper.accessor('hospitalName', {
    id: 'hospitalName',
    cell: (props) => {
      const { row, getValue, column } = props;
      const { control, watch, getValues } =
        useFormContext<_InputTransferRequestPatientSchema>();
      const fieldArray = useFieldArray({
        control: control,
        name: 'hospitalList'
      });
      const transferPatientId = getValues('transferPatientId');
      const isDisabled = transferPatientId ? true : false;
      const hospitals = watch('hospitalList');
      const hospitalId = row.original.hospitalId;

      const isSelected = hospitals?.some(
        (hospital) => hospital.hospitalId === hospitalId
      );

      const handleSelect = () => {
        const existingIndex = hospitals.findIndex(
          (hospital) => hospital.hospitalId === hospitalId
        );

        if (existingIndex !== -1) {
          fieldArray.remove(existingIndex);
        } else {
          fieldArray.append({
            hospitalId: row.original.hospitalId,
            hospitalName: row.original.hospitalName ?? '',
            hospitalTypeCodeId: Number(row.original.hospitalTypeCodeId)
          });
        }
      };

      const isParentExpanded = row.getParentRow()?.getIsExpanded();
      if (!isParentExpanded) return null;

      return (
        <div
          key={column.id}
          className={cn(
            'bg-[#3C3C3C]',
            'outline outline-1 outline-[#444444]',
            'opacity-100',
            'rounded-sm',
            'p-2 pl-6',
            'relative',
            'dark:text-gray-300',
            'leading-none',
            'cursor-pointer',
            isDisabled && 'pointer-events-none',
            isSelected && 'opacity-40 pointer-events-none'
          )}
          onClick={handleSelect}>
          <div
            className={cn(
              'absolute',
              'left-3 top-1/2 -translate-y-1/2',
              'w-1 h-4',
              'rounded-sm'
            )}
            style={{
              backgroundColor: getHospitalCategoryColor(
                Number(row.original.hospitalTypeCodeId)
              )
            }}
          />
          <div className='flex items-center justify-between whitespace-nowrap gap-2 dark:text-gray-300'>
            {getValue()}

            {/* 왼쪽 선: isSelected일 때만 표시 */}
            <div className='bg-[#9c9c9c] rounded-full w-4 h-4 flex items-center '>
              <Check size={12} />
            </div>
          </div>
        </div>
      );
    }
  }),
  columnHelper.accessor('synonymName', {
    id: 'synonymName'
  })
];
