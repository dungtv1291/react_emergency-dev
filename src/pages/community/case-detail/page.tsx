import { useParams } from 'react-router-dom';

export const CaseDetailPage = () => {
  const { caseId } = useParams<{ caseId: string }>();

  // TODO: caseId를 사용하여 데이터 페칭 로직 구현
  // 예: const { data, isLoading, error } = useQuery(['caseDetail', caseId], fetchCaseDetails);

  if (!caseId) {
    // caseId가 없는 경우 (이론적으로는 라우트 설정상 발생하기 어려움)
    return <div>잘못된 접근입니다.</div>;
  }

  return (
    <div>
      <h1>사례 상세 정보</h1>
      <p>요청된 사례 ID: {caseId}</p>
      {/* 상세 정보 표시 부분 */}
    </div>
  );
};
