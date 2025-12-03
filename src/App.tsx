import { patientMessageQueue } from '@/domain/patient/message-queue/patient-queue';
import { useQueryClient } from '@tanstack/react-query';
import { lazy, LazyExoticComponent, Suspense, useEffect } from 'react';
import { Navigate, Route, Routes } from 'react-router-dom';
import { GlobalAlertDialog } from './components/@global/global-alert-dialog';
import { GlobalDialog } from './components/@global/global-dialog';
import { GlobalLoading } from './components/@global/global-loading';
import { GlobalSheet } from './components/@global/global-sheet';
import { ThemeProvider } from './components/ui/theme-provider'; //다크 모드 추가
import { ThemeToggle } from './components/ui/theme-toggle'; //토글 버튼 추가
import { ChatSheet } from './feature/chat/components/chat-sheet';
import { initializeGlobalAuth } from './global-state/store/use-global-auth-store';
import RootLayout from './layout';
import { staticRoutes } from './routes/routes';

// Lazy loading pages
const AuthPage = lazy(() =>
  import('./pages/auth/page').then((module) => ({ default: module.default }))
);
const IndexBedPage = lazy(() =>
  import('./pages/bed').then((module) => ({ default: module.default }))
);
const IndexPatientPage = lazy(() =>
  import('./pages/patient').then((module) => ({ default: module.default }))
);
const IndexTransferPage = lazy(() =>
  import('./pages/transfer/index').then((module) => ({
    default: module.default
  }))
);
const IndexResourcePage = lazy(() =>
  import('./pages/resource/index').then((module) => ({
    default: module.default
  }))
);
const LocalStatePage = lazy(() =>
  import('./pages/local-state/page').then((module) => ({
    default: module.default
  }))
);
const CommunityPage = lazy(() =>
  import('./pages/community/page').then((module) => ({
    default: module.default
  }))
);
const IndexAdminPatientPage = lazy(() =>
  import('./pages/admin/index').then((module) => ({
    default: module.default
  }))
);
const CasePage = lazy(() =>
  import('./pages/community/case/index').then((module) => ({
    default: module.default
  }))
);
const CaseDetailPage = lazy(() =>
  import('./pages/community/case-detail/index').then((module) => ({
    default: module.default
  }))
);

const AreaStatusPage = lazy(() =>
  import('./pages/area-status/index').then((module) => ({
    default: module.default
  }))
);
const MembershipPage = lazy(() =>
  import('./pages/membership/index').then((module) => ({
    default: module.default
  }))
);

// Define type for component map
type ComponentMap = {
  [key: string]: LazyExoticComponent<any>;
};

// Map route path to lazy component
const routeToComponent: ComponentMap = {
  bed: IndexBedPage,
  patient: IndexPatientPage,
  transfer: IndexTransferPage,
  resource: IndexResourcePage,
  emergency: LocalStatePage,
  community: CommunityPage,
  'area-status': AreaStatusPage,
  membership: MembershipPage,
  '/admin/patient': IndexAdminPatientPage,
  '/case': CasePage,
  '/case/:caseId': CaseDetailPage // 이전 매핑 주석 처리 또는 삭제
};

export default function App() {
  const queryClient = useQueryClient();

  // 환자 업데이트 메시지 큐 설정
  useEffect(() => {
    patientMessageQueue.setQueryClient(queryClient);
  }, [queryClient]);

  // 전역 인증 상태 초기화
  initializeGlobalAuth();
  return (
    <>
      <GlobalSheet />
      <ChatSheet />
      <GlobalAlertDialog />
      <GlobalDialog />

      <ThemeProvider defaultTheme='dark' storageKey='vite-ui-theme'>
        <div className='bg-background text-foreground'>
          {/* 다크모드 토글 버튼 배치 */}
          {/* 다크모드 토글 버튼 임시로 숨김 */}
          <div className='bg-background text-foreground text-center fixed right-0 top-0 z-20 hidden'>
            <ThemeToggle />
          </div>

          <Suspense fallback={<GlobalLoading />}>
            <Routes>
              {/* 인증 페이지 */}
              <Route path='/auth' element={<AuthPage />} />

              {/* 루트 레이아웃 - 모든 인증 보호 라우트를 포함 */}
              <Route path='/' element={<RootLayout />}>
                {/* 중첩 라우트 */}
                {staticRoutes.map((p) =>
                  p.children
                    ? // 자식 라우트가 있는 경우 각 자식을 개별 라우트로
                      p.children.map((child) => {
                        const LazyComponent =
                          routeToComponent[child.path] || CommunityPage;
                        return (
                          <Route
                            path={`${child.path}`}
                            element={
                              <Suspense fallback={<GlobalLoading />}>
                                <LazyComponent />
                              </Suspense>
                            }
                            key={`${child.path}`}
                          />
                        );
                      })
                    : // 자식이 없는 일반 메뉴
                      (() => {
                        const LazyComponent =
                          routeToComponent[p.path] || CommunityPage;
                        return (
                          <Route
                            path={p.path}
                            element={
                              <Suspense fallback={<GlobalLoading />}>
                                <LazyComponent />
                              </Suspense>
                            }
                            key={p.path}
                          />
                        );
                      })()
                )}

                {/* catch all - 모든 알 수 없는 경로는 루트 경로로 리디렉션 */}
                <Route path='*' element={<Navigate to='/' replace />} />
              </Route>
            </Routes>
          </Suspense>
        </div>
      </ThemeProvider>
    </>
  );
}
