// import { useEffect, useState } from 'react';

// export const usePhoneVerify = () => {
//   const [phone, setPhone] = useState('');
//   const [code, setCode] = useState('');
//   const [isCodeSent, setIsCodeSent] = useState(false);
//   const [isVerified, setIsVerified] = useState<boolean | null>(null);
//   const [error, setError] = useState('');
//   const [timer, setTimer] = useState(180);
//   const [isLoading, setIsLoading] = useState(false);

//   useEffect(() => {
//     let interval: NodeJS.Timeout;

//     if (isCodeSent && timer > 0) {
//       interval = setInterval(() => {
//         setTimer((prev) => prev - 1);
//       }, 1000);
//     }

//     if (timer === 0) {
//       setIsCodeSent(false);
//     }

//     return () => clearInterval(interval);
//   }, [isCodeSent, timer]);

//   // 인증번호 요청 함수 (API 또는 mock 연결)
//   const onClickSendCode = async () => {
//     try {
//       setIsLoading(true);
//       // 실제 요청 예시: await requestVerificationCode(phone);
//       console.log('인증번호 요청:', phone);
//       setIsCodeSent(true);
//       setTimer(180);
//       setError('');
//     } catch (e) {
//       setError('인증번호 요청 실패');
//     } finally {
//       setIsLoading(false);
//     }
//   };

//   // 인증번호 검증 함수
//   const onClickVerifyCode = async () => {
//     try {
//       setIsLoading(true);
//       // 실제 검증 예시: await verifyCode(phone, code);
//       console.log('인증번호 확인:', code);
//       if (code === '123456') {
//         setIsVerified(true);
//         setError('');
//       } else {
//         setIsVerified(false);
//         setError('인증번호가 일치하지 않습니다.');
//       }
//     } catch (e) {
//       setIsVerified(false);
//       setError('인증 실패');
//     } finally {
//       setIsLoading(false);
//     }
//   };

//   // 상태 초기화
//   const resetCodeState = () => {
//     setPhone('');
//     setCode('');
//     setIsCodeSent(false);
//     setIsVerified(null);
//     setError('');
//     setTimer(180);
//     setIsLoading(false);
//   };

//   return {
//     phone,
//     setPhone,
//     code,
//     setCode,
//     isCodeSent,
//     setIsCodeSent,
//     isVerified,
//     setIsVerified,
//     error,
//     setError,
//     timer,
//     setTimer,
//     isLoading,
//     setIsLoading,
//     onClickSendCode,
//     onClickVerifyCode,
//     resetCodeState
//   };
// };