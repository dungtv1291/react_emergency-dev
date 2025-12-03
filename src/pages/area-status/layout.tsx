import { ResponseV2EmergencyHospitalUnionSchema } from '@/domain/area-status/schema/v2-emergency-hospital';
import { useFetchEmergencyQuery } from '@/domain/area-status/state/query/use-fetch-emergency-query';
import { useFetchEmergencyTransferQuery } from '@/domain/area-status/state/query/use-fetch-emergency-transfer-query';
import { DataTableSkeleton } from '@/components/@global/global-data-table-skeleton';
import { AreaStatusPage } from './page';
import { useMemo, useState } from 'react';
import { useFetchEmergencyHospitalQuery } from '@/domain/area-status/state/query/use-fetch-emergency-hispital-query';
import { useFetchEmergencyHospitalNedisQuery } from '@/domain/area-status/state/query/use-fetch-emergency-hispital-nedis-query';


// import { AUTH_TOKEN_SESSION_STORAGE } from '@/utils/auth-storage-utils';
// import {
//   SUPABASE_ANON_KEY,
//   SUPABASE_URL
// } from '@/components/@global/global-supabase-consumer-realtime';

export const AreaStatusPageLayout = () => {



    // send supabase
    // const pathCoordinates = useRef<{lat: number, lng: number}>({
    //   lat: 35.155662,
    //   lng: 126.852434,
    // });
    
    // const generateRandomLocation = () => {
    //   const prmdIds = ['119-001', '119-002', '119-003', '119-004', '119-005'];
    //   const statuses = ['ACTIVE', 'INACTIVE'];
      
    //   const coord = pathCoordinates.current
      
      
    //   pathCoordinates.current = ({
    //     lat: pathCoordinates.current.lat + 0.002,
    //     lng: pathCoordinates.current.lng + 0.002,
    //   })
  
    //   return {
    //     prmd_id: prmdIds[Math.floor(Math.random() * prmdIds.length)],
    //     lat: coord.lat.toString(),
    //     lot: coord.lng.toString(),
    //     status: statuses[Math.floor(Math.random() * statuses.length)],
    //     ktas: Math.floor(Math.random() * 100),
    //     created_at: new Date().toISOString()
    //   };
    // };
  
    // const sendLocationData = async () => {
    //   try {
    //     const locationData = generateRandomLocation();

    //     const accessToken = AUTH_TOKEN_SESSION_STORAGE.getAccessToken();
    //     const response = await fetch(`${SUPABASE_URL}/rest/v1/location`, {
    //       method: 'POST',
    //       headers: {
    //         'Content-Type': 'application/json',
    //         apikey: SUPABASE_ANON_KEY,
    //         Authorization: `Bearer ${accessToken}`
    //       },
    //       body: JSON.stringify(locationData)
    //     });

    //     if (!response.ok) {
    //       const errorData = await response.json().catch(() => ({}));
    //       console.error('❌ Failed to send location data:', response.status, errorData, {
    //         accessToken,
    //         apikey: SUPABASE_ANON_KEY,
    //         body: locationData
    //       });
    //     } else {
    //       console.log('✅ Successfully sent location data:', locationData);
    //     }
    //   } catch (error) {
    //     console.error('Network or other error in sendLocationData:', error);
    //   }
    // };
  
    // Send data every 2 seconds, cycling through pathCoordinates
    // useEffect(() => {
      // const interval = setInterval(() => {
      //   sendLocationData();
      // }, 10000);
  
      // // Cleanup interval on component unmount
      // return () => clearInterval(interval);
    // }, []);


  // Get current time in ISO format for searchTime parameter
  const [searchTime] = useState(new Date().toISOString());

  const {
    data: dataV2Emergency,
    isLoading: emergencyLoading
    // error: emergencyError
  } = useFetchEmergencyQuery({ searchTime });

  const {
    data: dataV2EmergencyTransfer,
    isLoading: transferLoading
    // error: transferError
  } = useFetchEmergencyTransferQuery();

  const {
    data: dataV2EmergencyHospital,
    isLoading: hospitalLoading
    // error: hospitalError
  } = useFetchEmergencyHospitalQuery();

  const {
    data: dataV2EmergencyHospitalNedis,
    isLoading: hospitalNedisLoading
    // error: hospitalNedisError
  } = useFetchEmergencyHospitalNedisQuery();

  const aggregateDataHospital: ResponseV2EmergencyHospitalUnionSchema = useMemo(
    () => [
      ...(dataV2EmergencyHospital ?? []),
      ...(dataV2EmergencyHospitalNedis ?? [])
    ],
    [dataV2EmergencyHospital, dataV2EmergencyHospitalNedis]
  );

  if (
    emergencyLoading ||
    transferLoading ||
    hospitalLoading ||
    hospitalNedisLoading
  )
    return <DataTableSkeleton columnCount={15} />;
  // if (emergencyError || transferError)
  //   return <div>Error: {emergencyError?.message || transferError?.message}</div>;

  return (
    <AreaStatusPage
      dataV2Emergency={dataV2Emergency ? [dataV2Emergency] : []}
      dataV2EmergencyTransfer={dataV2EmergencyTransfer ?? []}
      dataV2EmergencyHospital={aggregateDataHospital ?? []}
    />
  );
};
