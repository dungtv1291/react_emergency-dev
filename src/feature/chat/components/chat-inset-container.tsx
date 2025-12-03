interface ChatInsetContainerProps {
  children: React.ReactNode;
  SIDEBAR_WIDTH_ICON: string;
  SIDEBAR_MARGIN_TOP: string;
}

export const ChatInsetContainer = ({
  children,
  SIDEBAR_WIDTH_ICON,
  SIDEBAR_MARGIN_TOP
}: ChatInsetContainerProps) => {
  return (
    <main className={`flex min-h-screen ${SIDEBAR_MARGIN_TOP}`}>
      {children}
      {/* side modal icon의 넓이 만큼 조정해야 함 */}
      <div
        style={{
          width: SIDEBAR_WIDTH_ICON,
        }}
      />
    </main>
  );
};
