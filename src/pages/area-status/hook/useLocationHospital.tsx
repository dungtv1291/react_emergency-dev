import { globalHospitalQueryOption } from "@/global-state/query/options/use-global-option";
import { useGlobalAuthStore } from "@/global-state/store/use-global-auth-store";
import { isAdminOrDocRole } from "@/utils/fetch-guard";
import { useQuery } from "@tanstack/react-query";
import { useMemo } from "react";

export const useHospitalInfo = () => {
    const { userInfo } = useGlobalAuthStore();

    const { data: hospitalResults, isLoading, isError } = useQuery({
        ...globalHospitalQueryOption,
        enabled: isAdminOrDocRole(userInfo?.authorCode)
    });

    const currentHospital = useMemo(() => {
        if (!hospitalResults?.emergencyHospitalList || !userInfo?.hospitalId) return null;
        return hospitalResults.emergencyHospitalList.find(
            (hospital) => hospital.hospitalId === userInfo.hospitalId
        ) || null;
    }, [hospitalResults, userInfo?.hospitalId]);

    const hospitalCoordinates = useMemo(() => {
        if (
            currentHospital &&
            currentHospital.hospitalLat &&
            currentHospital.hospitalLng &&
            !isNaN(Number(currentHospital.hospitalLat)) &&
            !isNaN(Number(currentHospital.hospitalLng))
        ) {
            return {
                lat: parseFloat(currentHospital.hospitalLat),
                lng: parseFloat(currentHospital.hospitalLng)
            };
        }
        return {
            lat: 0,
            lng: 0
        };
    }, [currentHospital]);

    const hospitalName = useMemo(() => {
        return currentHospital?.hospitalName || '';
    }, [currentHospital]);

    return {
        hospitalCoordinates,
        hospitalName,
        isLoading,
        isError
    };
};