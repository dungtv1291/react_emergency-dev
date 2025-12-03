/**
 * @description 리소스 알림 메시지 타입
 * 중복 POST/PUT 요청 시 알림 메시지 타입
 */
export interface ResourceAlertMessage {
  department?: string;
  diagnosis?: string;
  classification?: string | null;
  severity?: string;
  availablePattern?: 'ALL' | 'REGULAR' | 'IRREGULAR';
  imgUrl?: string | null
}

export interface ResourceMutateResult {
  resultCode: number;
  resultMessage: string;
  result: {};
}

export interface ResourceAlertMessageProps extends ResourceAlertMessage {
  errorMsg: string;
}
