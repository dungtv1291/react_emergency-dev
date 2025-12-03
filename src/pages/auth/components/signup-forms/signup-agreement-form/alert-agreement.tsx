import { closeGlobalAlertDialog } from '@/global-state/store/use-glabal-alert-dialog';
import { X } from 'lucide-react';

export const AlertAgreement = () => {
  return (
    <div className={"relative w-[360px]  rounded-xl  text-white"}>
      <button
        className="absolute top-0 right-0 text-gray-400 hover:text-gray-200"
        aria-label="닫기"
        type="button"
      >
        <X size={20} onClick={() => closeGlobalAlertDialog()}/>
      </button>
      <div className="font-semibold text-[14px] mb-4">
        개인정보 수집 및 이용동의
      </div>
      <div className="bg-[#2d2d2d] text-[#969696] rounded-md p-3 h-[500px] overflow-y-auto text-sm leading-relaxed">
        개인정보 수집 및 이용동의의 내용은 다음과 같습니다. 개인정보 수집 및
        이용동의의 내용은 다음과 같습니다. 개인정보 수집 및 이용동의의 내용은
        다음과 같습니다. 개인정보 수집 및 이용동의의 내용은 다음과 같습니다.
        개인정보 수집 및 이용동의의 내용은 다음과 같습니다. 개인정보 수집 및
        이용동의의 내용은 다음과 같습니다. 개인정보 수집 및 이용동의의 내용은
        다음과 같습니다. 개인정보 수집 및 이용동의의 내용은 다음과 같습니다.
        개인정보 수집 및 이용동의의 내용은 다음과 같습니다. 개인정보 수집 및
        이용동의의 내용은 다음과 같습니다.
      </div>
    </div>
  );
};
