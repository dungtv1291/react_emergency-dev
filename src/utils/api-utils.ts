import { IS_INVALID_STATUS } from './auth-storage-utils';
import { ApiError, AuthError, NetworkError } from './error-utils';

export const handleFetchResponse = async <T>(
  response: Response
): Promise<T> => {
  if (!response.ok) {
    const message = await response.text();

    if (response.status === IS_INVALID_STATUS) {
      throw new AuthError('Unauthorized: Token expired or invalid.');
    }

    if (response.status >= 500) {
      throw new NetworkError(`Server error (${response.status}): ${message}`);
    }

    throw new ApiError(response.status, message);
  }

  // Check if response is JSON or plain text
  const contentType = response.headers.get('content-type');
  if (contentType && contentType.includes('application/json')) {
    return response.json();
  } else {
    // Handle string responses
    const textResponse = await response.text();
    return textResponse as T;
  }
};
