import React from 'react';
import { useMapViewControl } from './use-mapView-control';

export const useAllEmergencyMapViewScale = () => {
  const {
    scrollRef: mapViewScaleRef,
    scale,
    handleZoom,
    scaleRef
  } = useMapViewControl({
    minScale: 55,
    maxScale: 100,
    storageKey: 'allEmergencyMapViewScale'
  });

  const eventListeners = React.useRef<{
    mousedown?: (e: MouseEvent) => void;
    mousemove?: (e: MouseEvent) => void;
    mouseup?: (e: MouseEvent) => void;
    contextmenu?: (e: MouseEvent) => void;
    dragover?: (e: DragEvent) => void;
  }>({});

  // 간단한 자동 스크롤
  React.useEffect(() => {
    const el = mapViewScaleRef.current;
    if (!el) return;

    const handleAutoScroll = (e: DragEvent) => {
      const rect = el.getBoundingClientRect();
      const { clientX: x, clientY: y } = e;
      const threshold = 40;
      const speed = 15;

      if (x - rect.left < threshold) el.scrollLeft -= speed;
      else if (rect.right - x < threshold) el.scrollLeft += speed;
      if (y - rect.top < threshold) el.scrollTop -= speed;
      else if (rect.bottom - y < threshold) el.scrollTop += speed;
    };

    eventListeners.current.dragover = handleAutoScroll;
    el.addEventListener('dragover', handleAutoScroll);

    return () => {
      if (eventListeners.current.dragover) {
        el.removeEventListener('dragover', eventListeners.current.dragover);
        delete eventListeners.current.dragover;
      }
    };
  }, []);

  // ref 정리
  React.useEffect(() => {
    return () => {
      mapViewScaleRef.current = null;
    };
  }, []);

  return {
    scale,
    mapViewScaleRef,
    handleZoom,
    scaleRef
  };
};
