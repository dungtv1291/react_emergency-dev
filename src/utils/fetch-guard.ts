export const isAdminOrDocRole = (
  authCode: string | null | undefined
): boolean => {
  if (!authCode) return false;
  return authCode === 'ROLE_ADMIN' || authCode.startsWith('ROLE_DOC');
};
