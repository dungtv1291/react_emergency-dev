import { FilteredMenu } from '@/routes/types';
import { Outlet } from 'react-router-dom';
import { GlobalSidebar } from '../components/@global/global-sidebar';
import GlobalSupabaseConsumerRealtime from '../components/@global/global-supabase-consumer-realtime';
import { SidebarInset, SidebarProvider } from '../components/ui/sidebar';

interface AppLayoutProps {
  routes: FilteredMenu[];
  children?: React.ReactNode;
}

export const AppLayout = ({ routes, children }: AppLayoutProps) => {
  return (
    <GlobalSupabaseConsumerRealtime>
      <SidebarProvider defaultOpen={false}>
        <GlobalSidebar routes={routes} />
        <SidebarInset className='overflow-auto'>
          {children || <Outlet />}
        </SidebarInset>
      </SidebarProvider>
    </GlobalSupabaseConsumerRealtime>
  );
};
