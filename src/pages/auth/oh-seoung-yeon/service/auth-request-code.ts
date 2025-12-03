// import { AUTH_SERVER_URL } from '@/routes/constant';
// import { SignInRequestSchema } from '../schema/signin-schema';
// import { SignUpRequestSchema } from '../schema/signup-schema';

// export const requestVerificationCode = async (phone: string) => {
//     console.log('요청된 번호:', phone);
//     // 1초 후 성공 응답 시뮬레이션
//     return new Promise((resolve) =>
//       setTimeout(() => resolve({ success: true, code: '123456' }), 1000)
//     );
//   };
  
//   export const verifyCode = async (phone: string, code: string) => {
//     console.log('확인된 번호:', phone, '입력된 코드:', code);
//     // 코드가 123456일 때만 성공
//     return new Promise((resolve, reject) =>
//       setTimeout(() => {
//         if (code === '123456') resolve({ verified: true });
//         else reject(new Error('인증번호 불일치'));
//       }, 1000)
//     );
//   };
  

// // sign in
// export const handleSignIn = async ({
//   email,
//   password
// }: SignInRequestSchema) => {
//   try {
//     const res = await fetch(`${AUTH_SERVER_URL}/login-jwt`, {
//       method: 'POST',
//       headers: { 'Content-Type': 'application/json' },
//       body: JSON.stringify({ id: email, password })
//     });

//     if (!res.ok) throw new Error(`${res.text()} login failed`);
//     const result = await res.json();

//     return result;
//   } catch (e) {
//     throw e;
//   }
// };

// // sign up
// export const handleSignUp = async (value: SignUpRequestSchema) => {
//   const res = await fetch(`${AUTH_SERVER_URL}/signup`, {
//     method: 'POST',
//     headers: { 'Content-Type': 'application/json' },
//     body: JSON.stringify({
//       email: value.email,
//       password: value.password
//     })
//   });

//   if (!res.ok) throw new Error('회원가입 요청 실패');
//   const result = await res.json();
//   return result;
// };
