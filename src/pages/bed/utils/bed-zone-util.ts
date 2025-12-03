import { BedListPatientSchema } from '@/domain/bed/schema/bedList-schema';
import {
  BedPageBedZoneSchema,
  ReturnResponseBedZoneShema
} from '@/domain/bed/schema/bedZone-schema';
import { DraggableSchema } from '@/domain/bed/schema/draggable-schema';
import { PatientVOSchema } from '@/domain/patient/schema/patientVO-schema';

export function filterUniqueZones(zoneLists: ReturnResponseBedZoneShema) {
  if (!zoneLists.length) return [];

  const uniqueZones = new Set(
    zoneLists
      .filter((f) => f.bedAvailable && f.isShow === '1')
      .map((zone) => zone.zoneFilter)
  );
  return Array.from(uniqueZones);
}
export const groupByZone = <T extends BedListPatientSchema & DraggableSchema>(
  bedList: T[],
  bedZoneList: BedPageBedZoneSchema[]
) => {
  const grouped: Record<string, T[]> = {};

  for (const bed of bedList) {
    const zone = bed.zoneFilter || '기타';
    if (!grouped[zone]) grouped[zone] = [];
    grouped[zone].push(bed);
  }

  const zoneMap = new Map<string, BedPageBedZoneSchema>();

  for (const zone of bedZoneList) {
    if (zone.bedAvailable && !zoneMap.has(zone.zoneName)) {
      zoneMap.set(zone.zoneName, zone);
    }
  }

  return Array.from(zoneMap.values()).map((zone) => {
    return [zone, grouped[zone.zoneName] || []] as [typeof zone, T[]];
  });
};

export const groupByZoneFilter = <
  T extends PatientVOSchema | BedListPatientSchema
>(
  bedList: T[],
  bedZoneList: BedPageBedZoneSchema[]
) => {
  const grouped: Map<string, { zone: BedPageBedZoneSchema; beds: T[] }> =
    new Map();
  for (const zone of bedZoneList) {
    if (!grouped.has(zone.zoneName)) {
      grouped.set(zone.zoneName, { zone, beds: [] });
    }
  }
  for (const bed of bedList) {
    const key = bed.zoneName;
    if (!key) continue;
    const entry = grouped.get(key);
    if (entry) {
      entry.beds.push(bed);
    }
  }

  return grouped;
};
