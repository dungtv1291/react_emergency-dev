import { useCallback, useEffect, useRef, useState } from 'react';

export const useMapViewControl = ({ minScale = 70, maxScale = 100, storageKey = 'mapViewScale' } = {}) => {
  const scrollRef = useRef<HTMLDivElement | null>(null); // fan용
  const scaleRef = useRef<HTMLDivElement | null>(null); // zoom용
  // const [scale, setScale] = useState(100);
  const [scale, setScale] = useState(() => {
    const stored = sessionStorage.getItem(storageKey);
    return stored ? Number(stored) : 100;
  });
  const handleZoom = useCallback(
    (delta: number) => {
      setScale((prev) => {
        const newScale = Math.min(maxScale, Math.max(minScale, prev + delta));
        sessionStorage.setItem(storageKey, String(newScale));
        return newScale;
      });
    },
    // (delta: number) =>
    //   setScale((prev) => Math.min(maxScale, Math.max(minScale, prev + delta))),
    [minScale, maxScale, storageKey]
  );

  useEffect(() => {
    const el = scrollRef.current;
    if (!el) return;

    let isDragging = false;
    let isSpaceDown = false;
    let startX = 0,
      startY = 0;
    let scrollLeft = 0,
      scrollTop = 0;

    const isInputElement = (e: Event) => {
      const tag = (e.target as HTMLElement)?.tagName;
      return (
        tag === 'INPUT' ||
        tag === 'TEXTAREA' ||
        (e.target as HTMLElement)?.isContentEditable
      );
    };

    const handleWheel = (e: WheelEvent) => {
      if (e.ctrlKey) {
        e.preventDefault();
        handleZoom(-Math.sign(e.deltaY) * 5);
      }
    };

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.code === 'Space' && !isInputElement(e)) {
        e.preventDefault();
        isSpaceDown = true;
      }
    };

    const handleKeyUp = (e: KeyboardEvent) => {
      if (e.code === 'Space') {
        isSpaceDown = false;
        el.style.cursor = 'default';
      }
    };

    const handleMouseDown = (e: MouseEvent) => {
      if (isSpaceDown && e.button === 0) {
        isDragging = true;
        el.style.cursor = 'grabbing';
        startX = e.clientX;
        startY = e.clientY;
        scrollLeft = el.scrollLeft;
        scrollTop = el.scrollTop;
        e.preventDefault();
      }
    };

    const handleMouseMove = (e: MouseEvent) => {
      if (!isDragging) return;
      el.scrollLeft = scrollLeft - (e.clientX - startX);
      el.scrollTop = scrollTop - (e.clientY - startY);
    };

    const handleMouseUp = () => {
      isDragging = false;
      el.style.cursor = isSpaceDown ? 'grab' : 'default';
    };

    el.addEventListener('wheel', handleWheel, { passive: false });
    el.addEventListener('keydown', handleKeyDown);
    el.addEventListener('keyup', handleKeyUp);
    el.addEventListener('mousedown', handleMouseDown);
    el.addEventListener('mousemove', handleMouseMove);

    // ❗ 핵심: mouseup 외에도 mouseleave와 pointerup 추가!
    el.addEventListener('mouseup', handleMouseUp);
    el.addEventListener('mouseleave', handleMouseUp);
    el.addEventListener('pointerup', handleMouseUp);

    // ✅ 키보드 이벤트는 document에 등록
    document.addEventListener('keydown', handleKeyDown);
    document.addEventListener('keyup', handleKeyUp);

    return () => {
      el.removeEventListener('wheel', handleWheel);
      el.removeEventListener('keydown', handleKeyDown);
      el.removeEventListener('keyup', handleKeyUp);
      el.removeEventListener('mousedown', handleMouseDown);
      el.removeEventListener('mousemove', handleMouseMove);
      el.removeEventListener('mouseup', handleMouseUp);
      el.removeEventListener('mouseleave', handleMouseUp);
      el.removeEventListener('pointerup', handleMouseUp);

      document.removeEventListener('keydown', handleKeyDown);
      document.removeEventListener('keyup', handleKeyUp);
    };
  }, []);

  useEffect(() => {
    return () => {
      scrollRef.current = null;
    };
  }, []);

  return { scrollRef, scale, scaleRef, handleZoom };
};

// import React, { useRef } from 'react';
// /**
//  * @todo 문길님과 리팩토링 하기
//  * @Contents window에 이벤트리스너가 아니라 div에 이벤트 걸기
//  * focus -> 키보드(space bar) + 마우스 드래그 / focus -> 키보드(ctrl) + 마우스 휠
//  * @returns
//  */
// export const useMapViewControl = ({ minScale = 70, maxScale = 100 } = {}) => {
//   // const scrollRef = React.useRef<HTMLDivElement | null>(null);
//   const scrollRef = useRef<HTMLDivElement | null>(null); // fan용
//   const scaleRef = useRef<HTMLDivElement | null>(null); // zoom용

//   const [scale, setScale] = React.useState(100);

//   const handleZoom = React.useCallback(
//     (delta: number) =>
//       setScale((prev) => Math.min(maxScale, Math.max(minScale, prev + delta))),
//     [minScale, maxScale]
//   );

//   // 이벤트 리스너를 관리하는 객체
//   const eventListeners = React.useRef<{
//     wheel?: (e: WheelEvent) => void;
//     keydown?: (e: KeyboardEvent) => void;
//     keyup?: (e: KeyboardEvent) => void;
//     mousedown?: (e: MouseEvent) => void;
//     mousemove?: (e: MouseEvent) => void;
//     mouseup?: (e: MouseEvent) => void;
//   }>({});

//   // Ctrl + Wheel 줌
//   React.useEffect(() => {
//     const el = scrollRef.current;
//     if (!el) return;

//     const handleWheel = (e: WheelEvent) => {
//       if (e.ctrlKey) {
//         e.preventDefault();
//         handleZoom(-Math.sign(e.deltaY) * 5);
//       }
//     };

//     eventListeners.current.wheel = handleWheel;
//     el.addEventListener('wheel', handleWheel, { passive: false });

//     return () => {
//       if (eventListeners.current.wheel) {
//         el.removeEventListener('wheel', eventListeners.current.wheel);
//         delete eventListeners.current.wheel;
//       }
//     };
//   }, [handleZoom]);

//   // Space 키 + 드래그 스크롤
//   React.useEffect(() => {
//     const el = scrollRef.current;

//     if (!el) return;

//     let isDragging = false;
//     let isSpaceDown = false;
//     let startX = 0;
//     let startY = 0;
//     let scrollLeft = 0;
//     let scrollTop = 0;

//     const handleKeyDown = (e: KeyboardEvent) => {
//       // 🔒 인풋, 텍스트에어리어, contentEditable 요소에 포커스가 있을 경우 무시
//       const tag = (e.target as HTMLElement)?.tagName;
//       const isInput =
//         tag === 'INPUT' ||
//         tag === 'TEXTAREA' ||
//         (e.target as HTMLElement)?.isContentEditable;

//       if (e.code === 'Space' && !isInput) {
//         e.preventDefault(); // ✅ 팬 기능을 위한 기본 스크롤 방지
//         e.stopPropagation();
//         isSpaceDown = true;
//         el.style.cursor = 'grab';
//         // 이벤트 전파방지
//         // if (e.code === 'Space') {
//         //   e.stopPropagation();
//         // isSpaceDown = true;
//         // el.style.cursor = 'grab';
//       }
//     };

//     const handleKeyUp = (e: KeyboardEvent) => {
//       if (e.code === 'Space') {
//         e.preventDefault();
//         e.stopPropagation();
//         isSpaceDown = false;
//         el.style.cursor = 'default';
//       }
//     };

//     const handleMouseDown = (e: MouseEvent) => {
//       if (isSpaceDown && e.button === 0) {
//         isDragging = true;
//         el.style.cursor = 'grabbing';
//         startX = e.clientX;
//         startY = e.clientY;
//         scrollLeft = el.scrollLeft;
//         scrollTop = el.scrollTop;
//         e.preventDefault();
//       }
//     };

//     const handleMouseMove = (e: MouseEvent) => {
//       if (!isDragging) return;

//       el.scrollLeft = scrollLeft - (e.clientX - startX);
//       el.scrollTop = scrollTop - (e.clientY - startY);
//     };

//     const handleMouseUp = () => {
//       isDragging = false;
//       el.style.cursor = isSpaceDown ? 'grab' : 'default';
//     };

//     eventListeners.current.keydown = handleKeyDown;
//     eventListeners.current.keyup = handleKeyUp;
//     eventListeners.current.mousedown = handleMouseDown;
//     eventListeners.current.mousemove = handleMouseMove;
//     eventListeners.current.mouseup = handleMouseUp;

//     window.addEventListener('keydown', handleKeyDown);
//     window.addEventListener('keyup', handleKeyUp);
//     window.addEventListener('mouseup', handleMouseUp);
//     // el.addEventListener('keydown', handleKeyDown);
//     // el.addEventListener('keyup', handleKeyUp);
//     // el.addEventListener('mouseup', handleMouseUp);
//     el.addEventListener('mousedown', handleMouseDown);
//     el.addEventListener('mousemove', handleMouseMove);

//     return () => {
//       if (eventListeners.current.keydown)
//         window.removeEventListener('keydown', eventListeners.current.keydown);
//       if (eventListeners.current.keyup)
//         window.removeEventListener('keyup', eventListeners.current.keyup);
//       if (eventListeners.current.mouseup)
//         window.removeEventListener('mouseup', eventListeners.current.mouseup);
//       if (eventListeners.current.mousedown)
//         el.removeEventListener('mousedown', eventListeners.current.mousedown);
//       if (eventListeners.current.mousemove)
//         el.removeEventListener('mousemove', eventListeners.current.mousemove);

//       // 이벤트 리스너 객체 정리
//       eventListeners.current = {};
//     };
//   }, []);

//   // 컴포넌트 언마운트 시 ref 정리
//   React.useEffect(() => {
//     return () => {
//       scrollRef.current = null; // ref를 명시적으로 null로 설정
//     };
//   }, []);

//   return {
//     scrollRef,
//     scale,
//     scaleRef,
//     handleZoom
//   };
// };

// import React, { useRef } from 'react';
// /**
//  * @todo 문길님과 리팩토링 하기
//  * @Contents window에 이벤트리스너가 아니라 div에 이벤트 걸기
//  * focus -> 키보드(space bar) + 마우스 드래그 / focus -> 키보드(ctrl) + 마우스 휠
//  * @returns
//  */
// export const useMapViewControl = ({ minScale = 70, maxScale = 100 } = {}) => {
//   // const scrollRef = React.useRef<HTMLDivElement | null>(null);
//   const scrollRef = useRef<HTMLDivElement | null>(null); // fan용
//   const scaleRef = useRef<HTMLDivElement | null>(null); // zoom용

//   const [scale, setScale] = React.useState(100);

//   const handleZoom = React.useCallback(
//     (delta: number) =>
//       setScale((prev) => Math.min(maxScale, Math.max(minScale, prev + delta))),
//     [minScale, maxScale]
//   );

//   // 이벤트 리스너를 관리하는 객체
//   const eventListeners = React.useRef<{
//     wheel?: (e: WheelEvent) => void;
//     keydown?: (e: KeyboardEvent) => void;
//     keyup?: (e: KeyboardEvent) => void;
//     mousedown?: (e: MouseEvent) => void;
//     mousemove?: (e: MouseEvent) => void;
//     mouseup?: (e: MouseEvent) => void;
//   }>({});

//   // Ctrl + Wheel 줌
//   React.useEffect(() => {
//     const el = scrollRef.current;
//     if (!el) return;

//     const handleWheel = (e: WheelEvent) => {
//       if (e.ctrlKey) {
//         e.preventDefault();
//         handleZoom(-Math.sign(e.deltaY) * 5);
//       }
//     };

//     eventListeners.current.wheel = handleWheel;
//     el.addEventListener('wheel', handleWheel, { passive: false });

//     return () => {
//       if (eventListeners.current.wheel) {
//         el.removeEventListener('wheel', eventListeners.current.wheel);
//         delete eventListeners.current.wheel;
//       }
//     };
//   }, [handleZoom]);

//   // Space 키 + 드래그 스크롤
//   React.useEffect(() => {
//     const el = scrollRef.current;

//     if (!el) return;

//     let isDragging = false;
//     let isSpaceDown = false;
//     let startX = 0;
//     let startY = 0;
//     let scrollLeft = 0;
//     let scrollTop = 0;

//     const handleKeyDown = (e: KeyboardEvent) => {
//       // 🔒 인풋, 텍스트에어리어, contentEditable 요소에 포커스가 있을 경우 무시
//       const tag = (e.target as HTMLElement)?.tagName;
//       const isInput =
//         tag === 'INPUT' ||
//         tag === 'TEXTAREA' ||
//         (e.target as HTMLElement)?.isContentEditable;

//       if (e.code === 'Space' && !isInput) {
//         e.preventDefault(); // ✅ 팬 기능을 위한 기본 스크롤 방지
//         e.stopPropagation();
//         isSpaceDown = true;
//         el.style.cursor = 'grab';
//         // 이벤트 전파방지
//         // if (e.code === 'Space') {
//         //   e.stopPropagation();
//         // isSpaceDown = true;
//         // el.style.cursor = 'grab';
//       }
//     };

//     const handleKeyUp = (e: KeyboardEvent) => {
//       if (e.code === 'Space') {
//         e.preventDefault();
//         e.stopPropagation();
//         isSpaceDown = false;
//         el.style.cursor = 'default';
//       }
//     };

//     const handleMouseDown = (e: MouseEvent) => {
//       if (isSpaceDown && e.button === 0) {
//         isDragging = true;
//         el.style.cursor = 'grabbing';
//         startX = e.clientX;
//         startY = e.clientY;
//         scrollLeft = el.scrollLeft;
//         scrollTop = el.scrollTop;
//         e.preventDefault();
//       }
//     };

//     const handleMouseMove = (e: MouseEvent) => {
//       if (!isDragging) return;

//       el.scrollLeft = scrollLeft - (e.clientX - startX);
//       el.scrollTop = scrollTop - (e.clientY - startY);
//     };

//     const handleMouseUp = () => {
//       isDragging = false;
//       el.style.cursor = isSpaceDown ? 'grab' : 'default';
//     };

//     eventListeners.current.keydown = handleKeyDown;
//     eventListeners.current.keyup = handleKeyUp;
//     eventListeners.current.mousedown = handleMouseDown;
//     eventListeners.current.mousemove = handleMouseMove;
//     eventListeners.current.mouseup = handleMouseUp;

//     window.addEventListener('keydown', handleKeyDown);
//     window.addEventListener('keyup', handleKeyUp);
//     window.addEventListener('mouseup', handleMouseUp);
//     // el.addEventListener('keydown', handleKeyDown);
//     // el.addEventListener('keyup', handleKeyUp);
//     // el.addEventListener('mouseup', handleMouseUp);
//     el.addEventListener('mousedown', handleMouseDown);
//     el.addEventListener('mousemove', handleMouseMove);

//     return () => {
//       if (eventListeners.current.keydown)
//         window.removeEventListener('keydown', eventListeners.current.keydown);
//       if (eventListeners.current.keyup)
//         window.removeEventListener('keyup', eventListeners.current.keyup);
//       if (eventListeners.current.mouseup)
//         window.removeEventListener('mouseup', eventListeners.current.mouseup);
//       if (eventListeners.current.mousedown)
//         el.removeEventListener('mousedown', eventListeners.current.mousedown);
//       if (eventListeners.current.mousemove)
//         el.removeEventListener('mousemove', eventListeners.current.mousemove);

//       // 이벤트 리스너 객체 정리
//       eventListeners.current = {};
//     };
//   }, []);

//   // 컴포넌트 언마운트 시 ref 정리
//   React.useEffect(() => {
//     return () => {
//       scrollRef.current = null; // ref를 명시적으로 null로 설정
//     };
//   }, []);

//   return {
//     scrollRef,
//     scale,
//     scaleRef,
//     handleZoom
//   };
// };
