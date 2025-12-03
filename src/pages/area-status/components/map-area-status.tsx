import {
  Map,
  MapMarker,
  CustomOverlayMap,
  useKakaoLoader
} from 'react-kakao-maps-sdk';
import { DataTableSkeleton } from '@/components/@global/global-data-table-skeleton';
import { useState, useEffect, useRef } from 'react';
import { useHospitalInfo } from '../hook/useLocationHospital';
import { useFetchEmergencyPrmdQuery } from '@/domain/area-status/state/query/use-fetch-emergency-prmd-query';
import { V2EmergencyPrmdSchema } from '@/domain/area-status/schema/v2-emergency-prmd';
import { useFetchEmergencyPrmdStatusQuery } from '@/domain/area-status/state/query/use-fetch-emergency-prmd-status-query';

enum Location {
  MY_LOCATION = 'MY_LOCATION',
  HOSPITAL_LOCATION = 'HOSPITAL_LOCATION'
}

interface MapAreaStatusProps {
  isExpanded: boolean;
  isEmergencyExpanded: boolean;
  isCrowdingExpanded: boolean;
  setIsExpanded: (isExpanded: boolean) => void;
}

export const MapAreaStatus = ({
  isExpanded,
  isEmergencyExpanded,
  isCrowdingExpanded,
  setIsExpanded
}: MapAreaStatusProps) => {
  const { data: emergencyPrmdData } = useFetchEmergencyPrmdQuery();
  const [markerSelected, setMarkerSelected] = useState<V2EmergencyPrmdSchema | null>(null);

  const { data: emergencyPrmdStatusData } = useFetchEmergencyPrmdStatusQuery(markerSelected?.prmdId || '');

  const { hospitalCoordinates, hospitalName } = useHospitalInfo();

  const mapRef = useRef<kakao.maps.Map | null>(null);
  const [loading, error] = useKakaoLoader({
    appkey: '3d34dba3566b46b7fe2e1508135fff4e',
    libraries: ['services'] // 추가 옵션
  });

  const [location, setLocation] = useState<Location>(Location.MY_LOCATION);

  // Hàm chọn icon theo type
  const getMarkerIcon = (type: string) => {
    switch (type) {
      case 'RED':
        return '/patient/images/car_location_red.png';
      case 'YELLOW':
        return '/patient/images/car_location_yellow.png';
      case 'BLUE':
        return '/patient/images/car_location_blue.png';
      case 'ORANGE':
        return '/patient/images/car_location_orange.png';
      default:
        return '/patient/images/car_location_orange.png';
    }
  };

  useEffect(() => {
    if (mapRef.current) {
      const timer = setTimeout(() => {
        mapRef.current?.relayout();
      }, (isExpanded ? 100 : 500));
      return () => clearTimeout(timer);
    }
  }, [isExpanded, isEmergencyExpanded, isCrowdingExpanded]);

  return (
    <div className='w-full h-full'>
      {loading ? (
        <DataTableSkeleton columnCount={1} />
      ) : error ? (
        <div>Error</div>
      ) : (
        <div className='w-full h-full flex flex-col gap-2'>
          {/* Header with legend */}
          <div className='flex flex-col z-10 left-0 top-0 w-full'>
            <div className='flex items-center gap-3 b  g-[#222326] text-white rounded-t-lg'>
              <span className='text-[13px] font-semibold'>
                응급실 및 119 현황
              </span>
              <span className='text-[12px]'>배회시간</span>
              <div className='flex-1 flex items-center text-[12px] justify-between pr-3'>
                <div className='flex gap-4'>
                  <span className='flex items-center gap-1'>
                    <span className='inline-block w-3 h-3 rounded-full bg-[#FFA700]' />
                    <span>~ 30분</span>
                  </span>
                  <span className='flex items-center gap-1'>
                    <span className='inline-block w-3 h-3 rounded-full bg-[#FF6C01]' />
                    <span>~ 60분</span>
                  </span>
                  <span className='flex items-center gap-1'>
                    <span className='inline-block w-3 h-3 rounded-full bg-[#E50000]' />
                    <span>60분 ~</span>
                  </span>
                </div>

                <span className='flex items-center gap-1'>
                  <span className='inline-block w-3 h-3 rounded-full bg-[#419EFF]' />
                  <span>이송차량</span>
                </span>
              </div>
            </div>
          </div>
          <div className='w-full flex-1 flex relative'>
            <button
              className='absolute top-2 left-2 bg-[#85808096] z-10 w-[24px] h-[24px] rounded-md flex items-center justify-center'
              onClick={() => setIsExpanded(!isExpanded)}>
              <img
                src={
                  isExpanded
                    ? '/patient/images/arrow-down-left-and-arrow-up-right-to-center.png'
                    : '/patient/images/arrow-up-right-and-arrow-down-left-from-center.png'
                }
                alt=''
              />
            </button>

            <div className='absolute top-2 right-2 bg-white z-10 rounded-md flex items-center justify-center shadow-[0_4px_8px_rgba(0,0,0,0.2)] p-[2px]'>
              <button
                className={`text-[10px] py-[4px] px-[8px] rounded-md ${location === Location.MY_LOCATION ? 'bg-[#419EFF] text-white' : 'text-black'}`}
                onClick={() => {
                  setLocation(Location.MY_LOCATION);
                  if (mapRef && mapRef.current && hospitalCoordinates) {
                    mapRef.current.setCenter(new window.kakao.maps.LatLng(hospitalCoordinates.lat, hospitalCoordinates.lng));
                  }
                }}
                disabled={!hospitalCoordinates}>
                내위치
              </button>
              <button
                className={`text-[10px] py-[4px] px-[8px] rounded-md ${location === Location.HOSPITAL_LOCATION ? 'bg-[#419EFF] text-white' : 'text-black'}`}
                onClick={() => {
                  setLocation(Location.HOSPITAL_LOCATION);
                  const gyeongjuBounds = new window.kakao.maps.LatLngBounds(
                    new window.kakao.maps.LatLng(35.7517, 129.1500), // Southwest
                    new window.kakao.maps.LatLng(35.9000, 129.4000)  // Northeast
                  );
                  if (mapRef && mapRef.current) {
                    mapRef.current.setBounds(gyeongjuBounds);
                  }
                }}>
                경주전체
              </button>
            </div>

            {
              emergencyPrmdStatusData && (
                <div className='absolute bottom-2 right-2 bg-[#5e5e60e1] z-10 rounded-lg flex flex-col items-center justify-center px-5 py-4 min-w-[180px]'>
                  <div className='font-bold text-[14px] text-white mb-2 text-center'>
                    {emergencyPrmdStatusData.prmdNm || ''}
                  </div>

                  <hr className='w-full mb-2 border-[#b5b5b555]' />

                  <div className='flex items-center mb-2 w-full'>
                    <span className='text-[#F07C8E] font-semibold text-[14px] mr-1'>
                      이송상태
                    </span>
                    <span className='text-gray-200 text-[14px]'>{emergencyPrmdStatusData.rejectCount}회 거절함</span>
                  </div>

                  <div className='flex items-center mb-2 w-full'>
                    <img
                      src='/patient/images/circle-phone.png'
                      alt='phone'
                      className='w-[16px] h-[16px] mr-2'
                    />
                    <span className='text-white font-semibold text-[14px]'>
                      {emergencyPrmdStatusData.phone || ''}
                    </span>
                  </div>

                  <div className='flex items-center mb-4 w-full'>
                    <img
                      src='/patient/images/circle-location-arrow.png'
                      alt='location'
                      className='w-[16px] h-[16px] mr-2'
                    />
                    <span className='text-white text-[14px] font-semibold mr-1'>
                      {emergencyPrmdStatusData.travelTime}분
                    </span>
                    <span className='text-gray-200 text-[14px]'>{emergencyPrmdStatusData.distance}km</span>
                  </div>

                  <button className='w-full bg-[#C10000] hover:bg-[#c40000be] text-white text-[14px] font-semibold rounded-md py-1 transition'>
                    이송수락
                  </button>
                </div>
              )
            }

            <Map
              ref={mapRef}
              center={hospitalCoordinates}
              style={{
                width: '100%',
                borderRadius: '18px'
              }}
              className='flex-1'
              level={5}
            >
              {/* Render các marker */}
              {emergencyPrmdData?.map((data, idx) => (
                !isNaN(Number(data.positionLat)) &&
                !isNaN(Number(data.positionLot)) && (
                  <MapMarker
                    key={idx}
                    position={{ lat: Number(data.positionLat), lng: Number(data.positionLot) }}
                    image={{
                      src: getMarkerIcon(data.statusPatient),
                      size: { width: 28, height: 40 }
                    }}
                    onClick={() => setMarkerSelected(data)}
                  />
                )
              ))}

              {/* Hospital marker - only show if we have valid coordinates */}
              {hospitalCoordinates && !isNaN(Number(hospitalCoordinates.lat)) && !isNaN(Number(hospitalCoordinates.lng)) && (
                <CustomOverlayMap
                  position={hospitalCoordinates}
                  yAnchor={1}
                  xAnchor={0.5}
                >
                  <div className='relative flex flex-col items-center'>
                    <div className='font-bold py-1 px-2 rounded-[20px] text-[12px] text-center bg-white text-[#4796EC] shadow-md mb-1'>
                      {hospitalName}
                    </div>
                    <img
                      className=''
                      src='/patient/images/location.png'
                      width={36}
                      height={37}
                      alt=''
                    />
                  </div>
                </CustomOverlayMap>
              )}

              {markerSelected && (
                <CustomOverlayMap
                  position={{ lat: Number(markerSelected.positionLat), lng: Number(markerSelected.positionLot) }}
                  yAnchor={2.3}
                  xAnchor={0.5}
                >
                  <div className='relative flex flex-col items-center'>
                    <div className='font-bold py-1 px-2 rounded-[20px] text-[12px] text-center bg-white text-[#4796EC] shadow-md mb-1'>
                      {hospitalName}
                    </div>
                  </div>
                </CustomOverlayMap>
              )}
            </Map>
          </div>
        </div>
      )}
    </div>
  );
};
