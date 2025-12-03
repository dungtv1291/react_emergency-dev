import { authFetch } from '@/api/authService';
import { requestResourceDiseaseSchema } from '@/global-schema/resource/disease-core-schema';
import { RequestPostAvailableSchema } from '@/pages/resource/schema/available-schedule-form-schema';
import { RESOURECE_API_URL } from '@/routes/constant';
import {
  ResourceAlertMessage,
  ResourceMutateResult
} from '../types/global-resource-type';
interface DeleteAvailableScheduleProps {
  resourceDiseaseIds: { resourceDiseaseId: string }[];
  templateId: string;
}

interface PostAvailableScheduleProps {
  values: RequestPostAvailableSchema;
  alertMessage?: ResourceAlertMessage;
}

interface PutAvailableScheduleProps {
  values: RequestPostAvailableSchema;
  alertMessage?: ResourceAlertMessage;
}

export const deleteAvailableSchedule = async ({
  resourceDiseaseIds
}: DeleteAvailableScheduleProps) => {
  const validateValues = requestResourceDiseaseSchema.parse(resourceDiseaseIds);

  try {
    const res = await authFetch(`${RESOURECE_API_URL}/disease`, {
      method: 'DELETE',
      body: JSON.stringify(validateValues),
      headers: {
        'Content-Type': 'application/json'
      }
    });
    return res;
  } catch (err) {
    console.error('deleteAvailableSchedule', err);
    throw err;
  }
};

export const postAvailableSchedule = async ({
  values
}: PostAvailableScheduleProps): Promise<ResourceMutateResult> => {
  try {
    const res: ResourceMutateResult = await authFetch(
      `${RESOURECE_API_URL}/disease`,
      {
        method: 'POST',
        body: JSON.stringify(values),
        headers: {
          'Content-Type': 'application/json'
        }
      }
    );

    return res;
  } catch (err) {
    console.error('postAvailableSchedule', err);
    throw err;
  }
};

export const putAvailableSchedule = async ({
  values
}: PutAvailableScheduleProps): Promise<ResourceMutateResult> => {
  try {
    const res: ResourceMutateResult = await authFetch(
      `${RESOURECE_API_URL}/disease`,
      {
        method: 'PUT',
        body: JSON.stringify(values),
        headers: {
          'Content-Type': 'application/json'
        }
      }
    );
    return res;
  } catch (err) {
    console.error('putAvailableSchedule', err);
    throw err;
  }
};


export const deleteSymptomAvailableSchedule = async ({
  resourceDiseaseIds
}: DeleteAvailableScheduleProps) => {
  const validateValues = requestResourceDiseaseSchema.parse(resourceDiseaseIds);

  try {
    const res = await authFetch(`${RESOURECE_API_URL}/symptom`, {
      method: 'DELETE',
      body: JSON.stringify(validateValues),
      headers: {
        'Content-Type': 'application/json'
      }
    });
    return res;
  } catch (err) {
    console.error('deleteAvailableSchedule', err);
    throw err;
  }
};

export const postSymptomAvailableSchedule = async ({
  values
}: PostAvailableScheduleProps): Promise<ResourceMutateResult> => {
  try {
    const res: ResourceMutateResult = await authFetch(
      `${RESOURECE_API_URL}/symptom`,
      {
        method: 'POST',
        body: JSON.stringify(values),
        headers: {
          'Content-Type': 'application/json'
        }
      }
    );

    return res;
  } catch (err) {
    console.error('postSymptomAvailableSchedule', err);
    throw err;
  }
};

export const putSymptomAvailableSchedule = async ({
  values
}: PutAvailableScheduleProps): Promise<ResourceMutateResult> => {
  try {
    const res: ResourceMutateResult = await authFetch(
      `${RESOURECE_API_URL}/symptom`,
      {
        method: 'PUT',
        body: JSON.stringify(values),
        headers: {
          'Content-Type': 'application/json'
        }
      }
    );
    return res;
  } catch (err) {
    console.error('putSymptomAvailableSchedule', err);
    throw err;
  }
};
