import { z } from 'zod';
import { ResponseBedListPatientSchema } from '../schema/bedList-schema';
import { BedPageBedZoneSchema } from '../schema/bedZone-schema';
import { validatedColRow } from '../schema/draggable-schema';

export const calculateTotalGridSize = ({
  bedList,
  bedZoneList
}: {
  bedList: ResponseBedListPatientSchema;
  bedZoneList: BedPageBedZoneSchema[];
}) => {
  const stationZone = bedZoneList.filter((f) => !f.bedAvailable);
  const allBeds = [...bedList, ...stationZone];

  const validatedBeds = allBeds.map((bed) =>
    validatedColRow.passthrough().parse(bed)
  );

  return {
    totalColumns: Math.max(
      ...validatedBeds.map((bed) => bed.colIndex + bed.colSpan)
    ),
    totalRows: Math.max(
      ...validatedBeds.map((bed) => bed.rowIndex + bed.rowSpan)
    )
  };
};
// 검증 및 매핑을 위한 제네릭 함수
export function validateAndMap<T, U>(
  list: T[] | undefined,
  schema: z.ZodType,
  filterCondition: (item: T) => boolean = () => true, // 기본값: 모든 항목 통과
  mapper: (item: T) => U
): U[] {
  if (!list) return []; // undefined일 경우 빈 배열 반환

  return list
    .filter((item) => {
      const result = schema.safeParse(item);

      return result.success && filterCondition(item); // 검증 성공 + 추가 조건
    })
    .map(mapper);
}
