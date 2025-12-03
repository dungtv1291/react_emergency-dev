import React from 'react';

export const useDragDropHook = <T>() => {
  const [draggedItem, setDraggedItem] = React.useState<T | null>(null); // 	현재 드래그 중인 아이템을 저장함. 	•	onDragStart에서 setDraggedItem(item)으로 설정하고, onDragEnd에서 초기화함.
  const [selectedItem, setSelectedItem] = React.useState<T | null>(null); // 선택된 아이템을 저장함.
  const [dragOverTarget, setDragOverTarget] = React.useState<T | null>(null); // 드롭가능 판단여부  :  onDragLeave에서 초기화
  const handleDragStart = (item: T) => {
    setDraggedItem(item);
  };
  const handleDragOver = (item: T) => {
    setDragOverTarget(item);
  };
  /**
   * 드래그가 떠날 때, 드래그 대상 초기화  <- 내가 드랍할 대상을 초기화 하는 거임
   */
  const handleDragLeave = (item: T) => {
    if (dragOverTarget !== null && dragOverTarget !== item) {
      setDragOverTarget(null);
    }
  };
  const handleDragEnd = () => {
    setDraggedItem(null);
    setDragOverTarget(null);
  };

  return {
    handleDragStart,
    handleDragOver,
    handleDragLeave,
    handleDragEnd,
    setSelectedItem,
    selectedItem,
    draggedItem,
    dragOverTarget
  };
};
