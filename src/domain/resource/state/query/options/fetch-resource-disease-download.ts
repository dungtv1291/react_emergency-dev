import { authFetch } from '@/api/authService';
import { RESOURECE_API_URL } from '@/routes/constant';

export const ResourceDiseaseDownload = async () => {
  try {
    const res = await authFetch(
      `${RESOURECE_API_URL}/disease/download`,
      {
        method: 'GET'
      }
    );
    return res;
  } catch (err) {
    console.error('ResourceDiseaseDownload', err);
    throw err;
  }
};