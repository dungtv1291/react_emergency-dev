interface ChatFileOverlayProps {
  remainingCount: number;
  onClick: () => void;
}

export const ChatFileOverlay = ({
  remainingCount,
  onClick
}: ChatFileOverlayProps) => {
  return (
    <div
      className='absolute inset-0 bg-black/60 flex items-center justify-center'
      onClick={onClick}>
      <span className='text-white text-lg font-medium'>+{remainingCount}</span>
    </div>
  );
};
