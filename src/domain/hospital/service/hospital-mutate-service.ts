import { authFetch } from '@/api/authService';
import { HOSPITAL_API_URL } from '@/routes/constant';

interface HospitalOperationHours {
  dayOfWeek: string;
  openTime: string;
  closeTime: string;
}
export const updateHospitalOperationHours = async ({
  dayOfWeek,
  openTime,
  closeTime
}: HospitalOperationHours) => {
  try {
    const res = await authFetch(`${HOSPITAL_API_URL}/operating-hours`, {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        dayOfWeek,
        openTime,
        closeTime
      })
    });
    return res;
  } catch (err) {
    console.error('Error updating hospital operation hours:', err);
    throw err;
  }
};
