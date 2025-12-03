import React from 'react';

/**
 * 요소가 뷰포트에 보이는지 감지하는 커스텀 훅
 * @param elementRef 관찰할 요소의 ref
 * @param options 인터섹션 옵저버 옵션
 * @returns 요소가 보이는지 여부를 나타내는 boolean
 */
export function useIntersectionObserver(
  options: IntersectionObserverInit = {}
) {
  const intersectionObserverRef = React.useRef<HTMLDivElement | null>(null);
  const [isIntersecting, setIsIntersecting] = React.useState(false);

  React.useEffect(() => {
    if (!intersectionObserverRef.current) return;

    const observer = new IntersectionObserver(([entry]) => {
      setIsIntersecting(entry.isIntersecting);
    });

    observer.observe(intersectionObserverRef.current);

    return () => {
      if (intersectionObserverRef.current) {
        observer.unobserve(intersectionObserverRef.current);
        observer.disconnect();
      }
    };
  }, [intersectionObserverRef, options]);

  return {
    isInView: isIntersecting,
    intersectionObserverRef
  };
}
