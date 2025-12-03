import {
  FormControl,
  FormField,
  FormItem,
  FormLabel
} from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { GlobalStateConfigType } from '@/global-state/types/global-comm';
import {
  Control,
  FieldPath,
  FieldValues,
  useFormContext
} from 'react-hook-form';
import { PatientCommSelectField } from '@/domain/patient/form/patient-field/patient-comm-select-field';
import { PatientDepartmentField } from '@/domain/patient/form/patient-field/patient-department-field';
import FormGlobalSwitchField from '@/domain/patient/form/re-use/form-global-switch-field';
interface PatientAdditionalInfoFormProps<
  TFieldValues extends FieldValues = FieldValues
> {
  control: Control<TFieldValues>;
  globalStatus: GlobalStateConfigType;
  display?: boolean;
}
export const PatientAdditionalInfoForm = <T extends FieldValues>({
  globalStatus,
  display,
  control
}: PatientAdditionalInfoFormProps<T>) => {
  const { setValue } = useFormContext();

  return (
    <div className='w-full pl-8 mt-2 border-l border-gray-700'>
      <h2 className='dark:text-[#666666]'>추가정보</h2>
      <div className='flex gap-2 mb-2'>
        <PatientCommSelectField
          control={control}
          label='의뢰분류'
          name={'referCodeId' as FieldPath<T>}
          inputFieldName='REFER_CODE_ID'
          options={globalStatus.get('refer')?.data ?? []}
          endPoint='referCode'
          className='[&_button]:w-28'
          disabled={display}
        />

        <PatientCommSelectField
          control={control}
          label='위치분류'
          name={'locationCodeId' as FieldPath<T>}
          options={globalStatus.get('location')?.data ?? []}
          inputFieldName='LOCATION_CODE_ID'
          endPoint='locationCode'
          className='[&_label]:w-20'
          disabled={display}
        />
      </div>
      <div className='flex gap-2 mb-2'>
        <FormField
          name={'bedZone' as FieldPath<T>}
          control={control}
          render={({ field }) => {
            const value = field.value?.bedId
              ? `${field.value.zoneName ?? ''}${field.value.bedName ?? ''}`
              : '';
            return (
              <FormItem className='w-50 flex items-center gap-3.5 flex-1'>
                <FormLabel className='w-20 whitespace-nowrap text-gray-200'>
                  병상번호
                </FormLabel>
                <FormControl>
                  <Input
                    {...field}
                    value={value}
                    disabled={display}
                    className='w-100 bg-[#232328] border border-gray-700 rounded px-2 py-1 text-white'
                  />
                </FormControl>
              </FormItem>
            );
          }}
        />
        <div></div>
      </div>
      <div className='flex gap-2 mb-3'>
        <PatientDepartmentField
          control={control}
          label='진료과'
          aria-label='진료과'
          options={globalStatus.get('department')?.data ?? []}
          className='[&_label]:w-20'
          disabled={display}
        />
        <PatientCommSelectField
          control={control}
          label={
            <div className='inline-flex'>
              <span className='dark:text-gray-300'>
                중증도
                <span className='text-[10px] dark:text-gray-300'>(KTAS)</span>
              </span>
            </div>
          }
          name={'severityCodeId' as FieldPath<T>}
          options={globalStatus.get('severity')?.data ?? []}
          inputFieldName='SEVERITY_CODE_ID'
          endPoint='severityCode'
          disabled={display}
        />
      </div>
      <div className='flex gap-2 mb-3'>
        <FormLabel className='min-w-16 text-gray-200'>격리여부</FormLabel>
        <FormGlobalSwitchField
          control={control}
          name={'isolationNeeded' as FieldPath<T>}
          label='접촉'
          onCheckedChange={(checked) => setValue('isolationNeeded', checked)}
          disabled={display}
        />
        <FormGlobalSwitchField
          control={control}
          name={'revivalCpr' as FieldPath<T>}
          label='비말'
          onCheckedChange={(checked) => setValue('revivalCpr', checked)}
          disabled={display}
        />
        <FormGlobalSwitchField
          control={control}
          name={'revivalCpr' as FieldPath<T>}
          label='CRE'
          onCheckedChange={(checked) => setValue('revivalCpr', checked)}
          disabled={display}
        />
        <FormGlobalSwitchField
          control={control}
          name={'revivalCpr' as FieldPath<T>}
          label='기타'
          onCheckedChange={(checked) => setValue('revivalCpr', checked)}
          disabled={display}
        />
      </div>
      <div className='flex gap-2 mb-3'>
        <FormLabel className='min-w-16 text-gray-200'>소생여부</FormLabel>
        <div className='flex gap-2'>
          <FormGlobalSwitchField
            control={control}
            name={'revivalCpr' as FieldPath<T>}
            label='CPR'
            onCheckedChange={(checked) => setValue('revivalCpr', checked)}
            disabled={display}
          />
          <FormGlobalSwitchField
            control={control}
            name={'revivalEcmo' as FieldPath<T>}
            label='ECMO'
            onCheckedChange={(checked) => setValue('revivalEcmo', checked)}
            disabled={display}
          />
          <FormGlobalSwitchField
            control={control}
            name={'revivalEtc' as FieldPath<T>}
            label='기타'
            onCheckedChange={(checked) => setValue('revivalEtc', checked)}
            disabled={display}
          />
        </div>
      </div>
    </div>
  );
};
