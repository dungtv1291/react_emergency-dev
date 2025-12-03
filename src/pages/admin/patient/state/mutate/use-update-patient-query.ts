import { ADMIN_PATIENT_API_URL } from '@/routes/constant';
import { createQueryKey } from '@/tanstack-query-key/queryKey-factory';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { toast } from 'sonner';

interface Patient {
  id: string;
  name: string;
  email: string;
  phone: string;
  dateOfBirth: string;
  gender: 'male' | 'female' | 'other';
  address: string;
  medicalHistory?: string;
  allergies?: string[];
  emergencyContact?: {
    name: string;
    phone: string;
    relationship: string;
  };
}

interface UpdatePatientData {
  id: string;
  data: Partial<Omit<Patient, 'id'>>;
}

interface UpdatePatientResponse {
  success: boolean;
  data: Patient;
  message: string;
}

const updatePatient = async ({
  id,
  data
}: UpdatePatientData): Promise<UpdatePatientResponse> => {
  const response = await fetch(`${ADMIN_PATIENT_API_URL}/${id}`, {
    method: 'PUT',
    headers: {
      'Content-Type': 'application/json'
    },
    body: JSON.stringify(data)
  });

  if (!response.ok) {
    const errorData = await response.json();
    throw new Error(errorData.message || 'Failed to update patient');
  }

  return response.json();
};

export const useUpdatePatientQuery = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: updatePatient,
    onSuccess: (data, variables) => {
      // Invalidate and refetch patients list
      queryClient.invalidateQueries({ queryKey: ['patients'] });

      // Update the specific patient in cache
      queryClient.setQueryData(['patient', variables.id], data.data);
      toast.success('사례가 수정되었습니다.', {
        position: 'top-center'
      });

      queryClient.invalidateQueries({
        queryKey: createQueryKey.case.all()
      });
    },
    onError: () => {
      toast.error('사례 수정에 실패했습니다.', {
        position: 'top-center'
      });
    }
  });
};
