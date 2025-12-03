import { Button } from '@/components/ui/button';
import { CASE_MAIN_CASE_TYPE } from '@/domain/case/const/const-case-main';
import { CaseRegisterForm } from '@/domain/case/form/case-register-form/case-register-form';

import { useGlobalAuthStore } from '@/global-state/store/use-global-auth-store';
import { openGlobalDialog } from '@/global-state/store/use-global-dialog-store';

export const DataTableRegisterCase = ({
  onEnabledChange
}: {
  onEnabledChange: (value: boolean) => void;
}) => {
  const userInfo = useGlobalAuthStore((state) => state.userInfo);
  /**
   * super가 authCode에있으면 등록버튼 없애기 
   * 등록은 SUPER 이라는 글자 들어가지 않은 사용자만 등록 가능
119 면  caseType ["prmd"]
DOC 이면 caseType ["hospital"] 
-> 등록시 전송해야할 타입
   */
  // SUPER이면 등록 불가

  if (!userInfo?.authorCode || userInfo?.authorCode.includes('SUPER'))
    return null;
  // 등록 시 전송할 타입 설정
  let caseType: CASE_MAIN_CASE_TYPE = CASE_MAIN_CASE_TYPE.HOSPITAL;

  if (userInfo?.authorCode.startsWith('ROLE_119_')) {
    caseType = CASE_MAIN_CASE_TYPE.PRMD;
  } else if (userInfo?.authorCode.startsWith('ROLE_DOC_')) {
    caseType = CASE_MAIN_CASE_TYPE.HOSPITAL;
  }

  return (
    <Button
      className='bg-[#8C1E22] text-white hover:bg-red-900 h-8'
      onClick={() => {
        openGlobalDialog(CaseRegisterForm, {
          caseType: caseType,
          writerName: userInfo?.name,
          onEnabledChange,
          dialogContentProps: {
            className:
              'max-h-[90dvh] max-w-[1240px] flex flex-col gap-2 overflow-auto custom-scrollbar p-4 [&>button]:bg-[#CCCCCC] [&>button]:opacity-40 [&>button]:rounded-full [&>button]:w-5 [&>button]:h-5 [&>button]:text-black'
          }
        });
      }}>
      등록
    </Button>
  );
};
