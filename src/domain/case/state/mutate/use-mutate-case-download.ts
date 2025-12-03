import { authFetch } from '@/api/authService';
import { openGlobalAlertDialog } from '@/global-state/store/use-glabal-alert-dialog';
import { CASE_API_URL } from '@/routes/constant';
import { useMutation } from '@tanstack/react-query';
import { AlertNoDownloadPermission } from '../../alert/alert-no-download-permission';
import { z } from 'zod';

export const useExportCase = () =>
  useMutation({
    mutationFn: async ({
      startDate,
      endDate,
      caseType,
      searchCondition,
      searchKeyword
    }: {
      startDate: string;
      endDate: string;
      caseType: string;
      searchCondition: string;
      searchKeyword: string;
    }) => {
      try {
        const p = new URLSearchParams({
          startDate,
          endDate,
          caseType,
          searchCondition,
          searchKeyword
        });
        const res = await authFetch(`${CASE_API_URL}/download?${p.toString()}`);
        const validatedData = z.string().parse(res);

        return validatedData;
      } catch (error) {
        openGlobalAlertDialog(AlertNoDownloadPermission, {
          alertContentProps: {
            className:
              'max-w-fit max-h-[90dvh] dark:bg-[#262626] custom-scrollbar border border-[#636262]'
          }
        });
      }
    },

    onError: (err) => {
      throw new Error(err.message);
    }
  });
