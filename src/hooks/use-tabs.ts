import React from 'react';

export interface TabItem {
  id: string;
  label: string;
  content: React.ReactNode;
  searchInput?: React.ReactNode;
}

interface UseTabsProps {
  tabs: TabItem[];
  defaultTabId?: string;
}

export const useTabs = ({ tabs, defaultTabId }: UseTabsProps) => {
  const [activeTabId, setActiveTabId] = React.useState<string>(
    defaultTabId || (tabs.length > 0 ? tabs[0].id : '')
  );

  const activeTab = React.useMemo(
    () => tabs.find((tab) => tab.id === activeTabId) || tabs[0],
    [activeTabId, tabs]
  );

  const handleTabChange = React.useCallback((tabId: string) => {
    setActiveTabId(tabId);
  }, []);

  return {
    tabs,
    activeTabId,
    activeTab,
    handleTabChange
  };
};
