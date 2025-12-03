import React from 'react';
import { useMapViewControl } from './use-mapView-control';

export const useAssignsMapViewScale = () => {
  const {
    scrollRef: outerScrollRef,
    scale,
    handleZoom
  } = useMapViewControl({
    minScale: 75,
    maxScale: 100,
    storageKey: 'useAssignsMapViewScale'
  });
  const innerContainerRef = React.useRef<HTMLDivElement | null>(null);
  const [_, setContentSize] = React.useState({ width: 'auto', height: 'auto' });

  const eventListeners = React.useRef<{
    resize?: () => void;
    dragover?: (e: DragEvent) => void;
    mousemove?: (e: MouseEvent) => void;
    dragend?: () => void;
  }>({});

  const calculateContentSize = React.useCallback(() => {
    const container = outerScrollRef.current;
    const content = innerContainerRef.current;
    if (!container || !content) return { width: 'auto', height: 'auto' };

    const containerWidth = container.clientWidth;
    const containerHeight = container.clientHeight;
    const scaleFactor = scale / 100;

    return {
      width: `${containerWidth / scaleFactor}px`,
      height: `${containerHeight / scaleFactor}px`
    };
  }, [scale]);

  // 컨텐츠 크기 조정
  React.useEffect(() => {
    const updateContentSize = () => setContentSize(calculateContentSize());
    updateContentSize();

    eventListeners.current.resize = updateContentSize;
    window.addEventListener('resize', updateContentSize);

    return () => {
      if (eventListeners.current.resize) {
        window.removeEventListener('resize', eventListeners.current.resize);
        delete eventListeners.current.resize;
      }
    };
  }, [calculateContentSize]);

  // 부드러운 자동 스크롤
  React.useEffect(() => {
    const el = outerScrollRef.current;
    if (!el) return;

    let autoScrollId: number | null = null;
    let isDraggingItem = false;
    let lastMousePosition = { x: 0, y: 0 };

    const handleAutoScroll = (e: DragEvent) => {
      if (!e.clientX || !e.clientY) return;
      isDraggingItem = true;
      lastMousePosition = { x: e.clientX, y: e.clientY };
      const rect = el.getBoundingClientRect();
      const threshold = 40;
      const speed = 15;

      const scroll = () => {
        if (!isDraggingItem) return;
        const { x, y } = lastMousePosition;
        if (x - rect.left < threshold) el.scrollLeft -= speed;
        else if (rect.right - x < threshold) el.scrollLeft += speed;
        if (y - rect.top < threshold) el.scrollTop -= speed;
        else if (rect.bottom - y < threshold) el.scrollTop += speed;

        autoScrollId = requestAnimationFrame(scroll);
      };

      if (autoScrollId === null) autoScrollId = requestAnimationFrame(scroll);
    };

    const handleMouseMoveForDrag = (e: MouseEvent) => {
      if (isDraggingItem) lastMousePosition = { x: e.clientX, y: e.clientY };
    };

    const handleDragEnd = () => {
      isDraggingItem = false;
      if (autoScrollId !== null) {
        cancelAnimationFrame(autoScrollId);
        autoScrollId = null;
      }
    };

    eventListeners.current.dragover = handleAutoScroll;
    eventListeners.current.mousemove = handleMouseMoveForDrag;
    eventListeners.current.dragend = handleDragEnd;

    el.addEventListener('dragover', handleAutoScroll);

    window.addEventListener('mousemove', handleMouseMoveForDrag);
    window.addEventListener('dragend', handleDragEnd);

    return () => {
      if (eventListeners.current.dragover)
        el.removeEventListener('dragover', eventListeners.current.dragover);
      if (eventListeners.current.mousemove)
        window.removeEventListener(
          'mousemove',
          eventListeners.current.mousemove
        );
      if (eventListeners.current.dragend)
        window.removeEventListener('dragend', eventListeners.current.dragend);
      if (autoScrollId !== null) cancelAnimationFrame(autoScrollId);

      eventListeners.current = {};
    };
  }, []);

  // ref 정리
  React.useEffect(() => {
    return () => {
      outerScrollRef.current = null;
      innerContainerRef.current = null;
    };
  }, []);

  return {
    outerScrollRef,
    innerContainerRef,
    scale,
    handleZoom
  };
};
