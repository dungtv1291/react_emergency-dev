// import React, { useState, useRef } from 'react';
// import {
//   DndContext,
//   useDraggable,
//   useDroppable,
//   closestCorners
// } from '@dnd-kit/core';

// export default function GridLayout() {
//   const [columns, setColumns] = useState(5);
//   const [rows, setRows] = useState(5);
//   const [colSpan, setColSpan] = useState(1);
//   const [rowSpan, setRowSpan] = useState(1);
//   const [cells, setCells] = useState([]); // 실제 셀들
//   const [previewCell, setPreviewCell] = useState(null); // 가상(프리뷰) 셀
//   const containerRef = useRef(null);

//   // 🔥 미리보기 셀 추가
//   const handleAddPreviewCell = () => {
//     setPreviewCell({ col: 0, row: 0, colSpan, rowSpan });
//   };

//   // 🔥 미리보기 셀을 실제 셀로 변환
//   const handleConfirmCell = () => {
//     if (!previewCell) return;
//     setCells([...cells, { id: Date.now(), ...previewCell }]);
//     setPreviewCell(null);
//   };

//   // 🔥 드래그 후 드롭 시 새로운 위치로 이동
//   const handleDragEnd = (event) => {
//     const { active, over } = event;
//     if (!over) return;

//     // 🔥 드롭된 위치 계산
//     const dropZoneId = over.id; // Drop된 영역의 ID
//     const [newCol, newRow] = dropZoneId.split('-').map(Number);

//     // 🔥 상태 업데이트: 새로운 위치로 이동
//     setCells((prev) =>
//       prev.map((cell) =>
//         cell.id === active.id ? { ...cell, col: newCol, row: newRow } : cell
//       )
//     );
//   };

//   return (
//     <div>
//       {/* 컬럼, 로우 설정 */}
//       <input
//         type='number'
//         value={columns}
//         onChange={(e) => setColumns(Number(e.target.value))}
//         placeholder='Columns'
//       />
//       <input
//         type='number'
//         value={rows}
//         onChange={(e) => setRows(Number(e.target.value))}
//         placeholder='Rows'
//       />

//       {/* 셀 크기 설정 */}
//       <input
//         type='number'
//         value={colSpan}
//         onChange={(e) => setColSpan(Number(e.target.value))}
//         placeholder='Col Span'
//       />
//       <input
//         type='number'
//         value={rowSpan}
//         onChange={(e) => setRowSpan(Number(e.target.value))}
//         placeholder='Row Span'
//       />
//       <button onClick={handleAddPreviewCell}>추가하기</button>

//       {/* 🏗️ Grid 컨테이너 */}
//       <DndContext onDragEnd={handleDragEnd} collisionDetection={closestCorners}>
//         <div
//           ref={containerRef}
//           className='grid-container'
//           style={{
//             display: 'grid',
//             gridTemplateColumns: `repeat(${columns}, 1fr)`,
//             gridTemplateRows: `repeat(${rows}, 1fr)`,
//             width: '100%',
//             height: '500px',
//             gap: '5px',
//             border: '1px solid black'
//           }}>
//           {/* 🔥 Droppable 영역 생성 */}
//           {Array.from({ length: columns * rows }).map((_, index) => {
//             const col = index % columns;
//             const row = Math.floor(index / columns);
//             return <DroppableCell key={`${col}-${row}`} id={`${col}-${row}`} />;
//           })}

//           {/* 🔥 가상 셀 (프리뷰) */}
//           {previewCell && (
//             <div
//               onClick={handleConfirmCell}
//               style={{
//                 gridColumn: `${previewCell.col + 1} / span ${previewCell.colSpan}`,
//                 gridRow: `${previewCell.row + 1} / span ${previewCell.rowSpan}`,
//                 backgroundColor: 'rgba(0, 0, 255, 0.3)', // 파란색 반투명
//                 border: '1px dashed blue',
//                 cursor: 'pointer'
//               }}>
//               클릭하면 확정
//             </div>
//           )}

//           {/* 🏗️ 실제 셀들 (드래그 가능) */}
//           {cells.map((cell) => (
//             <DraggableCell key={cell.id} {...cell} />
//           ))}
//         </div>
//       </DndContext>
//     </div>
//   );
// }

// // 🏗️ 드래그 가능한 셀
// function DraggableCell({ id, col, row, colSpan, rowSpan }) {
//   const { attributes, listeners, setNodeRef } = useDraggable({ id });

//   return (
//     <div
//       ref={setNodeRef}
//       {...listeners}
//       {...attributes}
//       style={{
//         gridColumn: `${col + 1} / span ${colSpan}`,
//         gridRow: `${row + 1} / span ${rowSpan}`,
//         backgroundColor: 'lightblue',
//         border: '1px solid #000',
//         cursor: 'grab'
//       }}>
//       {id}
//     </div>
//   );
// }

// // 🏗️ Droppable 영역 (각 그리드 셀)
// function DroppableCell({ id }) {
//   const { setNodeRef } = useDroppable({ id });

//   return (
//     <div
//       ref={setNodeRef}
//       id={id}
//       style={{
//         width: '100%',
//         height: '100%',
//         backgroundColor: 'transparent',
//         border: '1px dashed gray'
//       }}
//     />
//   );
// }
