import {
  Ambulance,
  BedDouble,
  BriefcaseMedical,
  ClipboardList,
  Folder,
  HospitalIcon,
  UserCog,
  Map,
  FileUser
} from 'lucide-react';
import {
  IndexAdminPatientPage,
  IndexBedPage,
  IndexCasePage,
  IndexPatientPage,
  IndexResourcePage,
  IndexTransferPage,
  LocalStatePage,
  AreaStatusPage,
  MembershipPage
} from '../pages';
import { StaticRouteType } from './types';

/**
 *
 */

export const staticRoutes: StaticRouteType[] = [
  {
    name: '병상 관리',
    path: 'bed',
    element: <IndexBedPage />,
    menuNo: 1000000,
    icon: <BedDouble size={26} />
  },
  {
    name: '이송 현황',
    path: 'patient',
    element: <IndexPatientPage />,
    menuNo: 2000000,
    icon: <Ambulance size={26} />
  },
  {
    name: '전원현황',
    path: 'transfer',
    element: <IndexTransferPage />,
    menuNo: 7000000,
    icon: <HospitalIcon size={26} />
  },
  {
    name: '자원관리',
    path: 'resource',
    element: <IndexResourcePage />,
    menuNo: 3000000,
    icon: <Folder size={26} />
  },
  {
    name: '지역현황',
    path: 'emergency',
    element: <LocalStatePage />,
    menuNo: 6000000,
    icon: <BriefcaseMedical size={26} />,
    show: false
  },
  {
    name: '사례관리',
    path: '/case',
    menuNo: 8000000,
    element: <IndexCasePage />,
    icon: <ClipboardList size={26} />
  },

  {
    name: '지역현황',
    path: 'area-status',
    menuNo: 10000000,
    element: <AreaStatusPage />,
    icon: <Map size={26} />
  },
  {
    name: '회원관리',
    path: 'membership',
    menuNo: 11000000,
    element: <MembershipPage />,
    icon: <FileUser size={26} />
  },
  /**
   * @deprecated
   * 채팅 페이지 삭제되고, 모달로 변경
   * @description 사례상세페이지는 혹시 몰라 만들어둠
   */
  // {
  //   name: '커뮤니티',
  //   path: '/',
  //   menuNo: 5000000,
  //   icon: <MessageCircleMore size={26} />,
  //   children: [
  //     {
  //       name: '채팅',
  //       path: 'community',
  //       element: <CommunityPage />,
  //       icon: <MessageCircleMore size={26} />
  //     },

  //     {
  //       name: '_CaseDetailPage',
  //       path: '/case/:caseId',
  //       element: <IndexCaseDetailPage />,
  //       icon: null
  //     }
  //   ]
  // },
  {
    name: '서비스관리',
    path: '/admin/patient',
    menuNo: 4000000,
    element: <IndexAdminPatientPage />,
    icon: <UserCog size={26} />,
    // children: [
    //   {
    //     path: 'admin/patient',
    //     name: '이송환자관리',
    //     element: <IndexAdminPatientPage />,
    //     icon: <Siren size={22} />
    //   },
    //   {
    //     path: 'membership',
    //     name: '회원관리',
    //     element: <MembershipPage />,
    //     icon: <FileUser size={22} />
    //   }
    // ]
  }
];
