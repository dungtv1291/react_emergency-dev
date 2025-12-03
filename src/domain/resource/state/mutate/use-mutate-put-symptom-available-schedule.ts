import { openGlobalDialog } from '@/global-state/store/use-global-dialog-store';
import { createQueryKey } from '@/tanstack-query-key/queryKey-factory';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { ResourceAlert } from '../../components/resource-alert';
import { putSymptomAvailableSchedule } from '../../service/resource-mutate-server-service';

const RESOURCE_QUERY_KEY = createQueryKey.resource.symptom();

export const useMutatePutSymptomAvailableSchedule = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: putSymptomAvailableSchedule,
    onMutate: async ({ values, alertMessage }) => {
      await queryClient.cancelQueries({
        queryKey: RESOURCE_QUERY_KEY
      });
      return {
        values,
        alertMessage
      };
    },
    onSuccess: (result, { alertMessage }) => {
      //중복 요청 시 status 200과 resultCode 400 반환
      if (result.resultCode === 400) {
        const alertMsg = {
          ...alertMessage,
          errorMsg: result.resultMessage
        };
        openGlobalDialog(ResourceAlert, {
          dialogContentProps: {
            className:
              'border border-white rounded-lg p-4 max-w-[340px] flex flex-col h-60 [&>button]:hidden bg-black'
          },
          alertMessage: alertMsg
        });
        return;
      }
      queryClient.invalidateQueries({
        queryKey: RESOURCE_QUERY_KEY
      });
    },
    onError: (error) => {
      console.error('useMutatePutSymptomAvailableSchedule error : ', error);
    }
  });
};
