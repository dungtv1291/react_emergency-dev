import { BedPageLayout } from './layout';
/**
 *
 * @WorkFlow
 * 1. Group Api call -> Group[0][bedList]
 * -> 병상 그리기
 * 2. Drag And Drop -> api/bed/patient호출
 * api/bed/patient
 * @returns
 */
const IndexBedPage = () => {
  return <BedPageLayout />;
};

export default IndexBedPage;
