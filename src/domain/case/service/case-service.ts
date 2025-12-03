import { authFetch } from '@/api/authService';
import { CASE_API_URL } from '@/routes/constant';
import { CaseCommentFormSchema } from '../schema/case-comment-form-schema';
import { CaseDetailDeleteSchema } from '../schema/case-detail-delete-schema';
import { CaseDetailPutSchema } from '../schema/case-detail-put-schema';
import {
  CaseRegisterRequestSchema,
  CaseRegisterSchema
} from '../schema/case-register-schema';
import {
  CaseReplyDeleteSchema,
  CaseReplyPutSchema
} from '../schema/case-reply-mutate-schema';

// 사례관리 등록
export const postRegisterCase = async (data: CaseRegisterRequestSchema) => {
  try {
    const response = await authFetch<CaseRegisterSchema>(CASE_API_URL, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify(data)
    });
    return response;
  } catch (error) {
    console.error('postRegisterCase error', error);
    throw error;
  }
};

// 사례관리 수정
export const putUpdateCase = async (data: CaseDetailPutSchema) => {
  try {
    const response = await authFetch(CASE_API_URL, {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify(data)
    });
    return response;
  } catch (error) {
    console.error('putUpdateCase error', error);
    throw error;
  }
};

// 사례관리 삭제
export const deleteCase = async (data: CaseDetailDeleteSchema) => {
  try {
    const response = await authFetch(CASE_API_URL, {
      method: 'DELETE',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify(data)
    });
    return response;
  } catch (error) {
    console.error('deleteCase error', error);
    throw error;
  }
};

export const caseCommentService = {
  // 댓글 등록
  postCaseComment: async (data: CaseCommentFormSchema) => {
    try {
      const response = await authFetch(`${CASE_API_URL}/reply`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(data)
      });
      return response;
    } catch (error) {
      console.error('postCaseComment error', error);
      throw error;
    }
  },
  //댓글 삭제
  deleteCaseComment: async (data: CaseReplyDeleteSchema) => {
    try {
      const response = await authFetch(`${CASE_API_URL}/reply`, {
        method: 'DELETE',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(data)
      });
      return response;
    } catch (error) {
      console.error('deleteCaseComment error', error);
      throw error;
    }
  },
  //댓글 수정
  putCaseComment: async (data: CaseReplyPutSchema) => {
    try {
      const response = await authFetch(`${CASE_API_URL}/reply`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(data)
      });
      return response;
    } catch (error) {
      console.error('putCaseComment error', error);
      throw error;
    }
  }
};
