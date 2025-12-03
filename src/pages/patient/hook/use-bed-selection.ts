// src/hooks/useBedSelection.ts
import {
  BedListPatientSchema,
  ResponseBedListPatientSchema
} from '@/domain/bed/schema/bedList-schema';
import { useEffect, useState } from 'react';

interface UseBedSelectionProps {
  initialBedId: string | null;
  bedList: ResponseBedListPatientSchema | undefined; // 데이터 의존성 추가
}

export const useBedSelection = ({
  initialBedId,
  bedList
}: UseBedSelectionProps) => {
  const [fromBed, setFromBed] = useState<string | null>(initialBedId ?? null);
  const [toSelectedBed, setToSelectedBed] =
    useState<BedListPatientSchema | null>(null);

  const selectBed = (bed: BedListPatientSchema | null) => {
    if (!bed) {
      setToSelectedBed(null);
      // setFromBed(null);
      return;
    }
    setToSelectedBed(bed);
  };

  useEffect(() => {
    if (initialBedId && bedList && fromBed === initialBedId) {
      console.log('fromBed', fromBed);
      const origin = bedList.find((bed) => bed.bedId === initialBedId);
      setFromBed(() => (origin ? `${origin.zoneName}${origin.bedName}` : null));
    }
  }, [bedList, initialBedId, fromBed]);

  return {
    fromBed,
    toSelectedBed,
    selectBed
  };
};
