import { authFetch } from '@/api/authService';
import { ADMIN_PATIENT_API_URL } from '@/routes/constant';
import { useMutation } from '@tanstack/react-query';

export const useExportAdminPatient = () =>
  useMutation({
    mutationFn: async ({
      startDate,
      endDate,
      searchKeyword
    }: {
      startDate: string;
      endDate: string;
      searchKeyword: string;
    }) => {
      const p = new URLSearchParams({
        fromDate: startDate,
        toDate: endDate,
        searchKeyword
      });
      const res = await authFetch(
        `${ADMIN_PATIENT_API_URL}/download?${p.toString()}`
      );
      return res;
    },

    onError: (err) => {
      throw new Error(err.message);
    }
  });
